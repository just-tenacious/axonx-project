import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Button } from '../components/ui/Button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '../components/ui/Card';
import { Stethoscope, FlaskConical, MessageSquare, CalendarHeart, Network } from 'lucide-react';
import { useAuthStore } from '../store/useAuthStore';

const features = [
  { icon: Stethoscope, title: "Connect with Doctors", desc: "Access top medical professionals globally with verified profiles." },
  { icon: FlaskConical, title: "Research Community", desc: "Collaborate with researchers and access thousands of papers." },
  { icon: MessageSquare, title: "Real-time Chat", desc: "Securely communicate with practitioners and patients." },
  { icon: CalendarHeart, title: "Hospital Events", desc: "Discover local healthcare events and sumits." }
];

export default function LandingPage() {
  const { isAuthenticated } = useAuthStore();

  return (
    <div className="flex flex-col items-center w-full">
      {/* Hero Section */}
      <section className="w-full relative py-20 lg:py-32 overflow-hidden flex flex-col items-center justify-center text-center px-4 border-b">
        <div className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-primary/10 via-background to-background"></div>
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="max-w-3xl space-y-6"
        >
          <div className="flex justify-center mb-6">
            <div className="p-4 rounded-full bg-primary/10">
              <Network className="h-16 w-16 text-primary" />
            </div>
          </div>
          <h1 className="text-5xl md:text-6xl font-bold tracking-tight">
            The <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-blue-500">Neural Network</span> of Healthcare
          </h1>
          <p className="text-xl text-muted-foreground leading-relaxed">
            Unifying Patients, Doctors, Hospitals, Researchers, and Students into a single, cohesive ecosystem.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
            {!isAuthenticated ? (
              <>
                <Link to="/register"><Button size="lg" className="w-full sm:w-auto">Get Started</Button></Link>
                <Link to="/login"><Button size="lg" variant="outline" className="w-full sm:w-auto glassmorphism">Login</Button></Link>
              </>
            ) : (
             <Link to="/dashboard"><Button size="lg">Go to Dashboard</Button></Link>
            )}
          </div>
        </motion.div>
      </section>

      {/* Features Section */}
      <section className="w-full py-20 bg-muted/30 flex justify-center px-4">
        <div className="max-w-screen-xl grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 w-full">
          {features.map((opt, i) => (
            <motion.div 
              key={i} 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              viewport={{ once: true }}
            >
              <Card className="h-full hover:shadow-lg transition-shadow border-primary/10">
                <CardHeader>
                  <opt.icon className="h-10 w-10 text-primary mb-2" />
                  <CardTitle>{opt.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-base">{opt.desc}</CardDescription>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </section>
      
    </div>
  );
}
