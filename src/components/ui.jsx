import { motion, useInView, animate } from 'framer-motion'
import { useEffect, useRef, useState } from 'react'

export function Reveal({ children, delay = 0, className = '', y = 28 }) {
  return (
    <motion.div className={className} initial={{ opacity: 0, y }} whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }} transition={{ duration: 0.8, delay, ease: [0.22, 1, 0.36, 1] }}>
      {children}
    </motion.div>
  )
}

export function Eyebrow({ children, dark }) {
  return (
    <p className={`mb-5 inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.22em] ${dark ? 'text-zinc-400' : 'text-zinc-500'}`}>
      <i className="h-1.5 w-1.5 rounded-full bg-neon shadow-[0_0_10px_#39ff88]" />{children}
    </p>
  )
}

/** tone="dark" renders a rounded cinematic scene; tone="light" sits on the paper background. */
export function Section({ id, eyebrow, title, children, tone = 'light', className = '' }) {
  const dark = tone === 'dark'
  return (
    <section id={id} className={`relative ${dark ? 'mx-2 my-2 overflow-hidden rounded-[2rem] bg-ink text-white sm:mx-4' : 'text-ink'}`}>
      {dark && <div className="dots pointer-events-none absolute inset-0 opacity-50 [mask-image:radial-gradient(ellipse_at_top,#000,transparent_70%)]" />}
      <div className={`relative mx-auto max-w-7xl px-5 py-24 sm:px-8 md:py-36 ${className}`}>
        {(eyebrow || title) && (
          <Reveal className="mb-16 max-w-4xl">
            {eyebrow && <Eyebrow dark={dark}>{eyebrow}</Eyebrow>}
            {title && <h2 className="display text-[clamp(2.5rem,7vw,6rem)] leading-[0.98]">{title}</h2>}
          </Reveal>
        )}
        {children}
      </div>
    </section>
  )
}

/** Link-or-disabled button: never renders a dead "#" link. */
export function Button({ href, onClick, variant = 'primary', icon, children, disabled, disabledLabel, download, type = 'button', className = '', ...rest }) {
  const base = 'group inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-medium transition-all duration-300 active:scale-[0.97]'
  const styles = {
    primary: 'bg-neon text-black hover:shadow-[0_0_32px_rgba(57,255,136,0.45)] hover:-translate-y-0.5',
    white: 'bg-white text-black hover:-translate-y-0.5',
    ghost: 'border border-white/20 text-white hover:border-neon/60 hover:bg-white/5 hover:-translate-y-0.5',
    ghostLight: 'border border-black/20 text-ink hover:border-black hover:-translate-y-0.5',
  }[variant]
  const off = 'cursor-not-allowed border border-dashed border-zinc-500/50 text-zinc-500'
  if (disabled || (!href && !onClick && type !== 'submit')) {
    return <span role="link" aria-disabled="true" title={disabledLabel} className={`${base} ${off} ${className}`}>{icon}{disabledLabel || children}</span>
  }
  const content = <>{icon}{children}</>
  if (href) {
    const external = /^https?:/.test(href)
    return (
      <a href={href} download={download} {...(external && !download ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
        className={`${base} ${styles} ${className}`} {...rest}>{content}</a>
    )
  }
  return <button type={type} onClick={onClick} disabled={disabled} className={`${base} ${styles} ${className}`} {...rest}>{content}</button>
}

export function Counter({ to, suffix = '' }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true })
  const [n, setN] = useState(0)
  useEffect(() => {
    if (!inView) return
    const c = animate(0, to, { duration: 1.8, ease: 'easeOut', onUpdate: (v) => setN(Math.round(v)) })
    return () => c.stop()
  }, [inView, to])
  return <span ref={ref}>{n}{suffix}</span>
}
