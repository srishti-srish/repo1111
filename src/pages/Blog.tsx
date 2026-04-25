import SectionHeader from '../components/SectionHeader';
import BlogPostCard from '../components/BlogPostCard';
import { BLOG_POSTS } from '../constants';
import { motion } from 'motion/react';

export default function Blog() {
  return (
    <div className="pt-32 pb-24 min-h-screen bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader 
          title="The Traveler's Journal" 
          subtitle="Insight & Inspiration" 
          description="Dive into our collection of travel guides, stories from the road, and professional advice for your next adventure."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-20">
          {BLOG_POSTS.map((post, i) => (
            <motion.div
              key={post.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.2 }}
            >
              <BlogPostCard post={post} />
            </motion.div>
          ))}
        </div>

        <div className="mt-20 p-12 lg:p-20 bg-brand-primary text-white rounded-[40px] text-center relative overflow-hidden">
           <div className="relative z-10">
              <h3 className="font-serif text-3xl md:text-5xl font-bold mb-6">Become a Guest Writer</h3>
              <p className="max-w-2xl mx-auto mb-10 opacity-70 leading-relaxed">
                Do you have an extraordinary story to tell? We are always looking for passionate travelers to share their unique perspectives with our community.
              </p>
              <button className="bg-brand-accent text-brand-primary px-10 py-5 rounded-full text-xs font-bold uppercase tracking-widest hover:bg-white transition-all">
                Submit Your Pitch
              </button>
           </div>
           <div className="absolute top-0 right-0 p-10 opacity-10">
              <img src="https://images.unsplash.com/photo-1452421822248-d4c2b47f0c81?auto=format&fit=crop&q=80&w=600" alt="Pen" className="w-64 h-64 object-cover" />
           </div>
        </div>
      </div>
    </div>
  );
}
