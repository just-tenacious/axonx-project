import express from 'express';
import { getHospital, getAllHospitals, createHospital, updateHospital, deleteHospital } from '../controllers/hospitalController.js';
import { protect } from '../middlewares/auth.js';
import { authorize } from '../middlewares/role.js';

const router = express.Router();

router.route('/')
  .get(getAllHospitals)
  .post(protect, authorize('admin', 'hospital'), createHospital);

router.route('/:id')
  .get(getHospital)
  .patch(protect, authorize('admin', 'hospital'), updateHospital)
  .delete(protect, authorize('admin'), deleteHospital);

export default router;
