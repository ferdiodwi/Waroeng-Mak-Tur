import { ArrowLeft, ArrowRight, ArrowUpRight, Star } from "lucide-react";
import { useRef, type PointerEvent } from "react";
import { contact, reviews, type PhotoName } from "./content/site";
import { Photo } from "./sections";

function useCarousel(label: string) {
  const track = useRef<HTMLDivElement>(null);
  const start = useRef(0);

  function move(direction: number) {
    const rail = track.current;
    if (!rail) return;
    const last = rail.scrollWidth - rail.clientWidth;
    const positions = Array.from(rail.children, child => (child as HTMLElement).offsetLeft);
    const left = direction > 0
      ? rail.scrollLeft >= last - 2 ? 0 : positions.find(x => x > rail.scrollLeft + 2) ?? last
      : rail.scrollLeft <= 2 ? last : positions.reverse().find(x => x < rail.scrollLeft - 2) ?? 0;
    rail.scrollTo({ left });
  }

  const drag = {
    onPointerDown(e: PointerEvent<HTMLDivElement>) {
      if (e.pointerType === "touch" || e.button !== 0) return;
      start.current = e.clientX;
      e.currentTarget.setPointerCapture(e.pointerId);
    },
    onPointerUp(e: PointerEvent<HTMLDivElement>) {
      if (e.pointerType === "touch" || !e.currentTarget.hasPointerCapture(e.pointerId)) return;
      const dist = e.clientX - start.current;
      if (Math.abs(dist) > 30) move(dist > 0 ? -1 : 1);
    },
  };
  const controls = (
    <div className="controls">
      <button aria-label={label + " sebelumnya"} onClick={() => move(-1)}><ArrowLeft /></button>
      <button aria-label={label + " berikutnya"} onClick={() => move(1)}><ArrowRight /></button>
    </div>
  );
  return { track, drag, controls };
}

const gallery: PhotoName[] = ["mangkuk", "sambal", "dapur", "mie"];

export function Gallery() {
  const { track, drag, controls } = useCarousel("Gambar");
  return (
    <section className="gallery section" id="galeri">
      <div className="wrap row-heading">
        <h2>Lebih dekat<br/>dengan <em>Mak Tur.</em></h2>
        {controls}
      </div>
      <div ref={track} className="rail" {...drag} data-reveal="" aria-label="Galeri ilustrasi" role="group" tabIndex={0}>
        {gallery.map(name => <Photo name={name} key={name} />)}
      </div>
      <p className="wrap note">Ilustrasi sajian dan proses memasak. Lihat <a href={contact.maps} target="_blank" rel="noreferrer">foto asli di Google Maps</a>.</p>
    </section>
  );
}

export function Reviews() {
  const { track, drag, controls } = useCarousel("Ulasan");
  return (
    <section className="reviews wrap section grid12" id="ulasan">
      <div>
        <h2>Kata mereka<br/>tentang Mak Tur.</h2>
        <div className="rating"><Star fill="var(--gold)" /><b>4,6</b><span>32 ulasan di Google Maps<br/>18 Desember 2026</span></div>
        <a className="link" href={contact.reviews} target="_blank" rel="noreferrer">
          Lihat Ulasan di Google Maps <ArrowUpRight size={18} />
        </a>
      </div>
      <div className="review-list">
        <div className="rail" ref={track} {...drag} aria-label="Ulasan pengunjung" role="group" tabIndex={0}>
          {reviews.map(review => (
            <article key={review.author}>
              <h3>{review.author}</h3>
              <p>Google Maps{review.service && " · " + review.service}</p>
              {review.quote && <blockquote>“{review.quote}”</blockquote>}
              <dl>
                {["Makanan", "Layanan", "Suasana"].map((name, i) =>
                  <div key={name}><dt>{name}</dt><dd>{review.scores[i]}/5</dd></div>
                )}
              </dl>
            </article>
          ))}
        </div>
        {controls}
      </div>
    </section>
  );
}
