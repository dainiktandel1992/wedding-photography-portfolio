export default function About() {
  return (
    <section className="about section-pad" id="about">
      <div className="about-image">
        <img src="https://images.unsplash.com/photo-1452587925148-ce544e77e70d?auto=format&fit=crop&w=1000&q=85" alt="Photographer holding a camera" loading="lazy" />
        <span>THE PEOPLE BEHIND THE LENS</span>
      </div>
      <div className="about-copy">
        <p className="eyebrow">A LITTLE ABOUT US</p>
        <h2>We don't just take pictures. <em>We keep feelings.</em></h2>
        <p>Every celebration has its own rhythm: the happy chaos, the quiet glances, the laughter that fills a room. We document it all with care, curiosity and an eye for the in-between moments.</p>
        <p>From intimate gatherings to grand celebrations, our approach is personal, thoughtful and always focused on your story.</p>
        <a className="text-link" href="#contact">Get to know us <span>↗</span></a>
      </div>
    </section>
  )
}
