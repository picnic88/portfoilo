import { useState } from 'react';

const links = ['About', 'Activity', 'Skills', 'Projects', 'Contact'];

export default function Header() {
  const [open, setOpen] = useState(false);
  return (
    <header className="header">
      <a className="logo" href="#home">umc<span>.</span></a>
      <button className={`hamburger ${open ? 'active' : ''}`} onClick={() => setOpen(!open)} aria-label="메뉴" aria-expanded={open}>
        <i /><i />
      </button>
      {open && <nav className="menu-panel">{links.map(link => (
        <a key={link} href={`#${link.toLowerCase()}`} onClick={() => setOpen(false)}>{link}<span>↘</span></a>
      ))}</nav>}
    </header>
  );
}
