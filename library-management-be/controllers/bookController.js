let books = require('../data/books');
exports.getBooks = (req, res) => {
    res.json(books);
};

exports.addBook = (req, res) => {
    const newBook = req.body;
    newBook.id = Date.now();
    books.push(newBook);
    const io = req.app.get('io');
    io.emit('updatedBooks', books); // emit to all connected clients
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
    console.log('debigger is hitting');
    const id = parseInt(req.params.id);
    console.log('debigger is hitting to '+id);
    // @ts-ignore
    books = books.filter(b => b.id !== id);
    const io = req.app.get('io');
    debugger;
    io.emit('updatedBooks', books);
    res.status(204).end();
};
  