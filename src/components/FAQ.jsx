import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Plus } from 'lucide-react'
import { faqs } from '../config/portfolio'
import { Reveal, Section } from './ui'

export default function FAQ() {
  const [open, setOpen] = useState(0)
  return (
    <Section id="faq" eyebrow="FAQ" title="Most Asked Questions.">
      <p className="-mt-8 mb-8 font-mono text-xs uppercase tracking-widest text-zinc-500">Showing {faqs.length} out of {faqs.length} items</p>
      <Reveal className="max-w-4xl border-t border-black/15">
        {faqs.map((f, i) => (
          <div key={f.q} className="border-b border-black/15">
            <h3>
              <button id={`faq-b-${i}`} aria-expanded={open === i} aria-controls={`faq-p-${i}`} onClick={() => setOpen(open === i ? -1 : i)}
                className="display flex w-full items-center justify-between gap-4 py-6 text-left text-2xl !font-normal transition-colors hover:text-emerald-700 sm:text-3xl">
                {f.q}
                <motion.span animate={{ rotate: open === i ? 45 : 0 }} className="grid h-10 w-10 shrink-0 place-items-center rounded-full border border-black/20"><Plus size={16} /></motion.span>
              </button>
            </h3>
            <AnimatePresence initial={false}>
              {open === i && (
                <motion.div id={`faq-p-${i}`} role="region" aria-labelledby={`faq-b-${i}`} initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }} className="overflow-hidden">
                  <p className="max-w-2xl pb-7 pr-12 text-lg leading-relaxed text-zinc-600">{f.a}</p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        ))}
      </Reveal>
    </Section>
  )
}
