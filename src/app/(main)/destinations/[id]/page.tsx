'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { Star, MapPin, Calendar, Users, Check, Heart, Share2, ChevronLeft, ChevronRight } from 'lucide-react';
import Button from '@/components/ui/Button';
import Input from '@/components/ui/Input';

const mockDestination = {
  id: '1',
  name: 'Santorini',
  country: 'Greece',
  description: 'Experience the magic of Santorini with its iconic blue-domed churches, stunning sunsets, and beautiful beaches.',
  longDesc: 'Santorini is one of the most breathtaking islands in the world. Known for its dramatic views, stunning sunsets over the caldera, and whitewashed villages perched on volcanic cliffs. The island offers a perfect blend of natural beauty, rich history, and luxurious experiences.',
  images: [
    'https://images.unsplash.com/photo-1570077188670-e3a8d69ac5ff?w=1200&q=80',
    'https://images.unsplash.com/photo-1613395877344-13d4a8e0d49e?w=1200&q=80',
    'https://images.unsplash.com/photo-1533105079780-92b9be482077?w=1200&q=80',
    'https://images.unsplash.com/photo-1504512485720-7d83a16ee930?w=1200&q=80',
  ],
  price: 1299,
  rating: 4.9,
  reviewCount: 2847,
  highlights: [
    'Caldera sunset views',
    'Private infinity pool villa',
    'Wine tasting tour',
    'Catamaran cruise',
    'Ancient Akrotiri visit',
    'Traditional cooking class',
  ],
  includes: [
    '5 nights luxury accommodation',
    'Airport transfers',
    'Daily breakfast',
    'Wine tasting tour',
    'Catamaran sunset cruise',
  ],
  reviews: [
    {
      id: 1,
      name: 'Sarah Johnson',
      avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&q=80',
      rating: 5,
      comment: 'Absolutely magical! The sunsets were unreal and the villa was stunning.',
      date: '2024-01-15',
    },
    {
      id: 2,
      name: 'Michael Chen',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&q=80',
      rating: 5,
      comment: 'Perfect honeymoon destination. Everything was beautifully arranged.',
      date: '2024-01-10',
    },
  ],
};

