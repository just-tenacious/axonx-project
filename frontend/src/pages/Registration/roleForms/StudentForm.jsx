import { useForm } from 'react-hook-form';
import { useRegistrationStore } from '../../../store/useRegistrationStore';
import { Input } from '../../../components/ui/Input';
import NavigationButtons from '../components/NavigationButtons';

export default function StudentForm({ onSkip }) {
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
        <div className="space-y-2"><label className="text-sm font-medium">University / College</label><Input {...register('university')} placeholder="e.g. Stanford University" /></div>
        <div className="space-y-2"><label className="text-sm font-medium">Field of Study</label><Input {...register('fieldOfStudy')} placeholder="e.g. Computer Science" /></div>
        <div className="space-y-2"><label className="text-sm font-medium">Current Degree</label><Input {...register('currentDegree')} placeholder="e.g. BS" /></div>
        <div className="space-y-2"><label className="text-sm font-medium">Year of Study</label><Input type="number" {...register('yearOfStudy')} placeholder="e.g. 2" /></div>
        <div className="space-y-2 md:col-span-2"><label className="text-sm font-medium">Skills</label><Input {...register('skills')} placeholder="Programming, Anatomy, React (comma separated)" /></div>
        <div className="space-y-2"><label className="text-sm font-medium">Interests</label><Input {...register('interests')} placeholder="AI in Healthcare" /></div>
        <div className="space-y-2"><label className="text-sm font-medium">Career Goals</label><Input {...register('careerGoals')} /></div>
      </div>
      <NavigationButtons onNext={() => {}} allowSkip onSkip={onSkip} />
    </form>
  );
}
