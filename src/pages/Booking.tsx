import { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { motion } from 'motion/react';
import { Send, CheckCircle2, Calendar, Users, MapPin, Loader2, LogIn } from 'lucide-react';
import SectionHeader from '../components/SectionHeader';
import { DESTINATIONS } from '../constants';
import { auth, db, signInWithGoogle } from '../lib/firebase';
import { useAuthState } from 'react-firebase-hooks/auth';
import { collection, addDoc, serverTimestamp } from 'firebase/firestore';

export default function Booking() {
  const [searchParams] = useSearchParams();
  const [user, loading] = useAuthState(auth);
  const [submitted, setSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    destinationId: '',
    date: '',
    guests: 1,
    message: ''
  });

  useEffect(() => {
    const destId = searchParams.get('dest');
    if (destId) {
      setFormData(prev => ({ ...prev, destinationId: destId }));
    }
  }, [searchParams]);

  useEffect(() => {
    if (user) {
      setFormData(prev => ({
        ...prev,
        fullName: prev.fullName || user.displayName || '',
        email: prev.email || user.email || ''
      }));
    }
  }, [user]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) return;

    setIsSubmitting(true);
    try {
      const docRef = await addDoc(collection(db, 'bookings'), {
        ...formData,
        userId: user.uid,
        status: 'pending',
        createdAt: serverTimestamp(),
      });

      // Send confirmation email via server API
      const destName = DESTINATIONS.find(d => d.id === formData.destinationId)?.name || 'Custom Destination';
      
      try {
        await fetch('/api/send-confirmation', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            email: formData.email,
            fullName: formData.fullName,
            destinationName: destName,
            date: formData.date,
            guests: formData.guests
          })
        });
      } catch (emailError) {
        console.error('Email sending failed (non-blocking):', emailError);
      }

      setSubmitted(true);
    } catch (error) {
      console.error('Error saving booking:', error);
      alert('Failed to submit booking. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  if (loading) {
    return (
      <div className="pt-32 pb-24 min-h-screen flex items-center justify-center">
        <Loader2 className="w-10 h-10 text-brand-accent animate-spin" />
      </div>
    );
  }

  if (!user) {
    return (
      <div className="pt-32 pb-24 min-h-screen flex items-center justify-center bg-brand-muted/10">
        <div className="text-center max-w-lg px-4">
          <SectionHeader 
            title="Sign in to Book" 
            subtitle="Secure Access" 
            description="Please sign in with your Google account to access our bespoke booking system and manage your travel itineraries."
          />
          <button 
            onClick={signInWithGoogle}
            className="flex items-center space-x-3 bg-brand-primary text-white px-10 py-5 rounded-sm font-bold uppercase tracking-widest hover:bg-brand-accent transition-all mx-auto shadow-sm"
          >
            <LogIn className="w-4 h-4" />
            <span>Continue with Google</span>
          </button>
        </div>
      </div>
    );
  }

  if (submitted) {
    return (
      <div className="pt-32 pb-24 min-h-screen flex items-center justify-center bg-brand-muted/10">
        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="text-center bg-white p-16 rounded-[40px] shadow-2xl max-w-xl mx-4"
        >
          <div className="w-20 h-20 bg-brand-accent/20 text-brand-accent rounded-full flex items-center justify-center mx-auto mb-8">
            <CheckCircle2 className="w-10 h-10" />
          </div>
          <h2 className="font-serif text-4xl font-bold mb-4">Request Received</h2>
          <p className="text-brand-primary/60 leading-relaxed mb-8">
            Thank you, {formData.fullName}. Our travel specialists are reviewing your request and will contact you within 24 hours to craft your custom itinerary.
          </p>
          <button 
            onClick={() => setSubmitted(false)}
            className="bg-brand-primary text-white px-10 py-5 rounded-full text-xs font-bold uppercase tracking-widest hover:bg-brand-accent transition-colors"
          >
            Back to Planner
          </button>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="pt-32 pb-24 min-h-screen bg-brand-muted/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
          <div>
            <SectionHeader 
              align="left"
              title="Tailor Your Experience" 
              subtitle="Booking & Inquiry" 
              description="Complete the form below to initiate your private consultation. Every journey we craft is as unique as the traveler who embarks on it."
            />
            
            <div className="space-y-10 mt-12">
              <div className="flex items-start space-x-6">
                <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center shadow-sm flex-shrink-0">
                  <MapPin className="w-5 h-5 text-brand-accent" />
                </div>
                <div>
                  <h4 className="font-serif text-xl font-bold mb-2">Curated Locations</h4>
                  <p className="text-brand-primary/60 text-sm leading-relaxed">Access to properties and experiences not available through standard booking platforms.</p>
                </div>
              </div>
              <div className="flex items-start space-x-6">
                <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center shadow-sm flex-shrink-0">
                  <Calendar className="w-5 h-5 text-brand-accent" />
                </div>
                <div>
                  <h4 className="font-serif text-xl font-bold mb-2">Flexible Planning</h4>
                  <p className="text-brand-primary/60 text-sm leading-relaxed">Changes allowed up to 30 days before departure for ultimate peace of mind.</p>
                </div>
              </div>
              <div className="flex items-start space-x-6">
                <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center shadow-sm flex-shrink-0">
                  <Users className="w-5 h-5 text-brand-accent" />
                </div>
                <div>
                  <h4 className="font-serif text-xl font-bold mb-2">24/7 Concierge</h4>
                  <p className="text-brand-primary/60 text-sm leading-relaxed">A dedicated specialist remains on call throughout your entire journey.</p>
                </div>
              </div>
            </div>
          </div>

          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="bg-slate-50 p-10 md:p-16 border border-brand-border"
          >
            <form onSubmit={handleSubmit} className="space-y-8 text-slate-900">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="space-y-2">
                  <label className="text-[10px] font-bold uppercase tracking-widest text-slate-400 block ml-1">Full Name</label>
                  <input 
                    required
                    type="text" 
                    className="w-full bg-transparent border-b border-slate-300 py-3 px-1 text-sm focus:outline-none focus:border-brand-accent transition-all"
                    placeholder="John Doe"
                    value={formData.fullName}
                    onChange={e => setFormData({ ...formData, fullName: e.target.value })}
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-bold uppercase tracking-widest text-slate-400 block ml-1">Email Address</label>
                  <input 
                    required
                    type="email" 
                    className="w-full bg-transparent border-b border-slate-300 py-3 px-1 text-sm focus:outline-none focus:border-brand-accent transition-all"
                    placeholder="john@luxury.com"
                    value={formData.email}
                    onChange={e => setFormData({ ...formData, email: e.target.value })}
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-[10px] font-bold uppercase tracking-widest text-slate-400 block ml-1">Preferred Destination</label>
                <select 
                  required
                  className="w-full bg-transparent border-b border-slate-300 py-3 px-1 text-sm focus:outline-none focus:border-brand-accent transition-all appearance-none"
                  value={formData.destinationId}
                  onChange={e => setFormData({ ...formData, destinationId: e.target.value })}
                >
                  <option value="">Select a region</option>
                  {DESTINATIONS.map(d => (
                    <option key={d.id} value={d.id}>{d.name} — {d.location}</option>
                  ))}
                  <option value="custom">Bespoke Inquiry</option>
                </select>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="space-y-2">
                  <label className="text-[10px] font-bold uppercase tracking-widest text-slate-400 block ml-1">Desired Dates</label>
                  <input 
                    required
                    type="date" 
                    className="w-full bg-transparent border-b border-slate-300 py-3 px-1 text-sm focus:outline-none focus:border-brand-accent transition-all"
                    value={formData.date}
                    onChange={e => setFormData({ ...formData, date: e.target.value })}
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-bold uppercase tracking-widest text-slate-400 block ml-1">Number of Travelers</label>
                  <input 
                    required
                    type="number" 
                    min="1"
                    className="w-full bg-transparent border-b border-slate-300 py-3 px-1 text-sm focus:outline-none focus:border-brand-accent transition-all"
                    value={formData.guests}
                    onChange={e => setFormData({ ...formData, guests: parseInt(e.target.value) })}
                  />
                </div>
              </div>

              <button 
                type="submit"
                disabled={isSubmitting}
                className="w-full bg-brand-primary text-white py-5 text-[11px] font-bold uppercase tracking-[0.3em] hover:bg-brand-accent transition-all shadow-sm disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center"
              >
                {isSubmitting ? (
                  <>
                    <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                    <span>Processing...</span>
                  </>
                ) : (
                  <span>Request Itinerary</span>
                )}
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
