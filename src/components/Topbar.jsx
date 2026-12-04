import { Menu, Search, Bell, Plus } from "lucide-react";

export default function Topbar({ page, onMenu, onCreate, query, setQuery }) {
  return <header className="topbar">
    <button className="icon-button menu-trigger" aria-label="Open menu" onClick={onMenu}><Menu size={20}/></button>
    <div className="breadcrumb">Your community <span>/</span> <strong>{page}</strong></div>
    <div className="top-actions">
      <label className="search-box"><Search size={17}/><input value={query} onChange={e => setQuery(e.target.value)} placeholder="Search BEYOND..." /></label>
      <button className="icon-button notification" aria-label="Notifications"><Bell size={19}/><i/></button>
      <button className="button button-dark top-create" onClick={onCreate}><Plus size={17}/> Create</button>
    </div>
  </header>;
}
