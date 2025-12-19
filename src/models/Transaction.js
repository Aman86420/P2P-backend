import mongoose from 'mongoose';

const transactionSchema = new mongoose.Schema(
    {
        userId: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'User',
            required: true,
        },
        senderEmail: {
            type: String,
            required: true,
        },
        receiverEmail: {
            type: String,
            required: true,
        },
        amount: {
            type: Number,
            required: true,
            min: 0,
        },
        type: {
            type: String,
            enum: ['sent', 'received'],
            required: true,
        },
        status: {
            type: String,
            enum: ['Completed', 'Pending'],
            default: 'Completed',
        },
    },
    {
        timestamps: true,
    }
);

// Add index for faster queries
transactionSchema.index({ userId: 1, createdAt: -1 });

// Custom toJSON to match frontend expectations
transactionSchema.methods.toJSON = function () {
    const obj = this.toObject();
    obj._id = obj._id.toString();
    obj.date = obj.createdAt;
    delete obj.__v;
    delete obj.updatedAt;
    return obj;
};

const Transaction = mongoose.model('Transaction', transactionSchema);

export default Transaction;
