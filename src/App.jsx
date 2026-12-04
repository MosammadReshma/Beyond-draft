import { useEffect, useMemo, useState } from "react";
import { Plus, Send, Smile, X } from "lucide-react";
import Sidebar from "./components/Sidebar.jsx";
import Topbar from "./components/Topbar.jsx";
import Modal from "./components/Modal.jsx";
import Home from "./pages/Home.jsx";
import Spaces from "./pages/Spaces.jsx";
import Feed from "./pages/Feed.jsx";
import Journal from "./pages/Journal.jsx";
import Gallery from "./pages/Gallery.jsx";
import Circles from "./pages/Circles.jsx";
import Calendar from "./pages/Calendar.jsx";
import Profile from "./pages/Profile.jsx";
import { starterPosts, events } from "./data/content.js";

const initialJoined = ["slow-living", "creative-corner"];

export default function App() {
  const [page, setPage] = useState("Home");
  const [mobileOpen, setMobileOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [joined, setJoined] = useState(() => { try { return JSON.parse(localStorage.getItem("beyond-joined") || JSON.stringify(initialJoined)); } catch { return initialJoined; } });
  const [posts, setPosts] = useState(starterPosts);
  const [createOpen, setCreateOpen] = useState(false);
  const [draft, setDraft] = useState("");
  const [space, setSpace] = useState("Fresh Starts");

  useEffect(() => { localStorage.setItem("beyond-joined", JSON.stringify(joined)); }, [joined]);
  useEffect(() => {
    const go = e => setPage(e.detail);
    window.addEventListener("beyond-navigate", go);
    return () => window.removeEventListener("beyond-navigate", go);
  }, []);

  const toggleJoin = id => setJoined(old => old.includes(id) ? old.filter(x => x !== id) : [...old, id]);
  const onLike = id => setPosts(old => old.map(p => p.id === id ? { ...p, liked: !p.liked, likes: p.likes + (p.liked ? -1 : 1) } : p));
  const createPost = () => {
    if (!draft.trim()) return;
    setPosts(old => [{ id: Date.now(), author: "You", initials: "Y", time: "Just now", space, body: draft.trim(), likes: 0, comments: 0, liked: false, tone: "you" }, ...old]);
    setDraft(""); setCreateOpen(false); setPage("Community feed");
  };

  const content = useMemo(() => {
    const props = { setPage, joined, toggleJoin, posts, onLike, onCreate: () => setCreateOpen(true), events, query };
    switch (page) {
      case "Explore spaces": return <Spaces {...props}/>;
      case "Community feed": return <Feed {...props}/>;
      case "My journal": return <Journal/>;
      case "Gallery": return <Gallery/>;
      case "Circles": return <Circles {...props}/>;
      case "Calendar": return <Calendar/>;
      case "My profile": return <Profile {...props}/>;
      default: return <Home {...props}/>;
    }
  }, [page, joined, posts, query]);

  return <div className="app-shell">
    <Sidebar page={page} setPage={setPage} mobileOpen={mobileOpen} closeMobile={() => setMobileOpen(false)}/>
    <div className="main-shell"><Topbar page={page} onMenu={() => setMobileOpen(true)} onCreate={() => setCreateOpen(true)} query={query} setQuery={setQuery}/><main className="main-content">{content}<footer className="site-footer"><span>BEYOND <i>✳</i></span><span>A little more connected, one day at a time.</span><span>Made for the in-between.</span></footer></main></div>
    {createOpen && <Modal title="Share a little something" onClose={() => setCreateOpen(false)}><div className="create-form"><label>Where would you like to share?<select value={space} onChange={e => setSpace(e.target.value)}><option>Fresh Starts</option><option>Creative Corner</option><option>Slow Living</option><option>The Book Nook</option><option>Good Food Club</option><option>Little Adventures</option><option>Kindred Minds</option><option>Care Circle</option></select></label><label>What's on your mind?<textarea rows={6} value={draft} onChange={e => setDraft(e.target.value)} placeholder="A thought, a question, a tiny win…"/></label><div className="create-form-bottom"><span><Smile size={16}/> Keep it kind. Keep it you.</span><button className="button button-dark" onClick={createPost} disabled={!draft.trim()}><Send size={15}/> Share post</button></div></div></Modal>}
  </div>;
}
