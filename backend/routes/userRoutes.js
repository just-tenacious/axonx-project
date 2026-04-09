import express from 'express';
import { getUser, getAllUsers, updateUser, deleteUser } from '../controllers/userController.js';
import { protect } from '../middlewares/auth.js';
import { authorize } from '../middlewares/role.js';

const router = express.Router();

router.use(protect); // All routes below are protected

router.route('/')
  .get(authorize('admin'), getAllUsers);

router.route('/:id')
  .get(getUser)
  .patch(updateUser)
  .delete(authorize('admin'), deleteUser);

export default router;
