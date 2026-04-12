import React from 'react';
import { motion } from 'framer-motion';
import { Users, Activity, Calendar, MapPin, Video, ArrowUpRight, Zap, Play, Clock, ChevronRight } from 'lucide-react';
import { Button } from '../components/ui/Button';

export default function EventsPage() {
  const ongoingEvents = [
    {
      title: "Global Neuro-Tech Summit 2026",
      desc: "Discussing the latest neural interfacing and mapping algorithms with top researchers globally.",
      viewers: "12,450",
      category: "Broadcast",
      color: "red"
    },
    {
      title: "Phase III Trial: Onco-x4 Analysis",
      desc: "Real-time regression analysis of tumor mapping results. Restricted to Verified Researchers.",
      viewers: "3,120",
      category: "Technical Session",
      color: "blue"
    },
    {
      title: "Cardiac Robotics Protocol Training",
      desc: "Live demonstration of robotic-assisted aortic valve replacement protocols.",
      viewers: "8,900",
      category: "Hands-on",
      color: "primary"
    }
  ];

  const upcomingTimeline = [
    { date: 'Oct 24, 2026', hub: 'Virtual Hub Alpha', title: 'AI in Predictive Diagnostics', speaker: 'Dr. Sarah Connor, Johns Hopkins', color: 'primary' },
    { date: 'Nov 02, 2026', hub: 'Central Node', title: 'Pediatric Robotic Bootcamp', speaker: 'Verified Orthopedics Guild', color: 'blue' },
    { date: 'Nov 14, 2026', hub: 'Dev Stream', title: 'AxonX Platform Architect AMA', speaker: 'Interactive Q&A with Core Dev', color: 'purple' },
    { date: 'Dec 01, 2026', hub: 'BioGen Intersect', title: 'Genomics & The Future API', speaker: 'Chief of Genomics Network', color: 'green' }
  ];

  return (
    <div className="flex flex-col items-center w-full min-h-screen bg-background selection:bg-primary/20">
      
      {/* Dynamic Header */}
      <section className="w-full pt-44 pb-20 bg-foreground text-background relative overflow-hidden flex justify-center">
        <div className="absolute top-0 right-0 w-3/4 h-full bg-[radial-gradient(circle_at_top_right,_var(--tw-gradient-stops))] from-primary/30 via-transparent to-transparent opacity-40 pointer-events-none"></div>
        <div className="container px-4 md:px-6 relative z-10 flex flex-col md:flex-row items-center justify-between gap-12 max-w-7xl">
           <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} className="max-w-3xl">
             <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-primary/20 text-primary text-[10px] font-black uppercase tracking-[0.2em] mb-8">
               <Activity className="w-4 h-4" /> Global Event Matrix
             </div>
            <h1 className="text-5xl md:text-8xl font-black tracking-tighter mb-8 leading-none">Global Network <span className="text-primary italic">Transmissions.</span></h1>
            <p className="text-xl opacity-80 leading-relaxed font-medium max-w-xl">Join the vanguard of healthcare. Tune into real-time surgeries, global health summits, and exclusive technical webinars.</p>
          </motion.div>
          <motion.div initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }} className="flex flex-col items-center bg-white/5 p-12 rounded-[3.5rem] border border-white/10 backdrop-blur-3xl shadow-2xl shrink-0">
            <Zap className="w-16 h-16 text-primary mb-4 animate-pulse" />
            <div className="text-5xl font-black">24 / 7</div>
            <div className="text-[10px] uppercase tracking-[0.3em] font-bold opacity-60 mt-2">Active Protocol Up</div>
          </motion.div>
        </div>
      </section>

      {/* Ongoing Streams */}
      <section className="w-full py-24 container px-4 md:px-6 max-w-7xl mx-auto">
        <div className="flex items-center justify-between mb-16 px-4">
           <h3 className="text-4xl font-black tracking-tighter flex items-center gap-4"><Play className="text-red-500 w-10 h-10 animate-pulse" /> Ongoing Now</h3>
           <button onClick={() => document.getElementById('upcoming-timeline')?.scrollIntoView({ behavior: 'smooth' })} className="hidden md:flex items-center gap-2 text-primary font-bold text-sm hover:tracking-wide transition-all">
             Explore All Events <ChevronRight className="w-4 h-4" />
           </button>
        </div>
        
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {ongoingEvents.map((event, idx) => (
            <motion.div 
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="group relative flex flex-col bg-card border border-border/50 rounded-[2.5rem] overflow-hidden hover:border-primary/50 transition-all duration-500 hover:shadow-2xl hover:shadow-primary/5"
            >
              <div className="p-8 space-y-8 flex-1">
                 <div className="flex items-center justify-between">
                    <div className="bg-red-500/10 text-red-500 px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest flex items-center gap-2 border border-red-500/20">
                      LIVE
                    </div>
                    <span className="text-[10px] font-black text-muted-foreground flex items-center gap-1.5 bg-muted/40 px-3 py-1 rounded-full uppercase tracking-widest"><Users className="w-3.5 h-3.5"/> {event.viewers} Participants</span>
                 </div>
                 
                 <div className="space-y-4">
                    <div className="text-[10px] font-black text-primary uppercase tracking-widest">{event.category}</div>
                    <h2 className="text-3xl font-black tracking-tighter group-hover:text-primary transition-colors leading-none">{event.title}</h2>
                    <p className="text-muted-foreground font-medium text-sm leading-relaxed">{event.desc}</p>
                 </div>
              </div>
              
              <div className="p-4 pt-0">
                <Button className="w-full bg-foreground text-background hover:bg-primary hover:text-white rounded-2xl font-bold h-14 transition-all group-hover:-translate-y-1">Initialize Connection</Button>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Centered Alternating Timeline */}
      <section id="upcoming-timeline" className="w-full py-24 bg-muted/30 relative overflow-hidden flex flex-col items-center">
        <h3 className="text-4xl md:text-6xl font-black tracking-tighter mb-24 flex items-center gap-4 text-center"><Calendar className="text-primary w-12 h-12" /> Upcoming Event Timeline</h3>
        
        <div className="container max-w-6xl relative px-4 mx-auto">
          {/* Central Line */}
          <div className="absolute left-1/2 top-0 bottom-0 w-1 bg-primary/20 -translate-x-1/2 hidden md:block"></div>
          
          <div className="space-y-12 md:space-y-0 relative">
            {upcomingTimeline.map((item, idx) => (
              <motion.div 
                key={idx}
                initial={{ opacity: 0, x: idx % 2 === 0 ? -100 : 100 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.8, type: "spring", bounce: 0.3 }}
                className={`flex flex-col md:flex-row items-center justify-center w-full relative ${idx % 2 === 0 ? 'md:flex-row-reverse' : ''}`}
              >
                {/* Dot */}
                <div className="absolute left-1/2 -translate-x-1/2 w-10 h-10 bg-background border-4 border-primary rounded-full z-10 hidden md:flex items-center justify-center shadow-[0_0_20px_rgba(33,150,243,0.3)]">
                   <div className="w-2.5 h-2.5 bg-primary rounded-full animate-ping"></div>
                </div>

                <div className="md:w-1/2 p-4 flex flex-col items-center md:items-start text-center md:text-left">
                  <div className={`max-w-md w-full bg-card p-10 rounded-[2.5rem] border border-border/50 hover:border-primary/50 hover:shadow-2xl transition-all duration-500 group relative ${idx % 2 === 0 ? 'md:ml-auto md:mr-12' : 'md:mr-auto md:ml-12'}`}>
                    <div className="absolute top-8 right-8 text-primary opacity-0 group-hover:opacity-100 transition-all translate-x-4 group-hover:translate-x-0">
                       <ArrowUpRight className="w-8 h-8" />
                    </div>
                    
                    <div className="flex items-center gap-2 mb-6 text-[10px] font-black uppercase tracking-widest text-primary opacity-80">
                      <Clock className="w-3.5 h-3.5" /> Event Start
                    </div>
                    
                    <h4 className="text-2xl font-black tracking-tighter mb-2 group-hover:text-primary transition-colors leading-none">{item.title}</h4>
                    <p className="text-primary font-black text-xl mb-4">{item.date}</p>
                    
                    <div className="space-y-4 border-t border-border/50 pt-6 mt-6">
                       <p className="text-xs uppercase font-bold text-muted-foreground flex items-center justify-center md:justify-start gap-2"><MapPin className="w-3.5 h-3.5 text-primary" /> {item.hub}</p>
                       <p className="text-sm font-bold opacity-80">Lead Speaker: {item.speaker}</p>
                    </div>
                  </div>
                </div>
                
                {/* Spacer for empty side */}
                <div className="md:w-1/2 hidden md:block"></div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Subscription Callout */}
      <section className="w-full py-24 container px-4 md:px-6 max-w-7xl mx-auto">
         <div className="bg-primary/5 border border-primary/20 rounded-[3rem] p-12 text-center space-y-8 relative overflow-hidden">
            <div className="absolute -top-12 -left-12 w-48 h-48 bg-primary/10 rounded-full blur-3xl"></div>
            <div className="absolute -bottom-12 -right-12 w-48 h-48 bg-primary/10 rounded-full blur-3xl"></div>
            
            <Zap className="w-16 h-16 text-primary mx-auto" />
            <h2 className="text-4xl md:text-5xl font-black tracking-tighter">Never miss a critical event update.</h2>
            <p className="text-xl text-muted-foreground font-medium max-w-xl mx-auto">Sync your workspace to receive real-time notifications for global health summits and specialist trainings.</p>
            <div className="max-w-md mx-auto flex flex-col sm:flex-row gap-4">
               <input type="email" placeholder="Synchronize email" className="flex-1 bg-background border border-border rounded-2xl px-6 py-4 outline-none focus:border-primary transition-all text-sm font-bold" />
               <Button className="h-14 px-8 rounded-2xl font-black shadow-xl shadow-primary/20">Sync Portal</Button>
            </div>
         </div>
      </section>
    </div>
  );
}
