import mongoose from 'mongoose';

const subDepartmentSchema = new mongoose.Schema({
  name: { type: String, required: true },
  departmentId: { type: mongoose.Schema.Types.ObjectId, ref: 'Department', required: true, index: true },
}, { timestamps: true });

export default mongoose.model('SubDepartment', subDepartmentSchema);
