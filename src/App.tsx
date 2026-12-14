import { useEffect, useState } from 'react'
import { Capacitor } from '@capacitor/core'
import type { FormEvent } from 'react'
import { formatDate, loadNotes, saveNotes } from './notes'
import type { Note } from './notes'

// 'android' inside the Android app, 'ios' inside the iOS app, 'web' in a browser.
// It cannot change while the app runs, so it is read once, outside the component.
const platform = Capacitor.getPlatform()

function App() {
  // loadNotes runs once, on the first render
  const [notes, setNotes] = useState<Note[]>(loadNotes)
  const [text, setText] = useState('')

  // Save after every change, so nothing is lost if the phone closes the app.
  useEffect(() => {
    saveNotes(notes)
  }, [notes])

  function handleSubmit(event: FormEvent) {
    event.preventDefault()
    const trimmed = text.trim()
    if (trimmed === '') {
      return
    }
    const newNote: Note = {
      id: Date.now(),
      text: trimmed,
      createdAt: new Date().toISOString(),
    }
    // newest note first
    setNotes([newNote, ...notes])
    setText('')
  }

  function handleDelete(id: number) {
    setNotes(notes.filter((note) => note.id !== id))
  }

  return (
    <div className="app">
      <header className="app-header">
        <h1>Daftar Notes</h1>
      </header>

      <main className="app-main">
        <form className="note-form" onSubmit={handleSubmit}>
          <label htmlFor="note-text">New note</label>
          <textarea
            id="note-text"
            rows={3}
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder="Write something to remember"
          />
          <button type="submit" className="button" disabled={text.trim() === ''}>
            Add note
          </button>
        </form>

        <h2>
          My notes <span className="count">({notes.length})</span>
        </h2>

        {notes.length === 0 ? (
          <p className="empty">No notes yet. Write your first one above.</p>
        ) : (
          <ul className="note-list">
            {notes.map((note) => (
              <li key={note.id} className="note">
                <p className="note-text">{note.text}</p>
                <div className="note-footer">
                  <time dateTime={note.createdAt}>{formatDate(note.createdAt)}</time>
                  <button
                    type="button"
                    className="button button-outline button-small"
                    onClick={() => handleDelete(note.id)}
                  >
                    Delete
                  </button>
                </div>
              </li>
            ))}
          </ul>
        )}
      </main>

      <footer className="platform">
        Running on: <strong>{platform}</strong>
      </footer>
    </div>
  )
}

export default App
