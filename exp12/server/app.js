const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config();

const app=express();
app.use(express.json());
app.use(cors());

const Book = mongoose.model('Book', new mongoose.Schema({
    title:{type:String, required:true},
    author:{type:String, required:true},
    price:{type:Number, required:true},
    description:{type:String, required:true}
}));

app.get('/api/books', async (req,res) =>{
    const books = await Book.find();
    res.json(books);
});

app.get('/api/books/:id', async (req,res) =>{
    const book = await Book.findById(req.params.id);
    res.json(book);
});

app.post('/api/books', async (req,res)=>{
    const {title, author, price, description}=req.body;
    const book= await Book.create({title, author, price, description});
    res.json(book);
});

app.put('/api/books/:id', async (req,res)=>{
    const book = await Book.findByIdAndUpdate(req.params.id, req.body, {new:true, runValidators:true});
    res.json(book);
});

app.delete('/api/books/:id', async (req,res)=>{
    const book = await Book.findByIdAndDelete(req.params.id);
    res.json(book);
});

mongoose.connect(process.env.MONGO_URI).then(()=>{
    app.listen(3000, ()=>
        console.log('Server is running on port 3000')
    )
});