import { MapPin, Star } from 'lucide-react';
import { motion } from 'motion/react';
import { Destination } from '../types';
import { Link } from 'react-router-dom';

interface Props {
  destination: Destination;
}

export default function DestinationCard({ destination }: Props) {
  return (
    <motion.div
      whileHover={{ y: -4 }}
      className="group relative bg-white border border-brand-border overflow-hidden transition-all duration-500"
    >
      <div className="aspect-[16/10] overflow-hidden bg-slate-100">
        <img
          src={destination.image}
          alt={destination.name}
          className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110"
          referrerPolicy="no-referrer"
        />
      </div>
      
      <div className="p-8">
        <div className="flex items-center text-brand-accent mb-3">
          <span className="text-[10px] uppercase tracking-[0.2em] font-bold">{destination.location}</span>
        </div>
        <h3 className="text-2xl font-medium mb-3 group-hover:text-brand-accent transition-colors tracking-tight">
          {destination.name}
        </h3>
        <p className="text-brand-text-muted text-sm mb-8 line-clamp-2 leading-relaxed font-light">
          {destination.description}
        </p>
        
        <div className="flex items-center justify-between pt-6 border-t border-brand-border">
          <div>
            <span className="text-[10px] text-slate-400 uppercase tracking-widest block mb-1">From</span>
            <span className="text-xl font-medium">${destination.price}</span>
          </div>
          <Link
            to={`/book?dest=${destination.id}`}
            className="px-6 py-2 border border-brand-primary text-[10px] font-bold uppercase tracking-widest hover:bg-brand-primary hover:text-white transition-all"
          >
            Details
          </Link>
        </div>
      </div>
    </motion.div>
  );
}

import { Compass } from 'lucide-react';
