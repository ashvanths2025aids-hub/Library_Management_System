import './App.css';
import { BrowserRouter, Link, Route, Routes } from 'react-router-dom';
import axios from 'axios';

import Home from './Home';
import NewBook from './NewBook';
import Search from './Search';

function App() {

  const addNewBook = async (book) => {
    try {
      await axios.post("http://localhost:3500/newBook", book);
      alert("Book Added Successfully!");
    }
    catch (error) {
      alert("Failed to Add Book!");
    }
  };

  return (
    <div className="App">

      <div className="header">
        <h1>Library Management System</h1>
        <p>Manage Your Books Easily</p>
      </div>

      <BrowserRouter>

        <div className="navbar">
          <Link to="/">Home</Link>
          <Link to="/newBook">Add Book</Link>
          <Link to="/search">Search Book</Link>
        </div>

        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/newBook" element={<NewBook addNewBook={addNewBook} />} />
          <Route path="/search" element={<Search />} />
        </Routes>

      </BrowserRouter>

      <div className="footer">
        <p>Library Management System © 2026</p>
      </div>

    </div>
  );
}

export default App;