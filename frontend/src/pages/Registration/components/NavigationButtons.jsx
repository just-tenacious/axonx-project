import { Button } from '../../../components/ui/Button';
import { useRegistrationStore } from '../../../store/useRegistrationStore';
import { ChevronLeft, ChevronRight, CheckCircle } from 'lucide-react';

export default function NavigationButtons({ onNext, disabledNext = false, isLastStep = false, isSubmitLoading = false, allowSkip = false, onSkip }) {
  const { step, prevStep } = useRegistrationStore();

  const handleBack = () => {
    prevStep();
  };

  return (
    <div className="flex items-center justify-between mt-8 pt-4 border-t border-border w-full">
      <Button 
        variant="ghost" 
        onClick={handleBack} 
        disabled={step === 1 || isSubmitLoading}
        className={step === 1 ? 'invisible' : ''}
      >
        <ChevronLeft className="w-4 h-4 mr-2" />
        Back
      </Button>

      <div className="flex gap-2">
        {allowSkip && (
          <Button variant="outline" onClick={onSkip} disabled={isSubmitLoading}>
            Skip for now
          </Button>
        )}
        
        <Button onClick={onNext} disabled={disabledNext || isSubmitLoading} className="min-w-[120px]">
          {isSubmitLoading ? (
            "Processing..."
          ) : isLastStep ? (
            <>Complete <CheckCircle className="w-4 h-4 ml-2" /></>
          ) : (
            <>Next Step <ChevronRight className="w-4 h-4 ml-2" /></>
          )}
        </Button>
      </div>
    </div>
  );
}
