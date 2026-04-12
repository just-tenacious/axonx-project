import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { useAuthStore } from '../store/useAuthStore';
import { useNavigate, Link } from 'react-router-dom';
import { toast } from 'sonner';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { Input } from '../components/ui/Input';

const loginSchema = z.object({
  identifier: z.string().min(1, 'Please enter username or email'),
  password: z.string().min(1, 'Password is required'),
});

export default function LoginPage() {
  const { login } = useAuthStore();
  const navigate = useNavigate();
  const [isLoading, setIsLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const { register, handleSubmit, formState: { errors } } = useForm({
    resolver: zodResolver(loginSchema)
  });

  const onSubmit = (data) => {
    setIsLoading(true);

    // Developer Static Mock Validation Check
    const ident = data.identifier.toLowerCase();
    const validRoles = ['patient', 'doctor', 'hospital', 'student', 'researcher', 'admin'];

    // Simulate API Call
    setTimeout(() => {

      let assignedRole = 'patient';
      let cleanName = ident;

      if (validRoles.includes(ident)) {
        if (data.password !== 'password123') {
          toast.error('Invalid Credentials (use password123)');
          setIsLoading(false);
          return;
        }
        assignedRole = ident;
        cleanName = ident.charAt(0).toUpperCase() + ident.slice(1);
      } else {
        // Generic mock if not hitting exact shortcut
        assignedRole = 'patient';
      }

      login({
        id: 'sim_123',
        name: cleanName + ' User',
        email: ident.includes('@') ? ident : `${ident}@axonx.com`,
        role: assignedRole,
        isVerified: true
      });

      toast.success(`Successfully logged in as ${assignedRole}`);
      navigate('/dashboard');
    }, 800);
  };

  return (
    <div className="flex items-center justify-center min-h-[calc(100vh-4rem)] p-4 bg-muted/20">
      <Card className="w-full max-w-md animate-in fade-in zoom-in-95 duration-300">
        <CardHeader className="space-y-2 text-center">
          <CardTitle className="text-2xl font-bold tracking-tight">Welcome back</CardTitle>
          <CardDescription>Enter your credential identifier to sign in</CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">

            <div className="space-y-2">
              <label className="text-sm font-medium">Username / Email</label>
              <Input
                {...register("identifier")}
                placeholder="email@example.com"
                className={errors.identifier ? "border-destructive" : ""}
              />
              {errors.identifier && <p className="text-xs text-destructive">{errors.identifier.message}</p>}
            </div>

            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <label className="text-sm font-medium">Password</label>
                <Link to="/forgot-password" className="text-xs text-primary hover:underline">Forgot password?</Link>
              </div>
              <div className="relative">
                <Input
                  {...register("password")}
                  type={showPassword ? "text" : "password"}
                  placeholder="••••••••"
                  className={errors.password ? "border-destructive" : ""}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-muted-foreground hover:text-foreground"
                >
                  {showPassword ? "HIDE" : "SHOW"}
                </button>
              </div>
              {errors.password && <p className="text-xs text-destructive">{errors.password.message}</p>}
            </div>

            <Button type="submit" className="w-full" disabled={isLoading}>
              {isLoading ? "Authenticating..." : "Sign In"}
            </Button>
          </form>

          <div className="mt-6 text-center text-sm text-muted-foreground">
            Don't have an account? <Link to="/register" className="text-primary hover:underline">Register here</Link>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
