'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Lock, Unlock, Shield, Eye, EyeOff, FileText, Image } from 'lucide-react';
import { mockFiles } from '@/lib/mock-data';

export default function VaultPage() {
  const [isUnlocked, setIsUnlocked] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [password, setPassword] = useState('');

  // For demo, filter medical files as vault items
  const vaultFiles = mockFiles.filter(f => f.category === 'medical');

  const handleUnlock = (e: React.FormEvent) => {
    e.preventDefault();
    // For demo, any password works
    if (password) {
      setIsUnlocked(true);
    }
  };

  const handleLock = () => {
    setIsUnlocked(false);
    setPassword('');
  };

  return (
    <div className="min-h-screen pt-16 relative overflow-hidden">
      {/* Enhanced Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-stone-50 via-stone-100/50 to-teal-50/30">
        <div className="absolute inset-0 opacity-20">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-teal-300 rounded-full mix-blend-multiply filter blur-3xl" />
        </div>
        <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(0,0,0,0.02)_1px,transparent_1px),linear-gradient(to_bottom,rgba(0,0,0,0.02)_1px,transparent_1px)] bg-[size:64px_64px]" />
      </div>
      <div className="relative z-10">
      <div className="max-w-4xl mx-auto px-6 py-12">
        {/* Page Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-12"
        >
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-semibold text-stone-900 mb-2">Vault</h1>
              <p className="text-stone-600">Your most sensitive memories, protected</p>
            </div>
            {isUnlocked && (
              <motion.button
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                onClick={handleLock}
                className="flex items-center space-x-2 px-4 py-2 bg-stone-100 text-stone-700 rounded-lg hover:bg-stone-200 transition-colors"
              >
                <Lock className="w-4 h-4" />
                <span>Lock Vault</span>
              </motion.button>
            )}
          </div>
        </motion.div>

        <AnimatePresence mode="wait">
          {!isUnlocked ? (
            /* Locked State */
            <motion.div
              key="locked"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="max-w-md mx-auto"
            >
              <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-8 shadow-2xl border border-white/50 text-center">
                {/* Lock Icon */}
                <div className="w-20 h-20 bg-gradient-to-br from-teal-500 via-teal-600 to-emerald-600 rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-lg">
                  <Lock className="w-10 h-10 text-white" />
                </div>

                <h2 className="text-2xl font-semibold text-stone-900 mb-3">Vault is Locked</h2>
                <p className="text-stone-600 mb-8">
                  Enter your password to access your secure files
                </p>

                {/* Unlock Form */}
                <form onSubmit={handleUnlock} className="space-y-4">
                  <div className="relative">
                    <input
                      type={showPassword ? 'text' : 'password'}
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder="Enter password"
                      className="w-full px-4 py-3 bg-stone-50 border border-stone-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-600 focus:border-transparent"
                      autoFocus
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-stone-500 hover:text-stone-700"
                    >
                      {showPassword ? (
                        <EyeOff className="w-5 h-5" />
                      ) : (
                        <Eye className="w-5 h-5" />
                      )}
                    </button>
                  </div>

                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    type="submit"
                    className="w-full bg-gradient-to-r from-teal-600 via-teal-600 to-emerald-600 text-white py-3 rounded-lg font-medium hover:from-teal-700 hover:to-emerald-700 transition-all shadow-md hover:shadow-lg flex items-center justify-center"
                  >
                    <Unlock className="w-5 h-5 mr-2" />
                    Unlock Vault
                  </motion.button>
                </form>

                {/* Security Note */}
                <div className="mt-8 pt-8 border-t border-stone-200">
                  <div className="flex items-start space-x-3 text-sm text-stone-600">
                    <Shield className="w-5 h-5 text-teal-600 flex-shrink-0 mt-0.5" />
                    <p className="text-left">
                      Your vault is encrypted and protected. Only you can access these files.
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>
          ) : (
            /* Unlocked State */
            <motion.div
              key="unlocked"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
            >
              {/* Success Message */}
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                className="bg-teal-50 border border-teal-200 rounded-xl p-4 mb-6 flex items-center space-x-3"
              >
                <div className="w-10 h-10 bg-teal-600 rounded-lg flex items-center justify-center">
                  <Unlock className="w-5 h-5 text-white" />
                </div>
                <div>
                  <p className="font-medium text-teal-900">Vault Unlocked</p>
                  <p className="text-sm text-teal-700">You have access to {vaultFiles.length} secure files</p>
                </div>
              </motion.div>

              {/* Vault Files */}
              <div className="space-y-4">
                {vaultFiles.map((file, index) => {
                  const Icon = file.type === 'image' ? Image : FileText;
                  
                  return (
                    <motion.div
                      key={file.id}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: index * 0.1 }}
                      className="bg-white/80 backdrop-blur-sm rounded-xl p-6 shadow-lg border border-white/50 hover:shadow-xl transition-all"
                    >
                      <div className="flex items-start space-x-4">
                        {/* File Icon */}
                        <div className="w-12 h-12 bg-teal-50 rounded-lg flex items-center justify-center flex-shrink-0">
                          <Icon className="w-6 h-6 text-teal-700" />
                        </div>

                        {/* File Info */}
                        <div className="flex-1">
                          <h3 className="font-medium text-stone-900 mb-2">{file.name}</h3>
                          {file.summary && (
                            <p className="text-sm text-stone-600 mb-3">{file.summary}</p>
                          )}
                          
                          {/* Metadata */}
                          <div className="flex items-center space-x-4 text-xs text-stone-500">
                            <span>
                              Added {new Date(file.uploadedAt).toLocaleDateString('en-US', {
                                month: 'short',
                                day: 'numeric',
                                year: 'numeric',
                              })}
                            </span>
                            <span>•</span>
                            <span className="flex items-center">
                              <Shield className="w-3 h-3 mr-1" />
                              Encrypted
                            </span>
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  );
                })}
              </div>

              {/* Security Info */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.3 }}
                className="mt-8 bg-stone-100 rounded-xl p-6"
              >
                <div className="flex items-start space-x-4">
                  <Shield className="w-6 h-6 text-teal-700 flex-shrink-0 mt-1" />
                  <div>
                    <h3 className="font-semibold text-stone-900 mb-2">Your Security Matters</h3>
                    <p className="text-sm text-stone-600 leading-relaxed">
                      Files in your vault are encrypted with industry-standard security. 
                      They're only accessible with your password and are never shared or used for training AI models.
                    </p>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
      </div>
    </div>
  );
}
