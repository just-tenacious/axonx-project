import HospitalProfile from '../models/HospitalProfile.js';
import * as factory from './handlerFactory.js';

// Get Hospital With Populated Doctors
export const getHospital = factory.getOne(HospitalProfile, { path: 'doctors', select: 'specialization experienceYears ratingAverage userId' });
export const getAllHospitals = factory.getAll(HospitalProfile);
export const createHospital = factory.createOne(HospitalProfile);
export const updateHospital = factory.updateOne(HospitalProfile);
export const deleteHospital = factory.deleteOne(HospitalProfile);
