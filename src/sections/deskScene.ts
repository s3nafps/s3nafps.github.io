// Coordinates are in the original 1536 × 1024 illustration. The overlay
// draws in two-pixel increments, including when the image scales down.
const day = {
  cup: [444, 559],
  leds: [[1186, 469], [1186, 509], [1186, 547], [1186, 586]],
  terminal: [855, 450],
  panes: [[255, 419], [447, 587]],
}
const night = {
  cup: [433, 565],
  leds: [[1174, 476], [1175, 514], [1175, 553], [1175, 591]],
  terminal: [825, 462],
  panes: [[235, 406], [435, 578]],
}

type Paint = (x: number, y: number, w: number, h: number, color: string, alpha?: number) => void

function steam(paint: Paint, [x, y]: number[], tick: number) {
  // Successive puffs curl as they rise, spreading and fading away at the top.
  for (let strand = 0; strand < 2; strand++) {
    for (let i = 0; i < 17; i++) {
      const age = (tick + strand * 12 + i) % 32
      const offset = Math.sin(age * .31 - tick * .17 + strand * 2) * (3 + age * .32)
      const alpha = Math.sin(Math.PI * i / 17) * (1 - age / 32)
      paint(x + offset + strand * 14 - 7, y - age * 3.5, 6, 6, '#fffdec', alpha * .95)
    }
  }
}

function gull(paint: Paint, x: number, y: number, tick: number) {
  const wing = [-2, -1, 0, 1, 1, 0, -1, -2, -2, -2][tick % 10]
  for (const side of [-1, 1]) {
    for (let i = 0; i < 5; i++) {
      const height = Math.min(i, 2) * -2 + wing * i
      paint(x + side * i * 4, y + height, 4, 4, '#173956')
    }
  }
}

function sky(paint: Paint, dark: boolean, tick: number) {
  if (!dark) {
    const x = 210 + (tick % 144) * 4
    gull(paint, x, 138 + Math.sin(tick / 8) * 7, tick)
    gull(paint, x - 52, 126 + Math.sin(tick / 9) * 6, tick + 3)
    return
  }

  for (const [x, y, phase] of [[314, 115, 0], [469, 80, 20], [560, 129, 35], [391, 146, 48]]) {
    const pulse = Math.max(0, 1 - Math.abs((tick + phase) % 66 - 33) / 8)
    paint(x - 6, y, 16, 4, '#ffedce', pulse)
    paint(x, y - 6, 4, 16, '#fffde8', pulse)
  }
  // A short meteor every twelve seconds.
  const frame = (tick + 112) % 144
  if (frame < 20) {
    for (let i = 0; i < 12; i++) {
      paint(590 - frame * 10 + i * 4, 69 + frame * 6 - i * 2, 4, 4, '#fff6ce', 1 - i / 12)
    }
  }
}

export function drawDesk(ctx: CanvasRenderingContext2D, dark: boolean, tick: number, rain = false) {
  const { cup, leds, terminal, panes } = dark ? night : day
  const paint: Paint = (x, y, w, h, color, alpha = 1) => {
    ctx.fillStyle = color
    ctx.globalAlpha = alpha
    ctx.fillRect(Math.round(x / 2), Math.round(y / 2), Math.ceil(w / 2), Math.ceil(h / 2))
  }
  ctx.clearRect(0, 0, ctx.canvas.width, ctx.canvas.height)
  ctx.save()
  ctx.beginPath()
  for (const [left, right] of panes) ctx.rect(left / 2, 30, (right - left) / 2, rain ? 115 : 63)
  ctx.clip()
  if (rain) {
    paint(210, 52, 400, 320, '#486383', .35)
    for (let i = 0; i < 56; i++) {
      const y = (tick * (9 + i % 3) + i * 37) % 240
      const x = 247 + (i * 113 % 384) - y * .17
      paint(x, y + 58, 2, 15, '#d8faff', .72)
    }
  } else sky(paint, dark, tick)
  ctx.restore()

  for (let i = 0; i < 13; i++) {
    const phase = (tick + i * 13) % 32
    const ripple = Math.sin(Math.PI * phase / 32)
    paint(451 + i * 31 % 104 + phase * .4, (dark ? 268 : 187) + i * 11 % (dark ? 35 : 22),
      14 * ripple, 2, dark ? '#ffce72' : '#edffff', ripple * .85)
  }

  steam(paint, cup, tick)
  leds.forEach(([x, y], i) => {
    const active = (tick + i * 17) % (21 + i * 3) < 6
    paint(x - 4, y - 6, 8, 12, active ? '#deff88' : '#213b31', active ? 1 : .8)
    if (active) paint(x - 8, y - 10, 16, 20, '#9aff48', .24)
  })

  // Type a short line along the right monitor's perspective, then clear it.
  const [x, y] = terminal
  const count = Math.min(15, Math.floor(tick % 66 / 2))
  for (let i = 0; i < count; i++) {
    if (i === 5 || i === 11) continue
    paint(x + i * 8, y + i * .85, 8, 5, i < 5 ? '#91f4ed' : '#d4ea91')
  }
  if (tick % 12 < 7) paint(x + count * 8, y + count * .85 - 5, 5, 14, '#fff7d4')
}
