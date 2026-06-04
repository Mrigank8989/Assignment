import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import HighlightText from './HighlightText';
import { OrangeScribble, FlowingRedPath } from './DecorativeShapes';

const offerings = [
  {
    id: 1,
    label: 'Vanshika Tyagi',
    title: 'Multiple interest content',
    color: 'bg-purple-500',
  },
  {
    id: 2,
    label: 'Digital Experimental',
    title: 'We talk about our weight',
    color: 'bg-blue-400',
  },
  {
    id: 3,
    label: 'Delta Faucet',
    title: 'Piloting digital confidence',
    color: 'bg-amber-400',
  },
];

export default function OfferingSection() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section id="offerings" ref={ref} className="py-24 lg:py-36 bg-bg relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        {/* Decorative line */}
        <div className="absolute top-0 right-0 w-full h-96 pointer-events-none">
          <FlowingRedPath className="w-full h-full" />
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.6 }}
          className="relative z-10"
        >
          <div className="mb-16 md:mb-20">
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-ink mb-4">
              What we can
              <br />
              <span className="relative inline-block">
                offer you
                <OrangeScribble className="absolute -bottom-3 left-0 w-32 h-8" />
              </span>
            </h2>
          </div>

          {/* Offerings Grid */}
          <motion.div
            className="border-2 border-red-500 rounded-lg overflow-hidden"
            initial="hidden"
            animate={inView ? "visible" : "hidden"}
            variants={{
              hidden: { opacity: 0 },
              visible: {
                opacity: 1,
                transition: { staggerChildren: 0.1, delayChildren: 0.2 },
              },
            }}
          >
            {offerings.map((offering, idx) => (
              <motion.div
                key={offering.id}
                variants={{
                  hidden: { opacity: 0, x: -30 },
                  visible: { opacity: 1, x: 0, transition: { duration: 0.6, ease: 'easeOut' } },
                }}
                whileHover={{ backgroundColor: '#fafafa', paddingLeft: 32 }}
                transition={{ duration: 0.3 }}
                className={`grid grid-cols-1 md:grid-cols-2 gap-6 p-6 md:p-8 ${
                  idx !== offerings.length - 1 ? 'border-b-2 border-red-500' : ''
                } bg-white cursor-pointer group`}
              >
                <motion.div
                  className="flex items-center gap-3"
                  whileHover={{ scale: 1.05 }}
                >
                  <motion.span
                    className={`${offering.color} px-3 py-1 rounded-full text-white text-sm font-medium whitespace-nowrap`}
                    whileHover={{ scale: 1.1, boxShadow: '0 8px 16px rgba(0,0,0,0.2)' }}
                  >
                    {offering.label}
                  </motion.span>
                </motion.div>
                <motion.h3
                  className="text-2xl md:text-3xl font-semibold text-ink"
                  initial={{ opacity: 0 }}
                  animate={inView ? { opacity: 1 } : { opacity: 0 }}
                  transition={{ delay: 0.2 + idx * 0.1 }}
                >
                  {offering.title}
                </motion.h3>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
