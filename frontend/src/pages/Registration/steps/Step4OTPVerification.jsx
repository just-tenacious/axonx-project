import { useState, useRef, useEffect } from 'react';
import { useRegistrationStore } from '../../../store/useRegistrationStore';
import { useAuthStore } from '../../../store/useAuthStore';
import { useNavigate } from 'react-router-dom';
import { Button } from '../../../components/ui/Button';
import { toast } from 'sonner';
import { RotateCcw } from 'lucide-react';
import { cn } from '../../../utils/cn';

export default function Step4OTPVerification() {
  const [otp, setOtp] = useState(['', '', '', '']);
  const [isVerifying, setIsVerifying] = useState(false);
  const [timer, setTimer] = useState(30);
  
  const inputRefs = useRef([]);
  const navigate = useNavigate();
  const { userData, role, roleData, prevStep, resetStore } = useRegistrationStore();
  const { login } = useAuthStore();

  useEffect(() => {
    toast.success('Mock OTP sent to ' + (userData.email || 'your email'));
    if (inputRefs.current[0]) {
      inputRefs.current[0].focus();
    }
  }, [userData.email]);

  useEffect(() => {
    let interval;
    if (timer > 0) {
      interval = setInterval(() => setTimer(t => t - 1), 1000);
    }
    return () => clearInterval(interval);
  }, [timer]);

  const handleChange = (e, index) => {
    const val = e.target.value.replace(/[^0-9]/g, '');
    if (!val && e.nativeEvent?.inputType === 'deleteContentBackward') {
      const newOtp = [...otp];
      newOtp[index] = '';
      setOtp(newOtp);
      if (index > 0) inputRefs.current[index - 1].focus();
      return;
    }
    if (val) {
      const newOtp = [...otp];
      newOtp[index] = val.slice(-1);
      setOtp(newOtp);
      if (index < 3) inputRefs.current[index + 1].focus();
    }
  };

  const handleKeyDown = (e, index) => {
    if (e.key === 'Backspace' && !otp[index] && index > 0) {
      inputRefs.current[index - 1].focus();
    }
  };

  const handlePaste = (e) => {
    e.preventDefault();
    const pastedData = e.clipboardData.getData('text').slice(0, 4).replace(/[^0-9]/g, '');
    const newOtp = [...otp];
    for(let i=0; i<pastedData.length; i++) {
        newOtp[i] = pastedData[i];
    }
    setOtp(newOtp);
    const targetIdx = Math.min(pastedData.length, 3);
    inputRefs.current[targetIdx]?.focus();
  };

  const verifyOTPAndLogin = () => {
    const code = otp.join('');
    if (code.length < 4) {
      toast.error('Please enter the 4-digit OTP');
      return;
    }
    setIsVerifying(true);
    
    // Simulate API Verify
    setTimeout(() => {
      toast.success('Registration successful! Please log in.');
      resetStore();
      navigate('/login');
    }, 1500);
  };

  return (
    <div className="flex flex-col h-full w-full items-center justify-center -mt-8 px-4">
      <div className="max-w-md w-full text-center space-y-8 bg-card border shadow-sm p-8 rounded-xl">
        <div className="space-y-2">
          <h2 className="text-3xl font-bold tracking-tight">Verify Email</h2>
          <p className="text-sm text-muted-foreground">
            We sent a 4-digit verification code to
            <br/>
            <span className="font-semibold text-foreground">{userData.email || 'your email'}</span>
          </p>
        </div>

        <div className="flex justify-center gap-4">
          {otp.map((digit, i) => (
            <input
              key={i}
              ref={el => inputRefs.current[i] = el}
              type="text"
              inputMode="numeric"
              maxLength={1}
              value={digit}
              onChange={(e) => handleChange(e, i)}
              onKeyDown={(e) => handleKeyDown(e, i)}
              onPaste={handlePaste}
              className={cn(
                "w-14 h-16 sm:w-16 sm:h-18 text-center text-3xl font-bold rounded-xl transition-all duration-200 outline-none",
                "bg-muted/50 border-2 border-border focus:bg-background focus:border-primary focus:ring-4 focus:ring-primary/20",
                digit ? "border-primary/50 text-foreground" : "text-muted-foreground"
              )}
            />
          ))}
        </div>

        <Button 
          size="lg"
          className="w-full text-lg h-12 mt-4" 
          onClick={verifyOTPAndLogin} 
          disabled={otp.join('').length < 4 || isVerifying}
        >
          {isVerifying ? "Verifying Session..." : "Submit & Verify"}
        </Button>

        <div className="pt-6 flex flex-col items-center gap-3">
          <div className="flex items-center text-sm text-muted-foreground">
            <span>Didn't receive the code?</span>
            <button 
              className={cn("ml-2 font-medium transition-colors outline-none", timer > 0 ? "text-muted-foreground cursor-not-allowed" : "text-primary hover:underline cursor-pointer")}
              disabled={timer > 0} 
              onClick={() => { setTimer(30); toast.success('New OTP simulated!'); }}
            >
              {timer > 0 ? `Resend in ${timer}s` : 'Resend Code'}
            </button>
          </div>
          
          <button onClick={prevStep} className="text-sm text-muted-foreground hover:text-foreground hover:underline transition-colors mt-2">
            Wrong email address? Go back
          </button>
        </div>
      </div>
    </div>
  );
}
