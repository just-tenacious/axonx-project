import { useForm } from 'react-hook-form';
import { useRegistrationStore } from '../../../store/useRegistrationStore';
import { Input } from '../../../components/ui/Input';
import NavigationButtons from '../components/NavigationButtons';

export default function Step1UserForm() {
  const { userData, updateUserData, nextStep } = useRegistrationStore();
  
  const { register, handleSubmit, watch, formState: { errors } } = useForm({
    defaultValues: userData,
    mode: 'onTouched'
  });

  const onSubmit = (data) => {
    updateUserData(data);
    nextStep();
  };

  const password = watch("password");

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col h-full w-full">
      <div className="flex-1 w-full space-y-6">
        <h2 className="text-xl font-semibold mb-6">Personal Information</h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6">
          <div className="space-y-2">
            <label className="text-sm font-medium">Full Name <span className="text-destructive">*</span></label>
            <Input 
              {...register('name', { required: 'Name is required' })} 
              className={errors.name ? 'border-destructive ring-destructive/20' : ''} 
            />
            {errors.name && <p className="text-xs text-destructive">{errors.name.message}</p>}
          </div>

          <div className="space-y-2">
            <label className="text-sm font-medium">Username <span className="text-destructive">*</span></label>
            <Input 
              {...register('username', { required: 'Username is required', minLength: { value: 3, message: 'Min 3 chars' } })} 
              className={errors.username ? 'border-destructive' : ''} 
            />
            {errors.username && <p className="text-xs text-destructive">{errors.username.message}</p>}
          </div>

          <div className="space-y-2">
            <label className="text-sm font-medium">Email <span className="text-destructive">*</span></label>
            <Input 
              type="email" 
              {...register('email', { 
                required: 'Email is required',
                pattern: { value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/, message: 'Invalid email format' }
              })} 
              className={errors.email ? 'border-destructive' : ''} 
            />
            {errors.email && <p className="text-xs text-destructive">{errors.email.message}</p>}
          </div>

          <div className="space-y-2">
            <label className="text-sm font-medium">Phone</label>
            <Input {...register('phone')} />
          </div>

          <div className="space-y-2">
            <label className="text-sm font-medium">Password <span className="text-destructive">*</span></label>
            <Input 
              type="password" 
              {...register('password', { 
                required: 'Password is required', 
                minLength: { value: 8, message: 'Password must be at least 8 characters' }
              })} 
              className={errors.password ? 'border-destructive' : ''} 
            />
            {errors.password && <p className="text-xs text-destructive">{errors.password.message}</p>}
          </div>

          <div className="space-y-2">
            <label className="text-sm font-medium">Confirm Password <span className="text-destructive">*</span></label>
            <Input 
              type="password" 
              {...register('confirmPassword', { 
                required: 'Please confirm password',
                validate: value => value === password || 'Passwords do not match'
              })} 
              className={errors.confirmPassword ? 'border-destructive' : ''} 
            />
            {errors.confirmPassword && <p className="text-xs text-destructive">{errors.confirmPassword.message}</p>}
          </div>

          <div className="space-y-2">
            <label className="text-sm font-medium">Gender</label>
            <select {...register('gender')} className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">
              <option value="">Prefer not to say</option>
              <option value="male">Male</option>
              <option value="female">Female</option>
              <option value="other">Other</option>
            </select>
          </div>

          <div className="space-y-2">
            <label className="text-sm font-medium">Date of Birth</label>
            <Input type="date" {...register('dateOfBirth')} />
          </div>
          
          <div className="md:col-span-2 space-y-2">
            <label className="text-sm font-medium">Country</label>
            <Input {...register('country')} placeholder="e.g. India" />
          </div>
        </div>
      </div>

      <NavigationButtons onNext={() => {}} /> {/* Handled by onSubmit */}
    </form>
  );
}
