import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { Button } from '../../components/ui/Button';
import { Card, CardContent } from '../../components/ui/Card';
import { FileText, ChevronRight } from 'lucide-react';

export default function ResearchHub({ fadeInUp }) {
  const navigate = useNavigate();

  return (
    <section className="w-full py-24 bg-background border-b relative overflow-hidden">
       {/* Background decorative elements */}
       <div className="absolute -right-40 top-20 w-96 h-96 bg-primary/5 rounded-full blur-3xl pointer-events-none"></div>
       <div className="absolute -left-40 bottom-20 w-96 h-96 bg-primary/5 rounded-full blur-3xl pointer-events-none"></div>

       <div className="container px-4 md:px-6 relative z-10">
          <motion.div {...fadeInUp} className="flex flex-col md:flex-row justify-between items-start md:items-end mb-12 gap-6">
             <div className="max-w-2xl">
               <h2 className="text-3xl font-bold tracking-tight sm:text-4xl flex items-center gap-3">
                 <div className="p-2 bg-primary/10 rounded-lg"><FileText className="text-primary w-8 h-8" /></div>
                 Research Hub
               </h2>
               <p className="text-muted-foreground mt-4 text-lg">Discover breakthroughs published directly through our academic nodes in real-time.</p>
             </div>
             <Button variant="outline" className="hidden md:flex group" onClick={() => navigate('/login')}>
               Access Full Library <ChevronRight className="w-4 h-4 ml-1 group-hover:translate-x-1 transition-transform" />
             </Button>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
             {[
               { t: "Mapping Cognitive Decline Precursors via AI", a: "Dr. A. Verma", c: "124", h: "14", tags: ["Neurology", "AI"] },
               { t: "Synthesizing mRNA Chains for Target Delivery", a: "BioGen Lab", c: "89", h: "8", tags: ["Genetics", "Pharmacy"] },
               { t: "Longitudinal Study on Robotic Assisted Surgery", a: "Stanford Medical", c: "210", h: "22", tags: ["Surgery", "Tech"] }
             ].map((p, i) => (
               <Card key={i} className="bg-card/50 backdrop-blur-sm border shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all duration-300 cursor-pointer group">
                 <CardContent className="p-6">
                   <div className="flex gap-2 mb-4">
                     {p.tags.map(t => <span key={t} className="text-[10px] uppercase tracking-wider font-semibold bg-primary/10 text-primary px-2 py-1 rounded-sm">{t}</span>)}
                   </div>
                   <h3 className="font-bold text-xl mb-3 group-hover:text-primary transition-colors line-clamp-2 leading-tight">{p.t}</h3>
                   <p className="text-sm text-muted-foreground mb-6">By {p.a}</p>
                   
                   <div className="flex items-center gap-6 pt-4 border-t border-border text-sm">
                      <div className="flex flex-col">
                        <span className="text-muted-foreground text-xs uppercase tracking-wider mb-1">Citations</span>
                        <span className="font-bold text-lg leading-none">{p.c}</span>
                      </div>
                      <div className="flex flex-col">
                        <span className="text-muted-foreground text-xs uppercase tracking-wider mb-1">H-Index</span>
                        <span className="font-bold text-green-600 dark:text-green-400 text-lg leading-none">{p.h}</span>
                      </div>
                   </div>
                 </CardContent>
               </Card>
             ))}
          </div>
          
          <Button variant="outline" className="w-full mt-6 md:hidden" onClick={() => navigate('/login')}>
            Access Full Library
          </Button>
       </div>
    </section>
  );
}
