'use client';

import { motion } from 'framer-motion';
import { 
  Mountain, 
  Beach, 
  City, 
  TreePine, 
  Globe, 
  Compass,
  Sunrise,
  Waves
} from 'lucide-react';
import { staggerContainer, fadeInUp } from '@/styles/animations';

const categories = [
  {
    icon: Beach,
    name: 'Beach Paradise',
    count: 245,
    color: 'from-cyan-500 to-blue-500',
    bg: 'bg-cyan-50',
  },
  {
    icon: Mountain,
    name: 'Mountain Retreat',
    count: 189,
    color: 'from-emerald-500 to-teal-500',
    bg: 'bg-emerald-50',
  },
  {
    icon: City,
    name: 'City Break',
    count: 312,
    color: 'from-purple-500 to-indigo-500',
    bg: 'bg-purple-50',
  },
  {
    icon: TreePine,
    name: 'Forest Escape',
    count: 156,
    color: 'from-green-500 to-emerald-500',
    bg: 'bg-green-50',
  },
  {
    icon: Globe,
    name: 'World Heritage',
    count: 98,
    color: 'from-amber-500 to-orange-500',
    bg: 'bg-amber-50',
  },
  {
    icon: Compass,
    name: 'Adventure',
    count: 278,
    color: 'from-red-500 to-pink-500',
    bg: 'bg-red-50',
  },
  {
    icon: Sunrise,
    name: 'Romantic',
    count: 134,
    color: 'from-pink-500 to-rose-500',
    bg: 'bg-pink-50',
  },
  {
    icon: Waves,
    name: 'Island Hopping',
    count: 167,
    color: 'from-blue-500 to-indigo-500',
    bg: 'bg-blue-50',
  },
];

export default function Categories() {
  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="text-amber-500 font-medium tracking-wide uppercase text-sm">
            Browse by Category
          </span>
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mt-3 mb-4">
            Find Your Perfect{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-500 to-orange-500">
              Style
            </span>
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Whether you crave relaxation or adventure, we have the perfect category for your next trip.
          </p>
        </motion.div>

        {/* Grid */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-2 md:grid-cols-4 gap-6"
        >
          {categories.map((category, index) => (
            <motion.div
              key={category.name}
              variants={fadeInUp}
              custom={index}
              whileHover={{ y: -5, scale: 1.02 }}
              className="cursor-pointer"
            >
              <div className={`${category.bg} rounded-2xl p-6 text-center transition-all duration-300 hover:shadow-lg`}>
                <div className={`w-16 h-16 mx-auto mb-4 bg-gradient-to-br ${category.color} rounded-2xl flex items-center justify-center shadow-lg`}>
                  <category.icon className="w-8 h-8 text-white" />
                </div>
                <h3 className="font-bold text-gray-900 mb-1">{category.name}</h3>
                <p className="text-sm text-gray-500">{category.count} destinations</p>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
