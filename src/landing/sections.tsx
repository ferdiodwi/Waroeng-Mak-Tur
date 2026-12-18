import Image from "next/image";
import { useState } from "react";
import {
  ArrowDown, ArrowRight, ArrowUpRight, Clock3, MapPin, Phone, ShoppingBag, Utensils, Wallet,
} from "lucide-react";
import { contact, faq, menu, photos, preferences, type PhotoName } from "./content/site";
import { formatIDR, type SectionComponentProps } from "./lib/helpers";

export function Photo({ name, className = "" }: { name: PhotoName; className?: string }) {
  return (
    <figure className={"photo " + className}>
      <Image src={"/images/" + name + ".webp"} alt={"Ilustrasi " + photos[name].toLowerCase()}
        width={762} height={506} sizes="(max-width: 740px) 100vw, 50vw" draggable={false} />
      <figcaption>Ilustrasi</figcaption>
    </figure>
  );
}

export function Hero() {
  return (
    <section id="beranda">
      <div className="hero">
        <div className="wrap">
          <div className="hero-copy">
            <div className="eyeline" data-hero-enter><MapPin size={18} /> Grujugan, Bondowoso</div>
            <h1>
              <span data-hero-enter>Pedasnya bikin</span>{" "}
              <span data-hero-enter>Pengen <span className="marked">balik.
                <svg viewBox="0 0 250 24" preserveAspectRatio="none" aria-hidden="true">
                  <path d="M2 17Q87 -3 230 5l18 3-16 1 12 3Q123 7 20 22l8-4-25 3 12-4Z" />
                  <path d="M66 21Q155 8 220 14Q148 13 66 21Z" />
                </svg>
              </span></span>
            </h1>
            <p data-hero-enter>Nikmati semangkuk mie dengan cita rasa khas dan level pedas pilihanmu di Waroeng Mak Tur, Bondowoso.</p>
            <div className="actions" data-hero-enter>
              <a href="#menu" className="button">Lihat Menu <ArrowDown /></a>
              <a href="#lokasi" className="button outline"><MapPin /> Lokasi Kami</a>
            </div>
          </div>
        </div>
        <figure className="cover">
          <Image src="/images/hero.webp" alt={"Ilustrasi " + photos.hero.toLowerCase()} width={1254} height={1254}
            loading="eager" fetchPriority="high" sizes="(max-width: 740px) 100vw, 52vw" />
          <svg className="rays" viewBox="0 0 84 76" aria-hidden="true" fill="currentColor">
            <path d="M56 45C39 34 16 17 19 13S46 29 56 45ZM46 62C27 56 1 53 1 59s30 6 45 3ZM74 34C72 22 64 0 57 1s8 24 17 33Z"/>
          </svg>
          <figcaption>Ilustrasi sajian</figcaption>
        </figure>
      </div>
      <div className="facts">
        <div className="wrap">
          <span><Clock3 />Setiap hari, 08.00–22.00 WIB</span>
          <span><Utensils />Makan di tempat</span>
          <span><ShoppingBag />Bawa pulang</span>
          <span><Wallet />Hingga Rp25.000 / orang</span>
        </div>
      </div>
    </section>
  );
}

export function Signature() {
  return (
    <section className="wrap section signature grid12" id="andalan">
      <div className="copy">
        <h2>Kenali<br/>rasa andalan <em>kami.</em></h2>
        <p>Suka sedikit pedas atau ingin lebih terasa? Di Mak Tur, kamu yang pilih pedasnya.</p>
        <a className="link" href="#menu">Lihat Semua Menu <ArrowRight /></a>
      </div>
      <div className="feature" data-reveal="">
        <Photo name="mangkuk" />
        <div><h3>Mie pedas</h3><a className="link" href="#pedas">Pilih pedasmu <ArrowDown size={18} /></a></div>
      </div>
    </section>
  );
}

export function Spice() {
  const [choice, setChoice] = useState(1);
  return (
    <section className="spice" id="pedas" data-choice={choice}>
      <div className="wrap grid12 section">
        <div className="copy">
          <h2>Seberapa pedas<br/><em>pilihanmu?</em></h2>
          <p>Pilih seleramu, lalu tanyakan level yang cocok saat memesan.</p>
          <div className="preferences" role="group" aria-label="Selera pedas">
            {preferences.map(([label], i) => <button key={label} aria-pressed={i === choice}
              onClick={() => setChoice(i)}>{label}</button>)}
          </div>
          <div aria-live="polite" className="ask">
            <p key={choice}>“{preferences[choice][1]}”</p>
          </div>
          <a className="link" href={contact.call}>Tanya Mak Tur <Phone size={18}/></a>
        </div>
        <div className="spice-photo">
          <Photo name="mie" />
          <strong>{preferences[choice][0]}</strong>
        </div>
      </div>
    </section>
  );
}

