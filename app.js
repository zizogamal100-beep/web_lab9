const mongoose = require('mongoose');
const express = require('express');
const app = express();
const Book = require('./bookSchema');

const url = 'mongodb+srv://zizogamal100_db_user:xJfOVKfeBBZ5BUVi@cluster0.bnsyzaz.mongodb.net/';

const databaseConnect = async () => { 
    try {
        await mongoose.connect(url);
        console.log('Connected to MongoDB');
    } catch (error) {
        console.error(error);
    }
}

databaseConnect();


app.get('/', (req, res) => {
    res.send("welcome to homepage");
})


app.get('/books', async (req, res) => {
  const books = await Book.find();
    res.send(books);
})

app.get('/books/:id', async (req, res) => {
    console.log("Hello");
  const book = await Book.findById(req.params.id);
  if (!book) return res.status(404).send('Not found');
  res.send(book);
})

app.delete('/books/:id', async (req, res) => {
  const exists = await Book.findByIdAndDelete(req.params.id);
  if (!exists) return res.status(404).send('Not found');
  res.send('Deleted');
})

app.post('/books', async (req, res) => {
  const { title, author, year } = req.body;
  if (!title || !author) return res.status(400).send('title and author are required');

  const newBook = await Book.create({
    title,
    author,
    year,
    available: true
  });

  res.status(201).send(newBook);
})

app.listen(5000, ()=> {
 console.log("server started on 5000");
})