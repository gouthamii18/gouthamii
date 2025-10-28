// src/components/BookList.jsx
import React, { useState } from "react";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableRow,
  IconButton,
  Typography,
} from "@mui/material";
import { Edit, Delete } from "@mui/icons-material";
import EditBookModal from "./EditBookModal";
import DeleteConfirmation from "./DeleteConfirmation";
import API from "../api";

const BookList = ({ books, refresh }) => {
  const [editBook, setEditBook] = useState(null);
  const [deleteId, setDeleteId] = useState(null);

  const handleDelete = async (id) => {
    await API.delete(`/${id}`);
    refresh();
  };

  return (
    <>
      <Typography variant="h6" gutterBottom>
        Book List
      </Typography>
      <Table>
        <TableHead>
          <TableRow>
            <TableCell>Title</TableCell>
            <TableCell>Author</TableCell>
            <TableCell>Genre</TableCell>
            <TableCell>Price</TableCell>
            <TableCell>Stock</TableCell>
            <TableCell>Year</TableCell>
            <TableCell>Actions</TableCell>
          </TableRow>
        </TableHead>
        <TableBody>
          {books.length > 0 ? (
            books.map((book) => (
              <TableRow key={book._id}>
                <TableCell>{book.title}</TableCell>
                <TableCell>{book.author}</TableCell>
                <TableCell>{book.genre}</TableCell>
                <TableCell>₹{book.price}</TableCell>
                <TableCell>{book.stock}</TableCell>
                <TableCell>{book.publishedYear}</TableCell>
                <TableCell>
                  <IconButton onClick={() => setEditBook(book)} color="primary">
                    <Edit />
                  </IconButton>
                  <IconButton onClick={() => setDeleteId(book._id)} color="error">
                    <Delete />
                  </IconButton>
                </TableCell>
              </TableRow>
            ))
          ) : (
            <TableRow>
              <TableCell colSpan={7} align="center">
                No books available
              </TableCell>
            </TableRow>
          )}
        </TableBody>
      </Table>

      {/* Edit Modal */}
      {editBook && (
        <EditBookModal
          book={editBook}
          onClose={() => setEditBook(null)}
          onUpdated={refresh}
        />
      )}

      {/* Delete Confirmation */}
      {deleteId && (
        <DeleteConfirmation
          onConfirm={() => handleDelete(deleteId)}
          onCancel={() => setDeleteId(null)}
        />
      )}
    </>
  );
};

export default BookList;
