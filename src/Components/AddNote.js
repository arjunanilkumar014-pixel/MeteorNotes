import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import SimpleNavbar from './SimpleNavbar';

function AddNote() {
  const [note, setNote] = useState('');
  const [dueDate, setDueDate] = useState('');
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    if (note.trim()) {
      const notes = JSON.parse(localStorage.getItem('notes') || '[]');
      const formattedDate = dueDate ? new Date(dueDate).toLocaleDateString('en-GB') : '';
      const newNote = { id: Date.now(), slNo: notes.length + 1, content: note, dueDate: formattedDate };
      notes.push(newNote);
      localStorage.setItem('notes', JSON.stringify(notes));
      setNote('');
      setDueDate('');
      navigate('/notes');
    }
  };



  return (
    <>
      <SimpleNavbar />
      <div 
        className="d-flex justify-content-center align-items-center" 
        style={{
          minHeight: '90vh',
          backgroundImage: 'url(/me.jpg)',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundRepeat: 'no-repeat'
        }}
      >
        <div className="col-md-6">
          <h3 className="text-center mb-4" style={{color: 'white', fontWeight: 'bold', textShadow: '2px 2px 4px rgba(0,0,0,0.7)', fontSize: '2.2rem', letterSpacing: '1px', fontStyle: 'italic'}}>Drop a Meteor of Thoughts</h3>
          <div className="card" style={{backgroundColor: 'rgba(255, 255, 255, 0.2)', backdropFilter: 'blur(10px)', border: '1px solid rgba(255, 255, 255, 0.3)'}}>
            <div className="card-body">
              <form onSubmit={handleSubmit}>
                <textarea
                  className="form-control mb-3"
                  rows="4"
                  value={note}
                  onChange={(e) => setNote(e.target.value)}
                  placeholder="Write your note..."
                  required
                />
                <div className="mb-3">
                  <label className="form-label">Due Date:</label>
                  <input
                    type="date"
                    className="form-control"
                    value={dueDate}
                    onChange={(e) => setDueDate(e.target.value)}
                    required
                  />
                </div>
                <button type="submit" className="btn btn-primary">Add Note</button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default AddNote;