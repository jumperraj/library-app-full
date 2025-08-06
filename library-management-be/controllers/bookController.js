let books = require('../data/books');
exports.getBooks = (req, res) => {
    res.json(books);
};

exports.addBook = (req, res) => {
    const newBook = req.body;
    newBook.id = Date.now();
    books.push(newBook);
    res.status(201).json(newBook);
};

exports.updateBook = (req, res) => {
    const id = parseInt(req.params.id);
    const updateBook = req.body;
    // @ts-ignore
    books = books.map(b => b.id === id ? updateBook : b);
    res.json(updateBook);
};
exports.deleteBook = (req, res) => {
    const id = parseInt(req.params.id);
    // @ts-ignore
    books = books.filter(b => b.id !== id);
    res.status(204).end();
};
  