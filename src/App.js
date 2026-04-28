import { useState, useEffect } from "react";
import "./App.css";

function App() {
  const [notes, setNotes] = useState([]);
  const [text, setText] = useState("");
  const [search, setSearch] = useState("");
  const [dark, setDark] = useState(false);

  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem("notes"));
    if (saved) setNotes(saved);
  }, []);

  useEffect(() => {
    localStorage.setItem("notes", JSON.stringify(notes));
  }, [notes]);

  const addNote = () => {
    if (!text.trim()) return;

    const emojis = ["😊","🔥","💡","📌","✨"];
    const randomEmoji = emojis[Math.floor(Math.random() * emojis.length)];

    const newNote = {
      id: Date.now(),
      text: randomEmoji + " " + text,
      date: new Date().toLocaleString(),
      pinned: false,
      color: "#ffffff",
    };

    setNotes([newNote, ...notes]);
    setText("");
  };

  const deleteNote = (id) => {
    setNotes(notes.filter((n) => n.id !== id));
  };

  const togglePin = (id) => {
    setNotes(
      notes.map((n) =>
        n.id === id ? { ...n, pinned: !n.pinned } : n
      )
    );
  };

  const editNote = (id, newText) => {
    setNotes(
      notes.map((n) =>
        n.id === id ? { ...n, text: newText } : n
      )
    );
  };

  const changeColor = (id, color) => {
    setNotes(
      notes.map((n) =>
        n.id === id ? { ...n, color } : n
      )
    );
  };

  const filtered = notes
    .filter((n) =>
      n.text.toLowerCase().includes(search.toLowerCase())
    )
    .sort((a, b) => b.pinned - a.pinned);

  return (
    <div className={dark ? "dark" : ""}>
      <div className="container">
        <h1>Smart Notes ✨</h1>

        <button onClick={() => setDark(!dark)}>
          Toggle Dark Mode
        </button>

        <input
          placeholder="Search notes..."
          onChange={(e) => setSearch(e.target.value)}
        />

        <textarea
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Write your note..."
        />

        <p>{text.length} characters</p>

        <button onClick={addNote}>Add Note</button>
        <button onClick={() => setNotes([])}>Clear All</button>

        <div className="notes">
          {filtered.length === 0 ? (
            <p>No notes found 😢</p>
          ) : (
            filtered.map((note) => (
              <div
                key={note.id}
                className="note"
                style={{ background: note.color }}
              >
                <textarea
                  value={note.text}
                  onChange={(e) =>
                    editNote(note.id, e.target.value)
                  }
                />

                <small>{note.date}</small>

                <div className="actions">
                  <button onClick={() => deleteNote(note.id)}>
                    Delete
                  </button>

                  <button onClick={() => togglePin(note.id)}>
                    {note.pinned ? "Unpin" : "Pin"}
                  </button>

                  <input
                    type="color"
                    onChange={(e) =>
                      changeColor(note.id, e.target.value)
                    }
                  />
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}

export default App;