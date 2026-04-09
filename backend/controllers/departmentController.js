import Department from '../models/Department.js';
import * as factory from './handlerFactory.js';
import catchAsync from '../utils/catchAsync.js';

export const getDepartment = factory.getOne(Department);
export const getAllDepartments = factory.getAll(Department);
export const createDepartment = factory.createOne(Department);
export const updateDepartment = factory.updateOne(Department);
export const deleteDepartment = factory.deleteOne(Department);
