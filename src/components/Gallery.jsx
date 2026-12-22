import { useEffect, useState } from 'react'
import { ArrowUpRight, X, ChevronLeft, ChevronRight } from 'lucide-react'

export default function Gallery({ items = [] }) {
  const [selectedIndex, setSelectedIndex] = useState(null)
  const selected = selectedIndex === null ? null : items[selectedIndex]
  const move = direction => setSelectedIndex(index => (index + direction + items.length) % items.length)
  useEffect(() => {
    if (selectedIndex === null) return
    const onKey = event => { if (event.key === 'Escape') setSelectedIndex(null); if (event.key === 'ArrowRight') move(1); if (event.key === 'ArrowLeft') move(-1) }
    window.addEventListener('keydown', onKey); document.body.style.overflow = 'hidden'
    return () => { window.removeEventListener('keydown', onKey); document.body.style.overflow = '' }
  }, [selectedIndex, items.length])
  return <>
    <div className="gallery-grid">
      {items.map((item, index) => <button type="button" onClick={() => setSelectedIndex(index)} className={`gallery-card ${item.size || ''}`} key={item.id} style={{'--delay': `${index * 65}ms`}} aria-label={`Open ${item.title}`}>
        <img src={item.image} alt={item.title} loading="lazy" />
        <span className="gallery-overlay"><span><small>{item.category} · {item.place}</small><strong>{item.title}</strong></span><ArrowUpRight /></span>
      </button>)}
    </div>
    {selected && <div className="lightbox" role="dialog" aria-modal="true" aria-label={selected.title} onClick={() => setSelectedIndex(null)}>
      <button className="lightbox-close" aria-label="Close image" onClick={() => setSelectedIndex(null)}><X /></button>
      <button className="lightbox-arrow left" aria-label="Previous image" onClick={e => {e.stopPropagation();move(-1)}}><ChevronLeft /></button>
      <img src={selected.image} alt={selected.title} onClick={e => e.stopPropagation()} />
      <button className="lightbox-arrow right" aria-label="Next image" onClick={e => {e.stopPropagation();move(1)}}><ChevronRight /></button>
      <p>{selected.title} <span>— {selected.category}, {selected.place}</span></p><small className="lightbox-count">{String(selectedIndex+1).padStart(2,'0')} / {String(items.length).padStart(2,'0')}</small>
    </div>}
  </>
}
