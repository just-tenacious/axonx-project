import React from 'react';
import { motion } from 'framer-motion';
import { Activity, BrainCircuit, Heart, Microscope, Stethoscope, ChevronRight, Share2, Info, Users, ArrowUpRight } from 'lucide-react';
import { Button } from '../components/ui/Button';

export default function DepartmentsPage() {
  const departments = [
    { 
      name: "Neurology Hub", 
      icon: <BrainCircuit className="w-8 h-8" />, 
      desc: "Advanced neural mapping and cognitive research node specializing in regenerative neuro-tech.",
      image: "https://images.unsplash.com/photo-1559757175-5700dde675bc?q=80&w=800&auto=format&fit=crop",
      featured: true,
      nodes: "124 Experts"
    },
    { 
      name: "Cardiology Node", 
      icon: <Heart className="w-8 h-8" />, 
      desc: "Real-time hemodynamic monitoring and synthetic valve architectural development cluster.",
      image: "https://images.unsplash.com/photo-1628348068343-c6a848d2b6dd?q=80&w=800&auto=format&fit=crop",
      nodes: "89 Experts"
    },
    { 
      name: "Genetics Lab", 
      icon: <Microscope className="w-8 h-8" />, 
      desc: "Distributed genomic sequencing and CRISPR-Cas9 therapeutic development protocol.",
      image: "https://images.unsplash.com/photo-1530026405186-ed1f139313f8?q=80&w=800&auto=format&fit=crop",
      nodes: "210 Experts"
    },
    { 
      name: "Precision Surgical", 
      icon: <Activity className="w-8 h-8" />, 
      desc: "Robotic-assisted surgical training and remote operative synchronization platform.",
      image: "https://images.unsplash.com/photo-1551076805-e1869033e561?q=80&w=800&auto=format&fit=crop",
      nodes: "45 Experts"
    }
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.1 } }
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
  };

  return (
    <div className="flex flex-col items-center w-full min-h-screen bg-background selection:bg-primary/20">
      
      {/* Immersive Header */}
      <section className="w-full pt-32 pb-20 bg-muted/30 relative overflow-hidden flex justify-center">
        <div className="container px-4 md:px-6 relative z-10 text-center max-w-7xl">
           <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-primary/10 text-primary text-[10px] font-black uppercase tracking-[0.2em] mb-8 mx-auto">
             <Activity className="w-4 h-4" /> Global Protocol Map
           </motion.div>
           <h1 className="text-5xl md:text-8xl font-black tracking-tighter mb-8 leading-none">The Specialist <span className="text-primary italic">Ecosystem.</span></h1>
           <p className="text-xl text-muted-foreground font-medium max-w-2xl mx-auto leading-relaxed">Navigate through the specialized nodes of AxonX. Each department represents a core pillar of our global medical intelligence.</p>
        </div>
      </section>

      {/* Modern Grid Layout */}
      <section className="w-full py-24 container px-4 md:px-6 max-w-7xl mx-auto">
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-2 gap-12"
        >
          {departments.map((dept, idx) => (
            <motion.div 
              key={idx}
              variants={cardVariants}
              className="group relative flex flex-col md:flex-row bg-card border border-border/50 rounded-[2.5rem] overflow-hidden hover:border-primary/50 transition-all duration-500 hover:shadow-2xl hover:shadow-primary/5 cursor-pointer h-full md:h-[340px]"
            >
              {/* Image Half */}
              <div className="md:w-1/2 h-64 md:h-full overflow-hidden relative">
                 <img 
                   src={dept.image} 
                   alt={dept.name} 
                   className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700 group-hover:scale-110" 
                 />
                 <div className="absolute inset-0 bg-gradient-to-r from-transparent via-transparent to-card hidden md:block"></div>
                 <div className="absolute inset-0 bg-gradient-to-t from-card via-transparent to-transparent md:hidden"></div>
                 
                 <div className="absolute top-6 left-6 p-4 bg-primary/10 backdrop-blur-xl border border-white/20 rounded-2xl text-primary md:hidden group-hover:bg-primary group-hover:text-white transition-all">
                    {dept.icon}
                 </div>
              </div>

              {/* Content Half */}
              <div className="md:w-1/2 p-8 md:p-10 flex flex-col justify-between">
                 <div className="space-y-6">
                    <div className="hidden md:flex items-center justify-between">
                       <div className="p-4 bg-primary/5 rounded-2xl text-primary group-hover:bg-primary group-hover:text-white transition-all">
                          {dept.icon}
                       </div>
                       <span className="text-[10px] font-black uppercase tracking-widest text-muted-foreground bg-muted/50 px-3 py-1 rounded-full">{dept.nodes}</span>
                    </div>
                    <div>
                       <h3 className="text-3xl font-black tracking-tighter group-hover:text-primary transition-colors mb-4">{dept.name}</h3>
                       <p className="text-muted-foreground font-medium text-sm leading-relaxed line-clamp-3 md:line-clamp-4">{dept.desc}</p>
                    </div>
                 </div>
                 
                 <div className="flex items-center justify-between mt-auto md:pt-0 pt-8 ">
                    <div className="flex items-center gap-2 text-xs font-black uppercase tracking-widest text-primary opacity-60 group-hover:opacity-100 transition-all">
                      Sync Expert <ArrowUpRight className="w-4 h-4 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                    </div>
                    <div className="flex -space-x-2">
                      {[1, 2, 3].map(i => (
                        <div key={i} className="w-8 h-8 rounded-full border-2 border-card bg-muted flex items-center justify-center overflow-hidden">
                           <img src={`https://i.pravatar.cc/100?img=${i + idx * 5}`} alt="User" className="w-full h-full object-cover" />
                        </div>
                      ))}
                    </div>
                 </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </section>

      {/* Spotlight / Connection Section */}
      <section className="w-full py-24 bg-slate-950 text-white relative overflow-hidden selection:bg-primary selection:text-white flex justify-center">
        <div className="absolute -bottom-1/2 -right-1/4 w-[800px] h-[800px] bg-primary/20 rounded-full blur-[120px] pointer-events-none"></div>
        <div className="container px-4 md:px-6 relative z-10 max-w-7xl">
           <div className="bg-white/5 backdrop-blur-3xl border border-white/10 rounded-[3rem] p-8 md:p-20 overflow-hidden relative">
              <div className="flex flex-col lg:flex-row items-center gap-16">
                 <div className="lg:w-1/2 space-y-10">
                    <div className="bg-primary/20 text-primary px-5 py-2 rounded-full inline-block text-xs font-black uppercase tracking-[0.2em] shadow-lg shadow-primary/20">Unified Wisdom</div>
                    <h2 className="text-4xl md:text-6xl font-black tracking-tighter leading-none">Global Connection, Daily.</h2>
                    <p className="text-xl opacity-80 font-medium leading-relaxed">
                      Beyond your internal team—connect with specialists across the globe. AxonX facilitates peer-to-peer learning, case synchronization, and instant advice across all departments.
                    </p>
                    <div className="flex flex-wrap gap-6">
                       <Button className="rounded-2xl h-16 px-10 font-bold bg-primary text-primary-foreground hover:scale-105 transition-all shadow-xl shadow-primary/20">Collaborate Now</Button>
                       <Button variant="outline" className="rounded-2xl h-16 px-10 font-bold border-white/20 hover:bg-white/10 text-white">Join Forum</Button>
                    </div>
                 </div>
                 <div className="lg:w-1/2 relative">
                    <div className="grid grid-cols-2 gap-4">
                       <div className="space-y-4 pt-12">
                          <img src="https://images.unsplash.com/photo-1576091160550-2173dba999ef?q=80&w=800&auto=format&fit=crop" className="h-48 w-full object-cover rounded-3xl" alt="Medical Collaboration" />
                          <div className="h-64 bg-primary/40 rounded-3xl flex items-center justify-center">
                            <BrainCircuit size={80} className="text-white opacity-20" />
                          </div>
                       </div>
                       <div className="space-y-4">
                          <img src="https://images.unsplash.com/photo-1582719508461-905c673771fd?q=80&w=800&auto=format&fit=crop" className="h-64 w-full object-cover rounded-3xl" alt="Specialist Networking" />
                          <img src="https://images.unsplash.com/photo-1551076805-e1869033e561?q=80&w=800&auto=format&fit=crop" className="h-48 w-full object-cover rounded-3xl" alt="Hospital Hub" />
                       </div>
                    </div>
                 </div>
              </div>
           </div>
        </div>
      </section>
    </div>
  );
}
