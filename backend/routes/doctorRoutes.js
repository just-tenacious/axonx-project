import express from 'express';
import { getDoctor, getAllDoctors, createDoctor, updateDoctor, deleteDoctor } from '../controllers/doctorController.js';
import { protect } from '../middlewares/auth.js';
import { authorize } from '../middlewares/role.js';

const router = express.Router();

router.route('/')
  .get(getAllDoctors)
  .post(protect, authorize('admin', 'doctor'), createDoctor);

router.route('/:id')
  .get(getDoctor)
  .patch(protect, authorize('admin', 'doctor'), updateDoctor)
  .delete(protect, authorize('admin'), deleteDoctor);

export default router;
