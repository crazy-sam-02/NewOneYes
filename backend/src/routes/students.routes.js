import { Router } from 'express';
import { requireAuth } from '../middleware/auth.js';
import { listStudents, getStudent, createStudent, updateStudent, deleteStudent, getSelfStudent, updateSelfStudent } from '../controllers/students.controller.js';

const router = Router();

router.get('/', requireAuth(['admin','guest']), listStudents);
router.get('/me', requireAuth(['student']), getSelfStudent);
router.get('/:id', requireAuth(['admin','guest','student']), getStudent);
router.post('/', requireAuth(['admin']), createStudent);
// Allow students to update only their own profile via /me; admins can update any via /:id
router.put('/me', requireAuth(['student']), updateSelfStudent);
router.put('/:id', requireAuth(['admin']), updateStudent);
router.delete('/:id', requireAuth(['admin']), deleteStudent);

export default router;
