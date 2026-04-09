import express from 'express';
import { getDepartment, getAllDepartments, createDepartment, updateDepartment, deleteDepartment } from '../controllers/departmentController.js';
import { protect } from '../middlewares/auth.js';
import { authorize } from '../middlewares/role.js';

const router = express.Router();

router.route('/')
  .get(getAllDepartments)
  .post(protect, authorize('admin', 'hospital'), createDepartment);

router.route('/:id')
  .get(getDepartment)
  .patch(protect, authorize('admin', 'hospital'), updateDepartment)
  .delete(protect, authorize('admin'), deleteDepartment);

export default router;
