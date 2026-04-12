import { useForm } from 'react-hook-form';
import { useRegistrationStore } from '../../../store/useRegistrationStore';
import { Input } from '../../../components/ui/Input';
import NavigationButtons from '../components/NavigationButtons';

export default function DoctorForm({ onSkip }) {
  const { roleData, updateRoleData, nextStep } = useRegistrationStore();
  
  const { register, handleSubmit, formState: { errors } } = useForm({
    defaultValues: roleData,
    mode: 'onTouched'
  });

  const onSubmit = (data) => {
    updateRoleData(data);
    nextStep();
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col h-full">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 flex-1">
        <div className="space-y-2">
            <label className="text-sm font-medium">License / Registration Number <span className="text-destructive">*</span></label>
            <Input {...register('licenseNumber', { required: 'License is required' })} className={errors.licenseNumber ? 'border-destructive' : ''} />
            {errors.licenseNumber && <p className="text-xs text-destructive">{errors.licenseNumber.message}</p>}
        </div>
        <div className="space-y-2">
            <label className="text-sm font-medium">Specialization <span className="text-destructive">*</span></label>
            <Input {...register('specialization', { required: 'Specialization required' })} placeholder="Cardiology, Neurology..." />
            {errors.specialization && <p className="text-xs text-destructive">{errors.specialization.message}</p>}
        </div>
        <div className="space-y-2"><label className="text-sm font-medium">Sub-Specialization</label><Input {...register('subSpecialization')} /></div>
        <div className="space-y-2"><label className="text-sm font-medium">Experience (Years)</label><Input type="number" {...register('experienceYears')} /></div>
        <div className="space-y-2 md:col-span-2"><label className="text-sm font-medium">Qualifications</label><Input {...register('qualifications')} placeholder="MBBS, MD (Comma separated)" /></div>
        
        <div className="space-y-2"><label className="text-sm font-medium">Consultation Fee (Tokens)</label><Input type="number" {...register('consultationFee')} /></div>
        <div className="space-y-2">
            <label className="text-sm font-medium">Consultation Modes</label>
            <select {...register('consultationModes')} className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm">
              <option value="both">Online & Offline</option>
              <option value="online">Online Only</option>
              <option value="offline">Offline Only</option>
            </select>
        </div>
        <div className="space-y-2 md:col-span-2"><label className="text-sm font-medium">Languages Spoken</label><Input {...register('languagesSpoken')} placeholder="English, Hindi (Comma separated)" /></div>
        <div className="space-y-2 md:col-span-2"><label className="text-sm font-medium">Awards / Achievements</label><Input {...register('awards')} /></div>
      </div>
      <NavigationButtons onNext={() => {}} allowSkip onSkip={onSkip} />
    </form>
  );
}
