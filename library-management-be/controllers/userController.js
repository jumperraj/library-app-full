let users = require('../data/users');

exports.getUser = (req, res) => { 
    res.json(users);
}
exports.registerUser = (req, res) => {
    const user = req.body;
    user.id = Date.now();
    user.borrowedBooks = [];
    users.push(user);
    res.status(201).json(user);
};

exports.borrowBook = (req, res) => {
    const { userId, book } = req.body;
    const user = users.find(u => u.id === userId);
    if (user) {
        user.borrowedBooks.push({
            ...book,
            borrowDate: new Date(),
            returnDate: new Date(Date.now() + 14 * 24 * 60 * 60 * 1000)
        });
        res.status(200).json(user);
    }
    else {
        res.status(404).json({ error: 'User Not Found' });
    }
};

exports.returnBook = (req, res) => {
    const { userId, bookId } = req.body;
    const user = users.find(u => u.id === userId);
    if (user) {
        user.borrowedBooks = user.borrowedBooks.filter(b => b.id !== bookId);
        res.status(200).json(user);
    }
    else {
        res.status(404).json({ error: 'User Not found' });
    }
};