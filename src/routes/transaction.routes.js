import express from 'express';
import {
    getTransactions,
    transferMoney,
} from '../controllers/transaction.controller.js';
import { protect } from '../middleware/auth.middleware.js';

const router = express.Router();

router.get('/', protect, getTransactions);
router.post('/', protect, transferMoney);

export default router;
