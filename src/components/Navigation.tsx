'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Inbox, Calendar, Bell, Lock } from 'lucide-react';
import { motion } from 'framer-motion';

const navItems = [
  { href: '/inbox', label: 'Inbox', icon: Inbox },
  { href: '/timeline', label: 'Timeline', icon: Calendar },
  { href: '/reminders', label: 'Reminders', icon: Bell },
  { href: '/vault', label: 'Vault', icon: Lock },
];

export default function Navigation() {
  const pathname = usePathname();

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-white/90 backdrop-blur-xl border-b border-stone-200/50 shadow-sm">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link href="/inbox" className="flex items-center space-x-2 group">
            <div className="w-8 h-8 bg-gradient-to-br from-teal-500 via-teal-600 to-emerald-600 rounded-lg flex items-center justify-center shadow-md group-hover:shadow-lg transition-all group-hover:scale-105">
              <span className="text-white font-bold text-sm">m</span>
            </div>
            <span className="font-semibold text-stone-900 bg-gradient-to-r from-teal-700 to-emerald-700 bg-clip-text text-transparent">miRecall</span>
          </Link>

          {/* Navigation Items */}
          <div className="flex items-center space-x-1">
            {navItems.map((item) => {
              const isActive = pathname === item.href;
              const Icon = item.icon;
              
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className="relative px-4 py-2 rounded-lg text-sm font-medium transition-colors"
                >
                  <div className="flex items-center space-x-2">
                    <Icon className={`w-4 h-4 ${isActive ? 'text-teal-700' : 'text-stone-600'}`} />
                    <span className={isActive ? 'text-teal-700' : 'text-stone-600 hover:text-stone-900'}>
                      {item.label}
                    </span>
                  </div>
                  
                  {isActive && (
                    <motion.div
                      layoutId="activeTab"
                      className="absolute inset-0 bg-gradient-to-r from-teal-50 to-emerald-50 rounded-lg -z-10 shadow-sm"
                      transition={{ type: 'spring', bounce: 0.2, duration: 0.6 }}
                    />
                  )}
                </Link>
              );
            })}
          </div>

          {/* User Avatar */}
          <div className="w-8 h-8 bg-gradient-to-br from-stone-200 via-stone-300 to-stone-400 rounded-full shadow-sm" />
        </div>
      </div>
    </nav>
  );
}
