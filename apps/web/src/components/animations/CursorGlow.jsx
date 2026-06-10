import { useEffect, useRef } from 'react'

export default function CursorGlow() {
  const dotRef = useRef(null)
  const glowRef = useRef(null)

  useEffect(() => {
    const dot = dotRef.current
    const glow = glowRef.current
    if (!dot || !glow) return

    let mx = 0, my = 0, tx = 0, ty = 0

    const onMove = (e) => {
      mx = e.clientX; my = e.clientY
      dot.style.transform = `translate(${mx - 6}px, ${my - 6}px)`
    }

    const tick = () => {
      tx += (mx - tx) * 0.09
      ty += (my - ty) * 0.09
      glow.style.transform = `translate(${tx - 200}px, ${ty - 200}px)`
      requestAnimationFrame(tick)
    }

    window.addEventListener('mousemove', onMove)
    tick()
    return () => window.removeEventListener('mousemove', onMove)
  }, [])

  return (
    <>
      <div ref={dotRef} className="fixed top-0 left-0 w-3 h-3 rounded-full pointer-events-none z-[9999] mix-blend-difference"
        style={{ background: 'rgba(0,212,255,0.9)', transition: 'transform 0.04s ease' }} />
      <div ref={glowRef} className="fixed top-0 left-0 w-[400px] h-[400px] rounded-full pointer-events-none z-[9998]"
        style={{ background: 'radial-gradient(circle, rgba(0,212,255,0.035) 0%, transparent 70%)', transition: 'transform 0.8s ease' }} />
    </>
  )
}
