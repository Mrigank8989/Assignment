import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import HighlightText from './HighlightText';
import { OrangeScribble } from './DecorativeShapes';

const reviews = [
  {
    id: 1,
    name: 'Sarah Johnson',
    role: 'CEO, TechCorp',
    text: 'Elementum delivered the site within the timeline as they requested. Inthe end, the client found a 50% increase in traffic with in days since its launch. They also had an impressive ability to use technologies that the company hasn\'t used, which have also proved to be easy to use and reliable.',
    image: 'https://images.pexels.com/photos/1181690/pexels-photo-1181690.jpeg?auto=compress&cs=tinysrgb&w=300&h=300&dpr=1',
  },
  {
    id: 2,
    name: 'Marcus Chen',
    role: 'Founder, Design Studio',
    text: 'Working with Elementum was a game-changer for our business. They brought fresh perspectives and executed flawlessly.',
    image: 'https://images.pexels.com/photos/1181695/pexels-photo-1181695.jpeg?auto=compress&cs=tinysrgb&w=300&h=300&dpr=1',
  },
  {
    id: 3,
    name: 'Elena Rodriguez',
    role: 'Marketing Director',
    text: 'Their attention to detail and creativity transformed how we communicate with our audience.',
    image: 'https://images.pexels.com/photos/1181698/pexels-photo-1181698.jpeg?auto=compress&cs=tinysrgb&w=300&h=300&dpr=1',
  },
  {
    id: 4,
    name: 'David Kim',
    role: 'Product Manager',
    text: 'Exceptional service from start to finish. Highly recommended!',
    image: 'https://images.pexels.com/photos/1181715/pexels-photo-1181715.jpeg?auto=compress&cs=tinysrgb&w=300&h=300&dpr=1',
  },
  {
    id: 5,
    name: 'Alex Rivera',
    role: 'Entrepreneur',
    text: 'The team understood our vision perfectly and delivered beyond expectations.',
    image: 'https://images.pexels.com/photos/1181686/pexels-photo-1181686.jpeg?auto=compress&cs=tinysrgb&w=300&h=300&dpr=1',
  },
  {
    id: 6,
    name: 'Jordan Lee',
    role: 'Brand Strategist',
    text: 'Professional, creative, and results-driven. A true partnership.',
    image: 'https://images.pexels.com/photos/1181690/pexels-photo-1181690.jpeg?auto=compress&cs=tinysrgb&w=300&h=300&dpr=1',
  },
];

export default function CustomerReviewsSection() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-100px' });

  const mainReview = reviews[0];
  const otherReviews = reviews.slice(1);

  return (
    <section id="reviews" ref={ref} className="py-24 lg:py-36 bg-white relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-20"
        >
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-ink mb-4">
            What our customer
            <br />
            <span className="relative inline-block">
              says About Us
              <HighlightText className="absolute -bottom-2 left-0" />
            </span>
          </h2>
        </motion.div>

        {/* Main Large Review */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.8, delay: 0.1 }}
          className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-20 items-center"
        >
          {/* Left side - Small images */}
          <div className="flex flex-col gap-6 justify-center items-center md:items-end">
            {otherReviews.slice(0, 3).map((review, idx) => (
              <motion.div
                key={review.id}
                initial={{ opacity: 0, x: -20 }}
                animate={inView ? { opacity: 1, x: 0 } : { opacity: 0, x: -20 }}
                transition={{ duration: 0.6, delay: 0.2 + idx * 0.1 }}
                whileHover={{ scale: 1.15, zIndex: 10 }}
                whileTap={{ scale: 0.95 }}
                className="w-24 h-24 md:w-28 md:h-28 rounded-full overflow-hidden border-4 border-gray-200 shadow-lg flex-shrink-0 cursor-pointer"
              >
                <motion.img
                  src={review.image}
                  alt={review.name}
                  className="w-full h-full object-cover"
                  whileHover={{ scale: 1.1 }}
                  transition={{ duration: 0.4 }}
                />
              </motion.div>
            ))}
          </div>

          {/* Center - Main review */}
          <motion.div
            className="bg-gradient-to-br from-gray-50 to-gray-100 p-8 md:p-12 rounded-3xl relative order-2 md:order-none"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={inView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.9 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            whileHover={{ boxShadow: '0 25px 50px rgba(0,0,0,0.1)', scale: 1.02 }}
          >
            <motion.div
              className="text-5xl text-ink/20 mb-4"
              initial={{ opacity: 0 }}
              animate={inView ? { opacity: 1 } : { opacity: 0 }}
              transition={{ delay: 0.4 }}
            >
              "
            </motion.div>
            <motion.p
              className="text-lg text-ink/80 mb-6 leading-relaxed"
              initial={{ opacity: 0 }}
              animate={inView ? { opacity: 1 } : { opacity: 0 }}
              transition={{ delay: 0.5, duration: 0.8 }}
            >
              {mainReview.text}
            </motion.p>
            <motion.div
              className="text-5xl text-ink/20"
              initial={{ opacity: 0 }}
              animate={inView ? { opacity: 1 } : { opacity: 0 }}
              transition={{ delay: 0.6 }}
            >
              "
            </motion.div>
          </motion.div>

          {/* Right side - Small images */}
          <div className="flex flex-col gap-6 justify-center items-center md:items-start">
            {otherReviews.slice(3).map((review, idx) => (
              <motion.div
                key={review.id}
                initial={{ opacity: 0, x: 20 }}
                animate={inView ? { opacity: 1, x: 0 } : { opacity: 0, x: 20 }}
                transition={{ duration: 0.6, delay: 0.2 + idx * 0.1 }}
                whileHover={{ scale: 1.15, zIndex: 10 }}
                whileTap={{ scale: 0.95 }}
                className="w-24 h-24 md:w-28 md:h-28 rounded-full overflow-hidden border-4 border-gray-200 shadow-lg flex-shrink-0 cursor-pointer"
              >
                <motion.img
                  src={review.image}
                  alt={review.name}
                  className="w-full h-full object-cover"
                  whileHover={{ scale: 1.1 }}
                  transition={{ duration: 0.4 }}
                />
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Attribution */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : { opacity: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="text-center"
        >
          <p className="text-ink/60 font-medium">{mainReview.name}</p>
          <p className="text-ink/50 text-sm">{mainReview.role}</p>
        </motion.div>
      </div>
    </section>
  );
}
