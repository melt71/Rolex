import React, {
  useState,
  useRef,
  useEffect,
  useLayoutEffect,
  useMemo,
} from "react";
import { gsap } from "gsap";
import "./RolexSlider.css";
import Rolex1 from "./Rolex1.png"
import Rolex2 from "./Rolex2.png"
import Rolex3 from "./Rolex3.png"
import Rolex4 from "./Rolex4.png"

const fallbackWatchSvg = (() => {
  const svg = `
    <svg xmlns="http://www.w3.org/2000/svg" width="900" height="600" viewBox="0 0 900 600">
      <defs>
        <radialGradient id="g" cx="50%" cy="40%" r="70%">
          <stop offset="0%" stop-color="#ffffff" stop-opacity="0.25"/>
          <stop offset="55%" stop-color="#ffffff" stop-opacity="0.08"/>
          <stop offset="100%" stop-color="#ffffff" stop-opacity="0"/>
        </radialGradient>
        <linearGradient id="m" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#d4af37" stop-opacity="0.95"/>
          <stop offset="100%" stop-color="#7a5a00" stop-opacity="0.95"/>
        </linearGradient>
      </defs>
      <rect width="900" height="600" fill="none"/>
      <g transform="translate(450 300)">
        <circle r="190" fill="url(#g)"/>
        <rect x="-70" y="-260" width="140" height="120" rx="32" fill="#111" stroke="url(#m)" stroke-width="6"/>
        <rect x="-70" y="140" width="140" height="120" rx="32" fill="#111" stroke="url(#m)" stroke-width="6"/>
        <circle r="155" fill="#0b0b0b" stroke="url(#m)" stroke-width="10"/>
        <circle r="115" fill="#0f0f0f" stroke="#2a2a2a" stroke-width="2"/>
        <g stroke="#d4af37" stroke-width="8" stroke-linecap="round">
          <line x1="0" y1="0" x2="0" y2="-80"/>
          <line x1="0" y1="0" x2="50" y2="10" stroke="#e8e0c0" stroke-width="6"/>
        </g>
        <circle r="6" fill="#e8e0c0"/>
      </g>
    </svg>`;
  return "data:image/svg+xml;charset=utf-8," + encodeURIComponent(svg);
})();

const products = [
  {
    id: 1,
    name: "submariner",
    sub: "Oystersteel",
    desc: "A diving icon with a timeless black dial and robust Oyster case.",
    image: Rolex1,
    accent: "#B5B5B5",
  },
  {
    id: 2,
    name: "submariner",
    sub: "Date Yellow Rolesor",
    desc: "A racing legend with chronograph pedigree and unmistakable presence.",
    image: Rolex2,
    accent: "#a7d1f9",
  },
  {
    id: 3,
    name: "submariner",
    sub: "Date Yellow Gold",
    desc: "The archetype of elegance—refined details with everyday versatility.",
    image: Rolex3,
    accent: "#FFF2D7",
  },
  {
    id: 4,
    name: "submariner",
    sub: "Oystersteel Green Cerachrom",
    desc: "Built for crossing time zones—an enduring companion.",
    image: Rolex4,
    accent: "#9DFFBA",
  },
];

function clampIndex(i, len) {
  return (i + len) % len;
}

