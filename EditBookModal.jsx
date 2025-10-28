// src/components/EditBookModal.jsx
import React, { useState } from "react";
import {
  Modal,
  Box,
  TextField,
  Button,
  Typography,
  Grid,
} from "@mui/material";
import API from "../api";

const EditBookModal = ({ book, onClose, onUpdated }) => {
  const [form, setForm] = useState(book);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    await API.put(`/${book._id}`, form);
    onUpdated();
    onClose();
  };

  return (
    <Modal open={true} onClose={onClose}>
      <Box
        sx={{
          bgcolor: "background.paper",
          p: 4,
          maxWidth: 500,
          mx: "auto",
          mt: 10,
          borderRadius: 2,
          boxShadow: 3,
        }}
      >
        <Typography variant="h6" gutterBottom>
          Edit Book
        </Typography>
        <form onSubmit={handleSubmit}>
          <Grid container spacing={2}>
            {["title", "author", "genre", "price", "stock", "publishedYear"].map(
              (field) => (
                <Grid item xs={12} sm={6} key={field}>
                  <TextField
                    label={field.charAt(0).toUpperCase() + field.slice(1)}
                    name={field}
                    value={form[field]}
                    onChange={handleChange}
                    fullWidth
                  />
                </Grid>
              )
            )}
            <Grid item xs={12}>
              <Button type="submit" variant="contained" fullWidth>
                Update
              </Button>
            </Grid>
          </Grid>
        </form>
      </Box>
    </Modal>
  );
};

export default EditBookModal;
