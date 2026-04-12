import { useForm } from 'react-hook-form';
import { useRegistrationStore } from '../../../store/useRegistrationStore';
import { Input } from '../../../components/ui/Input';
import NavigationButtons from '../components/NavigationButtons';

export default function HospitalForm({ onSkip }) {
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
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 flex-1 pr-2 overflow-y-auto max-h-[50vh]">
        <div className="space-y-2">
            <label className="text-sm font-medium">Hospital Name <span className="text-destructive">*</span></label>
            <Input {...register('hospitalName', { required: 'Name is required' })} />
            {errors.hospitalName && <p className="text-xs text-destructive">{errors.hospitalName.message}</p>}
        </div>
        <div className="space-y-2">
            <label className="text-sm font-medium">Registration Number <span className="text-destructive">*</span></label>
            <Input {...register('registrationNumber', { required: 'Registration is required' })} />
            {errors.registrationNumber && <p className="text-xs text-destructive">{errors.registrationNumber.message}</p>}
        </div>
        <div className="space-y-2"><label className="text-sm font-medium">Established Year</label><Input type="number" {...register('establishedYear')} /></div>
        <div className="space-y-2"><label className="text-sm font-medium">Accreditation</label><Input {...register('accreditation')} placeholder="NABH, JCI..." /></div>
        
        <div className="space-y-2 md:col-span-2"><label className="text-sm font-medium">Street Address</label><Input {...register('address')} /></div>
        <div className="space-y-2"><label className="text-sm font-medium">City</label><Input {...register('city')} /></div>
        <div className="space-y-2"><label className="text-sm font-medium">Zip / Pincode</label><Input {...register('pincode')} /></div>
        
        <div className="space-y-2"><label className="text-sm font-medium">Official Email</label><Input type="email" {...register('contactEmail')} /></div>
        <div className="space-y-2"><label className="text-sm font-medium">Official Phone</label><Input {...register('contactPhone')} /></div>
        
        <div className="space-y-2 md:col-span-2"><label className="text-sm font-medium">Departments</label><Input {...register('departments')} placeholder="Cardiology, Oncology (Comma separated)" /></div>
        <div className="space-y-2 md:col-span-2"><label className="text-sm font-medium">Facilities</label><Input {...register('facilities')} placeholder="ICU, Blood Bank, 24x7 Pharmacy (Comma separated)" /></div>
      </div>
      <div className="pt-4 mt-auto">
        <NavigationButtons onNext={() => {}} allowSkip onSkip={onSkip} />
      </div>
    </form>
  );
}
