import { motion, type Variants } from 'motion/react'
import type { ReactNode, ImgHTMLAttributes } from 'react'
import dims from '../image-dims.json'

export const sizes = dims as unknown as Record<string, [number, number]>

type ImgProps = Omit<ImgHTMLAttributes<HTMLImageElement>, 'src'> & { name: string; alt: string; priority?: boolean }

/** Responsive WebP image from /public/img with intrinsic size to avoid layout shift. */
export function Img({ name, alt, priority, sizes: sizeHint = '(min-width: 1024px) 50vw, 100vw', ...rest }: ImgProps) {
  const [w, h] = sizes[name] ?? [1200, 800]
  const hasSmall = w > 900
  return (
    <img
      src={`/img/${name}.webp`}
      srcSet={hasSmall ? `/img/${name}-sm.webp 800w, /img/${name}.webp ${w}w` : undefined}
      sizes={hasSmall ? sizeHint : undefined}
      width={w}
      height={h}
      alt={alt}
      loading={priority ? 'eager' : 'lazy'}
      fetchPriority={priority ? 'high' : undefined}
      decoding="async"
      {...rest}
    />
  )
}

export const ease = [0.22, 1, 0.36, 1] as const

export const fadeUp: Variants = {
  hidden: { opacity: 0, y: 32 },
  show: { opacity: 1, y: 0, transition: { duration: 0.8, ease } },
}

export const stagger = (gap = 0.08, delay = 0): Variants => ({
  hidden: {},
  show: { transition: { staggerChildren: gap, delayChildren: delay } },
})

/** Fades and lifts its children into view once, when scrolled to. */
export function Reveal({ children, className, delay = 0, as = 'div', y = 32 }: { children: ReactNode; className?: string; delay?: number; as?: 'div' | 'li' | 'section' | 'article' | 'header'; y?: number }) {
  const Tag = motion[as]
  return (
    <Tag
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '0px 0px -12% 0px' }}
      transition={{ duration: 0.8, ease, delay }}
    >
      {children}
    </Tag>
  )
}

/** Image that is revealed by an unmasking clip-path as it enters the viewport. */
export function ImageReveal({ children, className, delay = 0 }: { children: ReactNode; className?: string; delay?: number }) {
  return (
    <motion.div
      className={className}
      initial={{ clipPath: 'inset(12% 12% 12% 12% round 28px)', opacity: 0.4 }}
      whileInView={{ clipPath: 'inset(0% 0% 0% 0% round 28px)', opacity: 1 }}
      viewport={{ once: true, margin: '0px 0px -10% 0px' }}
      transition={{ duration: 1.2, ease, delay }}
    >
      {children}
    </motion.div>
  )
}

export function SectionHead({ eyebrow, title, intro, light, split, id }: { eyebrow: string; title: ReactNode; intro?: ReactNode; light?: boolean; split?: boolean; id?: string }) {
  return (
    <motion.header
      className={'section-head' + (split ? ' split' : '')}
      variants={stagger(0.1)}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, margin: '0px 0px -10% 0px' }}
    >
      <div>
        <motion.span variants={fadeUp} className={'eyebrow' + (light ? ' light' : '')}>{eyebrow}</motion.span>
        <motion.h2 variants={fadeUp} id={id} className="h2" style={{ marginTop: 20 }}>{title}</motion.h2>
      </div>
      {intro && <motion.p variants={fadeUp} className="lead" style={{ margin: 0 }}>{intro}</motion.p>}
    </motion.header>
  )
}

/* Brand marks that Lucide does not ship. */
export const FacebookIcon = (p: { className?: string }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...p}><path d="M13.5 21v-7.5h2.6l.4-3H13.5V8.6c0-.9.3-1.5 1.5-1.5h1.6V4.4c-.3 0-1.2-.1-2.3-.1-2.3 0-3.9 1.4-3.9 4v2.2H7.8v3h2.6V21h3.1z" /></svg>
)
export const WhatsAppIcon = (p: { className?: string }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...p}><path d="M12 2.2a9.7 9.7 0 0 0-8.4 14.6L2.2 21.8l5.1-1.3A9.7 9.7 0 1 0 12 2.2zm0 17.7c-1.5 0-2.9-.4-4.1-1.1l-.3-.2-3 .8.8-2.9-.2-.3A8 8 0 1 1 12 19.9zm4.4-6c-.2-.1-1.4-.7-1.7-.8-.2-.1-.4-.1-.5.1l-.8.9c-.1.2-.3.2-.5.1a6.6 6.6 0 0 1-3.3-2.9c-.2-.4.2-.4.7-1.3.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.5-.4h-.5c-.2 0-.4.1-.6.3-.2.2-.8.8-.8 2s.8 2.3 1 2.5c.1.2 1.6 2.5 4 3.5 1.5.6 2 .7 2.8.6.4-.1 1.4-.6 1.6-1.1.2-.5.2-1 .1-1.1l-.2-.2z" /></svg>
)
