export interface Note {
  id: number
  text: string
  /** When the note was written, as an ISO date string */
  createdAt: string
}

const STORAGE_KEY = 'daftar-notes'

// Notes are kept in localStorage. Inside the Android app this is the storage
// of the WebView, so the notes stay on the phone after the app is closed.
export function loadNotes(): Note[] {
  try {
    const saved = localStorage.getItem(STORAGE_KEY)
    return saved ? (JSON.parse(saved) as Note[]) : []
  } catch {
    return []
  }
}

export function saveNotes(notes: Note[]): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(notes))
  } catch {
    // Storage can be full or blocked. The notes still work until the app closes.
  }
}

/** "14 Dec 2026, 20:05" */
export function formatDate(isoDate: string): string {
  return new Date(isoDate).toLocaleString('en-KE', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  })
}
