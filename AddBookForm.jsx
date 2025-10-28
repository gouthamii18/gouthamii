// src/components/AddBookForm.jsx
import React, { useState } from "react";
import { TextField, Button, Grid } from "@mui/material";
import API from "../api";

const AddBookForm = ({ onBookAdded }) => {
  const [book, setBook] = useState({
    title: "",
    author: "",
    genre: "",
    price: "",
    stock: "",
    publishedYear: "",
  });

  const handleChange = (e) =>
    setBook({ ...book, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    await API.post("/", book);
    setBook({
      title: "",
      author: "",
      genre: "",
      price: "",
      stock: "",
      publishedYear: "",
    });
    onBookAdded(); // Refresh book list
  };

  return (
    <form onSubmit={handleSubmit}>
      <Grid container spacing={2}>
        {["title", "author", "genre", "price", "stock", "publishedYear"].map(
          (field) => (
            <Grid item xs={12} sm={6} key={field}>
              <TextField
                label={field.charAt(0).toUpperCase() + field.slice(1)}
                name={field}
                value={book[field]}
                onChange={handleChange}
                fullWidth
                required={["title", "author", "genre", "price"].includes(field)}
              />
            </Grid>
          )
        )}
        <Grid item xs={12}>
          <Button type="submit" variant="contained" color="primary" fullWidth>
            Add Book
          </Button>
        </Grid>
      </Grid>
    </form>
  );
};

export default AddBookForm;
