const account = require('../../models/accountCollection');

const addAccount = async (req, res) => {
    try {
        console.log("req.body", req.body);
        const { account_no, user, amount } = req.body;

        if (!account_no && !user && !amount) {
            throw new Error("Required field need to be added");
        }

        const payload = {
            ...(account_no && { account_no }),
            ...(user && { user }),
            ...(amount && { amount })
        }

        const accountData = await account.create(payload);
        const saveAccount = await accountData.save();

        res.status(201).json({
            data: saveAccount,
            success: true,
            error: false,
            message: "Account Created Successfully!"
        })
    } catch (error) {
        res.status(401).json({
            message: error.message || error,
            error: true,
            success: false
        })
    }

}

module.exports = addAccount;