import Joi from 'joi';

export const registerValidation = Joi.object({
  name: Joi.string().required(),
  username: Joi.string().required().min(3),
  email: Joi.string().email().required(),
  password: Joi.string().min(8).required(),
  role: Joi.string().valid('admin', 'patient', 'doctor', 'hospital', 'researcher', 'student').required(),
  phone: Joi.string().optional()
});

export const loginValidation = Joi.object({
  email: Joi.string().email().required(),
  password: Joi.string().required()
});
