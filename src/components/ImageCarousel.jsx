import { useEffect, useState } from 'react';

function ImageCarousel({ slides, label }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const activeSlide = slides[activeIndex];

  useEffect(() => {
    if (paused || slides.length < 2 || (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false)) return undefined;
    const timer = window.setInterval(
      () => setActiveIndex((index) => (index + 1) % slides.length),
      6500,
    );
    return () => window.clearInterval(timer);
  }, [paused, slides.length]);

  const move = (offset) => {
    setActiveIndex((index) => (index + offset + slides.length) % slides.length);
  };

  return (
    <section
      className="image-carousel"
      aria-label={label}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) setPaused(false);
      }}
    >
      <a className="carousel-image-link" href={activeSlide.href} aria-label={`View ${activeSlide.title}: ${activeSlide.description}`}>
        <img key={activeSlide.image} src={activeSlide.image} alt={activeSlide.alt} />
      </a>
      <div className="carousel-shade" />
      <div className="carousel-copy" key={`${activeSlide.title}-${activeIndex}`}>
        <span className="hero-kicker"><span aria-hidden="true">✦</span> {activeSlide.eyebrow}</span>
        <h2>{activeSlide.title}</h2>
        <p>{activeSlide.description}</p>
        <a className="hero-button" href={activeSlide.href}>{activeSlide.action || 'Explore this story'} <span aria-hidden="true">↗</span></a>
      </div>
      <span className="carousel-location">{activeSlide.location}</span>
      {activeSlide.imageCredit && (
        <a className="carousel-photo-credit" href={activeSlide.imageCreditUrl} target="_blank" rel="noreferrer">
          Photo: {activeSlide.imageCredit}
        </a>
      )}
      <div className="carousel-controls">
        <button type="button" className="carousel-arrow" aria-label="Previous image" onClick={() => move(-1)}>‹</button>
        <div className="carousel-dots" aria-label="Choose a featured image">
          {slides.map((slide, index) => (
            <button
              type="button"
              key={slide.title}
              className={`carousel-dot${index === activeIndex ? ' is-active' : ''}`}
              aria-label={`Show image ${index + 1}: ${slide.title}`}
              aria-pressed={index === activeIndex}
              onClick={() => setActiveIndex(index)}
            />
          ))}
        </div>
        <span className="carousel-count">{String(activeIndex + 1).padStart(2, '0')} / {String(slides.length).padStart(2, '0')}</span>
        <button type="button" className="carousel-arrow" aria-label="Next image" onClick={() => move(1)}>›</button>
      </div>
    </section>
  );
}

export default ImageCarousel;
