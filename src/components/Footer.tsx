import { Link } from 'react-router-dom';
import { Compass, Instagram, Twitter, Facebook } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-white border-t border-brand-border py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="flex items-center space-x-1">
            <span className="text-xl font-bold tracking-tight">HORIZON<span className="text-brand-accent">.</span></span>
          </div>
          
          <div className="flex space-x-10 text-[10px] font-bold uppercase tracking-[0.3em] text-slate-400">
            <a href="#" className="hover:text-brand-primary transition-colors">Instagram</a>
            <a href="#" className="hover:text-brand-primary transition-colors">Vimeo</a>
            <a href="#" className="hover:text-brand-primary transition-colors">Twitter</a>
          </div>

          <div className="text-[10px] text-slate-400 uppercase tracking-widest">
            &copy; 2024 Horizon Travel Agency. All Rights Reserved.
          </div>
        </div>
      </div>
    </footer>
  );
}
