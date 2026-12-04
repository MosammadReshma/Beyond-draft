import { Home, Compass, MessagesSquare, BookOpen, Images, UsersRound, CalendarDays, UserRound, Leaf, X } from "lucide-react";

const items = [
  ["Home", Home], ["Explore spaces", Compass], ["Community feed", MessagesSquare],
  ["My journal", BookOpen], ["Gallery", Images], ["Circles", UsersRound],
  ["Calendar", CalendarDays], ["My profile", UserRound]
];

export default function Sidebar({ page, setPage, mobileOpen, closeMobile }) {
  return <>
    {mobileOpen && <button className="mobile-scrim" aria-label="Close menu" onClick={closeMobile} />}
    <aside className={`sidebar ${mobileOpen ? "sidebar-open" : ""}`}>
      <div className="brand"><span className="brand-mark"><Leaf size={19} /></span><span>BEYOND<small>find your people</small></span></div>
      <button className="mobile-close" aria-label="Close menu" onClick={closeMobile}><X size={18}/></button>
      <div className="nav-label">YOUR SPACE</div>
      <nav>{items.map(([label, Icon]) => <button key={label} className={`nav-item ${page === label ? "active" : ""}`} onClick={() => { setPage(label); closeMobile(); }}><Icon size={18}/><span>{label}</span></button>)}</nav>
      <div className="sidebar-bottom">
        <div className="side-note"><span className="note-spark">✳</span><p>There's room for you here.</p><small>Take things at your own pace.</small></div>
        <div className="user-mini"><div className="avatar avatar-you">Y</div><div><strong>Your space</strong><small>Member profile</small></div><span className="online-dot"/></div>
      </div>
    </aside>
  </>;
}
