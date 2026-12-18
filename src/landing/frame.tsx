import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, ArrowUp, Menu, X } from "lucide-react";
import { contact, navigation } from "./content/site";

function Brand() {
  return (
    <a href="#beranda" aria-label="Waroeng Mak Tur, beranda" className="brand">
      <svg viewBox="0 0 64 62" width="58" fill="currentColor" aria-hidden="true">
        <path d="M3 32h56c-1 10-7 17-17 21l2 4H18l2-4C11 49 5 43 3 32Z"/>
        <path d="M6 37q23 4 50 0M14 41q3 5 9 7" fill="none" stroke="var(--cream)" strokeWidth="2" strokeLinecap="round"/>
        <g fill="none" stroke="currentColor" strokeWidth="3.3" strokeLinecap="round">
          <path d="M2 31h58M9 29c1-9 13-11 20-2m-14 2c1-4 6-4 9 0M25 22c7-5 16-1 17 7m-13-4q5-2 8 4M40 23q10-5 14 6m-11-2q3-1 5 2M36 20 53 2M43 21 63 8"/>
          <path d="M15 16C9 10 19 9 15 4m9 13C18 10 29 9 24 2m9 14c-5-5 4-7 1-11"/>
        </g>
      </svg>
      <span>Waroeng<strong>Mak Tur</strong></span>
    </a>
  );
}

export function Navbar() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("beranda");
  const toggle = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    const sections = navigation.map(([id]) => document.getElementById(id));
    const update = () => {
      const current = sections.filter(el => el && el.getBoundingClientRect().top <= window.innerHeight * .32);
      setActive(current.at(-1)?.id ?? "beranda");
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);
  return (
    <header className="topbar" onKeyDown={e => {
      if (e.key === "Escape" && open) {
        setOpen(false);
        toggle.current?.focus();
      }
    }} onBlur={e => {
      if (!e.currentTarget.contains(e.relatedTarget)) setOpen(false);
    }}>
      <div className="wrap top-inner" onClick={e => {
        if ((e.target as Element).closest("a")) setOpen(false);
      }}>
        <Brand />
        <button className="toggle" aria-expanded={open} aria-controls="links" ref={toggle}
          aria-label={open ? "Tutup navigasi" : "Buka navigasi"} onClick={() => setOpen(!open)}>
          {open ? <X /> : <Menu />}
        </button>
        <nav id="links" className={open ? "expanded" : ""} aria-label="Utama">
          {navigation.map(([id, name]) => (
            <a key={id} href={"#" + id} aria-current={active === id ? "location" : undefined}>{name}</a>
          ))}
        </nav>
        <a className="button order" href={contact.call} aria-label="Pesan sekarang lewat telepon">
          Pesan Sekarang <ArrowUpRight />
        </a>
      </div>
    </header>
  );
}

export function Footer() {
  return (
    <footer>
      <div className="wrap">
        <div className="footer-top">
          <div><Brand /><p>Mie pedas dengan level pilihanmu di Grujugan, Bondowoso.</p></div>
          <nav aria-label="Footer">{navigation.map(([id, name]) => <a key={id} href={"#" + id}>{name}</a>)}</nav>
          <div><h3>Alamat & jam buka</h3><p>{contact.address}</p><p>{contact.hours}</p></div>
          <div><h3>Hubungi kami</h3><a href={contact.call}>{contact.phone}</a>
            <a href={contact.maps} target="_blank" rel="noreferrer">Google Maps <ArrowUpRight size={17} /></a></div>
        </div>
        <div className="poster">Waroeng Mak Tur</div>
        <div className="legal"><span>© 2026 Waroeng Mak Tur</span>
          <a href="#beranda">Kembali ke atas <ArrowUp size={16} /></a>
        </div>
      </div>
    </footer>
  );
}