export default function DestinationDetailPage() {
  const [currentImage, setCurrentImage] = useState(0);
  const [travelers, setTravelers] = useState(2);
  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');
  const [isWishlisted, setIsWishlisted] = useState(false);

  const destination = mockDestination;

  return (
    <div className="min-h-screen bg-gray-50 pt-20">
      {/* Image Gallery */}
      <div className="relative h-[60vh] min-h-[500px]">
        <motion.div
          key={currentImage}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5 }}
          className="absolute inset-0"
        >
          <img
            src={destination.images[currentImage]}
            alt={destination.name}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
        </motion.div>

        {/* Navigation Arrows */}
        <button
          onClick={() => setCurrentImage((prev) => (prev - 1 + destination.images.length) % destination.images.length)}
          className="absolute left-4 top-1/2 -translate-y-1/2 w-12 h-12 bg-white/90 rounded-full flex items-center justify-center text-gray-800 hover:bg-white transition-colors"
        >
          <ChevronLeft className="w-6 h-6" />
        </button>
        <button
          onClick={() => setCurrentImage((prev) => (prev + 1) % destination.images.length)}
          className="absolute right-4 top-1/2 -translate-y-1/2 w-12 h-12 bg-white/90 rounded-full flex items-center justify-center text-gray-800 hover:bg-white transition-colors"
        >
          <ChevronRight className="w-6 h-6" />
        </button>

        {/* Image Indicators */}
        <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex space-x-2">
          {destination.images.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentImage(index)}
              className={`w-2 h-2 rounded-full transition-all ${
                index === currentImage ? 'w-8 bg-white' : 'bg-white/50'
              }`}
            />
          ))}
        </div>

        {/* Actions */}
        <div className="absolute top-4 right-4 flex space-x-2">
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            onClick={() => setIsWishlisted(!isWishlisted)}
            className="w-12 h-12 bg-white/90 rounded-full flex items-center justify-center"
          >
            <Heart className={`w-5 h-5 ${isWishlisted ? 'fill-red-500 text-red-500' : 'text-gray-600'}`} />
          </motion.button>
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            className="w-12 h-12 bg-white/90 rounded-full flex items-center justify-center"
          >
            <Share2 className="w-5 h-5 text-gray-600" />
          </motion.button>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-20 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-white rounded-2xl shadow-lg p-8"
            >
              {/* Header */}
              <div className="flex items-start justify-between mb-6">
                <div>
                  <h1 className="text-3xl font-bold text-gray-900 mb-2">{destination.name}</h1>
                  <div className="flex items-center text-gray-600">
                    <MapPin className="w-5 h-5 mr-1" />
                    <span>{destination.country}</span>
                  </div>
                </div>
                <div className="text-right">
                  <div className="flex items-center space-x-1 mb-1">
                    <Star className="w-5 h-5 fill-amber-400 text-amber-400" />
                    <span className="font-bold text-lg">{destination.rating}</span>
                  </div>
                  <span className="text-sm text-gray-500">{destination.reviewCount.toLocaleString()} reviews</span>
                </div>
              </div>

              {/* Description */}
              <p className="text-gray-600 leading-relaxed mb-8">{destination.longDesc}</p>

              {/* Highlights */}
              <div className="mb-8">
                <h3 className="text-xl font-bold text-gray-900 mb-4">Highlights</h3>
                <div className="grid grid-cols-2 gap-4">
                  {destination.highlights.map((highlight) => (
                    <div key={highlight} className="flex items-center space-x-3">
                      <div className="w-6 h-6 bg-amber-100 rounded-full flex items-center justify-center">
                        <Check className="w-4 h-4 text-amber-500" />
                      </div>
                      <span className="text-gray-700">{highlight}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Includes */}
              <div className="mb-8">
                <h3 className="text-xl font-bold text-gray-900 mb-4">What&apos;s Included</h3>
                <ul className="space-y-3">
                  {destination.includes.map((item) => (
                    <li key={item} className="flex items-center space-x-3">
                      <Check className="w-5 h-5 text-green-500" />
                      <span className="text-gray-700">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Reviews */}
              <div>
                <h3 className="text-xl font-bold text-gray-900 mb-4">Guest Reviews</h3>
                <div className="space-y-4">
                  {destination.reviews.map((review) => (
                    <div key={review.id} className="bg-gray-50 rounded-xl p-4">
                      <div className="flex items-center space-x-3 mb-3">
                        <img
                          src={review.avatar}
                          alt={review.name}
                          className="w-10 h-10 rounded-full object-cover"
                        />
                        <div>
                          <h4 className="font-medium text-gray-900">{review.name}</h4>
                          <div className="flex items-center space-x-1">
                            {[...Array(review.rating)].map((_, i) => (
                              <Star key={i} className="w-3 h-3 fill-amber-400 text-amber-400" />
                            ))}
                          </div>
                        </div>
                        <span className="text-sm text-gray-500 ml-auto">{review.date}</span>
                      </div>
                      <p className="text-gray-700">{review.comment}</p>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          </div>

          {/* Booking Sidebar */}
          <div className="lg:col-span-1">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="bg-white rounded-2xl shadow-lg p-6 sticky top-24"
            >
              <div className="mb-6">
                <div className="flex items-baseline space-x-2">
                  <span className="text-3xl font-bold text-gray-900">${destination.price}</span>
                  <span className="text-gray-500">/person</span>
                </div>
              </div>

              <div className="space-y-4 mb-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Check In</label>
                  <div className="relative">
                    <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                    <input
                      type="date"
                      value={startDate}
                      onChange={(e) => setStartDate(e.target.value)}
                      className="w-full pl-10 pr-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-amber-500"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Check Out</label>
                  <div className="relative">
                    <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                    <input
                      type="date"
                      value={endDate}
                      onChange={(e) => setEndDate(e.target.value)}
                      className="w-full pl-10 pr-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-amber-500"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Travelers</label>
                  <div className="relative">
                    <Users className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                    <select
                      value={travelers}
                      onChange={(e) => setTravelers(parseInt(e.target.value))}
                      className="w-full pl-10 pr-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-amber-500 appearance-none"
                    >
                      {[1, 2, 3, 4, 5, 6, 7, 8].map((num) => (
                        <option key={num} value={num}>
                          {num} {num === 1 ? 'Traveler' : 'Travelers'}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>
              </div>

              <div className="border-t pt-4 mb-6">
                <div className="flex justify-between mb-2">
                  <span className="text-gray-600">${destination.price} x {travelers} travelers</span>
                  <span className="text-gray-900">${destination.price * travelers}</span>
                </div>
                <div className="flex justify-between mb-2">
                  <span className="text-gray-600">Service fee</span>
                  <span className="text-gray-900">$99</span>
                </div>
                <div className="flex justify-between font-bold text-lg pt-2 border-t">
                  <span>Total</span>
                  <span>${destination.price * travelers + 99}</span>
                </div>
              </div>

              <Button className="w-full" size="lg">
                Book Now
              </Button>

              <p className="text-center text-sm text-gray-500 mt-4">
                Free cancellation up to 48 hours before
              </p>
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
}
