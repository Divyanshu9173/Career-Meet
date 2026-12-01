"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";

const partners = [
  { name: "Uttaranchal University", logo: "uttaranchal-university.webp" },
  { name: "Chandigarh University", logo: "chandigarh-university.png" },
  { name: "Sikkim Manipal University", logo: "sikkim-manipal-university.jpg" },
  { name: "Manipal University Jaipur", logo: "manipal-university-jaipur.svg" },
  { name: "Lovely Professional University", logo: "lpu-light.svg" },
  { name: "University of Petroleum and Energy Studies", logo: "upes.svg" },
  { name: "Dr. D. Y. Patil Vidyapeeth, Pune", logo: "dy-patil-pune.png" },
  { name: "Jain University", logo: "jain-university.png" },
  { name: "Vignan University", logo: "vignan-university.svg" },
  { name: "GLA University", logo: "gla-university.webp" },
  { name: "Amity University", logo: "amity-university.png" },
  { name: "Amrita Vishwa Vidyapeetham", logo: "amrita-vishwa-vidyapeetham.svg" },
  { name: "Shoolini University", logo: "shoolini-university-color.png" },
  { name: "Kurukshetra University", logo: "kurukshetra-university.png" },
  { name: "Andhra University", logo: "andhra-university.png" },
  { name: "Manipal Academy of Higher Education", logo: "manipal-academy-higher-education.png" },
  { name: "Sharda University", logo: "sharda-university.png" },
  { name: "Vivekananda Global University", logo: "vivekananda-global-university.png" },
  { name: "Dr. D. Y. Patil University, Mumbai", logo: "dy-patil-mumbai.svg" },
  { name: "Parul University", logo: "parul-university.svg" },
  { name: "NMIMS Deemed-to-be University", logo: "nmims-university.jpg" },
  { name: "Galgotias University", logo: "galgotias-university.png" },
  { name: "SRM Institute of Science and Technology", logo: "srm-virtual-labs.png" },
  { name: "O. P. Jindal Global University", logo: "op-jindal-global-university.webp" },
];

export default function PartnerCarousel() {
  const trackRef = useRef<HTMLDivElement>(null);
  const [isInteracting, setIsInteracting] = useState(false);

  useEffect(() => {
    const track = trackRef.current;
    if (!track || isInteracting) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let frame = 0;
    let previousTime = 0;
    const move = (time: number) => {
      const group = track.querySelector<HTMLElement>(".partner-carousel-group");
      const loopWidth = group?.offsetWidth ?? 0;
      const elapsed = previousTime === 0 ? 0 : Math.min(time - previousTime, 40);
      previousTime = time;

      if (loopWidth > 0 && !reducedMotion.matches) {
        track.scrollLeft += elapsed * 0.035;
        if (track.scrollLeft >= loopWidth) track.scrollLeft %= loopWidth;
      }

      frame = window.requestAnimationFrame(move);
    };

    frame = window.requestAnimationFrame(move);
    return () => {
      window.cancelAnimationFrame(frame);
    };
  }, [isInteracting]);

  const renderPartners = () => partners.map((partner) => (
    <div className="partner-logo-card" key={partner.name} role="listitem">
      <span className="partner-logo-frame">
        <Image
          className="partner-logo"
          src={`/university-logos/${partner.logo}`}
          alt={`${partner.name} logo`}
          width={320}
          height={120}
          sizes="(max-width: 360px) 42vw, (max-width: 560px) 40vw, (max-width: 760px) 34vw, (max-width: 1100px) 22vw, 20vw"
        />
      </span>
    </div>
  ));

  return (
    <section id="universities" className="partner-carousel-section section-shell" aria-labelledby="partners-title" role="region" aria-roledescription="carousel">
      <div className="partner-carousel-heading">
        <h2 id="partners-title">Our Partner Universities</h2>
      </div>

      <div
        className="partner-carousel-track"
        ref={trackRef}
        tabIndex={0}
        aria-label="Partner university logos"
        onPointerDown={() => setIsInteracting(true)}
        onPointerUp={() => setIsInteracting(false)}
        onPointerCancel={() => setIsInteracting(false)}
        onFocus={() => setIsInteracting(true)}
        onBlur={() => setIsInteracting(false)}
      >
        <div className="partner-carousel-group" role="list" aria-label="Partner universities">
          {renderPartners()}
        </div>
        <div className="partner-carousel-group" aria-hidden="true">
          {renderPartners()}
        </div>
      </div>
    </section>
  );
}
