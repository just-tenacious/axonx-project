import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Send, CheckCircle2, MapPin, Phone, Mail, Globe } from 'lucide-react';
import { Button } from '../components/ui/Button';
import { Input } from '../components/ui/Input';
import { toast } from 'sonner';

export default function ContactPage() {
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleContactSubmit = (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      e.target.reset();
      toast.success("Query submitted! Your transmission has entered the network.");
    }, 1500);
  };

  const fadeInUp = {
    initial: { opacity: 0, y: 30 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.6 }
  };

  return (
    <div className="flex flex-col min-h-screen bg-background">
      
      {/* Immersive Spllit Screen Layout */}
      <section className="w-full flex-1 flex flex-col md:flex-row relative">
        
        {/* Left Side - Info */}
        <div className="w-full md:w-1/2 p-8 md:p-16 lg:p-24 bg-foreground text-background flex flex-col justify-center relative overflow-hidden">
          {/* Decorative network grid */}
          <div className="absolute inset-0 opacity-10 bg-[radial-gradient(ellipse_at_left,_var(--tw-gradient-stops))] from-primary/50 to-transparent pointer-events-none"></div>
          
          <motion.div {...fadeInUp} className="relative z-10">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-black tracking-tighter mb-6">Establish a<br/><span className="text-primary">Connection</span>.</h1>
            <p className="text-lg text-muted opacity-80 mb-12 max-w-md">Whether you're a hospital network looking to integrate, or a researcher wanting to contribute to our data graph, connect with our Core Systems team.</p>
            
            <div className="space-y-6">
               <div className="flex items-center gap-4 group">
                  <div className="w-12 h-12 bg-background/10 rounded-full flex items-center justify-center group-hover:bg-primary/20 group-hover:text-primary transition-colors">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="font-bold">India Core Node</h4>
                    <p className="text-sm opacity-70">Sector 44, Gurgaon, NCR, India</p>
                  </div>
               </div>
               
               <div className="flex items-center gap-4 group">
                  <div className="w-12 h-12 bg-background/10 rounded-full flex items-center justify-center group-hover:bg-primary/20 group-hover:text-primary transition-colors">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="font-bold">Protocol Inquiries</h4>
                    <p className="text-sm opacity-70">systems@axonx.network</p>
                  </div>
               </div>

               <div className="flex items-center gap-4 group">
                  <div className="w-12 h-12 bg-background/10 rounded-full flex items-center justify-center group-hover:bg-primary/20 group-hover:text-primary transition-colors">
                    <Globe className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="font-bold">Network Status</h4>
                    <p className="text-sm opacity-70 text-green-400">All Nodes Synchronized</p>
                  </div>
               </div>
            </div>

            <div className="mt-16 pt-8 border-t border-background/20">
               <div className="flex gap-4 opacity-60 text-sm font-semibold uppercase tracking-widest">
                 <span>Guaranteed 24h Response</span>
                 <span>Direct Architect Access</span>
               </div>
            </div>
          </motion.div>
        </div>

        {/* Right Side - Interactive Form */}
        <div className="w-full md:w-1/2 p-8 md:p-16 lg:p-24 bg-card flex flex-col justify-center relative">
          <div className="absolute top-1/2 right-0 -translate-y-1/2 w-[500px] h-[500px] bg-primary/5 rounded-full blur-[120px] pointer-events-none"></div>

          <motion.div {...fadeInUp} transition={{ delay: 0.2 }} className="max-w-md w-full mx-auto relative z-10">
             <div className="mb-8">
               <h2 className="text-2xl font-bold mb-2">Send a Query</h2>
               <p className="text-muted-foreground text-sm">Fill out the variables below to transmit your request.</p>
             </div>

             <form onSubmit={handleContactSubmit} className="space-y-6">
                <div className="space-y-2">
                   <label className="text-xs font-bold uppercase tracking-wider text-muted-foreground">Full Name / Organization</label>
                   <Input required placeholder="Jane Doe" name="name" className="h-12 bg-muted/30 focus:bg-background border-muted transition-colors rounded-xl" />
                </div>
                
                <div className="space-y-2">
                   <label className="text-xs font-bold uppercase tracking-wider text-muted-foreground">Network Email Address</label>
                   <Input required type="email" placeholder="identifier@node.com" name="email" className="h-12 bg-muted/30 focus:bg-background border-muted transition-colors rounded-xl" />
                </div>
                
                <div className="space-y-2">
                   <label className="text-xs font-bold uppercase tracking-wider text-muted-foreground">Message Details</label>
                   <textarea 
                     required 
                     className="flex min-h-[160px] w-full rounded-xl border border-muted bg-muted/30 px-4 py-3 text-sm focus:bg-background outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-colors resize-none shadow-sm" 
                     placeholder="How can AxonX elevate your infrastructure?" 
                     name="message"
                   />
                </div>
                
                <Button type="submit" size="lg" className="w-full h-14 text-md shadow-lg shadow-primary/20 hover:shadow-primary/40 hover:-translate-y-0.5 transition-all font-bold rounded-xl" disabled={isSubmitting}>
                  {isSubmitting ? "Transmitting to Protocol..." : <><Send className="w-5 h-5 mr-2" /> Initialize Transmission</>}
                </Button>
             </form>
          </motion.div>
        </div>

      </section>
    </div>
  );
}
