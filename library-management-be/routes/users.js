const express = require("express");
const router = express.Router();
const { getUser, registerUser, borrowBook, returnBook } = require('../controllers/userController');

router.get('/', getUser);
router.post('/register', registerUser);
router.post('/borrow', borrowBook);
router.post('/return', returnBook);

module.exports = router;