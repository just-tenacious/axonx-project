import { useForm } from 'react-hook-form';
import { useRegistrationStore } from '../../../store/useRegistrationStore';
import { Input } from '../../../components/ui/Input';
import NavigationButtons from '../components/NavigationButtons';

export default function PatientForm({ onSkip }) {
  const { roleData, updateRoleData, nextStep } = useRegistrationStore();
  
  const { register, handleSubmit } = useForm({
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
            <label className="text-sm font-medium">Blood Group</label>
            <select {...register('bloodGroup')} className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm">
              <option value="">Unknown / Prefer not to say</option>
              <option value="A+">A+</option><option value="A-">A-</option>
              <option value="B+">B+</option><option value="B-">B-</option>
              <option value="O+">O+</option><option value="O-">O-</option>
              <option value="AB+">AB+</option><option value="AB-">AB-</option>
            </select>
        </div>
        <div className="space-y-2"><label className="text-sm font-medium">Preferred Language</label><Input {...register('preferredLanguage')} placeholder="e.g. English, Spanish" /></div>
        <div className="space-y-2 md:col-span-2"><label className="text-sm font-medium">Allergies</label><Input {...register('allergies')} placeholder="Peanuts, Penicillin (comma separated)" /></div>
        <div className="space-y-2 md:col-span-2"><label className="text-sm font-medium">Medical History</label><Input {...register('medicalHistory')} placeholder="Asthma, Diabetes..." /></div>
        <div className="space-y-2 md:col-span-2"><label className="text-sm font-medium">Current Medications</label><Input {...register('currentMedications')} placeholder="E.g. Metformin 500mg" /></div>
        <div className="space-y-2"><label className="text-sm font-medium">Insurance Details</label><Input {...register('insuranceDetails')} placeholder="Provider / Policy Number" /></div>
        <div className="space-y-2"><label className="text-sm font-medium">Emergency Contact</label><Input {...register('emergencyContact')} placeholder="Name - Relation - Phone" /></div>
      </div>
      <NavigationButtons onNext={() => {}} allowSkip onSkip={onSkip} />
    </form>
  );
}
