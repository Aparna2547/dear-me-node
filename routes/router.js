import express from 'express';
import { Router } from 'express';
import { login, signup, profile, updateProfile, resetPassword } from '../controller/login.js';
import {
  createRoutine,
  getRoutines,
  updateRoutine,
  deleteRoutine,
} from '../controller/routine.js';
import {
  createDailyRoutine,
  getDailyRoutines,
  updateDailyRoutine,
  deleteDailyRoutine,
} from '../controller/dailyRoutine.js';
import { authMiddleware } from '../middleware/jwt.js';

import {
  createRecord,
  getRecords,
  updateRecord,
  deleteRecord,
} from '../controller/moneyRecord.js';

const router = Router();

router.post('/login', login);
router.post('/signup', signup);
router.post('/reset-password', resetPassword);
router.post('/forgot-password', resetPassword);
router.get('/user/profile', authMiddleware, profile);
router.put('/user/profile', authMiddleware, updateProfile);

router.post('/routines', authMiddleware, createRoutine);
router.get('/routines', authMiddleware, getRoutines);
router.put('/routines/:id', authMiddleware, updateRoutine);
router.delete('/routines/:id', authMiddleware, deleteRoutine);

router.post('/daily-routines', authMiddleware, createDailyRoutine);
router.get('/daily-routines', authMiddleware, getDailyRoutines);
router.put('/daily-routines/:id', authMiddleware, updateDailyRoutine);
router.delete('/daily-routines/:id', authMiddleware, deleteDailyRoutine);


router.post('/money-records', authMiddleware, createRecord);
router.get('/money-records', authMiddleware, getRecords);
router.put('/money-records/:id', authMiddleware, updateRecord);
router.delete('/money-records/:id', authMiddleware, deleteRecord);

export default router;