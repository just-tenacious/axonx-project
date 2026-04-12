import { Outlet, Link, NavLink, useNavigate, useLocation } from 'react-router-dom';
import { useAuthStore } from '../store/useAuthStore';
import { useThemeStore } from '../store/useThemeStore';
import { useEffect, useState } from 'react';
import { Sun, Moon, BrainCircuit, LogOut, User, Menu, X, ArrowUpRight, ChevronUp, Home, Briefcase, Calendar, Search, MessageSquare, LogIn } from 'lucide-react';
import { Button } from '../components/ui/Button';
import { motion, AnimatePresence } from 'framer-motion';
import { toast } from 'sonner';

export default function RootLayout() {
  const { theme, toggleTheme } = useThemeStore();
  const { isAuthenticated, user, logout } = useAuthStore();
  const navigate = useNavigate();
  const location = useLocation();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [showScrollTop, setShowScrollTop] = useState(false);

  useEffect(() => {
    if (theme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [theme]);

  useEffect(() => {
    const handleScroll = () => setShowScrollTop(window.scrollY > 400);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [location.pathname]);

  const handleLogout = () => {
    logout();
    setIsMobileMenuOpen(false);
    navigate('/');
  };

  const navLinkStyles = ({ isActive }) => 
    `px-5 py-2.5 rounded-full text-sm font-bold transition-all duration-500 relative ${isActive ? 'text-primary' : 'text-muted-foreground hover:text-primary'}`;

  const navItems = [
    { path: '/', label: 'Home', icon: <Home className="w-5 h-5" />, hideIconOnDesktop: true },
    { path: '/departments', label: 'Departments', icon: <Briefcase className="w-5 h-5" /> },
    { path: '/events', label: 'Events', icon: <Calendar className="w-5 h-5" /> },
    { path: '/research', label: 'Research', icon: <Search className="w-5 h-5" /> },
    { path: '/contact', label: 'Contact', icon: <MessageSquare className="w-5 h-5" /> },
  ];

  return (
    <div className="min-h-screen flex flex-col items-center w-full bg-background selection:bg-primary/20 selection:text-primary pb-20 md:pb-0 overflow-x-hidden">
      
      {/* Scroll to Top Button */}
      <AnimatePresence>
        {showScrollTop && (
          <motion.button
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.5 }}
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="fixed bottom-24 right-6 md:bottom-10 md:right-10 z-[60] bg-primary text-primary-foreground p-3 rounded-2xl shadow-2xl shadow-primary/30 hover:scale-110 active:scale-95 transition-all group"
          >
            <ChevronUp className="w-6 h-6 group-hover:-translate-y-1 transition-transform" />
          </motion.button>
        )}
      </AnimatePresence>

      {/* Desktop Navbar */}
      <header className="sticky top-0 z-50 w-full flex justify-center px-4 py-4 md:py-6 pointer-events-none">
        <div className="container max-w-7xl flex items-center justify-between bg-background/80 backdrop-blur-3xl border border-border/50 rounded-3xl px-4 sm:px-8 h-16 sm:h-20 shadow-2xl shadow-primary/5 pointer-events-auto">
          
          <Link to="/" className="flex items-center space-x-2.5 group shrink-0">
             <div className="bg-primary/10 p-2 rounded-xl group-hover:bg-primary transition-all">
                <BrainCircuit className="h-6 w-6 text-primary group-hover:text-primary-foreground transition-all" />
             </div>
             <span className="font-outfit font-black text-2xl tracking-tighter text-foreground group-hover:text-primary transition-colors">AxonX</span>
          </Link>
          
          <nav className="hidden md:flex items-center justify-center flex-1 mx-8">
             <div className="flex items-center bg-muted/30 p-1.5 rounded-full border border-border/50">
                {navItems.map((item) => (
                  <NavLink key={item.path} to={item.path} className={navLinkStyles}>
                    {({ isActive }) => (
                      <>
                        <span className="relative z-10">{item.label}</span>
                        {isActive && <motion.div layoutId="nav-active" className="absolute inset-0 bg-primary/10 rounded-full" />}
                      </>
                    )}
                  </NavLink>
                ))}
             </div>
          </nav>

          <div className="flex items-center space-x-3 shrink-0">
            <Button variant="ghost" size="icon" onClick={toggleTheme} className="rounded-2xl bg-muted/40 hover:bg-muted transition-all border border-border/50">
              {theme === 'light' ? <Moon className="h-4 w-4" /> : <Sun className="h-4 w-4" />}
            </Button>

            <div className="hidden md:flex items-center gap-3">
              {isAuthenticated ? (
                <Link to="/dashboard">
                  <Button variant="outline" className="border-primary/20 bg-primary/5 hover:bg-primary/10 transition-all rounded-2xl h-11 px-5 font-bold">
                    <User className="h-4 w-4 mr-2 text-primary" />
                    <span>{user?.name || 'Portal'}</span>
                  </Button>
                </Link>
              ) : (
                <Link to="/login">
                  <Button className="rounded-2xl font-bold shadow-xl shadow-primary/20 hover:-translate-y-1 transition-all px-8 h-11 bg-primary border-0">Acess Portal</Button>
                </Link>
              )}
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 w-full flex flex-col">
        <AnimatePresence mode="wait">
          <motion.div
            key={location.pathname}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.3 }}
            className="flex-1 flex flex-col w-full"
          >
            <Outlet />
          </motion.div>
        </AnimatePresence>
      </main>

      {/* Mobile Bottom Navigation */}
      <nav className="md:hidden fixed bottom-0 left-0 right-0 z-[100] bg-background/95 backdrop-blur-3xl border-t border-border/50 px-2 py-2 flex items-center justify-around shadow-[0_-10px_30px_rgba(0,0,0,0.1)]">
        {navItems.map((item) => (
          <NavLink key={item.path} to={item.path} className="flex flex-col items-center justify-center flex-1 min-w-0">
            {({ isActive }) => (
              <motion.div 
                className={`flex flex-col items-center transition-all duration-300 ${isActive ? 'text-primary' : 'text-muted-foreground'}`}
                animate={{ y: isActive ? -4 : 0 }}
              >
                <div className={`p-2 rounded-2xl transition-all ${isActive ? 'bg-primary/10 scale-110 shadow-lg shadow-primary/5' : ''}`}>
                   {item.icon}
                </div>
                <AnimatePresence>
                  {isActive && (
                    <motion.span 
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 10 }}
                      className="text-[10px] font-black uppercase tracking-tighter mt-1 truncate w-full text-center"
                    >
                      {item.label}
                    </motion.span>
                  )}
                </AnimatePresence>
              </motion.div>
            )}
          </NavLink>
        ))}
        {!isAuthenticated && (
           <NavLink to="/login" className="flex flex-col items-center justify-center flex-1 min-w-0">
           {({ isActive }) => (
             <div className={`flex flex-col items-center transition-all duration-300 ${isActive ? 'text-primary' : 'text-muted-foreground'}`}>
               <div className={`p-2 rounded-2xl transition-all ${isActive ? 'bg-primary/10 scale-110' : ''}`}>
                  <LogIn className="w-5 h-5" />
               </div>
               {isActive && <span className="text-[10px] font-black uppercase tracking-tighter mt-1">Login</span>}
             </div>
           )}
         </NavLink>
        )}
        {isAuthenticated && (
           <NavLink to="/dashboard" className="flex flex-col items-center justify-center flex-1 min-w-0">
           {({ isActive }) => (
             <div className={`flex flex-col items-center transition-all duration-300 ${isActive ? 'text-primary' : 'text-muted-foreground'}`}>
               <div className={`p-2 rounded-2xl transition-all ${isActive ? 'bg-primary/10 scale-110' : ''}`}>
                  <User className="w-5 h-5" />
               </div>
               {isActive && <span className="text-[10px] font-black uppercase tracking-tighter mt-1">Portal</span>}
             </div>
           )}
         </NavLink>
        )}
      </nav>

      {/* Modern Minimal Footer */}
      <footer className="w-full border-t border-border bg-card relative overflow-hidden mt-auto">
        <div className="container px-4 sm:px-8 mx-auto py-12">
          <div className="flex flex-col md:flex-row items-center justify-between gap-8">
            <div className="space-y-4 text-center md:text-left">
              <Link to="/" className="flex items-center justify-center md:justify-start space-x-2.5">
                <BrainCircuit className="h-6 w-6 text-primary" />
                <span className="font-outfit font-black text-2xl tracking-tighter text-foreground">AxonX</span>
              </Link>
              <p className="text-sm text-muted-foreground font-medium max-w-xs">
                Have a query? Reach out to our systems architects for direct assistance.
              </p>
            </div>
            
            <div className="flex items-center gap-6">
              <Link to="/contact">
                <Button className="rounded-2xl font-bold px-8 h-12 shadow-xl shadow-primary/20">Submit Query</Button>
              </Link>
            </div>
          </div>
          
          <div className="mt-12 pt-8 border-t border-border/50 flex flex-col md:flex-row items-center justify-between text-[10px] uppercase font-bold tracking-widest text-muted-foreground/60">
            <p>© {new Date().getFullYear()} AxonX Protocol. All Systems Secure.</p>
            <div className="flex space-x-6 mt-4 md:mt-0">
              <Link to="#" className="hover:text-primary transition-colors">Privacy</Link>
              <Link to="#" className="hover:text-primary transition-colors">Terms</Link>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
