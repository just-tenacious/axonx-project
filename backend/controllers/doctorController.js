import DoctorProfile from '../models/DoctorProfile.js';
import * as factory from './handlerFactory.js';

export const getDoctor = factory.getOne(DoctorProfile);
export const getAllDoctors = factory.getAll(DoctorProfile);
export const createDoctor = factory.createOne(DoctorProfile);
export const updateDoctor = factory.updateOne(DoctorProfile);
export const deleteDoctor = factory.deleteOne(DoctorProfile);
