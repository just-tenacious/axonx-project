import { useRegistrationStore } from '../../../store/useRegistrationStore';
import StudentForm from '../roleForms/StudentForm';
import PatientForm from '../roleForms/PatientForm';
import ResearcherForm from '../roleForms/ResearcherForm';
import DoctorForm from '../roleForms/DoctorForm';
import HospitalForm from '../roleForms/HospitalForm';
import { motion } from 'framer-motion';

export default function Step3RoleForm() {
  const { role, nextStep } = useRegistrationStore();

  const handleSkip = () => {
    // Allows user to skip step 3 entirely
    nextStep();
  };

  const renderRoleForm = () => {
    switch(role) {
      case 'student': return <StudentForm onSkip={handleSkip} />;
      case 'patient': return <PatientForm onSkip={handleSkip} />;
      case 'researcher': return <ResearcherForm onSkip={handleSkip} />;
      case 'doctor': return <DoctorForm onSkip={handleSkip} />;
      case 'hospital': return <HospitalForm onSkip={handleSkip} />;
      default: return <div className="text-center p-8">Please select a role first.</div>;
    }
  };

  return (
    <div className="flex flex-col h-full w-full">
      <div className="mb-6 flex justify-between items-center">
        <h2 className="text-xl font-semibold capitalize">{role} Profile</h2>
        <span className="text-xs text-muted-foreground bg-muted px-2 py-1 rounded-md">Optional step</span>
      </div>
      
      <motion.div 
        key={role} 
        initial={{ opacity: 0, y: 10 }} 
        animate={{ opacity: 1, y: 0 }} 
        transition={{ duration: 0.2 }}
        className="flex-1 w-full"
      >
        {renderRoleForm()}
      </motion.div>
    </div>
  );
}
