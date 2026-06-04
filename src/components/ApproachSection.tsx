import { useRef, useState } from 'react';
import { motion, useInView, useScroll, useTransform } from 'framer-motion';
import HighlightText from './HighlightText';
import { FlowingRedPath, CoralTriangle } from './DecorativeShapes';

const approaches = [
  {
    id: 1,
    title: 'Tomorrow should be better than today',
    description: 'We are a team of strategists, designers communicators, researchers. Together, we believe that progress only happens when you refuse to play things safe.',
    ctaText: 'Read more',
    images: [
      'https://images.pexels.com/photos/3807517/pexels-photo-3807517.jpeg?auto=compress&cs=tinysrgb&w=400&h=400&dpr=1',
      'https://images.pexels.com/photos/3183150/pexels-photo-3183150.jpeg?auto=compress&cs=tinysrgb&w=400&h=400&dpr=1',
    ],
    imageAlt: 'Team collaboration',
  },
  {
    id: 2,
    title: 'See how we can help you progress',
    description: 'We add a layer of fearless insights and action that allows change makers to accelerate their progress in areas such as brand, design digital, comms and social research.',
    ctaText: 'Read more',
    images: [
      'https://images.pexels.com/photos/3807517/pexels-photo-3807517.jpeg?auto=compress&cs=tinysrgb&w=400&h=400&dpr=1',
    ],
    imageAlt: 'Progress visualization',
    reverse: true,
  },
];

export default function ApproachSection() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-100px' });
  const { scrollY } = useScroll();
  const [hoveredId, setHoveredId] = useState<number | null>(null);

  return (
    <section id="approach" ref={ref} className="py-24 lg:py-36 bg-white relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        {/* Background decoration */}
        <div className="absolute top-0 left-0 w-full h-96 pointer-events-none opacity-20">
          <FlowingRedPath className="w-full h-full" />
        </div>

        <div className="space-y-32 relative z-10">
          {approaches.map((approach, idx) => (
            <motion.div
              key={approach.id}
              initial={{ opacity: 0, y: 40 }}
              animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 40 }}
              transition={{ duration: 0.8, delay: idx * 0.2 }}
              className={`grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center ${
                approach.reverse ? 'lg:flex-row-reverse' : ''
              }`}
            >
              {/* Text Content */}
              <div className={approach.reverse ? 'lg:order-2' : 'lg:order-1'}>
                <motion.h3
                  className="text-3xl md:text-4xl lg:text-5xl font-bold text-ink mb-6 leading-tight"
                  initial={{ opacity: 0, y: 20 }}
                  animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
                  transition={{ duration: 0.6, delay: idx * 0.2 + 0.1 }}
                >
                  {approach.title.split(' ').map((word, i) => (
                    <motion.span
                      key={i}
                      className="inline-block mr-2"
                      initial={{ opacity: 0, y: 20 }}
                      animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
                      transition={{ duration: 0.6, delay: idx * 0.2 + 0.1 + i * 0.05 }}
                    >
                      {word}
                    </motion.span>
                  ))}
                </motion.h3>
                <motion.p
                  className="text-lg text-ink/70 mb-8 leading-relaxed"
                  initial={{ opacity: 0 }}
                  animate={inView ? { opacity: 1 } : { opacity: 0 }}
                  transition={{ duration: 0.6, delay: idx * 0.2 + 0.3 }}
                >
                  {approach.description}
                </motion.p>
                <motion.a
                  href="#"
                  whileHover={{ x: 8 }}
                  className="inline-flex items-center gap-3 text-ink font-semibold group"
                >
                  {approach.ctaText}
                  <span className="w-16 h-px bg-ink group-hover:w-20 transition-all" />
                </motion.a>
              </div>

              {/* Images */}
              <div className={`relative h-96 md:h-[500px] ${approach.reverse ? 'lg:order-1' : 'lg:order-2'}`}>
                {approach.images.map((img, imgIdx) => (
                  <motion.div
                    key={imgIdx}
                    initial={{ opacity: 0, scale: 0.8, rotate: -5 }}
                    animate={inView ? { opacity: 1, scale: 1, rotate: 0 } : { opacity: 0, scale: 0.8, rotate: -5 }}
                    transition={{ duration: 0.8, delay: 0.2 + imgIdx * 0.1 }}
                    whileHover={{ y: -8, scale: 1.02 }}
                    onHoverStart={() => setHoveredId(approach.id)}
                    onHoverEnd={() => setHoveredId(null)}
                    className="absolute cursor-pointer"
                    style={{
                      width: imgIdx === 0 ? '280px' : '240px',
                      height: imgIdx === 0 ? '360px' : '300px',
                      [approach.reverse ? 'left' : 'right']: imgIdx * 80,
                      top: imgIdx === 1 ? '80px' : '0',
                    }}
                  >
                    {/* Decorative shape behind image */}
                    {imgIdx === 1 && (
                      <motion.div
                        className="absolute -bottom-8 -left-8 w-32 h-32 pointer-events-none"
                        animate={hoveredId === approach.id ? { rotate: 15, scale: 1.1 } : { rotate: 0, scale: 1 }}
                        transition={{ duration: 0.4 }}
                      >
                        <CoralTriangle className="w-full h-full" />
                      </motion.div>
                    )}
                    <motion.div
                      className="w-full h-full rounded-3xl overflow-hidden shadow-2xl border-4 border-white"
                      animate={hoveredId === approach.id ? { boxShadow: '0 30px 60px rgba(0,0,0,0.3)' } : { boxShadow: '0 20px 40px rgba(0,0,0,0.2)' }}
                    >
                      <img
                        src={img}
                        alt={approach.imageAlt}
                        className="w-full h-full object-cover"
                      />
                    </motion.div>
                  </motion.div>
                ))}

                {/* Curved line decoration */}
                <div className="absolute inset-0 pointer-events-none">
                  <svg
                    className="w-full h-full"
                    viewBox="0 0 400 500"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                    preserveAspectRatio="none"
                  >
                    <path
                      d={
                        approach.reverse
                          ? 'M 0 100 Q 100 50, 150 200 T 400 400'
                          : 'M 400 100 Q 300 50, 250 200 T 0 400'
                      }
                      stroke="#FF6F6F"
                      strokeWidth="3"
                      opacity="0.4"
                    />
                  </svg>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
