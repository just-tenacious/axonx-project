import React from 'react';
import HeroSection from './LandingPageComponents/HeroSection';
import CorePillars from './LandingPageComponents/CorePillars';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { Button } from '../components/ui/Button';
import { BrainCircuit, ArrowRight, Zap, Globe, Shield } from 'lucide-react';

export default function LandingPage() {
  const navigate = useNavigate();
  const fadeInUp = {
    initial: { opacity: 0, y: 30 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, margin: "-100px" },
    transition: { duration: 0.6 }
  };

  return (
    <div className="flex flex-col min-h-screen">
      <HeroSection />
      <CorePillars fadeInUp={fadeInUp} />
      
      {/* Exploration teaser */}
      <section className="w-full py-32 bg-background relative overflow-hidden">
        {/* Animated Background Elements */}
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-primary/5 via-transparent to-transparent"></div>
        <motion.div 
          animate={{ 
            y: [0, -20, 0],
            rotate: [0, 5, 0]
          }}
          transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-20 left-20 opacity-20 text-primary"
        >
          <Globe size={120} />
        </motion.div>
        <motion.div 
          animate={{ 
            y: [0, 20, 0],
            rotate: [0, -5, 0]
          }}
          transition={{ duration: 7, repeat: Infinity, ease: "easeInOut", delay: 1 }}
          className="absolute bottom-20 right-20 opacity-20 text-primary"
        >
          <Zap size={100} />
        </motion.div>

        <div className="container px-4 md:px-6 relative z-10">
           <div className="max-w-4xl mx-auto text-center bg-card/30 backdrop-blur-3xl border border-white/5 p-12 md:p-20 rounded-[3rem] shadow-2xl relative">
              <div className="absolute -top-10 left-1/2 -translate-x-1/2 w-20 h-20 bg-primary rounded-3xl flex items-center justify-center shadow-2xl shadow-primary/40">
                <BrainCircuit className="w-10 h-10 text-white" />
              </div>
              
              <motion.div {...fadeInUp} className="space-y-8 mt-10">
                <h2 className="text-4xl md:text-6xl font-black tracking-tighter leading-tight">
                  The Network <span className="text-primary italic">Awaits</span> Your Presence.
                </h2>
                <p className="text-xl text-muted-foreground font-medium max-w-2xl mx-auto leading-relaxed">
                  Step beyond the landing page into a massive ecosystem of healthcare innovation. Real-time data, verified global connections, and research at your fingertips.
                </p>
                
                <div className="flex flex-wrap justify-center gap-6 pt-6">
                   <Button onClick={() => navigate('/departments')} className="rounded-2xl h-14 px-10 text-lg font-bold shadow-xl shadow-primary/20 hover:shadow-primary/40 hover:-translate-y-1 transition-all" size="lg">
                     Explore Departments <ArrowRight className="ml-2 w-5 h-5" />
                   </Button>
                   <Button onClick={() => navigate('/events')} variant="outline" className="rounded-2xl h-14 px-10 text-lg font-bold border-primary/20 hover:bg-primary/5 transition-all" size="lg">
                     Live Events Hub
                   </Button>
                   <Button onClick={() => navigate('/research')} variant="ghost" className="rounded-2xl h-14 px-10 text-lg font-bold text-primary group" size="lg">
                     Research Data Map <Zap className="ml-2 w-4 h-4 group-hover:scale-125 transition-transform" />
                   </Button>
                </div>
              </motion.div>
              
              <div className="mt-16 flex items-center justify-center gap-12 opacity-40 grayscale hover:grayscale-0 transition-all duration-500">
                <div className="flex items-center gap-2 font-bold"><Shield className="w-5 h-5" /> Enterprise Secure</div>
                <div className="flex items-center gap-2 font-bold"><Globe className="w-5 h-5" /> Global Presence</div>
              </div>
           </div>
        </div>
      </section>
    </div>
  );
}
