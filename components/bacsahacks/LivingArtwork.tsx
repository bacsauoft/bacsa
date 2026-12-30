"use client"

import { useEffect, useRef, useState } from "react"
import styles from "./LivingArtwork.module.css"

export default function LivingArtwork() {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const pointer = useRef({ x: 0, y: 0, active: false })
  const phase = useRef(0)
  const position = useRef({ x: 0, y: 0, strength: 0 })
  const [paused, setPaused] = useState(true)

  useEffect(() => {
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)")
    setPaused(preference.matches)
    const updatePreference = () => setPaused(preference.matches)
    preference.addEventListener("change", updatePreference)
    return () => preference.removeEventListener("change", updatePreference)
  }, [])

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const context = canvas.getContext("2d")
    if (!context) return

    let frame = 0
    let width = 0
    let height = 0
    let visible = true
    let time = phase.current
    let lastDraw = 0

    function draw() {
      if (!context) return
      context.clearRect(0, 0, width, height)
      const size = Math.min(width, height)
      context.save()
      context.translate(width / 2, height / 2)
      context.rotate(-0.2)

      // Match the pointer to the rotated drawing's coordinates.
      const pointerX = position.current.x * size / 2
      const pointerY = position.current.y * size / 2
      const localPointerX = pointerX * Math.cos(0.2) - pointerY * Math.sin(0.2)
      const localPointerY = pointerX * Math.sin(0.2) + pointerY * Math.cos(0.2)
      const pointerAngle = Math.atan2(localPointerY, localPointerX)
      const strength = position.current.strength
      const reachSquared = (size * 0.36) ** 2

      // Uneven, nested contours behave like a slowly changing piece of coral.
      for (let layer = 0; layer < 49; layer++) {
        const fraction = layer / 48
        const radius = size * (0.055 + fraction * 0.35)
        context.beginPath()
        for (let step = 0; step <= 180; step++) {
          const angle = (step / 180) * Math.PI * 2
          const fold =
            1 +
            0.23 * Math.sin(3 * angle + fraction * 3.5 + time * 0.5) +
            0.09 * Math.cos(5 * angle - fraction * 2 - time * 0.35) +
            0.035 * Math.sin(11 * angle + fraction * 4 + time * 0.45) +
            strength * 0.18 * Math.sin(4 * angle - pointerAngle * 2 + fraction * 4)
          const r = radius * fold
          const twist = angle + 0.13 * Math.sin(fraction * 4 + time * 0.2) +
            strength * 0.28 * Math.sin(angle - pointerAngle + fraction * 3)
          const baseX = Math.cos(twist) * r * 1.03
          const baseY = Math.sin(twist) * r * 0.95
          const dx = localPointerX - baseX
          const dy = localPointerY - baseY
          const influence = Math.exp(-(dx * dx + dy * dy) / reachSquared) * strength

          // Pull nearby contours toward the cursor and curl adjacent folds around it.
          const x = baseX + dx * influence * 0.72 - dy * influence * 0.24
          const y = baseY + dy * influence * 0.72 + dx * influence * 0.24
          if (step === 0) context.moveTo(x, y)
          else context.lineTo(x, y)
        }
        context.closePath()
        context.strokeStyle = layer % 8 === 0 ? "#f18b60" : "#dbdfad"
        context.globalAlpha = 0.45 + Math.sin(fraction * Math.PI) * 0.5
        context.lineWidth = layer % 8 === 0 ? 1.4 : 0.85
        context.stroke()
      }
      context.restore()
    }

    function resize() {
      if (!canvas || !context) return
      const bounds = canvas.getBoundingClientRect()
      width = bounds.width
      height = bounds.height
      const scale = Math.min(window.devicePixelRatio || 1, 2)
      canvas.width = Math.round(width * scale)
      canvas.height = Math.round(height * scale)
      context.setTransform(scale, 0, 0, scale, 0, 0)
      draw()
    }

    function tick(timestamp: number) {
      if (timestamp - lastDraw >= 32) {
        const elapsed = lastDraw ? Math.min(timestamp - lastDraw, 80) / 1000 : 0
        lastDraw = timestamp
        if (visible && !document.hidden) {
          time += elapsed
          phase.current = time
          const easing = 1 - Math.exp(-elapsed * 9)
          position.current.x += (pointer.current.x - position.current.x) * easing
          position.current.y += (pointer.current.y - position.current.y) * easing
          position.current.strength += ((pointer.current.active ? 1 : 0) - position.current.strength) * easing
          draw()
        }
      }
      frame = requestAnimationFrame(tick)
    }

    const resizeObserver = new ResizeObserver(resize)
    const visibilityObserver = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting
    })
    resizeObserver.observe(canvas)
    visibilityObserver.observe(canvas)
    resize()
    if (!paused) frame = requestAnimationFrame(tick)

    return () => {
      cancelAnimationFrame(frame)
      resizeObserver.disconnect()
      visibilityObserver.disconnect()
    }
  }, [paused])

  return (
    <figure className={styles.artwork}>
      <div className={styles.drawing}>
        <canvas
          ref={canvasRef}
          className={styles.canvas}
          aria-hidden="true"
          onPointerMove={(event) => {
            const bounds = event.currentTarget.getBoundingClientRect()
            pointer.current = {
              x: ((event.clientX - bounds.left) / bounds.width - 0.5) * 2,
              y: ((event.clientY - bounds.top) / bounds.height - 0.5) * 2,
              active: true,
            }
          }}
          onPointerLeave={() => { pointer.current.active = false }}
          onPointerCancel={() => { pointer.current.active = false }}
          onPointerUp={(event) => { if (event.pointerType === "touch") pointer.current.active = false }}
        />
        <span className={styles.annotation} aria-hidden="true">a little<br /><em>out of control.</em></span>
        <span className={styles.stamp} aria-hidden="true">BIOLOGY<br />AFTER HOURS</span>
      </div>
      <figcaption className={styles.caption}>
        <button type="button" onClick={() => setPaused(!paused)} aria-pressed={!paused} aria-label={paused ? "Play artwork animation" : "Pause artwork animation"}>
          {paused ? "Play motion" : "Pause motion"}
        </button>
      </figcaption>
    </figure>
  )
}
