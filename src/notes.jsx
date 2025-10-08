import React, { useState, useEffect } from "react";
import { FaCheck, FaTrash, FaPen, FaUndo } from "react-icons/fa";
import "./App.css";

const NotesApp = () => {
  const [notes, setNotes] = useState([]);
  const [input, setInput] = useState("");
  const [editingId, setEditingId] = useState(null);

  useEffect(() => {
    // Load notes from localStorage if needed
    const storedNotes = JSON.parse(localStorage.getItem("notes")) || [];
    setNotes(storedNotes);
  }, []);

  useEffect(() => {
    // Save notes to localStorage on every change
    localStorage.setItem("notes", JSON.stringify(notes));
  }, [notes]);

  // Add or update note
  const addNote = () => {
    if (input.trim() === "") return;

    if (editingId) {
      setNotes((prevNotes) =>
        prevNotes.map((note) =>
          note.id === editingId
            ? {
                ...note,
                notes: input,
                updatedAt: new Date().toISOString(),
              }
            : note
        )
      );
      setEditingId(null);
    } else {
      const newNote = {
        id: Date.now(), // Unique ID based on timestamp
        notes: input,
        done: false,
        updatedAt: new Date().toISOString(),
      };
      setNotes([...notes, newNote]);
    }
    setInput("");
  };

  const editNote = (note) => {
    setInput(note.notes);
    setEditingId(note.id);
  };

  const deleteNote = (id) => {
    setNotes(notes.filter((note) => note.id !== id));
  };

  const toggleDone = (note) => {
    setNotes((prevNotes) =>
      prevNotes.map((n) =>
        n.id === note.id
          ? { ...n, done: !n.done, updatedAt: new Date().toISOString() }
          : n
      )
    );
  };

  return (
    <div className="app-container">
      <h1 className="title">📒 Notes App</h1>

      <div className="input-section">
        <input
          type="text"
          placeholder="Write a note..."
          value={input}
          onChange={(e) => setInput(e.target.value)}
        />
        <button onClick={addNote}>{editingId ? "Update" : "Add"}</button>
      </div>

      <ul className="notes-list">
        {notes.map((note) => (
          <li key={note.id} className="note-item">
            <div className="note-content">
              <span className={note.done ? "done" : ""}>{note.notes}</span>
              <small className="note-date">
                {new Date(note.updatedAt).toLocaleString()}
              </small>
            </div>
            <div className="actions">
              <button
                onClick={() => toggleDone(note)}
                title={note.done ? "Undo" : "Done"}
              >
                {note.done ? <FaUndo /> : <FaCheck />}
              </button>
              <button onClick={() => editNote(note)} title="Edit">
                <FaPen />
              </button>
              <button onClick={() => deleteNote(note.id)} title="Delete">
                <FaTrash />
              </button>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default NotesApp;
