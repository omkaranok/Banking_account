const user = require('../../models/userCollection');

const addUser = async (req, res) => {
    try {
        console.log("req.body:", req.body);

        const { name, email, mobileNo } = req.body;
        console.log("name,email,mobileNo", name, email, mobileNo);
        if (!name && !email && !mobileNo) {
            throw new Error("Please enter all the required details");
        }

        const payload = {
            ...(email && { email }),
            ...(name && { name }),
            ...(mobileNo && { mobileNo })
        }

        const userData = await user.create(payload);
        const saveUser = await userData.save();

        res.status(201).json({
            data: saveUser,
            success: true,
            error: false,
            message: "User created Successfully!"
        })
    } catch (error) {
        res.status(401).json({
            message: error.message || error,
            error: true,
            success: false,
        })
    }
}

const getAllUser = async (req, res) => {
    try {
        const allData = await user.find();
        res.status(201).json({
            data: allData,
            success: true,
            error: false
        })

    } catch (error) {
        res.status(401).json({
            message: error.message || error,
            error: true,
            success: false,
        })
    }
}

module.exports = { addUser, getAllUser };