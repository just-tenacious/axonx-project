import { useEffect } from 'react';
import { useRegistrationStore } from '../../store/useRegistrationStore';
import { Card, CardContent } from '../../components/ui/Card';
import { motion, AnimatePresence } from 'framer-motion';
import Stepper from './components/Stepper';

import Step1UserForm from './steps/Step1UserForm';
import Step2RoleSelection from './steps/Step2RoleSelection';
import Step3RoleForm from './steps/Step3RoleForm';
import Step4OTPVerification from './steps/Step4OTPVerification';

const pageVariants = {
  initial: { opacity: 0, x: 50 },
  in: { opacity: 1, x: 0 },
  out: { opacity: 0, x: -50 }
};

export default function RegistrationContainer() {
  const { step, resetStore } = useRegistrationStore();

  useEffect(() => {
    // Reset store on unmount (so fresh state if user leaves and comes back)
    return () => resetStore();
  }, [resetStore]);

  return (
    <div className="flex items-center justify-center min-h-[calc(100vh-4rem)] p-4 sm:p-8 bg-muted/20 w-full overflow-hidden">
      <div className="w-full max-w-4xl mx-auto flex flex-col items-center">
        
        <div className="text-center mb-8 space-y-2">
          <h1 className="text-3xl font-bold tracking-tight">Join AxonX</h1>
          <p className="text-muted-foreground text-sm max-w-sm mx-auto">Create your account to connect within the Neural Network of Healthcare.</p>
        </div>

        <Stepper />

        <Card className="w-full shadow-lg border-primary/10 overflow-hidden relative min-h-[500px] flex flex-col">
          <CardContent className="p-6 sm:p-8 flex-1 flex flex-col relative w-full">
            <AnimatePresence mode="wait">
              <motion.div
                key={step}
                variants={pageVariants}
                initial="initial"
                animate="in"
                exit="out"
                transition={{ duration: 0.3, ease: 'easeInOut' }}
                className="w-full flex-1 flex flex-col"
              >
                {step === 1 && <Step1UserForm />}
                {step === 2 && <Step2RoleSelection />}
                {step === 3 && <Step3RoleForm />}
                {step === 4 && <Step4OTPVerification />}
              </motion.div>
            </AnimatePresence>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