const RolexSlider = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);

  const slideRefs = useRef([]);
  const textRefs = useRef([]);
  const imageRefs = useRef([]);
  const cardRefs = useRef([]);

  const prefersReducedMotion = useMemo(() => {
    if (typeof window === "undefined" || !window.matchMedia) return false;
    return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  }, []);

  useLayoutEffect(() => {
    slideRefs.current.forEach((slide, idx) => {
      if (!slide) return;
      if (idx === 0) {
        gsap.set(slide, { autoAlpha: 1, xPercent: 0, zIndex: 10 });
      } else {
        gsap.set(slide, { autoAlpha: 0, xPercent: 100, zIndex: 0 });
      }
    });

    const firstText = textRefs.current[0];
    const firstImg = imageRefs.current[0];
    const firstCard = cardRefs.current[0];

    if (!prefersReducedMotion) {
      gsap.fromTo(
        firstText,
        { opacity: 0, scale: 0.98 },
        { opacity: 1, scale: 1, duration: 0.9, ease: "power2.out" }
      );
      gsap.fromTo(
        firstImg,
        { y: 16, opacity: 0, scale: 0.98 },
        {
          y: 0,
          opacity: 1,
          scale: 1,
          duration: 1.1,
          ease: "power3.out",
          delay: 0.05,
        }
      );
      gsap.fromTo(
        firstCard,
        { y: 14, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.9, ease: "power3.out", delay: 0.15 }
      );
    }
  }, [prefersReducedMotion]);

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === "ArrowRight") handleNext();
      if (e.key === "ArrowLeft") handlePrev();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [currentIndex, isAnimating]);

  const goToSlide = (nextIndex, direction) => {
    if (isAnimating) return;
    if (nextIndex === currentIndex) return;

    const currentSlide = slideRefs.current[currentIndex];
    const nextSlide = slideRefs.current[nextIndex];
    if (!currentSlide || !nextSlide) return;

    setIsAnimating(true);

    const currentText = textRefs.current[currentIndex];
    const nextText = textRefs.current[nextIndex];
    const currentImage = imageRefs.current[currentIndex];
    const nextImage = imageRefs.current[nextIndex];
    const currentCard = cardRefs.current[currentIndex];
    const nextCard = cardRefs.current[nextIndex];

    const xOut = direction === "next" ? -100 : 100;
    const xInStart = direction === "next" ? 100 : -100;

    gsap.set(nextSlide, { xPercent: xInStart, autoAlpha: 1, zIndex: 20 });
    gsap.set(currentSlide, { zIndex: 10 });
    gsap.set([nextText, nextImage, nextCard].filter(Boolean), {
      clearProps: "transform",
    });

    const duration = prefersReducedMotion ? 0.01 : 1.05;
    const ease = "power3.inOut";

    const tl = gsap.timeline({
      defaults: { ease },
      onComplete: () => {
        gsap.set(currentSlide, { autoAlpha: 0, zIndex: 0 });
        gsap.set([currentImage, currentText, currentCard].filter(Boolean), {
          clearProps: "transform",
        });
        setCurrentIndex(nextIndex);
        setIsAnimating(false);
      },
    });

    tl.to(currentSlide, { xPercent: xOut, duration }, 0);
    tl.to(nextSlide, { xPercent: 0, duration }, 0);

    if (currentText)
      tl.to(
        currentText,
        {
          xPercent: direction === "next" ? -8 : 8,
          opacity: 0.12,
          duration: duration * 0.95,
        },
        0
      );
    if (nextText)
      tl.fromTo(
        nextText,
        { xPercent: direction === "next" ? 12 : -12, opacity: 0 },
        {
          xPercent: 0,
          opacity: 0.22,
          duration: duration * 0.95,
          ease: "power2.out",
        },
        prefersReducedMotion ? 0 : 0.1
      );

    if (currentImage)
      tl.to(
        currentImage,
        {
          xPercent: direction === "next" ? -22 : 22,
          rotate: direction === "next" ? -1.2 : 1.2,
          duration,
        },
        0
      );
    if (nextImage)
      tl.fromTo(
        nextImage,
        {
          xPercent: direction === "next" ? 26 : -26,
          rotate: direction === "next" ? 1.2 : -1.2,
          opacity: 0,
          scale: 0.92,
        },
        {
          xPercent: 0,
          rotate: 0,
          opacity: 1,
          scale: 1,
          duration: duration * 1.05,
          ease: "power3.out",
        },
        prefersReducedMotion ? 0 : 0.12
      );

    if (currentCard)
      tl.to(
        currentCard,
        {
          y: 10,
          opacity: 0,
          duration: duration * 0.6,
          ease: "power2.inOut",
        },
        0
      );
    if (nextCard)
      tl.fromTo(
        nextCard,
        { y: 14, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: duration * 0.75,
          ease: "power3.out",
        },
        prefersReducedMotion ? 0 : 0.22
      );
  };

  const handleNext = () => {
    if (isAnimating) return;
    goToSlide(clampIndex(currentIndex + 1, products.length), "next");
  };

  const handlePrev = () => {
    if (isAnimating) return;
    goToSlide(clampIndex(currentIndex - 1, products.length), "prev");
  };

  return (
    <div className="slider-container">
      <div className="vignette" />

      {/* Header */}
      <header className="header">
        <div className="header-inner">
          <div className="header-left">
            <div
              className="accent-dot"
              style={{
                backgroundColor: products[currentIndex].accent,
                boxShadow: `0 0 24px ${products[currentIndex].accent}`,
              }}
            />
            <span className="header-title">ROLEX COLLECTION</span>
          </div>
          <span className="header-hint">Use arrow keys or buttons</span>
        </div>
      </header>

      {/* Slides */}
      <div className="slides-wrapper">
        {products.map((product, index) => (
          <div
            key={product.id}
            ref={(el) => (slideRefs.current[index] = el)}
            className="slide"
            style={{
              background:
                `radial-gradient(1200px 600px at 50% 42%, ${product.accent}22, rgba(0,0,0,0) 55%),` +
                `radial-gradient(900px 420px at 50% 55%, rgba(255,255,255,0.06), rgba(0,0,0,0) 58%),` +
                `linear-gradient(180deg, rgba(255,255,255,0.02) 0%, rgba(0,0,0,0) 40%, rgba(0,0,0,0.65) 100%)`,
            }}
          >
            {/* Background Text */}
            <div
              ref={(el) => (textRefs.current[index] = el)}
              className="background-text-wrapper"
            >
              <h1 className="background-text">{product.name}</h1>
            </div>

            {/* Foreground Content */}
            <div className="foreground-content">
              <div className="image-container">
                <img
                  ref={(el) => (imageRefs.current[index] = el)}
                  src={product.image}
                  alt={`Rolex ${product.name}`}
                  onError={(e) => {
                    e.currentTarget.src = fallbackWatchSvg;
                  }}
                  className="product-image"
                  style={{
                    filter: `drop-shadow(0 40px 45px rgba(0,0,0,0.65)) drop-shadow(0 0 40px ${product.accent}22)`,
                  }}
                />
              </div>

              {/* Info Card */}
              <div
                ref={(el) => (cardRefs.current[index] = el)}
                className="info-card"
              >
                <span className="card-brand">Rolex</span>
                <h2 className="card-title">{product.sub}</h2>
                <p className="card-desc">{product.desc}</p>
                <div className="card-buttons">
                  <button
                    className="btn-explore"
                    style={{ backgroundColor: product.accent }}
                  >
                    EXPLORE
                  </button>
                  <button className="btn-details">DETAILS</button>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Navigation Arrows */}
      <button
        onClick={handlePrev}
        aria-label="Previous"
        className="nav-btn nav-btn-left"
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          fill="none"
          viewBox="0 0 24 24"
          strokeWidth={2}
          stroke="currentColor"
          className="nav-icon"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M15.75 19.5L8.25 12l7.5-7.5"
          />
        </svg>
      </button>

      <button
        onClick={handleNext}
        aria-label="Next"
        className="nav-btn nav-btn-right"
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          fill="none"
          viewBox="0 0 24 24"
          strokeWidth={2}
          stroke="currentColor"
          className="nav-icon"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M8.25 4.5l7.5 7.5-7.5 7.5"
          />
        </svg>
      </button>

      {/* Indicators */}
      <div className="indicators">
        {products.map((p, idx) => (
          <div
            key={p.id}
            className={`indicator ${idx === currentIndex ? "active" : ""}`}
            style={{
              backgroundColor:
                idx === currentIndex ? p.accent : "rgba(255,255,255,0.22)",
              boxShadow:
                idx === currentIndex ? `0 0 18px ${p.accent}66` : "none",
            }}
          />
        ))}
      </div>
    </div>
  );
};

export default RolexSlider;