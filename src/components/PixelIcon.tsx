// Draw on a shared 20px grid so the directory looks like the objects on the desk.
const objects = {
  folder: <>
    <path d="M1 4h7v1h2v1h8v1h1v10H1z"/>
    <path fill="#e69b55" d="M2 5h6v1h1v1h9v9H2z"/>
    <path fill="#fff7d6" d="M3 8h14v3H3z"/>
    <path d="M2 9h18v4h-1v4H1v-4h1z"/>
    <path fill="#ffd779" d="M3 10h16v3h-1v3H2v-3h1z"/>
    <path fill="#fff3ad" d="M3 10h16v1H3z"/>
  </>,
  monitor: <>
    <path d="M1 2h18v13h-7v2h3v2H5v-2h3v-2H1z"/>
    <path fill="#627a90" d="M2 3h16v11H2zM9 15h2v3H9z"/>
    <path fill="#193656" d="M3 4h14v9H3z"/>
    <path fill="#81e6d2" d="M4 5h7v1H4zm2 2h9v1H6zm0 4h6v1H6z"/>
    <path fill="#ffbd69" d="M5 9h4v1H5z"/>
  </>,
  phone: <>
    <path d="M5 1h10v1h1v16h-1v1H5v-1H4V2h1z"/>
    <path fill="#4678a8" d="M5 2h10v16H5z"/>
    <path fill="#193154" d="M6 3h8v13H6z"/>
    <path fill="#ff9067" d="M7 5h6v4H7z"/>
    <path fill="#abeee1" d="M7 10h5v1H7zm0 2h3v1H7zm2 4h2v1H9z"/>
  </>,
  server: <>
    <path d="M2 2h16v16H2z"/>
    {[3,8,13].map(y => <g key={y} transform={`translate(3 ${y})`}>
      <path fill="#536d89" d="M0 0h14v4H0z"/>
      <path fill="#94af6a" d="M1 1h2v2H1z"/>
      <path d="M5 1h8v2H5z"/>
    </g>)}
  </>,
  cloud: <>
    <path d="M0 10h2V8h3V5h2V4h6v1h2v3h2v1h2v2h1v4h-2v1H2v-1H0z"/>
    <path fill="#83bddd" d="M1 11h2V9h3V6h2V5h4v1h2v3h2v1h2v2h1v2h-2v1H3v-1H1z"/>
    <path fill="#fcf8df" d="M2 11h1V9h3V6h2V5h4v1h1v3h-2v3H2z"/>
  </>,
  data: <>
    <path d="M3 3h3V2h8v1h3v14h-3v1H6v-1H3z"/>
    <path fill="#d9825b" d="M4 5h12v11H4z"/>
    <path fill="#ffe097" d="M4 4h3V3h6v1h3v2H4zM6 6h8v1H6z"/>
    <path d="M4 7h12v1H4zm0 5h12v1H4z"/>
  </>,
  case: <>
    <path d="M7 2h6v3h6v13H1V5h6z"/>
    <path fill="#d38348" d="M2 6h16v11H2z"/>
    <path fill="#ffd18a" d="M8 3h4v2H8zM2 6h16v4H2z"/>
    <path d="M2 10h16v1H2zm6-1h4v4H8z"/>
    <path fill="#ffd76a" d="M9 10h2v2H9z"/>
  </>,
  mail: <>
    <path d="M0 3h20v14H0z"/>
    <path fill="#ffdfaa" d="M1 4h18v12H1z"/>
    <path fill="#fff5d5" d="M2 4h16v2h-2v2h-3v2H7V8H4V6H2z"/>
    <path d="M1 5h2v1H1zm2 1h2v2H3zm2 2h2v2H5zm2 2h6v1H7zm6-2h2v2h-2zm2-2h2v2h-2zm2-1h2v1h-2z"/>
  </>,
}

export function PixelIcon({ name }: { name: keyof typeof objects }) {
  return (
    <svg width="20" height="20" viewBox="0 0 20 20" className="pixel" aria-hidden="true" fill="#0b2039" shapeRendering="crispEdges">
      {objects[name]}
    </svg>
  )
}
