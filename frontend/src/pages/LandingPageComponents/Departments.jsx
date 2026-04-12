import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { Button } from '../../components/ui/Button';
import { Stethoscope, ArrowRight } from 'lucide-react';
import { toast } from 'sonner';

export default function Departments({ fadeInUp }) {
  const navigate = useNavigate();

  const handleDepartmentClick = (dept) => {
    toast.error(`Please login to connect with ${dept} specialists and explore related research.`, { duration: 4000 });
    navigate('/login');
  };

  return (
    <section className="w-full py-24 bg-background">
      <div className="container px-4 md:px-6">
        <motion.div {...fadeInUp} className="flex flex-col items-center text-center mb-16">
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl text-foreground relative inline-block">
            Explore Departments
            <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 w-12 h-1 bg-primary rounded-full"></div>
          </h2>
          <p className="text-muted-foreground mt-6 max-w-2xl mx-auto">Click any specialization below to tap into its respective network and connect with verified specialists.</p>
        </motion.div>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 px-2">
          {[
            { name: 'Neurology', image: 'https://images.unsplash.com/photo-1559757175-5700dde675bc?q=80&w=800&auto=format&fit=crop' },
            { name: 'Cardiology', image: 'https://images.unsplash.com/photo-1628348068343-c6a848d2b6dd?q=80&w=800&auto=format&fit=crop' },
            { name: 'Oncology', image: 'https://images.unsplash.com/photo-1579154235602-3c2003d7c2a4?q=80&w=800&auto=format&fit=crop' },
            { name: 'Pediatrics', image: 'https://images.unsplash.com/photo-1666214280557-f1b5022eb634?q=80&w=800&auto=format&fit=crop' },
            { name: 'Immunology', image: 'https://images.unsplash.com/photo-1584036561566-baf8f5f1b144?q=80&w=800&auto=format&fit=crop' },
            { name: 'Psychiatry', image: 'https://images.unsplash.com/photo-1527137342181-19aab11a8ee1?q=80&w=800&auto=format&fit=crop' },
            { name: 'Orthopedics', image: 'https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?q=80&w=800&auto=format&fit=crop' },
            { name: 'Genetics', image: 'https://images.unsplash.com/photo-1530026405186-ed1f139313f8?q=80&w=800&auto=format&fit=crop' }
          ].map((dept, i) => (
            <motion.div 
              key={dept.name}
              whileHover={{ y: -10 }}
              onClick={() => handleDepartmentClick(dept.name)}
              className="group cursor-pointer aspect-square rounded-[2rem] overflow-hidden relative border border-border/50 hover:border-primary/50 transition-all duration-500 shadow-xl shadow-primary/5"
            >
              <img src={dept.image} alt={dept.name} className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
              <div className="absolute inset-0 bg-gradient-to-t from-background via-background/20 to-transparent opacity-80 group-hover:opacity-90 transition-opacity"></div>
              <div className="absolute bottom-6 left-6 right-6">
                <div className="w-10 h-10 bg-primary/20 backdrop-blur-md rounded-xl flex items-center justify-center text-primary mb-3 group-hover:bg-primary group-hover:text-white transition-all">
                  <Stethoscope className="w-5 h-5" />
                </div>
                <h3 className="text-xl font-black tracking-tighter text-foreground group-hover:text-primary transition-colors">{dept.name}</h3>
              </div>
            </motion.div>
          ))}
        </div>
        
        <div className="mt-12 text-center">
           <Button variant="ghost" onClick={() => navigate('/login')} className="text-primary hover:bg-primary/5 hover:tracking-wide transition-all group">
             View 50+ More Departments <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
           </Button>
        </div>
      </div>
    </section>
  );
}
