import { motion } from 'framer-motion';
import { Card, CardHeader, CardTitle, CardContent } from '../../components/ui/Card';
import { ArrowUpRight, Sparkles, Network, Globe, Radio } from 'lucide-react';

export default function CorePillars({ fadeInUp }) {
  const directives = [
    {
      title: "Connectivity Network",
      desc: "Establishing secure, high-speed neural bridges between healthcare institutes and specialist nodes globally.",
      image: "https://images.unsplash.com/photo-1558494949-ef8b5655d936?q=80&w=800&auto=format&fit=crop",
      icon: <Network className="w-5 h-5" />,
      tag: "Infrastructure"
    },
    {
      title: "Research Papers",
      desc: "A distributed library of groundbreaking medical findings, peer-reviewed by the global AxonX intelligence network.",
      image: "https://images.unsplash.com/photo-1532094349884-543bc11b234d?q=80&w=800&auto=format&fit=crop",
      icon: <Globe className="w-5 h-5" />,
      tag: "Publications"
    },
    {
      title: "Global Events",
      desc: "Live transmissions of surgical breakthroughs, institutional summits, and real-time medical protocol workshops.",
      image: "https://images.unsplash.com/photo-1505373877841-8d25f7d46678?q=80&w=800&auto=format&fit=crop",
      icon: <Radio className="w-5 h-5" />,
      tag: "Live Stream"
    }
  ];

  return (
    <section className="w-full py-24 md:py-32 bg-background relative overflow-hidden">
      <div className="container px-4 md:px-6 relative z-10 mx-auto">
        <div className="max-w-4xl mb-24">
           <motion.div 
             initial={{ opacity: 0, x: -20 }}
             whileInView={{ opacity: 1, x: 0 }}
             viewport={{ once: true }}
             className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-primary/10 text-primary text-[10px] font-black uppercase tracking-[0.2em] mb-6"
           >
             <Sparkles className="w-4 h-4" /> Core Directives
           </motion.div>
           <motion.h2 
             initial={{ opacity: 0, y: 20 }}
             whileInView={{ opacity: 1, y: 0 }}
             viewport={{ once: true }}
             className="text-5xl md:text-7xl font-black tracking-tighter leading-none mb-8"
           >
             Architecting the <span className="text-primary italic">Healthcare</span> Network of the Future.
           </motion.h2>
           <motion.p 
             initial={{ opacity: 0, y: 20 }}
             whileInView={{ opacity: 1, y: 0 }}
             viewport={{ once: true }}
             transition={{ delay: 0.1 }}
             className="text-lg md:text-xl text-muted-foreground font-medium leading-relaxed max-w-2xl"
           >
             Beyond simple database management—AxonX is a living protocol for global collaboration, research, and instant medical peer-linking.
           </motion.p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 lg:gap-8 mt-12">
          {directives.map((item, idx) => (
            <motion.div 
              key={idx}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ delay: idx * 0.1, duration: 0.8 }}
              className="group"
            >
              <div className="relative h-full flex flex-col bg-card/30 backdrop-blur-3xl border border-border/50 rounded-[2.5rem] overflow-hidden hover:border-primary/50 transition-all duration-500 hover:shadow-2xl hover:shadow-primary/5">
                
                {/* Image Section */}
                <div className="relative h-64 overflow-hidden">
                   <img 
                     src={item.image} 
                     alt={item.title} 
                     className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" 
                   />
                   <div className="absolute inset-0 bg-gradient-to-t from-background/90 via-background/40 to-transparent"></div>
                   <div className="absolute top-6 left-6 flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-white text-[10px] font-bold uppercase tracking-widest">
                     {item.icon} {item.tag}
                   </div>
                </div>

                {/* Content Section */}
                <div className="p-10 flex flex-col flex-1 justify-between gap-8">
                   <div className="space-y-4">
                      <h3 className="text-3xl font-black tracking-tighter group-hover:text-primary transition-colors">{item.title}</h3>
                      <p className="text-muted-foreground text-sm font-medium leading-relaxed">{item.desc}</p>
                   </div>
                   <div className="flex items-center justify-between mt-auto pt-6 border-t border-border/50">
                      <div className="flex items-center gap-2 text-xs font-black uppercase tracking-widest text-primary opacity-60 group-hover:opacity-100 transition-all">
                        Explore <ArrowUpRight className="w-4 h-4 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                      </div>
                      <div className="w-12 h-1.5 bg-primary/20 rounded-full group-hover:w-1/2 transition-all duration-500"></div>
                   </div>
                </div>
                
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
