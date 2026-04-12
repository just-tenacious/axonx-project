import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Card, CardHeader, CardTitle, CardContent } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import { Input } from '../../components/ui/Input';
import { Send, CheckCircle2 } from 'lucide-react';
import { toast } from 'sonner';

export default function ContactSection({ fadeInUp }) {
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

  return (
    <section className="w-full py-24 bg-muted/30 relative overflow-hidden">
      <div className="absolute right-0 top-0 w-1/2 h-full bg-primary/5 opacity-50 blur-[100px] pointer-events-none rounded-full"></div>
      
      <div className="container px-4 md:px-6 relative z-10">
        <div className="grid md:grid-cols-2 gap-16 lg:gap-24 items-center">
          
          <motion.div {...fadeInUp} className="space-y-6">
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl text-foreground">Establish a Connection</h2>
            <p className="text-muted-foreground text-lg leading-relaxed">
              Whether you're a hospital network looking to integrate, or a researcher wanting API access to our data graph, drop a query directly to our Core Systems team.
            </p>
            <ul className="space-y-4 mt-8">
              <li className="flex items-center gap-3 p-2 rounded-lg hover:bg-muted/50 transition-colors">
                <div className="bg-primary/10 p-2 rounded-full"><CheckCircle2 className="text-primary w-5 h-5"/></div>
                <span className="font-medium">Guaranteed 24-hour response</span>
              </li>
              <li className="flex items-center gap-3 p-2 rounded-lg hover:bg-muted/50 transition-colors">
                <div className="bg-primary/10 p-2 rounded-full"><CheckCircle2 className="text-primary w-5 h-5"/></div>
                <span className="font-medium">Direct access to platform architects</span>
              </li>
              <li className="flex items-center gap-3 p-2 rounded-lg hover:bg-muted/50 transition-colors">
                <div className="bg-primary/10 p-2 rounded-full"><CheckCircle2 className="text-primary w-5 h-5"/></div>
                <span className="font-medium">Free preliminary network consultation</span>
              </li>
            </ul>
          </motion.div>

          <motion.div {...fadeInUp} whileHover={{ scale: 1.01 }} transition={{ duration: 0.3 }}>
            <Card className="border shadow-2xl shadow-primary/5 bg-background relative overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent pointer-events-none"></div>
              <CardHeader className="relative z-10">
                <CardTitle className="flex items-center gap-2 text-2xl"><Send className="w-6 h-6 text-primary" /> Send a Query</CardTitle>
              </CardHeader>
              <CardContent className="relative z-10">
                <form onSubmit={handleContactSubmit} className="space-y-5">
                  <div className="space-y-2">
                     <label className="text-sm font-semibold">Full Name</label>
                     <Input required placeholder="Jane Doe" name="name" className="bg-muted/50 focus:bg-background transition-colors" />
                  </div>
                  <div className="space-y-2">
                     <label className="text-sm font-semibold">Email Address</label>
                     <Input required type="email" placeholder="jane@example.com" name="email" className="bg-muted/50 focus:bg-background transition-colors" />
                  </div>
                  <div className="space-y-2">
                     <label className="text-sm font-semibold">Message Details</label>
                     <textarea 
                       required 
                       className="flex min-h-[140px] w-full rounded-md border border-input bg-muted/50 px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus:bg-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 resize-none transition-colors" 
                       placeholder="How can AxonX elevate your infrastructure?" 
                       name="message"
                     />
                  </div>
                  <Button type="submit" size="lg" className="w-full text-md shadow-md hover:shadow-primary/20 transition-all font-semibold" disabled={isSubmitting}>
                    {isSubmitting ? "Transmitting to Protocol..." : "Submit Query"}
                  </Button>
                </form>
              </CardContent>
            </Card>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