export function About() {
  const [expanded, setExpanded] = useState(false);
  return (
    <section id="tentang" className="wrap section about grid12">
      <div data-reveal="" className="prep"><Photo name="dapur" /></div>
      <div className="copy">
        <div className="eyeline">Grujugan, Bondowoso · Jawa Timur</div>
        <h2>Rasa lokal.<br/>Cerita yang <em>nyata.</em></h2>
        <p>Di Jalan Pemandian Tasnan, Waroeng Mak Tur jadi tempat menikmati semangkuk mie pedas. Duduk semeja dengan teman, pesan mie yang sama, pedasnya bisa beda.</p>
        <div id="cerita" className="fold" aria-hidden={!expanded}><div>
          <p>Kami buka dari pukul delapan pagi sampai sepuluh malam. Kalau sedang buru-buru, minta bungkus saja untuk dinikmati di rumah.</p>
        </div></div>
        <button className="link" aria-controls="cerita" aria-expanded={expanded} onClick={() => setExpanded(!expanded)}>
          {expanded ? "Tutup cerita" : "Kenali Kami"} <ArrowDown size={18} />
        </button>
      </div>
    </section>
  );
}

export function Catalog({ block }: SectionComponentProps) {
  const categories = Array.from(new Set(menu.map(dish => dish.category)));
  const [filter, setFilter] = useState("Semua");
  const visible = menu.filter(dish => filter === "Semua" || dish.category === filter);
  return (
    <section id="menu" className="wrap section catalog">
      <div className="row-heading">
        <h2>{block.title}</h2>
        {categories.length > 1 && <div className="filters" role="group" aria-label="Kategori menu">
          {["Semua", ...categories].map(category => <button key={category} aria-pressed={category === filter}
            onClick={() => setFilter(category)}>{category}</button>)}
        </div>}
      </div>
      <div className={menu.length === 1 ? "single" : "dishes"} key={filter}>
        {visible.map(item => (
          <article key={item.name}>
            <Photo name={item.image} />
            <div>
              <h3>{item.name}</h3>
              <p>{item.description}</p>
              {item.levels && <p>{item.levels}</p>}
              {item.price != null && <strong>{formatIDR(item.price)}</strong>}
              <a href={contact.call} className="link">{item.price != null ? "Telepon untuk pesan" : "Tanya menu & harga"} <Phone size={18} /></a>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

export function Faq() {
  const [current, setCurrent] = useState<number | null>(null);
  return (
    <section id="faq" className="wrap section grid12 faq">
      <h2>Sebelum<br/>kamu <em>mampir.</em></h2>
      <div>
        {faq.map(([question, answer], i) => (
          <div className="question" key={question}>
            <h3><button aria-expanded={i === current} aria-controls={"jawaban-" + i}
              onClick={() => setCurrent(i === current ? null : i)}>
              {question}<span aria-hidden="true"/>
            </button></h3>
            <div className="fold" id={"jawaban-" + i} aria-hidden={i !== current}>
              <div><p>{answer}</p></div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export function Location() {
  return (
    <section className="location" id="lokasi">
      <div className="wrap section grid12">
        <div className="copy">
          <h2>Lagi ngidam<br/>mie pedas?</h2>
          <p>Mampir ke Waroeng Mak Tur dan temukan level pedas pilihanmu.</p>
          <address>
            <div><MapPin /><span><b>Waroeng Mak Tur</b><br/>{contact.address}</span></div>
            <div><Clock3 />{contact.hours}</div>
            <a href={contact.call}><Phone />{contact.phone}</a>
          </address>
          <div className="actions">
            <a className="button light" href={contact.maps} target="_blank" rel="noreferrer">Buka Google Maps <ArrowUpRight /></a>
            <a className="button outline" href={contact.call}>Hubungi Mak Tur</a>
          </div>
        </div>
        <iframe title="Lokasi Waroeng Mak Tur di Google Maps" loading="lazy" allowFullScreen
          referrerPolicy="no-referrer-when-downgrade" src={contact.maps + "&output=embed&hl=id&z=16"} />
      </div>
    </section>
  );
}
