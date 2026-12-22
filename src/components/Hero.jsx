import { ArrowDown, ArrowUpRight } from 'lucide-react'

export default function Hero() {
  return (
    <section className="hero" id="home">
      <div className="hero-copy">
        <p className="eyebrow"><span /> WEDDING · PEOPLE · CELEBRATIONS</p>
        <h1>For the moments<br />that <em>become</em><br />your memories.</h1>
        <p className="hero-description">Honest photographs. Beautiful stories. The feeling of being there, all over again.</p>
        <a className="text-link" href="#portfolio">Explore our stories <ArrowUpRight size={17} /></a>
      </div>
      <div className="hero-visual">
        <img src="https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=1600&q=90" alt="Bride and groom sharing a wedding moment" />
        <div className="hero-image-note"><span>01 / 08</span><span>THE ART OF REMEMBERING</span></div>
      </div>
      <a className="scroll-note" href="#portfolio"><ArrowDown size={15} /> SCROLL TO DISCOVER</a>
      <div className="hero-side-label">BASED IN INDIA · AVAILABLE WORLDWIDE</div>
    </section>
  )
}
