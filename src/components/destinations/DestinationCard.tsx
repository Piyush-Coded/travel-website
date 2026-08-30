'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { Star, MapPin, Heart } from 'lucide-react';
import { useState } from 'react';

interface DestinationCardProps {
  id: string;
  name: string;
  country: string;
  image: string;
  price: number;
  rating: number;
  reviewCount: number;
  featured?: boolean;
}

export default function DestinationCard({
  id,
  name,
  country,
  image,
  price,
  rating,
  reviewCount,
  featured,
}: DestinationCardProps) {
  const [isLiked, setIsLiked] = useState(false);

  return (
    <motion.div
      whileHover={{ y: -8 }}
      className="group bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300"
    >
      <Link href={`/destinations/${id}`}>
        {/* Image */}
        <div className="relative h-64 overflow-hidden">
          <motion.img
            whileHover={{ scale: 1.1 }}
            transition={{ duration: 0.5 }}
            src={image}
            alt={name}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />

          {/* Wishlist Button */}
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            onClick={(e) => {
              e.preventDefault();
              setIsLiked(!isLiked);
            }}
            className="absolute top-4 right-4 w-10 h-10 bg-white/90 backdrop-blur-sm rounded-full flex items-center justify-center"
          >
            <Heart
              className={`w-5 h-5 transition-colors ${
                isLiked ? 'fill-red-500 text-red-500' : 'text-gray-600'
              }`}
            />
          </motion.button>

          {/* Featured Badge */}
          {featured && (
            <div className="absolute top-4 left-4">
              <span className="px-3 py-1 bg-amber-500 text-white text-xs font-medium rounded-full">
                Featured
              </span>
            </div>
          )}

          {/* Price Badge */}
          <div className="absolute bottom-4 right-4">
            <div className="bg-white/90 backdrop-blur-sm rounded-lg px-3 py-1">
              <span className="text-gray-900 font-bold text-lg">${price}</span>
              <span className="text-gray-500 text-sm">/person</span>
            </div>
          </div>
        </div>

        {/* Content */}
        <div className="p-6">
          <div className="flex items-center justify-between mb-2">
            <h3 className="text-xl font-bold text-gray-900 group-hover:text-amber-500 transition-colors">
              {name}
            </h3>
            <div className="flex items-center space-x-1">
              <Star className="w-4 h-4 fill-amber-400 text-amber-400" />
              <span className="text-sm font-medium text-gray-700">{rating}</span>
            </div>
          </div>

          <div className="flex items-center text-gray-500 text-sm">
            <MapPin className="w-4 h-4 mr-1" />
            <span>{country}</span>
            <span className="mx-2">•</span>
            <span>{reviewCount.toLocaleString()} reviews</span>
          </div>
        </div>
      </Link>
    </motion.div>
  );
}
