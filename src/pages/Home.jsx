import React, { useState } from 'react';

const Home = () => {
  const [notes, setNotes] = useState([
    { id: 1, title: 'Meeting Notes', content: 'Discuss project timeline and deliverables.' },
    { id: 2, title: 'Grocery List', content: 'Milk, Eggs, Bread, Coffee.' },
  ]);

  const addNote = () => {
    const newNote = {
      id: Date.now(),
      title: `New Note ${notes.length + 1}`,
      content: 'Start typing...',
    };
    setNotes([...notes, newNote]);
  };

  return (
    <div style={styles.background}>
      <div style={styles.container}>
        <h1 style={styles.title}>📝 My Notes</h1>

        <button style={styles.button} onClick={addNote}>
          + Add New Note
        </button>

        <div style={styles.notesContainer}>
          {notes.map((note) => (
            <div key={note.id} style={styles.noteCard}>
              <h3 style={styles.noteTitle}>{note.title}</h3>
              <p style={styles.noteContent}>{note.content}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

// 🎨 New Design Styles
const styles = {
  background: {
    background: 'linear-gradient(135deg, #2b2b2b, #1a1a1a)', // dark gradient
    minHeight: '100vh',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'flex-start',
    paddingTop: '50px',
    fontFamily: 'Poppins, sans-serif',
    color: '#fff',
  },
  container: {
    width: '95%',
    maxWidth: '900px',
    padding: '2rem',
    borderRadius: '15px',
    backdropFilter: 'blur(15px)',
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
    boxShadow: '0 8px 20px rgba(0,0,0,0.4)',
  },
  title: {
    textAlign: 'center',
    fontSize: '2.2rem',
    fontWeight: '600',
    marginBottom: '2rem',
    textShadow: '1px 1px 5px rgba(0,0,0,0.5)',
  },
  button: {
    display: 'block',
    margin: '0 auto 2rem auto',
    padding: '12px 28px',
    border: 'none',
    borderRadius: '12px',
    background: 'linear-gradient(90deg, #ff8a00, #e52e71)',
    color: '#fff',
    fontSize: '16px',
    fontWeight: '500',
    cursor: 'pointer',
    transition: 'all 0.3s ease',
    boxShadow: '0 4px 15px rgba(0,0,0,0.2)',
  },
  notesContainer: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fill, minmax(250px, 1fr))',
    gap: '1.5rem',
  },
  noteCard: {
    background: 'rgba(255, 255, 255, 0.1)',
    borderRadius: '15px',
    padding: '1.5rem',
    backdropFilter: 'blur(10px)',
    boxShadow: '0 4px 12px rgba(0,0,0,0.3)',
    transition: 'transform 0.3s ease, box-shadow 0.3s ease',
    cursor: 'pointer',
  },
  noteCardHover: {
    transform: 'translateY(-5px)',
    boxShadow: '0 8px 25px rgba(0,0,0,0.5)',
  },
  noteTitle: {
    fontSize: '1.3rem',
    marginBottom: '0.5rem',
    color: '#fff',
  },
  noteContent: {
    fontSize: '14px',
    color: '#ddd',
    lineHeight: '1.4',
  },
};

export default Home;
