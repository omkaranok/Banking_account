const express = require('express');
const Router = express.Router();
const { addUser, getAllUser } = require('../methods/usermethod/user');
const addAccount = require('../methods/accountmethod/account');
const transaction = require('../methods/transaction/transaction');

Router.post('/create-user', addUser);
Router.get('/all-user', getAllUser);
Router.post('/addAccount', addAccount);
Router.post('/transaction', transaction);

module.exports = Router