import { useState } from "react";
import { Camera, MapPin, CalendarDays, Edit3, Check } from "lucide-react";

export default function Profile({ joined, posts }) {
  const [editing, setEditing] = useState(false);
  const [name, setName] = useState("Your name");
  const [bio, setBio] = useState("Here for the little things, the big feelings, and the people in between.");
  const [draftName, setDraftName] = useState(name);
  const [draftBio, setDraftBio] = useState(bio);
  const save = () => { setName(draftName.trim() || "Your name"); setBio(draftBio); setEditing(false); };
  return <div className="page"><div className="page-intro"><div><div className="eyebrow">A LITTLE SPACE THAT'S YOURS</div><h1>My profile</h1><p>Introduce yourself, in whatever way feels right.</p></div></div><section className="profile-card"><div className="profile-cover"><div className="cover-sun"/><span>✳</span></div><div className="profile-main"><div className="profile-avatar">Y</div><div className="profile-details">{editing ? <><input className="profile-edit-name" value={draftName} onChange={e => setDraftName(e.target.value)} /><textarea value={draftBio} onChange={e => setDraftBio(e.target.value)} rows={3}/></> : <><h2>{name}</h2><p>{bio}</p></>}<div className="profile-meta"><span><MapPin size={14}/> A little corner of the world</span><span><CalendarDays size={14}/> Here since today</span></div></div><div className="profile-actions">{editing ? <button className="button button-dark" onClick={save}><Check size={16}/> Save</button> : <button className="button button-outline" onClick={() => { setDraftName(name); setDraftBio(bio); setEditing(true); }}><Edit3 size={16}/> Edit profile</button>}</div></div><div className="profile-stats"><div><strong>{joined.length}</strong><span>Spaces joined</span></div><div><strong>{posts.length}</strong><span>Posts shared</span></div><div><strong>∞</strong><span>Room to grow</span></div></div></section><div className="profile-hint"><Camera size={18}/><p>This is your demo profile. Connect authentication and a database to make profiles personal and persistent across devices.</p></div></div>;
}
