import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import SimpleNavbar from './SimpleNavbar';

function NotesManager() {
  const [notes, setNotes] = useState([]);
  const [editingId, setEditingId] = useState(null);
  const [editContent, setEditContent] = useState('');
  const [editDueDate, setEditDueDate] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    setNotes(JSON.parse(localStorage.getItem('notes') || '[]'));
  }, []);

  const deleteNote = (id) => {
    const updatedNotes = notes.filter(note => note.id !== id);
    setNotes(updatedNotes);
    localStorage.setItem('notes', JSON.stringify(updatedNotes));
  };

  const startEdit = (note) => {
    setEditingId(note.id);
    setEditContent(note.content);
    setEditDueDate(note.dueDate || '');
  };

  const saveEdit = (id) => {
    const updatedNotes = notes.map(note =>
      note.id === id ? { ...note, content: editContent, dueDate: editDueDate } : note
    );
    setNotes(updatedNotes);
    localStorage.setItem('notes', JSON.stringify(updatedNotes));
    setEditingId(null);
    setEditDueDate('');
  };



  return (
    <>
      <SimpleNavbar />
      <div
       className="d-flex justify-content-center align-items-center" 
        style={{
          minHeight: '90vh',
          backgroundImage: 'url(/him.jpg)',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundRepeat: 'no-repeat'
        }}>
    


      <div className="container mt-4">
        <h3 className="text-center mb-4" style={{color: 'black', fontWeight: 'bold', textShadow: '2px 2px 3px rgba(0,0,0,0.7)', fontSize: '2.2rem', letterSpacing: '1px', fontStyle: 'italic'}}>My Notes</h3>
      
      {notes.length === 0 ? (
        <div className="alert alert-info">No notes found.</div>
      ) : (
        notes.map((note) => (
          <div key={note.id} className="card mb-3">
            <div className="card-header d-flex justify-content-between">
              <span>Note {note.slNo}</span>
              {note.dueDate && <small className="text-muted">Due: {note.dueDate}</small>}
            </div>
            <div className="card-body">
              {editingId === note.id ? (
                <div>
                  <textarea
                    className="form-control mb-2"
                    rows="3"
                    value={editContent}
                    onChange={(e) => setEditContent(e.target.value)}
                  />
                  <input
                    type="date"
                    className="form-control mb-2"
                    value={editDueDate ? new Date(editDueDate.split('/').reverse().join('-')).toISOString().split('T')[0] : ''}
                    onChange={(e) => setEditDueDate(e.target.value ? new Date(e.target.value).toLocaleDateString('en-GB') : '')}
                  />
                  <button className="btn btn-success btn-sm me-2" onClick={() => saveEdit(note.id)}>Save</button>
                  <button className="btn btn-secondary btn-sm" onClick={() => setEditingId(null)}>Cancel</button>
                </div>
              ) : (
                <div>
                  <p>{note.content}</p>
                  {note.dueDate && <p className="text-muted small">Due Date: {note.dueDate}</p>}
                  <button className="btn btn-warning btn-sm me-2" onClick={() => startEdit(note)}>Edit</button>
                  <button className="btn btn-danger btn-sm" onClick={() => deleteNote(note.id)}>Delete</button>
                </div>
              )}
            </div>
          </div>
        ))
      )}
      <div className="text-center mt-4">
        <button className="btn btn-primary" onClick={() => navigate('/add-note')}>Go Back </button>
      </div>
      </div>
      </div>
    </>
  );
}


export default NotesManager;