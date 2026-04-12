import { useRegistrationStore } from '../../../store/useRegistrationStore';
import NavigationButtons from '../components/NavigationButtons';
import { Stethoscope, HeartPulse, Building2, GraduationCap, FlaskConical } from 'lucide-react';
import { cn } from '../../../utils/cn';

const roles = [
  { id: 'patient', name: 'Patient', icon: HeartPulse, desc: 'Find doctors, manage health records' },
  { id: 'doctor', name: 'Doctor', icon: Stethoscope, desc: 'Consult patients, write prescriptions' },
  { id: 'hospital', name: 'Hospital', icon: Building2, desc: 'Manage departments and staff' },
  { id: 'student', name: 'Student', icon: GraduationCap, desc: 'Learn, connect with researchers' },
  { id: 'researcher', name: 'Researcher', icon: FlaskConical, desc: 'Publish papers, clinical trials' },
];

export default function Step2RoleSelection() {
  const { role, setRole, nextStep } = useRegistrationStore();

  const handleNext = () => {
    nextStep();
  };

  return (
    <div className="flex flex-col h-full w-full">
      <div className="flex-1 w-full flex flex-col items-center">
        <h2 className="text-2xl font-semibold mb-2">How will you use AxonX?</h2>
        <p className="text-muted-foreground text-sm mb-8 text-center max-w-md">
          Select your primary identity. Your dashboard and experience will be tailored specifically to this role.
        </p>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 w-full px-2">
          {roles.map((r) => {
            const Icon = r.icon;
            const isSelected = role === r.id;
            
            return (
              <div 
                key={r.id}
                onClick={() => setRole(r.id)}
                className={cn(
                  "relative flex flex-col p-6 items-start gap-4 rounded-xl border-2 cursor-pointer transition-all duration-200 hover:shadow-md",
                  isSelected 
                    ? "border-primary bg-primary/5 shadow-sm ring-1 ring-primary/20 scale-[1.01]" 
                    : "border-border hover:border-primary/40 hover:bg-muted/30"
                )}
              >
                <div className={cn(
                  "p-3 rounded-lg transition-colors",
                  isSelected ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground"
                )}>
                  <Icon className="w-6 h-6" />
                </div>
                
                <div>
                  <h3 className="font-semibold text-lg">{r.name}</h3>
                  <p className="text-xs text-muted-foreground mt-1 leading-relaxed">{r.desc}</p>
                </div>
                
                {isSelected && (
                  <div className="absolute top-4 right-4 w-3 h-3 rounded-full bg-primary ring-4 ring-primary/20" />
                )}
              </div>
            );
          })}
        </div>
      </div>

      <NavigationButtons onNext={handleNext} disabledNext={!role} />
    </div>
  );
}
