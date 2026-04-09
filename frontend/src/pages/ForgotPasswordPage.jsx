import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { useNavigate, Link } from 'react-router-dom';
import { toast } from 'sonner';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { Input } from '../components/ui/Input';

const forgotPasswordSchema = z.object({
  email: z.string().email('Please enter a valid email'),
});

const otpSchema = z.object({
  otp: z.string().length(6, 'OTP must be exactly 6 digits'),
});

const resetPasswordSchema = z.object({
  password: z.string().min(8, 'Password must be at least 8 characters'),
  confirmPassword: z.string(),
}).refine(data => data.password === data.confirmPassword, {
  message: "Passwords don't match",
  path: ["confirmPassword"],
});

export default function ForgotPasswordPage() {
  const navigate = useNavigate();
  const [step, setStep] = useState(1); // 1: Email, 2: OTP, 3: Reset Password
  const [email, setEmail] = useState('');
  const [generatedOtp, setGeneratedOtp] = useState('');

  // Form for Email
  const formEmail = useForm({ resolver: zodResolver(forgotPasswordSchema) });
  // Form for OTP
  const formOtp = useForm({ resolver: zodResolver(otpSchema) });
  // Form for Reset
  const formReset = useForm({ resolver: zodResolver(resetPasswordSchema) });

  const onEmailSubmit = (data) => {
    setEmail(data.email);
    const mockOtp = Math.floor(100000 + Math.random() * 900000).toString();
    setGeneratedOtp(mockOtp);
    toast.success(`OTP generated (simulated sent to email). psst.. your OTP is ${mockOtp}`, { duration: 10000 });
    setStep(2);
  };

  const onOtpSubmit = (data) => {
    if (data.otp === generatedOtp) {
      toast.success('OTP verified successfully!');
      setStep(3);
    } else {
      formOtp.setError('otp', { message: 'Invalid OTP' });
    }
  };

  const onResetSubmit = (data) => {
    toast.success('Password reset successfully (simulated)!');
    navigate('/login');
  };

  return (
    <div className="flex items-center justify-center min-h-[calc(100vh-4rem)] p-4 bg-muted/20">
      <Card className="w-full max-w-md animate-in fade-in zoom-in-95 duration-300">
        <CardHeader className="space-y-2 text-center">
          <CardTitle className="text-2xl font-bold tracking-tight">
            {step === 1 && 'Forgot Password'}
            {step === 2 && 'Verify OTP'}
            {step === 3 && 'Reset Password'}
          </CardTitle>
          <CardDescription>
            {step === 1 && 'Enter your email to receive a recovery code'}
            {step === 2 && `Enter the 6-digit code sent to ${email}`}
            {step === 3 && 'Enter your new strong password'}
          </CardDescription>
        </CardHeader>
        <CardContent>
          
          {step === 1 && (
            <form onSubmit={formEmail.handleSubmit(onEmailSubmit)} className="space-y-4">
              <div className="space-y-2">
                <label className="text-sm font-medium">Email Address</label>
                <Input {...formEmail.register("email")} placeholder="name@example.com" />
                {formEmail.formState.errors.email && <p className="text-xs text-destructive">{formEmail.formState.errors.email.message}</p>}
              </div>
              <Button type="submit" className="w-full">Send Recovery OTP</Button>
            </form>
          )}

          {step === 2 && (
            <form onSubmit={formOtp.handleSubmit(onOtpSubmit)} className="space-y-4">
              <div className="space-y-2">
                <label className="text-sm font-medium">6-Digit OTP</label>
                <Input {...formOtp.register("otp")} placeholder="XXXXXX" maxLength={6} />
                {formOtp.formState.errors.otp && <p className="text-xs text-destructive">{formOtp.formState.errors.otp.message}</p>}
              </div>
              <Button type="submit" className="w-full">Verify OTP</Button>
            </form>
          )}

          {step === 3 && (
            <form onSubmit={formReset.handleSubmit(onResetSubmit)} className="space-y-4">
              <div className="space-y-2">
                <label className="text-sm font-medium">New Password</label>
                <Input {...formReset.register("password")} type="password" />
                {formReset.formState.errors.password && <p className="text-xs text-destructive">{formReset.formState.errors.password.message}</p>}
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium">Confirm Password</label>
                <Input {...formReset.register("confirmPassword")} type="password" />
                {formReset.formState.errors.confirmPassword && <p className="text-xs text-destructive">{formReset.formState.errors.confirmPassword.message}</p>}
              </div>
              <Button type="submit" className="w-full">Reset Password</Button>
            </form>
          )}

          {step === 1 && (
            <div className="mt-6 text-center text-sm text-muted-foreground">
              Remember your password? <Link to="/login" className="text-primary hover:underline">Log in</Link>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
