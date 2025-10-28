// src/components/DeleteConfirmation.jsx
import React from "react";
import { Modal, Box, Typography, Button, Stack } from "@mui/material";

const DeleteConfirmation = ({ onConfirm, onCancel }) => {
  return (
    <Modal open={true} onClose={onCancel}>
      <Box
        sx={{
          bgcolor: "background.paper",
          p: 3,
          maxWidth: 400,
          mx: "auto",
          mt: 15,
          borderRadius: 2,
          textAlign: "center",
        }}
      >
        <Typography variant="h6" gutterBottom>
          Confirm Deletion
        </Typography>
        <Typography variant="body2" sx={{ mb: 3 }}>
          Are you sure you want to delete this book?
        </Typography>
        <Stack direction="row" justifyContent="center" spacing={2}>
          <Button variant="contained" color="error" onClick={onConfirm}>
            Delete
          </Button>
          <Button variant="outlined" onClick={onCancel}>
            Cancel
          </Button>
        </Stack>
      </Box>
    </Modal>
  );
};

export default DeleteConfirmation;
