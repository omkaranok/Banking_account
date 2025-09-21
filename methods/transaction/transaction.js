const { default: mongoose } = require('mongoose');
const account = require('../../models/accountCollection');

const transaction = async (req, res) => {
    const { fromAcc, amount, toAcc } = req.body;

    if (!fromAcc && !amount && !toAcc) {
        throw new Error("Required field can't be empty");
    }

    const session = await mongoose.startSession();

    try {
        session.startTransaction();

        const sender = await account.findOne({ user: fromAcc });
        if (!sender) {
            await session.abortTransaction();
            return res.status(404).json({ error: "Sender not found" });
        }

        if (sender.amount < amount) {
            await session.abortTransaction();
            return res.status(400).json({ error: "Insufficient balance" });
        }

        await new Promise(resolve => setTimeout(resolve, 5000));
        sender.amount = sender.amount - amount;
        await sender.save();

        const receiver = await account.findOne({ user: toAcc });
        if (!receiver) {
            await session.abortTransaction();
            return res.status(404).json({ error: "Receiver not found" });
        }

        receiver.amount = receiver.amount + amount;
        await receiver.save();
        res.status(200).json({ message: "Transaction completed (UNSAFE)" });

        await session.commitTransaction();
    } catch (err) {
        res.status(500).json({ error: err.message });
        await session.abortTransaction();
    }

}

module.exports = transaction;