import { useRegistrationStore } from '../../../store/useRegistrationStore';
import { User, ActivitySquare, LayoutList, KeyRound } from 'lucide-react';
import { cn } from '../../../utils/cn';

const steps = [
  { id: 1, name: 'Personal Details', icon: User },
  { id: 2, name: 'Role Selection', icon: ActivitySquare },
  { id: 3, name: 'Role Specifics', icon: LayoutList },
  { id: 4, name: 'Verification', icon: KeyRound },
];

export default function Stepper() {
  const { step } = useRegistrationStore();

  return (
    <div className="w-full mb-8">
      <div className="flex items-center justify-between relative px-4 md:px-0">
        <div className="absolute left-0 right-0 top-1/2 h-0.5 bg-border -z-10 hidden sm:block w-[calc(100%-2rem)] mx-auto" />
        <div className="absolute left-0 right-0 top-1/2 h-0.5 bg-primary -z-10 hidden sm:block transition-all duration-300 ease-in-out w-[calc(100%-2rem)] mx-auto" 
             style={{ clipPath: `inset(0 ${100 - ((step - 1) / (steps.length - 1)) * 100}% 0 0)` }} />
        
        {steps.map((s) => {
          const isActive = step === s.id;
          const isCompleted = step > s.id;
          const Icon = s.icon;

          return (
            <div key={s.id} className="flex flex-col items-center gap-2 bg-background sm:px-2 z-10 transition-all">
              <div 
                className={cn(
                  "w-10 h-10 rounded-full flex items-center justify-center border-2 transition-all duration-300 ease-in-out",
                  isActive ? "border-primary bg-primary text-primary-foreground scale-110 shadow-lg" : 
                  isCompleted ? "border-primary bg-primary/10 text-primary" : 
                  "border-muted bg-background text-muted-foreground"
                )}
              >
                <Icon className="w-5 h-5" />
              </div>
              <div className={cn(
                "hidden sm:block text-xs font-semibold uppercase tracking-wider transition-colors",
                isActive ? "text-primary" : isCompleted ? "text-foreground" : "text-muted-foreground"
              )}>
                {s.name}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
