import { motion } from 'framer-motion';

const teamMembers = [
  {
    id: 1,
    name: 'Alex Rivera',
    role: 'Strategy',
    img: 'https://images.pexels.com/photos/1181686/pexels-photo-1181686.jpeg?auto=compress&cs=tinysrgb&w=300&h=300&dpr=1',
  },
  {
    id: 2,
    name: 'Jordan Lee',
    role: 'Design',
    img: 'https://images.pexels.com/photos/1181690/pexels-photo-1181690.jpeg?auto=compress&cs=tinysrgb&w=300&h=300&dpr=1',
  },
  {
    id: 3,
    name: 'Morgan Chen',
    role: 'Research',
    img: 'https://images.pexels.com/photos/1181695/pexels-photo-1181695.jpeg?auto=compress&cs=tinysrgb&w=300&h=300&dpr=1',
  },
  {
    id: 4,
    name: 'Taylor Kim',
    role: 'Communications',
    img: 'https://images.pexels.com/photos/1181698/pexels-photo-1181698.jpeg?auto=compress&cs=tinysrgb&w=300&h=300&dpr=1',
  },
  {
    id: 5,
    name: 'Casey Park',
    role: 'Development',
    img: 'https://images.pexels.com/photos/1181715/pexels-photo-1181715.jpeg?auto=compress&cs=tinysrgb&w=300&h=300&dpr=1',
  },
];

const positions = [
  { top: '0%', left: '0%', size: 160, delay: 0 },
  { top: '40%', left: '18%', size: 200, delay: 0.5 },
  { top: '-10%', left: '35%', size: 150, delay: 1 },
  { top: '50%', left: '50%', size: 190, delay: 1.5 },
  { top: '10%', left: '70%', size: 170, delay: 0.8 },
];

export default function TeamGallery() {
  return (
    <div className="relative h-screen md:h-screen w-full max-w-4xl mx-auto lg:mx-0 py-20">
      {teamMembers.map((member, i) => {
        const pos = positions[i];
        return (
          <motion.div
            key={member.id}
            className="absolute group cursor-default"
            style={{ top: pos.top, left: pos.left }}
            animate={{ y: [0, -8, 0] }}
            transition={{
              duration: 4 + i * 0.5,
              repeat: Infinity,
              ease: 'easeInOut',
              delay: pos.delay,
            }}
          >
            <div
              className="rounded-full overflow-hidden border-4 border-white shadow-lg"
              style={{ width: pos.size, height: pos.size }}
            >
              <img
                src={member.img}
                alt={member.name}
                className="w-full h-full object-cover"
              />
            </div>
            <span className="absolute -bottom-6 left-1/2 -translate-x-1/2 text-xs font-medium text-ink/60 whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity duration-200">
              {member.name}
            </span>
          </motion.div>
        );
      })}
    </div>
  );
}
