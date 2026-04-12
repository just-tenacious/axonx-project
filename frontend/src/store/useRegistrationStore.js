import { create } from 'zustand';

const defaultUserData = {
  name: '',
  username: '',
  email: '',
  phone: '',
  password: '',
  confirmPassword: '',
  gender: '',
  dateOfBirth: '',
  country: '',
  state: '',
  city: '',
  bio: '',
  socialLinks: {
    linkedin: '',
    twitter: '',
    website: ''
  }
};

export const useRegistrationStore = create((set) => ({
  step: 1,
  userData: defaultUserData,
  role: null, // 'patient', 'doctor', 'hospital', 'student', 'researcher'
  roleData: {},
  
  setStep: (step) => set({ step }),
  nextStep: () => set((state) => ({ step: state.step + 1 })),
  prevStep: () => set((state) => ({ step: state.step - 1 })),
  
  updateUserData: (data) => set((state) => ({ userData: { ...state.userData, ...data } })),
  setRole: (role) => set({ role, roleData: {} }), // reset role data on role switch
  updateRoleData: (data) => set((state) => ({ roleData: { ...state.roleData, ...data } })),
  
  resetStore: () => set({
    step: 1,
    userData: defaultUserData,
    role: null,
    roleData: {}
  })
}));
