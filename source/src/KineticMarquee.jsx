import { useLayoutEffect, useRef } from 'react'
import { motion, useScroll, useSpring, useTransform, useMotionValue, useReducedMotion } from 'framer-motion'

const COPIES = 15 // repeats per row; the middle one is the lit word
const LIT = Math.floor(COPIES / 2)
// How far (as a share of the row's width) each lit word starts from the centre. Alternating signs
// make neighbouring rows travel in opposite directions as they settle.
const OFFSETS = [0.32, -0.26, 0.2, -0.38, 0.28, -0.18, 0.4, -0.3]
const SETTLE_AT = 1 // rows are fully aligned when the section's centre reaches the screen's centre

const clamp01 = (v) => Math.min(1, Math.max(0, v))
const easeOut = (t) => t * t * (3 - 2 * t) // smoothstep: gentle start and finish

/**
 * Scroll-linked kinetic typography marquee.
 * Each row repeats one skill in dim slate with a single lit copy. Scrolling down eases every row
 * sideways (neighbours in opposite directions) until the lit words line up in one centred column.
 * The section scrolls like the rest of the page (nothing is pinned); progress runs from the moment it
 * enters the screen until its centre reaches the screen's centre, smoothed with a soft spring.
 */
export default function KineticMarquee({ rows, selected, onSelect }) {
  const ref = useRef(null)
  const reduce = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'center center'] })
  const smooth = useSpring(scrollYProgress, { stiffness: 55, damping: 20, mass: 0.6, restDelta: 0.0005 })
  const settle = useTransform(smooth, (p) => (reduce ? 1 : easeOut(clamp01(p / SETTLE_AT))))
  const hintBefore = useTransform(settle, [0, 0.6, 0.85], [1, 1, 0])
  const hintAfter = useTransform(settle, [0.85, 1], [0, 1])

  return (
    <div ref={ref} className="relative">
      <div className="flex flex-col justify-center overflow-hidden py-14 md:py-20">
        <div className="flex flex-col gap-[1.6vh]">
          {rows.map((row, i) => (
            <Row key={row.name} row={row} offset={OFFSETS[i % OFFSETS.length]} settle={settle} selected={selected} onSelect={onSelect} />
          ))}
        </div>
        <div className="pointer-events-none relative mt-6 h-6 text-center text-[15px] text-muted">
          <motion.p style={{ opacity: hintBefore }} className="absolute inset-x-0">
            Keep scrolling to line the skills up
          </motion.p>
          <motion.p style={{ opacity: hintAfter }} className="absolute inset-x-0">
            Pick a lit skill to see where I used it
          </motion.p>
        </div>
      </div>
    </div>
  )
}

function Row({ row, offset, settle, selected, onSelect }) {
  const wrapRef = useRef(null)
  const litRef = useRef(null)
  const aligned = useMotionValue(0) // x that centres the lit word
  const shift = useMotionValue(0) // starting distance from that position, in px

  useLayoutEffect(() => {
    const measure = () => {
      const wrap = wrapRef.current
      const lit = litRef.current
      if (!wrap || !lit) return
      const w = wrap.clientWidth
      aligned.set(w / 2 - (lit.offsetLeft + lit.offsetWidth / 2))
      shift.set(offset * w)
    }
    measure()
    const ro = new ResizeObserver(measure)
    ro.observe(wrapRef.current)
    document.fonts?.ready.then(measure)
    return () => ro.disconnect()
  }, [aligned, shift, offset])

  const x = useTransform([settle, aligned, shift], ([s, a, sh]) => a + sh * (1 - s))
  const active = selected === row.name

  return (
    <div ref={wrapRef} className="overflow-hidden">
      <motion.div
        style={{ x }}
        className="relative flex w-max items-center whitespace-nowrap text-[clamp(34px,min(9vh,11vw),124px)] font-extrabold uppercase leading-[1.05] tracking-[-0.01em] will-change-transform"
      >
        {Array.from({ length: COPIES }, (_, c) => (
          <span key={c} className="flex items-center">
            {c === LIT ? (
              <button
                ref={litRef}
                type="button"
                onClick={() => onSelect(active ? null : row.name)}
                aria-pressed={active}
                aria-label={`${row.name}: show where I used it`}
                className="relative cursor-pointer uppercase transition-transform duration-300 hover:scale-[1.03]"
                style={{ color: row.color }}
              >
                {row.label}
                <span
                  aria-hidden
                  className={`absolute inset-x-0 -bottom-[0.06em] h-[0.06em] rounded-full transition-opacity duration-300 ${active ? 'opacity-100' : 'opacity-0'}`}
                  style={{ background: row.color }}
                />
              </button>
            ) : (
              <span aria-hidden className="text-ghost">
                {row.label}
              </span>
            )}
            <span aria-hidden className="mx-[0.32em] inline-block size-[0.16em] rounded-full bg-ghost" />
          </span>
        ))}
      </motion.div>
    </div>
  )
}
