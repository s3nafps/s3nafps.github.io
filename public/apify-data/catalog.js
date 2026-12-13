const q = document.querySelector('#query')
if (q) {
  let category = ''
  const tabs = document.querySelectorAll('.tabs button')
  const cards = document.querySelectorAll('#actors .card')
  const refresh = () => {
    let count = 0
    for (const card of cards) {
      card.hidden = Boolean((category && card.dataset.cat !== category) || !card.textContent.toLowerCase().includes(q.value.trim().toLowerCase()))
      if (!card.hidden) count++
    }
    document.getElementById('empty').hidden = Boolean(count)
  }
  for (const tab of tabs) tab.onclick = () => {
    category = tab.dataset.cat
    for (const button of tabs) button.setAttribute('aria-pressed',String(button === tab))
    refresh()
  }
  q.oninput = refresh
}
for (const button of document.querySelectorAll('[data-copy]')) button.onclick = async () => {
  const block = document.getElementById('example')
  try {
    await navigator.clipboard.writeText(block.textContent)
    button.textContent = 'Copied'
  } catch {
    getSelection().selectAllChildren(block)
    button.textContent = 'Selected for copying'
  }
}
