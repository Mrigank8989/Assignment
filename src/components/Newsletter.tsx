import { useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';
import { PurpleAbstractShape, CoralArrows } from './DecorativeShapes';
import { useInViewOnce } from '../hooks/useAnimations';

export default function Newsletter() {
  const ref = useRef(null);
  const inView = useInViewOnce(ref);
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      setSubmitted(true);
      setEmail('');
      setTimeout(() => setSubmitted(false), 3000);
    }
  };

  return (
    <section id="contact" ref={ref} className="py-24 lg:py-36 bg-newsletter-bg relative overflow-hidden">
      {/* Animated background decorations */}
      <motion.div
        animate={{
          rotate: [0, 360],
        }}
        transition={{ duration: 40, repeat: Infinity, ease: 'linear' }}
        className="absolute right-8 bottom-8 w-32 h-40 opacity-25 hidden lg:block pointer-events-none"
      >
        <PurpleAbstractShape className="w-full h-full" />
      </motion.div>

      <motion.div
        animate={{
          rotate: [-360, 0],
        }}
        transition={{ duration: 50, repeat: Infinity, ease: 'linear' }}
        className="absolute left-8 top-8 w-24 h-32 opacity-15 hidden lg:block pointer-events-none"
      >
        <PurpleAbstractShape className="w-full h-full rotate-180" />
      </motion.div>

      {/* Gradient background animation */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <motion.div
          animate={{
            x: [0, 20, -10, 0],
            y: [0, -20, 10, 0],
          }}
          transition={{ duration: 15, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute right-0 top-0 w-64 h-64 bg-green-soft/20 rounded-full blur-3xl"
        />
        <motion.div
          animate={{
            x: [0, -20, 10, 0],
            y: [0, 20, -10, 0],
          }}
          transition={{ duration: 18, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
          className="absolute left-0 bottom-0 w-72 h-72 bg-pink-soft/20 rounded-full blur-3xl"
        />
      </div>

      <div className="max-w-7xl mx-auto px-6 lg:px-12 relative z-10">
        <motion.div
          className="text-center"
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.65, ease: 'easeOut' }}
        >
          {/* Coral arrows above heading */}
          <motion.div
            animate={{
              y: [0, -6, 0],
            }}
            transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
            className="w-48 h-10 mx-auto mb-4 opacity-70"
          >
            <CoralArrows className="w-full h-full" />
          </motion.div>

          <motion.h2
            initial={{ opacity: 0 }}
            animate={inView ? { opacity: 1 } : { opacity: 0 }}
            transition={{ delay: 0.1, duration: 0.6 }}
            className="font-poppins font-light text-[clamp(2.8rem,7vw,6rem)] leading-[1.05] tracking-tight text-ink mb-6"
          >
            Subscribe to
            <br />
            our newsletter
          </motion.h2>

          <motion.p
            initial={{ opacity: 0 }}
            animate={inView ? { opacity: 1 } : { opacity: 0 }}
            transition={{ delay: 0.2, duration: 0.6 }}
            className="text-base text-ink/55 font-light max-w-sm mx-auto mb-10"
          >
            Get the latest insights, projects, and creative thinking delivered straight to your inbox.
          </motion.p>

          {submitted ? (
            <motion.div
              key="success"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              className="inline-flex items-center gap-2 bg-ink text-white rounded-full px-8 py-4 text-sm font-semibold shadow-lg"
            >
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
              </svg>
              You're in! Check your inbox soon.
            </motion.div>
          ) : (
            <motion.form
              key="form"
              onSubmit={handleSubmit}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 10 }}
              className="flex flex-col sm:flex-row items-center gap-3 justify-center max-w-md mx-auto"
            >
              <motion.input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email"
                required
                whileFocus={{ scale: 1.04, boxShadow: '0 8px 24px rgba(0,0,0,0.12)' }}
                className="flex-1 w-full sm:w-auto bg-white/90 border-2 border-ink/20 rounded-full px-6 py-4 text-sm text-ink placeholder:text-ink/35 outline-none focus:border-ink/40 focus:bg-white transition-all"
              />
              <motion.button
                type="submit"
                whileHover={{ scale: 1.12, y: -4, boxShadow: '0 12px 32px rgba(0,0,0,0.25)' }}
                whileTap={{ scale: 0.94 }}
                className="bg-gradient-to-r from-ink to-ink/80 text-white text-sm font-semibold px-8 py-4 rounded-full hover:shadow-lg transition-all whitespace-nowrap cursor-pointer"
              >
                Subscribe Now
              </motion.button>
            </motion.form>
          )}

          <motion.p
            initial={{ opacity: 0 }}
            animate={inView ? { opacity: 1 } : { opacity: 0 }}
            transition={{ delay: 0.3, duration: 0.6 }}
            className="text-xs text-ink/35 font-light mt-5"
          >
            No spam, ever. Unsubscribe anytime.
          </motion.p>
        </motion.div>
      </div>
    </section>
  );
}
