import { motion } from 'framer-motion';
import { Users, Activity, Calendar } from 'lucide-react';

export default function EventsBoard({ fadeInUp }) {
  return (
    <section className="w-full py-24 bg-foreground relative overflow-hidden text-background">
      <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-primary/10 to-transparent opacity-20 pointer-events-none"></div>
      <div className="container px-4 md:px-6 relative z-10">
         <motion.div {...fadeInUp} className="mb-16">
          <h2 className="text-3xl font-bold tracking-tight sm:text-5xl">Community Events</h2>
          <p className="text-muted mt-4 max-w-2xl text-lg opacity-80">Tune into live surgeries, global health summits, and exclusive webinars.</p>
        </motion.div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          {/* Ongoing */}
          <div className="space-y-6">
             <div className="flex items-center gap-3 border-b border-background/20 pb-4">
               <div className="w-3 h-3 bg-red-500 rounded-full animate-pulse shadow-[0_0_10px_rgba(239,68,68,0.8)]" />
               <h3 className="text-2xl font-semibold opacity-90">Live & Ongoing</h3>
             </div>
             
             <div className="bg-background/10 backdrop-blur-md rounded-xl p-6 border border-background/10 hover:bg-background/20 hover:border-background/30 transition-all cursor-pointer group">
                <div className="flex justify-between items-start mb-4">
                  <span className="bg-red-500/20 text-red-300 px-3 py-1 rounded-full text-xs font-semibold flex items-center gap-2"><div className="w-2 h-2 bg-red-400 rounded-full animate-pulse"></div> Live Now</span>
                  <Users className="text-background/50 group-hover:text-background/80 transition-colors" />
                </div>
                <h4 className="text-xl font-bold mb-2">Global Neuro-Tech Summit 2026</h4>
                <p className="text-sm opacity-70 leading-relaxed">Join 12,000+ researchers globally as we discuss neural interfacing and mapping algorithms.</p>
             </div>

             <div className="bg-background/10 backdrop-blur-md rounded-xl p-6 border border-background/10 hover:bg-background/20 hover:border-background/30 transition-all cursor-pointer group">
                <div className="flex justify-between items-start mb-4">
                  <span className="bg-yellow-500/20 text-yellow-300 px-3 py-1 rounded-full text-xs font-semibold">In Progress</span>
                  <Activity className="text-background/50 group-hover:text-background/80 transition-colors" />
                </div>
                <h4 className="text-xl font-bold mb-2">Phase III Trial Review: Onco-x4</h4>
                <p className="text-sm opacity-70 leading-relaxed">Open discussion on recent tumor mapping regressions. Requires verified Researcher authentication to interact.</p>
             </div>
          </div>

          {/* Upcoming */}
          <div className="space-y-6">
             <div className="flex items-center gap-3 border-b border-background/20 pb-4">
               <Calendar className="text-primary w-6 h-6" />
               <h3 className="text-2xl font-semibold opacity-90">Upcoming Tracks</h3>
             </div>

             {[
               { d: 'Oct 24', t: 'AI in Predictive Diagnostics', s: 'Dr. Sarah Connor, Johns Hopkins' },
               { d: 'Nov 02', t: 'Pediatric Robotic Surgery Bootcamp', s: 'Verified Orthopedics Guild' },
               { d: 'Nov 14', t: 'AxonX Platform Architect AMA', s: 'Core Dev Team' },
               { d: 'Dec 01', t: 'Genomics & The Future API', s: 'BioGen Intersect' },
             ].map((ev, i) => (
               <div key={i} className="flex gap-6 items-center p-4 rounded-xl hover:bg-background/10 transition-colors group cursor-pointer border border-transparent hover:border-background/20 bg-background/5">
                  <div className="text-center w-16 flex-shrink-0">
                    <div className="text-primary font-bold text-sm uppercase">{ev.d.split(' ')[0]}</div>
                    <div className="text-2xl font-light">{ev.d.split(' ')[1]}</div>
                  </div>
                  <div>
                    <h4 className="text-lg font-semibold group-hover:text-primary transition-colors">{ev.t}</h4>
                    <p className="text-sm opacity-60 mt-1">{ev.s}</p>
                  </div>
               </div>
             ))}
          </div>
        </div>
      </div>
    </section>
  );
}
