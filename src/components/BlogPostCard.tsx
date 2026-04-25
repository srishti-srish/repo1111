import { Link } from 'react-router-dom';
import { Calendar, User, ArrowRight } from 'lucide-react';
import { BlogPost } from '../types';

interface Props {
  post: BlogPost;
}

export default function BlogPostCard({ post }: Props) {
  return (
    <div className="group border-t border-brand-border pt-10">
      <div className="flex flex-col md:flex-row gap-8">
        <div className="w-full md:w-1/3 aspect-[16/10] overflow-hidden bg-slate-100">
          <img
            src={post.image}
            alt={post.title}
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
            referrerPolicy="no-referrer"
          />
        </div>
        
        <div className="flex-1">
          <div className="flex items-center space-x-4 mb-3 text-[10px] uppercase tracking-widest font-bold text-slate-400">
            <span className="text-brand-accent">{post.category}</span>
            <span>&bull;</span>
            <span>{post.date}</span>
          </div>
          
          <h3 className="text-2xl font-medium mb-4 line-clamp-2 transition-colors group-hover:text-brand-accent tracking-tight">
            {post.title}
          </h3>
          <p className="text-brand-text-muted text-sm mb-6 line-clamp-2 leading-relaxed font-light">
            {post.excerpt}
          </p>
          
          <Link to={`/blog`} className="inline-flex items-center text-[10px] font-bold uppercase tracking-widest text-brand-accent hover:text-brand-primary transition-colors">
            Read Journal
            <ArrowRight className="w-3 h-3 ml-2" />
          </Link>
        </div>
      </div>
    </div>
  );
}
