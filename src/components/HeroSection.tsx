import { useRef, useEffect, useState } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import HighlightText from './HighlightText';
import TeamGallery from './TeamGallery';
import {
  OrangeScribble,
  PurpleHalfCircle,
  CurvedDecorativeLine,
} from './DecorativeShapes';
import { useInViewOnce } from '../hooks/useAnimations';

const containerVariants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.12 },
  },
};

const childVariants = {
  hidden: { opacity: 0, y: 32 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' } },
};

export default function HeroSection() {
  const ref = useRef(null);
  const { scrollY } = useScroll();
  const inView = useInViewOnce(ref);

  const bgY = useTransform(scrollY, [0, 500], [0, 150]);
  const contentY = useTransform(scrollY, [0, 300], [0, -50]);

  return (
    <section id="home" ref={ref} className="relative min-h-screen bg-bg flex items-center overflow-hidden pt-20">
      {/* Animated background elements */}
      <motion.div
        style={{ y: bgY }}
        className="absolute inset-0 pointer-events-none overflow-hidden"
      >
        {/* Gradient blob top left */}
        <div className="absolute -left-40 -top-40 w-96 h-96 rounded-full blur-3xl opacity-40 bg-gradient-to-br from-pink-soft via-transparent to-transparent" />
        {/* Gradient blob bottom right */}
        <div className="absolute -right-40 -bottom-40 w-96 h-96 rounded-full blur-3xl opacity-30 bg-gradient-to-tl from-purple-accent/10 via-transparent to-transparent" />
      </motion.div>

      {/* Decorative curved line on left */}
      <div className="absolute left-0 top-1/4 hidden lg:block pointer-events-none">
        <CurvedDecorativeLine className="h-80 opacity-20 animate-pulse" />
      </div>

      {/* Animated purple half-circle */}
      <motion.div
        animate={{ rotate: 360 }}
        transition={{ duration: 30, repeat: Infinity, ease: 'linear' }}
        className="absolute top-16 right-8 w-28 h-28 opacity-30 pointer-events-none hidden md:block"
      >
        <PurpleHalfCircle className="w-full h-full" />
      </motion.div>

      {/* Floating geometric shapes */}
      <motion.div
        className="absolute top-20 left-1/4 w-16 h-16 border-2 border-purple-accent/20 rounded-3xl pointer-events-none hidden lg:block"
        animate={{
          y: [0, 30, 0],
          x: [0, -10, 0],
          rotate: [0, 5, 0],
        }}
        transition={{
          duration: 8,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
      />

      <motion.div
        className="absolute bottom-1/3 right-1/4 w-12 h-12 border-2 border-orange-accent/30 rounded-full pointer-events-none hidden lg:block"
        animate={{
          y: [0, -40, 0],
          x: [0, 20, 0],
        }}
        transition={{
          duration: 12,
          repeat: Infinity,
          ease: 'easeInOut',
          delay: 1,
        }}
      />

      <motion.div style={{ y: contentY }} className="max-w-7xl mx-auto px-6 lg:px-12 py-16 lg:py-24 w-full relative z-10">
        <motion.div
          className="max-w-5xl"
          variants={containerVariants}
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
        >
          {/* Animated floating tag */}
          <motion.div
            variants={childVariants}
            whileHover={{ scale: 1.05, x: 5 }}
            className="inline-flex items-center gap-2 bg-white rounded-full px-4 py-2 shadow-sm mb-8 border border-ink/5 hover:shadow-md transition-shadow cursor-pointer"
          >
            <motion.span
              className="w-2 h-2 rounded-full bg-green-400 block"
              animate={{ scale: [1, 1.2, 1] }}
              transition={{ duration: 2, repeat: Infinity }}
            />
            <span className="text-xs font-medium text-ink/60">Creative Agency — Est. 2019</span>
          </motion.div>

          {/* Main heading with gradient effect */}
          <motion.h1
            variants={childVariants}
            className="font-poppins font-light text-[clamp(2.8rem,7vw,6.5rem)] leading-[1.05] tracking-tight text-ink mb-6"
          >
            The thinkers and
            <br />
            doers were{' '}
            <motion.span
              initial={{ opacity: 0, scale: 0.9 }}
              animate={inView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.9 }}
              transition={{ delay: 0.4, duration: 0.5 }}
              className="inline-block"
            >
              <HighlightText color="pink" className="font-medium">
                changing
              </HighlightText>
            </motion.span>
            <br />
            the{' '}
            <motion.span
              initial={{ opacity: 0, scale: 0.9 }}
              animate={inView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.9 }}
              transition={{ delay: 0.5, duration: 0.5 }}
              className="inline-block"
            >
              <HighlightText color="green" className="font-medium">
                status
              </HighlightText>
            </motion.span>{' '}
            Quo with
          </motion.h1>

          {/* Animated orange scribble */}
          <motion.div
            variants={childVariants}
            initial={{ opacity: 0, x: -20 }}
            animate={inView ? { opacity: 1, x: 0 } : { opacity: 0, x: -20 }}
            transition={{ delay: 0.3, duration: 0.6 }}
            className="mb-8"
          >
            <OrangeScribble className="w-64 h-8 -mt-2" />
          </motion.div>

          {/* Subheading */}
          <motion.p
            variants={childVariants}
            className="text-base md:text-lg text-ink/55 font-light leading-relaxed max-w-xl mb-14"
          >
            We are a team of strategists, designers,
            <br className="hidden md:block" />
            communicators, researchers. Together, we believe
            <br className="hidden md:block" />
            that progress only happens when you refuse to play things safe.
          </motion.p>

          {/* CTA row with enhanced interactions */}
          <motion.div
            variants={childVariants}
            className="flex flex-col sm:flex-row items-start sm:items-center gap-6 mb-20"
          >
            <motion.a
              href="#"
              whileHover={{ scale: 1.08, boxShadow: '0 20px 40px rgba(17, 17, 17, 0.15)' }}
              whileTap={{ scale: 0.95 }}
              className="bg-ink text-white text-sm font-semibold px-8 py-4 rounded-full transition-all"
            >
              Start a project
            </motion.a>
            <motion.a
              href="#"
              whileHover={{ x: 8 }}
              className="text-sm font-medium text-ink/60 hover:text-ink transition-colors underline-draw"
            >
              See our work
            </motion.a>
          </motion.div>

          {/* Team gallery */}
          <motion.div variants={childVariants}>
            <p className="text-xs font-medium text-ink/40 uppercase tracking-widest mb-6">
              Our team
            </p>
            <TeamGallery />
          </motion.div>
        </motion.div>
      </motion.div>

      {/* Background decorative blob with animation */}
      <div
        className="absolute right-0 top-1/2 -translate-y-1/2 w-1/2 h-full pointer-events-none opacity-30 hidden lg:block"
        aria-hidden="true"
      >
        <motion.div
          animate={{ y: [0, 20, 0] }}
          transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute right-0 top-1/4 w-96 h-96 bg-pink-soft rounded-full blur-3xl opacity-40"
        />
        <motion.div
          animate={{ y: [0, -20, 0] }}
          transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
          className="absolute right-40 bottom-1/4 w-64 h-64 bg-green-soft rounded-full blur-3xl opacity-50"
        />
      </div>
    </section>
  );
}
