import { ArrowUpRight, UsersRound, Search } from "lucide-react";
import { spaces } from "../data/content";

export default function Spaces({ joined, toggleJoin, query }) {
  const list = spaces.filter(s => `${s.title} ${s.tag} ${s.description}`.toLowerCase().includes(query.toLowerCase()));
  return <div className="page"><div className="page-intro"><div><div className="eyebrow">FIND YOUR PEOPLE</div><h1>Explore the spaces</h1><p>Every space has its own little rhythm. Wander around and see what feels like you.</p></div><div className="intro-stamp">✳<small>YOU<br/>BELONG</small></div></div>
    <div className="filter-row"><span>{list.length} spaces to explore</span><span className="quiet-pill"><Search size={14}/> {query ? `Searching “${query}”` : "Find your kind of corner"}</span></div>
    {list.length ? <div className="space-grid explore-grid">{list.map(s => <article className={`space-card ${s.color}`} key={s.id}><div className="space-card-top"><span className="space-icon">{s.icon}</span><span className="card-arrow"><ArrowUpRight size={17}/></span></div><span className="space-tag">{s.tag}</span><h3>{s.title}</h3><p>{s.description}</p><div className="space-card-foot"><span><UsersRound size={14}/> {s.members + (joined.includes(s.id) ? 1 : 0)} members</span><button className={`join-button ${joined.includes(s.id) ? "joined" : ""}`} onClick={() => toggleJoin(s.id)}>{joined.includes(s.id) ? "Joined ✓" : "Join space"}</button></div></article>)}</div> : <div className="empty-state"><span>⌕</span><h3>No spaces found</h3><p>Try a different search.</p></div>}
  </div>;
}
