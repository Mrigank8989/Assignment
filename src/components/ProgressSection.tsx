import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { CoralTriangle, OrangeScribble, FlowingRedPath } from './DecorativeShapes';
import { useCounter } from '../hooks/useAnimations';

export default function ProgressSection() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });
  const satisfactionCount = useCounter({ from: 0, to: 98, duration: 2, shouldStart: inView });

  return (
    <section ref={ref} className="py-24 lg:py-36 bg-bg relative overflow-hidden">
      {/* Animated flowing red SVG path */}
      <motion.div
        animate={{
          opacity: [0.4, 0.7, 0.4],
        }}
        transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute inset-0 w-full h-full pointer-events-none"
      >
        <FlowingRedPath className="w-full h-full" />
      </motion.div>

      {/* Gradient background animation */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <motion.div
          animate={{
            x: [0, -20, 10, 0],
            y: [0, 15, -10, 0],
          }}
          transition={{ duration: 25, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute left-0 bottom-0 w-96 h-96 bg-coral-accent/10 rounded-full blur-3xl"
        />
      </div>

      <div className="max-w-7xl mx-auto px-6 lg:px-12 relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 lg:gap-24 items-center">
          {/* LEFT: Image */}
          <motion.div
            className="relative flex justify-center lg:justify-start"
            initial={{ opacity: 0, x: -30 }}
            animate={inView ? { opacity: 1, x: 0 } : { opacity: 0, x: -30 }}
            transition={{ duration: 0.7, ease: 'easeOut' }}
          >
            {/* Animated coral triangle */}
            <motion.div
              animate={{
                rotate: [0, -8, 0],
                y: [0, -15, 0],
              }}
              transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut' }}
              className="absolute -left-8 -top-8 w-32 h-32 opacity-85"
            >
              <CoralTriangle className="w-full h-full" />
            </motion.div>

            {/* Circular image with enhanced hover */}
            <motion.div
              whileHover={{ scale: 1.05 }}
              className="relative w-96 h-96 md:w-[28rem] md:h-[28rem] lg:w-[32rem] lg:h-[32rem] rounded-full overflow-hidden shadow-2xl border-8 border-white cursor-pointer group"
            >
              <motion.img
                src="https://images.pexels.com/photos/3183150/pexels-photo-3183150.jpeg?auto=compress&cs=tinysrgb&w=800&h=800&dpr=1"
                alt="Team in a meeting"
                className="w-full h-full object-cover"
                whileHover={{ scale: 1.1 }}
                transition={{ duration: 0.4 }}
              />
              <motion.div
                initial={{ opacity: 0 }}
                whileHover={{ opacity: 1 }}
                className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent"
              />
            </motion.div>

            {/* Floating satisfaction stat with counter */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8, y: 20 }}
              animate={inView ? { opacity: 1, scale: 1, y: 0 } : { opacity: 0, scale: 0.8, y: 20 }}
              transition={{ delay: 0.4, duration: 0.5 }}
              whileHover={{ y: -8 }}
              className="absolute bottom-8 -right-6 bg-green-soft rounded-2xl px-6 py-5 shadow-lg cursor-pointer"
            >
              <p className="text-3xl font-bold text-ink">{satisfactionCount}%</p>
              <p className="text-xs text-ink/60 font-medium mt-0.5">Client satisfaction</p>
            </motion.div>
          </motion.div>

          {/* RIGHT: Text */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={inView ? { opacity: 1, x: 0 } : { opacity: 0, x: 30 }}
            transition={{ delay: 0.2, duration: 0.65, ease: 'easeOut' }}
          >
            <h2 className="font-poppins font-light text-[clamp(2.2rem,5vw,4rem)] leading-[1.1] tracking-tight text-ink mb-2">
              See how we can
              <br />
              help you progress
            </h2>
            <OrangeScribble className="w-56 h-7 mb-8" />

            <p className="text-base text-ink/55 font-light leading-relaxed mb-8 max-w-md">
              Our multidisciplinary approach blends strategic thinking with creative execution.
              We partner with ambitious teams to drive measurable growth through branding,
              digital experiences, and bold storytelling.
            </p>

            <motion.a
              href="#"
              whileHover={{ x: 8 }}
              className="inline-flex items-center gap-2 text-sm font-semibold text-ink hover:gap-4 transition-all duration-200"
            >
              Read more <ArrowRight className="w-4 h-4" />
            </motion.a>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
