import mongoose from "mongoose";


// Create a Note schema 

const noteSchema = new mongoose.Schema({
    title: {
        type: String,
        required: true      
    },

    content: {
        type: String,
        required: true
    },
},
    { timestamps: true } // CreatedAt and UpdatedAt fields
);


// Create a Note model
const Note = mongoose.model('Note', noteSchema);

export default Note;