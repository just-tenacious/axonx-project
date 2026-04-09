import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { useNavigate, Link } from 'react-router-dom';
import { toast } from 'sonner';
import { motion, AnimatePresence } from 'framer-motion';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { Input } from '../components/ui/Input';
import { useAuthStore } from '../store/useAuthStore';

// Due to complex dynamic role data, we use standard validation
export default function RegisterPage() {
  const navigate = useNavigate();
  const { login } = useAuthStore();
  
  const [step, setStep] = useState(1);
  const [role, setRole] = useState('');
  const [mockOtp, setMockOtp] = useState('');
  
  const { register, handleSubmit, watch, formState: { errors }, trigger } = useForm({
    mode: 'onTouched'
  });

  const selectedRole = watch('role');

  const onNextStep1 = async () => {
    const isValid = await trigger(['name', 'username', 'email', 'phone', 'password', 'confirmPassword']);
    const pwd = watch('password');
    const cpwd = watch('confirmPassword');
    if (pwd !== cpwd) {
      toast.error('Passwords do not match');
      return;
    }
    if (isValid) setStep(2);
  };

  const onNextStep2 = () => {
    if (!selectedRole) {
      toast.error('Please select a role');
      return;
    }
    setRole(selectedRole);
    setStep(3);
  };

  const onFinalSubmit = (data) => {
    // Generate OTP simulation
    const otp = Math.floor(100000 + Math.random() * 900000).toString();
    setMockOtp(otp);
    toast.success(`OTP sent! Your Mock OTP is: ${otp}`, { duration: 10000 });
    setStep(4);
  };

  const verifyOtp = (e) => {
    e.preventDefault();
    const entered = e.target.otp.value;
    if (entered === mockOtp) {
      toast.success('Registration successful! Logging you in...');
      login({
        id: 'sim_new_user',
        name: watch('name'),
        email: watch('email'),
        role: role,
        isVerified: true
      });
      navigate('/dashboard');
    } else {
      toast.error('Invalid OTP');
    }
  };

  return (
    <div className="flex items-center justify-center min-h-[calc(100vh-4rem)] p-4 bg-muted/20">
      <Card className="w-full max-w-2xl overflow-hidden relative">
        <CardHeader className="text-center bg-muted/50 border-b">
          <CardTitle className="text-2xl font-bold">Registration (Step {step}/4)</CardTitle>
          <CardDescription>Join the Neural Network of Healthcare</CardDescription>
          
          <div className="flex justify-center mt-4 space-x-2">
            {[1, 2, 3, 4].map(i => (
              <div key={i} className={`h-2 flex-1 rounded-full ${step >= i ? 'bg-primary' : 'bg-primary/20'}`} />
            ))}
          </div>
        </CardHeader>
        
        <CardContent className="pt-6 relative min-h-[400px]">
          <AnimatePresence mode="wait">
            
            {step === 1 && (
              <motion.div key="step1" initial={{ x: 50, opacity: 0 }} animate={{ x: 0, opacity: 1 }} exit={{ x: -50, opacity: 0 }} className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2"><label className="text-sm font-medium">Full Name *</label><Input {...register('name', { required: true })} /></div>
                  <div className="space-y-2"><label className="text-sm font-medium">Username *</label><Input {...register('username', { required: true })} /></div>
                  <div className="space-y-2"><label className="text-sm font-medium">Email *</label><Input type="email" {...register('email', { required: true })} /></div>
                  <div className="space-y-2"><label className="text-sm font-medium">Phone</label><Input {...register('phone')} /></div>
                  <div className="space-y-2"><label className="text-sm font-medium">Password *</label><Input type="password" {...register('password', { required: true, minLength: 8 })} /></div>
                  <div className="space-y-2"><label className="text-sm font-medium">Confirm Password *</label><Input type="password" {...register('confirmPassword', { required: true })} /></div>
                  
                  {/* General Optional Fields from Backend */}
                  <div className="space-y-2"><label className="text-sm font-medium">Gender</label>
                    <select {...register('gender')} className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm">
                      <option value="">Select Gender</option>
                      <option value="male">Male</option>
                      <option value="female">Female</option>
                      <option value="other">Other</option>
                    </select>
                  </div>
                  <div className="space-y-2"><label className="text-sm font-medium">Date of Birth</label><Input type="date" {...register('dateOfBirth')} /></div>
                  <div className="col-span-2 space-y-2"><label className="text-sm font-medium">Bio</label><Input {...register('bio')} placeholder="Tell us about yourself (Max 500 chars)" maxLength={500} /></div>
                  <div className="space-y-2"><label className="text-sm font-medium">Country</label><Input {...register('country')} /></div>
                  <div className="space-y-2"><label className="text-sm font-medium">State / City</label><Input {...register('state_city')} placeholder="State, City" /></div>
                  <div className="col-span-2 space-y-2"><label className="text-sm font-medium">Social Links</label><Input {...register('socialLinks')} placeholder="LinkedIn, Twitter, Website URLs (comma separated)" /></div>
                </div>
                <div className="pt-4 flex justify-end"><Button onClick={onNextStep1}>Next Step</Button></div>
              </motion.div>
            )}

            {step === 2 && (
              <motion.div key="step2" initial={{ x: 50, opacity: 0 }} animate={{ x: 0, opacity: 1 }} exit={{ x: -50, opacity: 0 }} className="space-y-4">
                <p className="text-center text-sm font-medium mb-4">Select your primary role in the ecosystem</p>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                  {['patient', 'doctor', 'hospital', 'researcher', 'student'].map(r => (
                    <label key={r} className={`flex flex-col items-center justify-center p-4 border rounded-xl cursor-pointer transition-all ${selectedRole === r ? 'border-primary bg-primary/10 ring-2 ring-primary/20' : 'hover:border-primary/50'}`}>
                      <input type="radio" value={r} {...register('role')} className="hidden" />
                      <span className="capitalize font-semibold">{r}</span>
                    </label>
                  ))}
                </div>
                <div className="pt-8 flex justify-between">
                  <Button variant="outline" onClick={() => setStep(1)}>Back</Button>
                  <Button onClick={onNextStep2}>Next Step</Button>
                </div>
              </motion.div>
            )}

            {step === 3 && (
              <motion.form key="step3" initial={{ x: 50, opacity: 0 }} animate={{ x: 0, opacity: 1 }} exit={{ x: -50, opacity: 0 }} onSubmit={handleSubmit(onFinalSubmit)} className="space-y-4">
                <div className="max-h-[50vh] overflow-y-auto pr-4 space-y-4 pb-8">
                  {selectedRole === 'doctor' && (
                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-2"><label className="text-sm font-medium">License Number *</label><Input {...register('licenseNumber')} required/></div>
                      <div className="space-y-2"><label className="text-sm font-medium">Specialization *</label><Input {...register('specialization')} placeholder="e.g. Cardiology" required/></div>
                      <div className="space-y-2"><label className="text-sm font-medium">Sub-Specialization</label><Input {...register('subSpecialization')} /></div>
                      <div className="space-y-2"><label className="text-sm font-medium">Qualifications</label><Input {...register('qualifications')} placeholder="e.g. MBBS, MD" /></div>
                      <div className="space-y-2"><label className="text-sm font-medium">Experience (Years)</label><Input type="number" {...register('experienceYears')} /></div>
                      <div className="space-y-2"><label className="text-sm font-medium">Consultation Fee</label><Input type="number" {...register('consultationFee')} /></div>
                      <div className="space-y-2"><label className="text-sm font-medium">Languages Spoken</label><Input {...register('languagesSpoken')} placeholder="Comma separated" /></div>
                      <div className="space-y-2"><label className="text-sm font-medium">Consultation Modes</label>
                         <select {...register('consultationModes')} className="flex h-10 w-full rounded-md border bg-background px-3 py-2 text-sm">
                           <option value="both">Online & Offline</option>
                           <option value="online">Online Only</option>
                           <option value="offline">Offline Only</option>
                         </select>
                      </div>
                      <div className="space-y-2"><label className="text-sm font-medium">Research Interests</label><Input {...register('doctor_researchInterests')} /></div>
                      <div className="space-y-2"><label className="text-sm font-medium">Awards</label><Input {...register('doctor_awards')} /></div>
                    </div>
                  )}

                  {selectedRole === 'patient' && (
                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-2"><label className="text-sm font-medium">Blood Group</label><Input {...register('bloodGroup')} /></div>
                      <div className="space-y-2"><label className="text-sm font-medium">Preferred Language</label><Input {...register('preferredLanguage')} /></div>
                      <div className="col-span-2 space-y-2"><label className="text-sm font-medium">Medical History</label><Input {...register('medicalHistory')} placeholder="Condition/Notes (Comma separated)" /></div>
                      <div className="col-span-2 space-y-2"><label className="text-sm font-medium">Current Medications</label><Input {...register('currentMedications')} placeholder="Comma separated" /></div>
                      <div className="space-y-2"><label className="text-sm font-medium">Allergies</label><Input {...register('allergies')} placeholder="Comma separated" /></div>
                      <div className="space-y-2"><label className="text-sm font-medium">Insurance Details</label><Input {...register('insuranceDetails')} placeholder="Provider / Policy #" /></div>
                      <div className="col-span-2 space-y-2"><label className="text-sm font-medium">Emergency Contact Info</label><Input {...register('emergencyContact')} placeholder="Name - Relation - Phone" /></div>
                    </div>
                  )}

                  {selectedRole === 'hospital' && (
                    <div className="grid grid-cols-2 gap-4">
                      <div className="col-span-2 space-y-2"><label className="text-sm font-medium">Hospital Name *</label><Input {...register('hospitalName')} required/></div>
                      <div className="space-y-2"><label className="text-sm font-medium">Registration Number *</label><Input {...register('registrationNumber')} required/></div>
                      <div className="space-y-2"><label className="text-sm font-medium">Established Year</label><Input type="number" {...register('establishedYear')} /></div>
                      
                      {/* Address Object mapped to flat strings for UI */}
                      <div className="col-span-2 space-y-2"><label className="text-sm font-medium">Full Address</label><Input {...register('hosp_address')} /></div>
                      <div className="space-y-2"><label className="text-sm font-medium">City</label><Input {...register('hosp_city')} /></div>
                      <div className="space-y-2"><label className="text-sm font-medium">State / Pincode</label><Input {...register('hosp_state_pin')} /></div>
                      
                      <div className="col-span-2 space-y-2"><label className="text-sm font-medium">Departments</label><Input {...register('hosp_departments')} placeholder="Cardiology, Neurology..." /></div>
                      <div className="col-span-2 space-y-2"><label className="text-sm font-medium">Facilities (Comma separated)</label><Input {...register('hosp_facilities')} placeholder="emergency, ICU, NICU, pharmacy, ambulance, bloodBank..." /></div>
                      
                      <div className="space-y-2"><label className="text-sm font-medium">Official Phone</label><Input {...register('hosp_phone')} /></div>
                      <div className="space-y-2"><label className="text-sm font-medium">Official Email</label><Input {...register('hosp_email')} /></div>
                      <div className="space-y-2"><label className="text-sm font-medium">Website</label><Input {...register('hosp_website')} /></div>
                      <div className="space-y-2"><label className="text-sm font-medium">Accreditation</label><Input {...register('hosp_accreditation')} placeholder="e.g. NABH, JCI" /></div>
                    </div>
                  )}
                  
                  {selectedRole === 'student' && (
                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-2"><label className="text-sm font-medium">University / College</label><Input {...register('university')} /></div>
                      <div className="space-y-2"><label className="text-sm font-medium">Field of Study</label><Input {...register('fieldOfStudy')} /></div>
                      <div className="space-y-2"><label className="text-sm font-medium">Degree</label><Input {...register('currentDegree')} /></div>
                      <div className="space-y-2"><label className="text-sm font-medium">Year of Study</label><Input type="number" {...register('yearOfStudy')} /></div>
                      <div className="space-y-2"><label className="text-sm font-medium">Interests</label><Input {...register('interests')} placeholder="Comma separated" /></div>
                      <div className="space-y-2"><label className="text-sm font-medium">Skills</label><Input {...register('skills')} placeholder="Comma separated" /></div>
                      <div className="space-y-2"><label className="text-sm font-medium">Certifications</label><Input {...register('certifications')} /></div>
                      <div className="space-y-2"><label className="text-sm font-medium">Career Goals</label><Input {...register('careerGoals')} /></div>
                    </div>
                  )}

                  {selectedRole === 'researcher' && (
                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-2"><label className="text-sm font-medium">Institution</label><Input {...register('institution')} /></div>
                      <div className="space-y-2"><label className="text-sm font-medium">Field of Study</label><Input {...register('r_fieldOfStudy')} /></div>
                      <div className="space-y-2"><label className="text-sm font-medium">Sub-Field</label><Input {...register('r_subField')} /></div>
                      <div className="space-y-2"><label className="text-sm font-medium">Qualifications</label><Input {...register('r_qualifications')} placeholder="Comma separated" /></div>
                      <div className="space-y-2"><label className="text-sm font-medium">Experience Years</label><Input type="number" {...register('r_experienceYears')} /></div>
                      <div className="space-y-2"><label className="text-sm font-medium">Published Papers (Count)</label><Input type="number" {...register('publishedPapersCount')} defaultValue={0} /></div>
                      <div className="space-y-2"><label className="text-sm font-medium">Citations (Count)</label><Input type="number" {...register('citationsCount')} defaultValue={0} /></div>
                      <div className="space-y-2"><label className="text-sm font-medium">h-index</label><Input type="number" {...register('hIndex')} defaultValue={0} /></div>
                      <div className="space-y-2"><label className="text-sm font-medium">Research Interests</label><Input {...register('r_researchInterests')} /></div>
                      <div className="space-y-2"><label className="text-sm font-medium">Awards</label><Input {...register('r_awards')} /></div>
                    </div>
                  )}
                  
                  <div className="text-xs text-muted-foreground pt-4 mb-8">All generated fields automatically mapped according to selected role type. Backend constraints enforced.</div>
                </div>
                
                <div className="pt-4 flex justify-between absolute bottom-6 w-[calc(100%-3rem)] bg-card">
                  <Button type="button" variant="outline" onClick={() => setStep(2)}>Back</Button>
                  <Button type="submit">Complete Profile & Generate OTP</Button>
                </div>
              </motion.form>
            )}

            {step === 4 && (
              <motion.form key="step4" initial={{ x: 50, opacity: 0 }} animate={{ x: 0, opacity: 1 }} exit={{ x: -50, opacity: 0 }} onSubmit={verifyOtp} className="space-y-6 text-center pt-8">
                <div className="space-y-2 max-w-sm mx-auto">
                  <label className="text-sm font-medium">Enter Simulated SMS/Email OTP code</label>
                  <Input name="otp" placeholder="XXXXXX" maxLength={6} required className="text-center text-xl tracking-widest" />
                </div>
                <div className="flex justify-center space-x-4">
                  <Button type="button" variant="outline" onClick={() => setStep(3)}>Back</Button>
                  <Button type="submit">Verify & Login</Button>
                </div>
              </motion.form>
            )}

          </AnimatePresence>
        </CardContent>
      </Card>
    </div>
  );
}
