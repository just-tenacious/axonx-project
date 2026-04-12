import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, Filter, BookOpen, Download, Share2, Network, BarChart3, ArrowRight, Microscope, Zap, ShieldCheck } from 'lucide-react';
import { Button } from '../components/ui/Button';
import { useAuthStore } from '../store/useAuthStore';
import { useNavigate } from 'react-router-dom';
import { toast } from 'sonner';

export default function ResearchPage() {
  const { isAuthenticated } = useAuthStore();
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState('');
  const [activeFilter, setActiveFilter] = useState('All');

  const researchPapers = [
    { id: 1, title: "Neural Link Patterns in Post-Op Recovery", authors: "Dr. Aris Thorne", category: "Neurology", year: "2026", citations: 124, abstract: "This paper explores methodological advancements in predicting outcomes using continuous telemetry data from associated nodes." },
    { id: 2, title: "Genomic Sequencing for Rare Cardio-disorders", authors: "Global Genetics Node", category: "Genetics", year: "2025", citations: 89, abstract: "Exploring the intersections of genomic sequences and cardiovascular health mapping across distributed nodes." },
    { id: 3, title: "Real-time Oncology Regression Models", authors: "AxonX Research Core", category: "Oncology", year: "2026", citations: 210, abstract: "A study on real-time data ingestion for oncology regression, showing a significant increase in diagnostic accuracy." },
    { id: 4, title: "Robotic Precision in Neonatal Care", authors: "Dr. Elena Vance", category: "Pediatrics", year: "2026", citations: 45, abstract: "Investigating the application of robotic limbs in neonatal care units for precision surgeries." },
    { id: 5, title: "AI-Driven Immunology Mapping", authors: "London Health Cluster", category: "Immunology", year: "2025", citations: 156, abstract: "A comprehensive map of immunological responses using AI-driven data clusters from global healthcare providers." },
  ];

  const filteredPapers = researchPapers.filter(paper => {
    const matchesSearch = paper.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          paper.authors.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesFilter = activeFilter === 'All' || paper.category === activeFilter;
    return matchesSearch && matchesFilter;
  });

  const handleSubmitPaper = () => {
    if (!isAuthenticated) {
      toast.info("Please sign in to the Research Protocol before submitting papers.");
      navigate('/login');
    } else {
      toast.success("Redirecting to submission portal...");
    }
  };

  const fadeInUp = {
    initial: { opacity: 0, y: 30 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.6 }
  };

  const insights = [
    { field: 'Neurology', count: '4.2k', progress: 85 },
    { field: 'Genetics', count: '3.1k', progress: 65 },
    { field: 'Oncology', count: '2.8k', progress: 50 },
  ];

  return (
    <div className="flex flex-col min-h-screen bg-background selection:bg-primary/20">
      
      {/* Search Header */}
      <section className="w-full pt-44 pb-20 bg-muted/30 border-b relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-full bg-[url('https://www.transparenttextures.com/patterns/grid-me.png')] opacity-5"></div>
        <div className="container px-4 md:px-6 relative z-10 text-center">
          <motion.div {...fadeInUp} className="max-w-4xl mx-auto space-y-10">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-primary/10 text-primary text-xs font-black uppercase tracking-widest border border-primary/20 mb-4">
              <Microscope className="w-4 h-4" /> Global Research Archive
            </div>
            <h1 className="text-5xl md:text-7xl font-black tracking-tighter leading-tight mt-6">Research <span className="text-primary italic">Hub.</span></h1>
            
            <div className="relative group max-w-2xl mx-auto mt-12">
              <Search className="absolute left-6 top-1/2 -translate-y-1/2 text-muted-foreground group-focus-within:text-primary transition-colors" />
              <input 
                type="text" 
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search authors, keywords, or topics..." 
                className="w-full bg-background border border-border rounded-3xl py-6 pl-16 pr-6 text-lg outline-none focus:ring-4 focus:ring-primary/10 transition-all shadow-2xl shadow-primary/[0.05]"
              />
            </div>
          </motion.div>
        </div>
      </section>

      {/* Content Area */}
      <section className="w-full py-24 container px-4 md:px-6 mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">
          
          {/* Sidebar Filters & Stats */}
          <div className="lg:col-span-4 space-y-12">
            <div className="bg-card border border-border p-8 rounded-[2.5rem] shadow-2xl shadow-primary/[0.02]">
               <h3 className="text-xl font-bold mb-8 flex items-center gap-2 tracking-tight"><Filter className="w-5 h-5 text-primary" /> Filter Repository</h3>
               <div className="flex flex-wrap gap-3">
                 {['All', 'Neurology', 'Cardiology', 'Oncology', 'Genetics', 'Immunology', 'Pediatrics'].map(f => (
                   <button 
                     key={f} 
                     onClick={() => setActiveFilter(f)}
                     className={`px-5 py-2.5 rounded-2xl text-sm font-bold transition-all border ${activeFilter === f ? 'bg-primary text-white border-primary shadow-lg shadow-primary/20' : 'bg-muted/30 text-muted-foreground border-transparent hover:border-primary/30'}`}
                   >
                     {f}
                   </button>
                 ))}
               </div>
            </div>

            <div className="bg-foreground text-background p-10 rounded-[2.5rem] shadow-2xl shadow-primary/[0.05] relative overflow-hidden">
               <div className="absolute top-0 right-0 w-32 h-32 bg-primary/20 rounded-full blur-3xl -mr-16 -mt-16"></div>
               <h3 className="text-xl font-bold mb-10 flex items-center gap-2 tracking-tight"><BarChart3 className="w-5 h-5 text-primary" /> Network Insights</h3>
               <div className="space-y-10">
                 {insights.map(stat => (
                   <div key={stat.field} className="space-y-3">
                      <div className="flex justify-between text-sm font-bold uppercase tracking-widest opacity-80">
                        <span>{stat.field}</span>
                        <span className="text-primary">{stat.count}</span>
                      </div>
                      <div className="h-2 w-full bg-white/10 rounded-full overflow-hidden">
                        <motion.div 
                          initial={{ width: 0 }}
                          whileInView={{ width: `${stat.progress}%` }}
                          viewport={{ once: true }}
                          transition={{ duration: 1, ease: "circOut" }}
                          className="h-full bg-primary"
                        />
                      </div>
                   </div>
                 ))}
               </div>
            </div>
            
            <div className="bg-primary/5 border border-primary/20 p-8 rounded-[2.5rem] text-center space-y-6">
               <ShieldCheck className="w-12 h-12 text-primary mx-auto" />
               <h4 className="text-xl font-bold tracking-tight">Have findings to share?</h4>
               <p className="text-sm text-muted-foreground font-medium">Join our global network of contributors and make your research accessible.</p>
               <Button onClick={handleSubmitPaper} className="w-full rounded-2xl h-14 font-black shadow-xl shadow-primary/10">Submit Manuscript</Button>
            </div>
          </div>

          {/* Research List */}
          <div className="lg:col-span-8 space-y-8">
            <div className="flex items-center justify-between mb-4">
               <h3 className="text-2xl font-black tracking-tighter">Publication <span className="text-primary italic">Stream</span></h3>
               <span className="text-sm font-bold text-muted-foreground bg-muted/50 px-4 py-1.5 rounded-full">{filteredPapers.length} Results</span>
            </div>
            
            <AnimatePresence mode="popLayout">
              {filteredPapers.map((paper, idx) => (
                <motion.div 
                  key={paper.id}
                  layout
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  transition={{ delay: idx * 0.05 }}
                  onClick={() => !isAuthenticated && navigate('/login')}
                  className={`group bg-card border border-border/50 hover:border-primary/50 p-8 rounded-[2rem] shadow-2xl shadow-primary/[0.01] hover:shadow-primary/[0.05] transition-all duration-500 relative overflow-hidden ${!isAuthenticated ? 'cursor-pointer' : ''}`}
                >
                  <div className="flex flex-col md:flex-row gap-8 items-start">
                    <div className="p-4 bg-primary/10 rounded-2xl group-hover:bg-primary group-hover:text-white transition-all duration-500 shrink-0">
                      <BookOpen className="w-8 h-8" />
                    </div>
                    <div className="space-y-4 flex-1">
                      <div className="flex items-center gap-3">
                        <span className="text-[10px] font-black uppercase tracking-[0.2em] bg-muted px-3 py-1 rounded-full text-muted-foreground">{paper.category}</span>
                        <span className="text-xs font-bold text-primary">{paper.year}</span>
                      </div>
                      <h4 className="text-2xl font-bold group-hover:text-primary transition-colors leading-tight tracking-tight">{paper.title}</h4>
                      <p className="text-sm text-muted-foreground leading-relaxed line-clamp-2 italic">“{paper.abstract}”</p>
                      <div className="flex flex-wrap items-center gap-6 text-sm text-muted-foreground font-medium pt-2">
                        <span>Lead: {paper.authors}</span>
                        {isAuthenticated ? (
                          <>
                            <div className="flex items-center gap-1.5"><Download className="w-4 h-4" /> 1.2k</div>
                            <div className="flex items-center gap-1.5 font-bold text-foreground">
                               <Zap className="w-4 h-4 text-primary" /> {paper.citations} Citations
                            </div>
                          </>
                        ) : (
                          <span className="text-primary animate-pulse text-[10px] uppercase font-black">Login to View Citations</span>
                        )}
                      </div>
                    </div>
                    {isAuthenticated && (
                      <div className="flex gap-2 absolute top-8 right-8 md:relative md:top-0 md:right-0">
                        <Button variant="ghost" size="icon" className="rounded-xl hover:bg-primary/10 transition-all"><Share2 className="w-4 h-4" /></Button>
                        <Button variant="ghost" size="icon" className="rounded-xl hover:bg-primary/10 transition-all"><Download className="w-4 h-4" /></Button>
                      </div>
                    )}
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
            
            {filteredPapers.length === 0 && (
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-center py-20 border-2 border-dashed border-border rounded-[2.5rem]">
                <Search className="w-16 h-16 text-muted-foreground/30 mx-auto mb-4" />
                <p className="text-xl font-bold text-muted-foreground">No matches found in our protocol.</p>
                <Button variant="link" onClick={() => { setSearchQuery(''); setActiveFilter('All'); }} className="mt-2 text-primary font-bold">Clear all filters</Button>
              </motion.div>
            )}
            
            <div className="pt-12 text-center">
               <Button variant="outline" className="rounded-2xl px-10 h-14 font-bold border-primary/20 hover:bg-primary/5">Expand Research Exposure</Button>
            </div>
          </div>

        </div>
      </section>
    </div>
  );
}
