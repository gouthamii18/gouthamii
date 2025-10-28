// src/App.jsx
import React, { useEffect, useState } from "react";
import { Container, Typography, Box, Paper } from "@mui/material";
import AddBookForm from "./components/AddBookForm";
import BookList from "./components/BookList";
import API from "./api";

function App() {
  const [books, setBooks] = useState([]);

  // Fetch all books
  const fetchBooks = async () => {
    const res = await API.get("/");
    setBooks(res.data);
  };

  useEffect(() => {
    fetchBooks();
  }, []);

  return (
    <Container maxWidth="md" sx={{ mt: 4 }}>
      <Typography variant="h4" gutterBottom align="center">
        📚 Book Inventory
      </Typography>
      <Paper sx={{ p: 3, mb: 3 }}>
        <AddBookForm onBookAdded={fetchBooks} />
      </Paper>
      <Paper sx={{ p: 3 }}>
        <BookList books={books} refresh={fetchBooks} />
      </Paper>
    </Container>
  );
}

export default App;
