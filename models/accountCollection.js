const mongoose = require('mongoose');
const User = require('./userCollection');

const accountSchema = new mongoose.Schema({
    account_no: {
        type: Number,
        required: true
    },

    user: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true
    },

    amount: {
        type: Number,
        required: true
    }
});

const Account = mongoose.model('Account', accountSchema);

module.exports = Account;
