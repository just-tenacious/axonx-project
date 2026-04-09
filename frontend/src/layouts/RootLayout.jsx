import { Outlet, Link, useNavigate } from 'react-router-dom';
import { useAuthStore } from '../store/useAuthStore';
import { useThemeStore } from '../store/useThemeStore';
import { useEffect } from 'react';
import { Sun, Moon, Network, LogOut, User } from 'lucide-react';
import { Button } from '../components/ui/Button';

export default function RootLayout() {
  const { theme, toggleTheme } = useThemeStore();
  const { isAuthenticated, user, logout } = useAuthStore();
  const navigate = useNavigate();

  useEffect(() => {
    if (theme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [theme]);

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <div className="min-h-screen flex flex-col items-center w-full">
      {/* Navbar */}
      <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="container flex h-16 max-w-screen-2xl items-center justify-between px-4 sm:px-8 mx-auto">
          <Link to="/" className="flex items-center space-x-2 transition-transform hover:scale-105">
            <Network className="h-6 w-6 text-primary" />
            <span className="font-bold text-xl tracking-tight font-outfit">AxonX</span>
          </Link>
          
          <nav className="flex items-center space-x-4 sm:space-x-6">
            <Button variant="ghost" size="icon" onClick={toggleTheme}>
              {theme === 'light' ? <Moon className="h-5 w-5" /> : <Sun className="h-5 w-5" />}
            </Button>

            {isAuthenticated ? (
              <div className="flex items-center space-x-4">
                <Link to="/dashboard">
                  <Button variant="ghost" className="hidden sm:flex space-x-2">
                    <User className="h-4 w-4" />
                    <span>{user?.name || 'Dashboard'}</span>
                  </Button>
                </Link>
                <Button variant="secondary" onClick={handleLogout} className="space-x-2">
                  <LogOut className="h-4 w-4" />
                  <span className="hidden sm:inline">Logout</span>
                </Button>
              </div>
            ) : (
              <div className="flex items-center space-x-2">
                <Link to="/login">
                  <Button variant="ghost">Login</Button>
                </Link>
                <Link to="/register">
                  <Button>Register</Button>
                </Link>
              </div>
            )}
          </nav>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 w-full flex flex-col">
        <Outlet />
      </main>

      {/* Footer */}
      <footer className="w-full border-t py-6 md:py-0">
        <div className="container flex flex-col items-center justify-between gap-4 md:h-16 md:flex-row px-4 sm:px-8 mx-auto">
          <p className="text-sm leading-loose text-center text-muted-foreground md:text-left">
            Built by AxonX Team. The Neural Network of Healthcare.
          </p>
          <div className="flex items-center space-x-4 text-sm text-muted-foreground">
            <Link to="#" className="hover:underline hover:text-foreground">Terms</Link>
            <Link to="#" className="hover:underline hover:text-foreground">Privacy</Link>
            <Link to="#" className="hover:underline hover:text-foreground">Contact</Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
