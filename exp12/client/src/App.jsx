import { useState, useEffect } from 'react'
import './App.css'

const API = 'http://localhost:3000/api/books';

export default function App() {
  const [books, setBooks]=useState([]);
  const [book, setBook]=useState({title:'', author:'', price:0, description:''})

  const loadBooks = ()=>{
    fetch(API).then(res=>res.json()).then(setBooks);
  };
  useEffect(()=>{
    loadBooks();
  }, []);

  const addBook = ()=>{
    fetch(API, {
      method: 'POST',
      headers: {'Content-Type': 'application/json'},
      body: JSON.stringify(book)
    }).then(res=>res.json()).then(loadBooks);
    setBook({title:'', author:'', price:0, description:''});
  };

  const deleteBook = (id)=>{
    fetch(`${API}/${id}`, {
      method: 'DELETE'
    }).then(res=>res.json()).then(loadBooks);
  };
  return(
    <div className="App">
      <h1> online bookstore</h1>
      <form onSubmit={(e)=>{e.preventDefault(); addBook();}}>
        <input 
          type="text" 
          placeholder="Title" 
          value={book.title} 
          onChange={(e)=>setBook({...book, title: e.target.value})} 
        />
        <input 
          type="text" 
          placeholder="Author" 
          value={book.author} 
          onChange={(e)=>setBook({...book, author: e.target.value})} 
        />
        <input 
          type="number" 
          placeholder="Price" 
          value={book.price} 
          onChange={(e)=>setBook({...book, price: parseFloat(e.target.value)})} 
        />
        <textarea 
          placeholder="Description" 
          value={book.description} 
          onChange={(e)=>setBook({...book, description: e.target.value})} 
        />
        <button type="submit">Add Book</button>
      </form>
      <h2>Book Inventory({books.length})</h2>
      <ul>
        {books.map(book=>(
          <li key={book.id}>
            {book.title} by {book.author} - ${book.price}
            <button onClick={()=>deleteBook(book.id)}>Delete</button>
          </li>
        ))}
      </ul>

    </div>
  )
}
