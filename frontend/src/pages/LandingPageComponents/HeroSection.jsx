import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { Button } from '../../components/ui/Button';
import { BrainCircuit, ArrowRight } from 'lucide-react';

export default function HeroSection() {
  const navigate = useNavigate();

  return (
    <section className="relative w-full py-28 md:py-40 lg:py-56 overflow-hidden bg-background flex flex-col items-center text-center">
      {/* Dynamic Glowing Blobs for Super Attractive Background */}
      <div className="absolute inset-0 z-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-primary/20 via-background to-background pointer-events-none" />
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-primary/20 rounded-full blur-[120px] pointer-events-none animate-pulse duration-[8s]" />
      <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-blue-500/10 rounded-full blur-[150px] pointer-events-none animate-pulse duration-[10s]" />
      
      {/* Decorative Network Nodes */}
      <motion.div animate={{ rotate: 360 }} transition={{ repeat: Infinity, duration: 40, ease: "linear" }} className="absolute -top-20 -left-20 text-primary/10 pointer-events-none"><BrainCircuit size={400} /></motion.div>
      <motion.div animate={{ rotate: -360 }} transition={{ repeat: Infinity, duration: 50, ease: "linear" }} className="absolute -bottom-40 -right-40 text-primary/10 pointer-events-none"><BrainCircuit size={500} /></motion.div>
      
      <div className="container px-4 md:px-6 relative z-10 flex flex-col items-center">
        {/* Removed status pill */}
        
        <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.2 }} className="text-5xl md:text-7xl lg:text-8xl font-black tracking-tighter sm:text-6xl max-w-5xl leading-tight">
          The <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary via-blue-500 to-primary animate-gradient-x drop-shadow-sm">Neural Network</span> of Healthcare
        </motion.h1>
        
        <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.4 }} className="mx-auto max-w-[800px] text-muted-foreground md:text-2xl/relaxed lg:text-xl/relaxed xl:text-2xl/relaxed mt-8 font-medium">
          A limitless AI-driven community designed to help you know, explore, learn, and connect. Unite with doctors, researchers, and hospitals to accelerate global intelligence.
        </motion.p>
        
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.6 }} className="flex flex-col sm:flex-row gap-6 mt-12 w-full sm:w-auto px-4">
          <Button size="lg" className="h-14 px-10 text-lg rounded-full shadow-[0_0_30px_hsl(var(--primary)/0.3)] hover:shadow-[0_0_40px_hsl(var(--primary)/0.5)] transition-all hover:-translate-y-1 bg-gradient-to-r from-primary to-blue-600 border-0 w-full sm:w-auto font-bold" onClick={() => navigate('/register')}>
            Initialize Connection <ArrowRight className="ml-2 w-5 h-5 animate-pulse" />
          </Button>
          <Button variant="outline" size="lg" className="h-14 px-10 text-lg rounded-full hover:bg-primary/5 hover:text-primary hover:border-primary/50 transition-all border-border/50 backdrop-blur-sm w-full sm:w-auto font-semibold" onClick={() => navigate('/login')}>
            Access Portal
          </Button>
        </motion.div>
      </div>
    </section>
  );
}
