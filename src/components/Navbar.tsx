import { useState } from 'react';
import { useAuthState } from 'react-firebase-hooks/auth';
import { auth, signInWithGoogle, logOut } from '../lib/firebase';
import { cn } from '../lib/utils';
import { NavLink, Link } from 'react-router-dom';
import { Compass, Menu, X, LogOut, User as UserIcon } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [user, loading] = useAuthState(auth);
  const [showProfileMenu, setShowProfileMenu] = useState(false);

  const navItems = [
    { name: 'Home', path: '/' },
    { name: 'Destinations', path: '/destinations' },
    { name: 'Blog', path: '/blog' },
    { name: 'Book Trip', path: '/book' },
  ];

  return (
    <nav className="fixed top-0 left-0 w-full z-50 bg-white/70 backdrop-blur-lg border-bottom border-black/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-20 items-center">
          <Link to="/" className="flex items-center space-x-1 group">
            <div className="text-2xl font-bold tracking-tight">HORIZON<span className="text-brand-accent">.</span></div>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center space-x-10">
            {navItems.map((item) => (
              <NavLink
                key={item.path}
                to={item.path}
                className={({ isActive }) =>
                  cn(
                    'text-[11px] font-bold uppercase tracking-[0.2em] transition-colors hover:text-brand-primary',
                    isActive ? 'text-brand-primary' : 'text-brand-text-muted'
                  )
                }
              >
                {item.name}
              </NavLink>
            ))}
            <Link
              to="/book"
              className="px-8 py-2 border border-brand-primary text-[11px] font-bold uppercase tracking-widest hover:bg-brand-primary hover:text-white transition-all"
            >
              Book Now
            </Link>

            {/* Auth UI */}
            <div className="relative">
              {!user ? (
                <button
                  disabled={loading}
                  onClick={signInWithGoogle}
                  className="text-[10px] font-bold uppercase tracking-[0.2em] px-4 py-2 hover:text-brand-accent transition-colors"
                >
                  {loading ? '...' : 'Sign In'}
                </button>
              ) : (
                <div className="flex items-center space-x-4">
                  <button
                    onClick={() => setShowProfileMenu(!showProfileMenu)}
                    className="w-10 h-10 rounded-full border border-brand-border p-0.5 overflow-hidden hover:border-brand-accent transition-colors"
                  >
                    {user.photoURL ? (
                      <img src={user.photoURL} alt={user.displayName || ''} className="w-full h-full rounded-full object-cover" referrerPolicy="no-referrer" />
                    ) : (
                      <div className="w-full h-full rounded-full bg-brand-muted flex items-center justify-center">
                        <UserIcon className="w-4 h-4 text-brand-text-muted" />
                      </div>
                    )}
                  </button>
                  
                  <AnimatePresence>
                    {showProfileMenu && (
                      <motion.div
                        initial={{ opacity: 0, y: 10, scale: 0.95 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: 10, scale: 0.95 }}
                        className="absolute right-0 top-full mt-4 w-48 bg-white border border-brand-border shadow-xl p-2 z-[60]"
                      >
                        <div className="px-4 py-3 border-b border-brand-border mb-2">
                          <p className="text-[10px] font-bold uppercase tracking-widest text-slate-400 mb-1">Signed in as</p>
                          <p className="text-xs font-bold truncate">{user.displayName || user.email}</p>
                        </div>
                        <button
                          onClick={() => {
                            logOut();
                            setShowProfileMenu(false);
                          }}
                          className="w-full text-left px-4 py-2 text-[10px] font-bold uppercase tracking-widest text-red-500 hover:bg-red-50 transition-colors flex items-center"
                        >
                          <LogOut className="w-3 h-3 mr-2" />
                          Sign Out
                        </button>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              )}
            </div>
          </div>

          {/* Mobile Menu Toggle */}
          <div className="md:hidden">
            <button onClick={() => setIsOpen(!isOpen)} className="p-2">
              {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Nav */}
      {isOpen && (
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="md:hidden bg-white border-t border-black/5 px-4 py-6 space-y-4 shadow-xl"
        >
          {navItems.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              onClick={() => setIsOpen(false)}
              className="block text-lg font-serif py-2 border-b border-black/5"
            >
              {item.name}
            </NavLink>
          ))}
          <Link
            to="/book"
            onClick={() => setIsOpen(false)}
            className="block w-full text-center bg-brand-primary text-white py-4 rounded-xl font-bold uppercase tracking-widest mt-4"
          >
            Start Planning
          </Link>
        </motion.div>
      )}
    </nav>
  );
}
