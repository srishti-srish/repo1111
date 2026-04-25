import SectionHeader from '../components/SectionHeader';
import DestinationCard from '../components/DestinationCard';
import { DESTINATIONS } from '../constants';
import { motion } from 'motion/react';

export default function Destinations() {
  return (
    <div className="pt-32 pb-24 min-h-screen bg-brand-muted/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader 
          title="Explore Our Destinations" 
          subtitle="World Collection" 
          description="From mountain retreats to coastal havens, discover our elite collection of global escapes."
        />
        
        <div className="flex flex-wrap items-center justify-center gap-4 mb-20">
          {['All Categories', 'Luxury', 'Romantic', 'Adventure', 'Culture', 'Beach'].map((cat) => (
            <button
              key={cat}
              className="px-6 py-2 rounded-full border border-black/10 text-xs font-bold font-sans uppercase tracking-widest transition-all hover:border-brand-accent hover:text-brand-accent"
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
          {DESTINATIONS.map((dest, i) => (
            <motion.div
              key={dest.id}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: i * 0.1 }}
            >
              <DestinationCard destination={dest} />
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
