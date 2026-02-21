import express from "express";
import { getNotes, createNote, updateNote, deleteNote, getNoteById } from "../controllers/noteController.js";

const router = express.Router();

// Get all the notes
router.get('/', getNotes);  
router.post('/', createNote);
router.put('/:id', updateNote);
router.delete('/:id', deleteNote);
router.get('/:id', getNoteById);


export default router;