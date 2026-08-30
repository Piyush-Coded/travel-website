'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { 
  User, 
  Mail, 
  MapPin, 
  Calendar, 
  Heart, 
  CreditCard, 
  Settings, 
  LogOut,
  TrendingUp,
  Star,
  Compass
} from 'lucide-react';
import Button from '@/components/ui/Button';

const stats = [
  { label: 'Trips Taken', value: '12', icon: Compass, color: 'bg-amber-500' },
  { label: 'Countries Visited', value: '8', icon: MapPin, color: 'bg-emerald-500' },
  { label: 'Wishlist Items', value: '5', icon: Heart, color: 'bg-pink-500' },
  { label: 'Total Spent', value: '$15.2K', icon: CreditCard, color: 'bg-purple-500' },
];

const menuItems = [
  { label: 'My Profile', icon: User, href: '/dashboard/profile' },
  { label: 'My Bookings', icon: Calendar, href: '/bookings' },
  { label: 'Wishlist', icon: Heart, href: '/wishlist' },
  { label: 'Settings', icon: Settings, href: '/dashboard/settings' },
];

export default function DashboardPage() {
  return (
    <div className="min-h-screen bg-gray-50 pt-24 pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-gradient-to-r from-amber-500 to-orange-500 rounded-3xl p-8 text-white mb-8"
        >
          <div className="flex flex-col md:flex-row items-center justify-between">
            <div className="flex items-center space-x-6 mb-6 md:mb-0">
              <div className="w-20 h-20 bg-white/20 rounded-full flex items-center justify-center">
                <User className="w-10 h-10" />
              </div>
              <div>
                <h1 className="text-3xl font-bold">Welcome back, Traveler!</h1>
                <p className="text-white/80">Ready for your next adventure?</p>
              </div>
            </div>
            <Link href="/destinations">
              <Button className="bg-white text-amber-500 hover:bg-gray-100">
                <Compass className="w-5 h-5 mr-2" />
                Explore Destinations
              </Button>
            </Link>
          </div>
        </motion.div>

        {/* Stats Grid */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-8"
        >
          {stats.map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 + index * 0.05 }}
              className="bg-white rounded-2xl shadow-lg p-6"
            >
              <div className={`w-12 h-12 ${stat.color} rounded-xl flex items-center justify-center mb-4`}>
                <stat.icon className="w-6 h-6 text-white" />
              </div>
              <div className="text-3xl font-bold text-gray-900 mb-1">{stat.value}</div>
              <div className="text-gray-500 text-sm">{stat.label}</div>
            </motion.div>
          ))}
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Menu */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
            className="bg-white rounded-2xl shadow-lg p-6"
          >
            <div className="space-y-2">
              {menuItems.map((item) => (
                <Link
                  key={item.label}
                  href={item.href}
                  className="flex items-center space-x-3 px-4 py-3 rounded-xl hover:bg-gray-50 transition-colors group"
                >
                  <item.icon className="w-5 h-5 text-gray-400 group-hover:text-amber-500 transition-colors" />
                  <span className="text-gray-700 group-hover:text-gray-900 font-medium">
                    {item.label}
                  </span>
                </Link>
              ))}
              <button className="flex items-center space-x-3 px-4 py-3 rounded-xl hover:bg-red-50 transition-colors w-full text-left group">
                <LogOut className="w-5 h-5 text-gray-400 group-hover:text-red-500 transition-colors" />
                <span className="text-gray-700 group-hover:text-red-500 font-medium">Sign Out</span>
              </button>
            </div>
          </motion.div>

          {/* Recent Activity */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="lg:col-span-2 bg-white rounded-2xl shadow-lg p-6"
          >
            <h2 className="text-xl font-bold text-gray-900 mb-6">Recent Activity</h2>
            <div className="space-y-4">
              {[
                {
                  type: 'booking',
                  title: 'Booked Santorini Trip',
                  date: '2 days ago',
                  icon: Calendar,
                  color: 'bg-amber-100 text-amber-600',
                },
                {
                  type: 'wishlist',
                  title: 'Added Bali to Wishlist',
                  date: '5 days ago',
                  icon: Heart,
                  color: 'bg-pink-100 text-pink-600',
                },
                {
                  type: 'review',
                  title: 'Reviewed Tokyo Trip',
                  date: '1 week ago',
                  icon: Star,
                  color: 'bg-purple-100 text-purple-600',
                },
                {
                  type: 'booking',
                  title: 'Booked Swiss Alps Trip',
                  date: '2 weeks ago',
                  icon: Calendar,
                  color: 'bg-amber-100 text-amber-600',
                },
              ].map((activity, index) => (
                <div
                  key={index}
                  className="flex items-center space-x-4 p-4 bg-gray-50 rounded-xl"
                >
                  <div className={`w-10 h-10 ${activity.color} rounded-full flex items-center justify-center`}>
                    <activity.icon className="w-5 h-5" />
                  </div>
                  <div className="flex-1">
                    <h4 className="font-medium text-gray-900">{activity.title}</h4>
                    <p className="text-sm text-gray-500">{activity.date}</p>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
