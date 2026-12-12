import { profile } from '../data/profile.ts'
import './footer.css'

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="container footer-inner">
        <p>© {new Date().getFullYear()} {profile.name}</p>
        <a href="#top">Back to the desk ↑</a>
      </div>
    </footer>
  )
}
