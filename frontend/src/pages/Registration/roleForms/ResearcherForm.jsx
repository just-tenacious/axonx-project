import { useForm } from 'react-hook-form';
import { useRegistrationStore } from '../../../store/useRegistrationStore';
import { Input } from '../../../components/ui/Input';
import NavigationButtons from '../components/NavigationButtons';

export default function ResearcherForm({ onSkip }) {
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
        <div className="space-y-2"><label className="text-sm font-medium">Institution</label><Input {...register('institution')} placeholder="Current research institute" /></div>
        <div className="space-y-2"><label className="text-sm font-medium">Field of Study</label><Input {...register('fieldOfStudy')} placeholder="e.g. Neuroscience" /></div>
        <div className="space-y-2"><label className="text-sm font-medium">Sub-Field</label><Input {...register('subField')} placeholder="e.g. Cognitive Mapping" /></div>
        <div className="space-y-2"><label className="text-sm font-medium">Experience (Years)</label><Input type="number" {...register('experienceYears')} /></div>
        <div className="space-y-2 md:col-span-2"><label className="text-sm font-medium">Qualifications</label><Input {...register('qualifications')} placeholder="Ph.D., M.Sc. (Comma separated)" /></div>
        <div className="space-y-2 md:col-span-2"><label className="text-sm font-medium">Research Interests</label><Input {...register('researchInterests')} placeholder="Keywords..." /></div>
        
        <div className="space-y-2"><label className="text-sm font-medium">h-index (Optional)</label><Input type="number" {...register('hIndex')} defaultValue={0} /></div>
        <div className="space-y-2"><label className="text-sm font-medium">Published Papers</label><Input type="number" {...register('publishedPapersCount')} defaultValue={0} /></div>
      </div>
      <NavigationButtons onNext={() => {}} allowSkip onSkip={onSkip} />
    </form>
  );
}
