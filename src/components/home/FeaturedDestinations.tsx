'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { Star, MapPin, ArrowRight } from 'lucide-react';
import { staggerContainer, fadeInUp } from '@/styles/animations';

const featuredDestinations = [
  {
    id: 1,
    name: 'Santorini',
    country: 'Greece',
    image: 'https://images.unsplash.com/photo-1570077188670-e3a8d69ac5ff?w=600&q=80',
    price: 1299,
    rating: 4.9,
    reviewCount: 2847,
    tag: 'Trending',
  },
  {
    id: 2,
    name: 'Bali',
    country: 'Indonesia',
    image: 'https://images.unsplash.com/photo-1537996194471-e657df975ab4?w=600&q=80',
    price: 899,
    rating: 4.8,
    reviewCount: 3421,
    tag: 'Best Seller',
  },
  {
    id: 3,
    name: 'Maldives',
    country: 'Maldives',
    image: 'https://images.unsplash.com/photo-1514282401047-d79a71a590e8?w=600&q=80',
    price: 2499,
    rating: 4.9,
    reviewCount: 1892,
    tag: 'Luxury',
  },
  {
    id: 4,
    name: 'Swiss Alps',
    country: 'Switzerland',
    image: 'https://images.unsplash.com/photo-1531366936337-7c912a4589a7?w=600&q=80',
    price: 1899,
    rating: 4.7,
    reviewCount: 1245,
    tag: 'Adventure',
  },
  {
    id: 5,
    name: 'Tokyo',
    country: 'Japan',
    image: 'https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?w=600&q=80',
    price: 1599,
    rating: 4.8,
    reviewCount: 2156,
    tag: 'Popular',
  },
  {
    id: 6,
    name: 'Paris',
    country: 'France',
    image: 'https://images.unsplash.com/photo-1502602898657-3e91760cbb34?w=600&q=80',
    price: 1199,
    rating: 4.7,
    reviewCount: 3892,
    tag: 'Classic',
  },
];

export default function FeaturedDestinations() {
  return (
    <section className="py-24 bg-gradient-to-b from-gray-50 to-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="text-amber-500 font-medium tracking-wide uppercase text-sm">
            Featured Destinations
          </span>
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mt-3 mb-4">
            Explore Trending{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-500 to-orange-500">
              Destinations
            </span>
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Handpicked destinations loved by travelers worldwide. 
            Find your perfect escape from paradise beaches to mountain adventures.
          </p>
        </motion.div>

        {/* Grid */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {featuredDestinations.map((dest, index) => (
            <motion.div
              key={dest.id}
              variants={fadeInUp}
              custom={index}
            >
              <Link href={`/destinations/${dest.id}`}>
                <motion.div
                  whileHover={{ y: -8 }}
                  className="group bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300"
                >
                  {/* Image */}
                  <div className="relative h-64 overflow-hidden">
                    <motion.img
                      whileHover={{ scale: 1.1 }}
                      transition={{ duration: 0.5 }}
                      src={dest.image}
                      alt={dest.name}
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                    
                    {/* Tag */}
                    <div className="absolute top-4 left-4">
                      <span className="px-3 py-1 bg-amber-500 text-white text-xs font-medium rounded-full">
                        {dest.tag}
                      </span>
                    </div>

                    {/* Price Badge */}
                    <div className="absolute bottom-4 right-4">
                      <div className="bg-white/90 backdrop-blur-sm rounded-lg px-3 py-1">
                        <span className="text-gray-900 font-bold text-lg">${dest.price}</span>
                        <span className="text-gray-500 text-sm">/person</span>
                      </div>
                    </div>
                  </div>

                  {/* Content */}
                  <div className="p-6">
                    <div className="flex items-center justify-between mb-2">
                      <h3 className="text-xl font-bold text-gray-900 group-hover:text-amber-500 transition-colors">
                        {dest.name}
                      </h3>
                      <div className="flex items-center space-x-1">
                        <Star className="w-4 h-4 fill-amber-400 text-amber-400" />
                        <span className="text-sm font-medium text-gray-700">{dest.rating}</span>
                      </div>
                    </div>
                    
                    <div className="flex items-center text-gray-500 text-sm mb-4">
                      <MapPin className="w-4 h-4 mr-1" />
                      <span>{dest.country}</span>
                      <span className="mx-2">•</span>
                      <span>{dest.reviewCount.toLocaleString()} reviews</span>
                    </div>

                    <div className="flex items-center justify-between pt-4 border-t">
                      <span className="text-sm text-gray-500">Starting from</span>
                      <motion.span
                        whileHover={{ x: 5 }}
                        className="flex items-center text-amber-500 font-medium group-hover:text-amber-600"
                      >
                        Explore
                        <ArrowRight className="w-4 h-4 ml-1" />
                      </motion.span>
                    </div>
                  </div>
                </motion.div>
              </Link>
            </motion.div>
          ))}
        </motion.div>

        {/* View All */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-center mt-12"
        >
          <Link href="/destinations">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-8 py-3 border-2 border-amber-500 text-amber-500 rounded-xl font-medium hover:bg-amber-500 hover:text-white transition-all"
            >
              View All Destinations
            </motion.button>
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
