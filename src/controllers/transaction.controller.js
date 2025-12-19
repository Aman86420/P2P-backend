import mongoose from 'mongoose';
import Transaction from '../models/Transaction.js';
import User from '../models/User.js';

// @desc    Get user transactions
// @route   GET /api/transactions
// @access  Private
export const getTransactions = async (req, res) => {
    try {
        const transactions = await Transaction.find({ userId: req.user._id })
            .sort({ createdAt: -1 })
            .lean();

        // Format transactions for frontend
        const formattedTransactions = transactions.map((txn) => ({
            _id: txn._id.toString(),
            amount: txn.amount,
            type: txn.type,
            senderEmail: txn.senderEmail,
            receiverEmail: txn.receiverEmail,
            date: txn.createdAt,
            status: txn.status,
            userId: txn.userId.toString(),
        }));

        res.status(200).json({
            success: true,
            data: formattedTransactions,
        });
    } catch (error) {
        console.error('Get transactions error:', error);
        res.status(500).json({
            success: false,
            message: 'Server error',
        });
    }
};

// @desc    Transfer money
// @route   POST /api/transfer
// @access  Private
export const transferMoney = async (req, res) => {
    // Start a MongoDB session for atomic transaction
    const session = await mongoose.startSession();

    try {
        // Begin transaction
        session.startTransaction();

        const { receiverEmail, amount } = req.body;
        const senderEmail = req.user.email;

        // Validation
        if (!receiverEmail || !amount) {
            await session.abortTransaction();
            return res.status(400).json({
                success: false,
                message: 'Please provide receiver email and amount',
            });
        }

        if (amount <= 0) {
            await session.abortTransaction();
            return res.status(400).json({
                success: false,
                message: 'Amount must be greater than 0',
            });
        }

        // Check if sending to self
        if (senderEmail.toLowerCase() === receiverEmail.toLowerCase()) {
            await session.abortTransaction();
            return res.status(400).json({
                success: false,
                message: 'Cannot transfer to yourself',
            });
        }

        // Find sender and receiver within the transaction
        const sender = await User.findById(req.user._id).session(session);
        const receiver = await User.findOne({ email: receiverEmail.toLowerCase() }).session(session);

        if (!receiver) {
            await session.abortTransaction();
            return res.status(404).json({
                success: false,
                message: 'Receiver not found',
            });
        }

        // Check sender balance
        if (sender.balance < amount) {
            await session.abortTransaction();
            return res.status(400).json({
                success: false,
                message: 'Insufficient balance',
            });
        }

        // Step 1: Deduct amount from sender
        sender.balance -= amount;

        // Step 2: Credit amount to receiver
        receiver.balance += amount;

        // Step 3: Save both users within the transaction
        await sender.save({ session });
        await receiver.save({ session });

        // Step 4: Create sender transaction record
        const [senderTransaction] = await Transaction.create(
            [
                {
                    userId: sender._id,
                    senderEmail: sender.email,
                    receiverEmail: receiver.email,
                    amount,
                    type: 'sent',
                    status: 'Completed',
                }
            ],
            { session }
        );

        // Step 5: Create receiver transaction record
        await Transaction.create(
            [
                {
                    userId: receiver._id,
                    senderEmail: sender.email,
                    receiverEmail: receiver.email,
                    amount,
                    type: 'received',
                    status: 'Completed',
                }
            ],
            { session }
        );

        // Commit the transaction - all changes are applied atomically
        await session.commitTransaction();

        console.log('✅ ATOMIC Transfer successful:', {
            from: sender.email,
            to: receiver.email,
            amount,
            senderNewBalance: sender.balance,
            receiverNewBalance: receiver.balance,
        });

        res.status(200).json({
            success: true,
            data: {
                transaction: {
                    _id: senderTransaction._id.toString(),
                    amount,
                    type: 'sent',
                    senderEmail: sender.email,
                    receiverEmail: receiver.email,
                    date: senderTransaction.createdAt,
                    status: 'Completed',
                    userId: sender._id.toString(),
                },
                newBalance: sender.balance,
            },
            message: 'Transfer successful',
        });
    } catch (error) {
        // Rollback transaction on error
        await session.abortTransaction();

        console.error('❌ Transfer failed - ROLLED BACK:', error);
        res.status(500).json({
            success: false,
            message: 'Transfer failed',
        });
    } finally {
        // End session
        session.endSession();
    }
};
