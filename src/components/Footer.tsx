import { motion } from 'framer-motion';

const footerColumns = [
  {
    title: 'Company',
    links: ['Home', 'Studio', 'Service', 'Blog'],
  },
  {
    title: 'Terms & Policies',
    links: ['Privacy Policy', 'Terms & Conditions', 'Explore', 'Accessibility'],
  },
  {
    title: 'Follow Us',
    links: ['Instagram', 'LinkedIn', 'YouTube', 'Twitter'],
  },
];

const containerVariants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.1 },
  },
};

const linkVariants = {
  hidden: { opacity: 0, y: 8 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.4, ease: 'easeOut' } },
};

export default function Footer() {
  return (
    <footer className="bg-ink text-white pt-16 pb-8 relative overflow-hidden">
      {/* Animated background elements */}
      <div className="absolute inset-0 pointer-events-none">
        <motion.div
          animate={{
            opacity: [0.05, 0.15, 0.05],
          }}
          transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute top-1/4 right-0 w-96 h-96 bg-white rounded-full blur-3xl"
        />
      </div>

      <div className="max-w-7xl mx-auto px-6 lg:px-12 relative z-10">
        <motion.div
          className="grid grid-cols-2 md:grid-cols-4 gap-10 lg:gap-16 pb-16 border-b border-white/10"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-80px' }}
        >
          {footerColumns.map((col) => (
            <div key={col.title}>
              <motion.h4
                variants={linkVariants}
                className="text-xs font-semibold uppercase tracking-widest text-white/40 mb-5"
              >
                {col.title}
              </motion.h4>
              <ul className="space-y-3">
                {col.links.map((link, i) => (
                  <motion.li
                    key={link}
                    variants={linkVariants}
                    transition={{ delay: i * 0.05 }}
                  >
                    <motion.a
                      href="#"
                      whileHover={{ x: 4, color: '#ffffff' }}
                      className="text-sm text-white/65 hover:text-white transition-colors duration-200 group relative"
                    >
                      {link}
                      <motion.span
                        className="absolute bottom-0 left-0 h-px bg-white"
                        initial={{ width: 0 }}
                        whileHover={{ width: '100%' }}
                        transition={{ duration: 0.3 }}
                      />
                    </motion.a>
                  </motion.li>
                ))}
              </ul>
            </div>
          ))}

          {/* Contact column */}
          <div>
            <motion.h4
              variants={linkVariants}
              className="text-xs font-semibold uppercase tracking-widest text-white/40 mb-5"
            >
              Contact
            </motion.h4>
            <address className="not-italic text-sm text-white/65 leading-relaxed space-y-3">
              <motion.p
                variants={linkVariants}
                transition={{ delay: 0.05 }}
              >
                1498 W Fulton St
                <br />
                STE 2D
                <br />
                Chicago, IL 6367
              </motion.p>
              <motion.p
                variants={linkVariants}
                transition={{ delay: 0.1 }}
              >
                <motion.a
                  href="tel:+11234567890"
                  whileHover={{ x: 4 }}
                  className="hover:text-white transition-colors"
                >
                  (123) 456789000
                </motion.a>
              </motion.p>
              <motion.p
                variants={linkVariants}
                transition={{ delay: 0.15 }}
              >
                <motion.a
                  href="mailto:info@elementum.com"
                  whileHover={{ x: 4 }}
                  className="hover:text-white transition-colors"
                >
                  info@elementum.com
                </motion.a>
              </motion.p>
            </address>
          </div>
        </motion.div>

        {/* Bottom bar */}
        <motion.div
          className="pt-8 flex flex-col md:flex-row items-center justify-between gap-4"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ delay: 0.3, duration: 0.5 }}
          viewport={{ once: true, margin: '-80px' }}
        >
          <motion.span
            whileHover={{ scale: 1.05 }}
            className="text-2xl font-bold tracking-tight text-white cursor-pointer"
          >
            Elementum
          </motion.span>
          <p className="text-xs text-white/35">
            &copy;2023 Elementum. All rights reserved
          </p>
          <div className="flex items-center gap-6">
            {['Privacy', 'Terms', 'Cookies'].map((item) => (
              <motion.a
                key={item}
                href="#"
                whileHover={{ x: 2 }}
                className="text-xs text-white/35 hover:text-white/70 transition-colors"
              >
                {item}
              </motion.a>
            ))}
          </div>
        </motion.div>
      </div>
    </footer>
  );
}
