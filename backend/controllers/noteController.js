import Note from "../models/Note.js";

// Get all notes
export async function getNotes(_, res) {
    try {
        const notes = await Note.find().sort({createdAt: -1}); // Show the newest first
        res.status(200).json(notes)
    } catch (error) {
        console.log('Error in getAllNotes controller', error)
        res.status(500).json({message: 'Internal Server Error'})
    
    }
}

// Get a note by ID
export async function getNoteById(req, res) {

    try {
        const noteId = req.params.id;
        const note = await Note.findById(noteId);
        if (!note) {
            return res.status(404).json({ message: "Note not found" });
        }
        res.status(200).json(note);

    } catch (error) {
        console.log("Error fetching a specific note: ", error);
        res.status(500).json({ message: "Internal Server error", error });

    }
}


// Create a new note
export async function createNote(req, res) {

    try {
        const {title, content} = req.body;
        const newNote = new Note({title: title, content:content});

        const saveNote = await newNote.save();
        res.status(201).json(saveNote);

    } catch (error) {   
        console.error("Error creating note: ", error);
        res.status(500).json({ message: "Error creating note", error });
    }
}


// Update a note
export async function updateNote(req, res){
    try {
        const {title, content} = req.body;
        const updateNote = await Note.findByIdAndUpdate(
            req.params.id,
            {title, content},
            {new: true} // To return the updated document
        )
        if (!updateNote) {
            return  res.status(404).json({ message: "Note not found" });
        }
        res.status(200).json("Note updated successfully");

    } catch (error) {
        console.log("Error updating note: ", error);
        res.status(500).json({ message: "Error updating note", error });
    }
}

// Delete a note 

export async function deleteNote(req, res) {
    try {
        const deleteNote = await Note.findByIdAndDelete(req.params.id);
        if (!deleteNote) {
            return res.status(404).json({ message: "Note not found" });
        }
        res.status(200).json({ message: "Note deleted successfully" });    
    } catch (error) {
        console.log("Error deleting note: ", error);
        res.status(500).json({ message: "Error deleting note", error });    
    }
}








