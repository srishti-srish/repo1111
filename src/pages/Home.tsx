import { motion } from 'motion/react';
import { ArrowDown, Compass, Play, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import SectionHeader from '../components/SectionHeader';
import DestinationCard from '../components/DestinationCard';
import ReviewCard from '../components/ReviewCard';
import BlogPostCard from '../components/BlogPostCard';
import { DESTINATIONS, REVIEWS, BLOG_POSTS } from '../constants';

export default function Home() {
  return (
    <div className="overflow-hidden">
      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center pt-20">
        <div className="absolute inset-0 z-0">
          <img
            src="https://images.unsplash.com/photo-1544526226-d45680165548?auto=format&fit=crop&q=80&w=2000"
            alt="Hero Background"
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-black/40" />
        </div>

        <div className="relative z-10 text-left w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-[60px] md:text-[90px] lg:text-[120px] leading-[0.85] font-light tracking-tighter text-white mb-10"
          >
            Escape to the <br />
            <span className="font-medium text-brand-accent">Extraordinary.</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-white/70 text-lg md:text-xl max-w-lg mb-12 font-light leading-relaxed"
          >
            Curated travel experiences for the discerning wanderer. Discover hidden corners of the globe with our expert local guides.
          </motion.p>
          
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="flex items-center space-x-6"
          >
            <Link
              to="/book"
              className="bg-white text-brand-primary px-10 py-4 text-xs font-bold uppercase tracking-[0.2em] hover:bg-brand-accent hover:text-white transition-all"
            >
              Check Availability
            </Link>
          </motion.div>
        </div>

        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
          className="absolute bottom-12 left-1/2 -translate-x-1/2 text-white/40 cursor-pointer"
        >
          <ArrowDown className="w-6 h-6" />
        </motion.div>
      </section>

      {/* Stats/Intro Section */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-16">
            <div className="space-y-4">
              <h3 className="text-5xl font-serif font-bold text-brand-accent">98%</h3>
              <p className="text-sm font-bold uppercase tracking-widest opacity-40">Client Satisfaction</p>
              <p className="text-brand-primary/60 leading-relaxed">Our commitment to excellence ensures every single guest returns with stories for a lifetime.</p>
            </div>
            <div className="space-y-4">
              <h3 className="text-5xl font-serif font-bold text-brand-accent">250+</h3>
              <p className="text-sm font-bold uppercase tracking-widest opacity-40">Destinations</p>
              <p className="text-brand-primary/60 leading-relaxed">From the peaks of the Andes to the private islands of the Maldives, we cover the globe.</p>
            </div>
            <div className="space-y-4">
              <h3 className="text-5xl font-serif font-bold text-brand-accent">15+</h3>
              <p className="text-sm font-bold uppercase tracking-widest opacity-40">Years Experience</p>
              <p className="text-brand-primary/60 leading-relaxed">Nearly two decades of building relationships with the world's most exclusive properties.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Destinations */}
      <section className="py-24 bg-brand-muted/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
            <div className="md:w-2/3">
              <SectionHeader 
                title="Curated Escapes" 
                subtitle="The Collection" 
                align="left"
                description="Expertly selected destinations that represent the pinnacle of travel experiences globally."
              />
            </div>
            <Link to="/destinations" className="flex items-center space-x-2 text-brand-accent font-bold text-xs uppercase tracking-widest mb-20 group">
              <span>View All Destinations</span>
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {DESTINATIONS.slice(0, 3).map((dest, i) => (
              <motion.div
                key={dest.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                viewport={{ once: true }}
              >
                <DestinationCard destination={dest} />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader 
            title="Voices of the Wanderer" 
            subtitle="Testimonials" 
            description="The most rewarding part of our work is the feedback from our valued clients who trust us with their most precious hours."
          />
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {REVIEWS.map((review, i) => (
              <motion.div
                key={review.id}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ delay: i * 0.1 }}
                viewport={{ once: true }}
              >
                <ReviewCard review={review} />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 relative overflow-hidden bg-brand-primary text-white">
        <div className="absolute inset-0 opacity-20">
          <img 
            src="https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?auto=format&fit=crop&q=80&w=2000" 
            alt="CTA Background" 
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
        </div>
        <div className="max-w-4xl mx-auto text-center px-4 relative z-10">
          <SectionHeader 
            light
            title="Ready to Start Your Chapter?" 
            subtitle="Book Your Experience" 
            description="Your dream journey is just a conversation away. Let our experts craft an itinerary that speaks to your soul."
          />
          <Link
            to="/book"
            className="bg-brand-accent text-brand-primary px-12 py-6 rounded-full text-sm font-bold uppercase tracking-widest hover:bg-white transition-all shadow-2xl hover:scale-105 inline-block"
          >
            Connect With a Specialist
          </Link>
        </div>
      </section>

      {/* Blog Section */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
            <div className="md:w-2/3">
              <SectionHeader 
                title="Traveler's Chronicles" 
                subtitle="The Blog" 
                align="left"
                description="Insights, guides, and inspiration from our lead navigators roaming across five continents."
              />
            </div>
            <Link to="/blog" className="flex items-center space-x-2 text-brand-accent font-bold text-xs uppercase tracking-widest mb-20 group">
              <span>Visit the Blog</span>
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-16">
            {BLOG_POSTS.map((post, i) => (
              <motion.div
                 key={post.id}
                 initial={{ opacity: 0, x: i % 2 === 0 ? -20 : 20 }}
                 whileInView={{ opacity: 1, x: 0 }}
                 viewport={{ once: true }}
              >
                <BlogPostCard post={post} />
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
