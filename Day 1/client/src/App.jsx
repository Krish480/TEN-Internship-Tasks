import { useEffect, useState } from 'react';

function App() {
  const [status, setStatus] = useState('Checking server...');
  const [error, setError] = useState('');

  useEffect(() => {
    fetch('/api/health')
      .then((res) => {
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        return res.json();
      })
      .then((data) => {
        setStatus(`Server status: ${data.status || 'ok'}`);
      })
      .catch((err) => {
        setError(`Backend is not connected (${err.message})`);
      });
  }, []);

  return (
    <main style={{ fontFamily: 'sans-serif', padding: '2rem' }}>
      <h1>MERN Day 1 Setup</h1>
      {error ? (
        <p style={{ color: 'crimson' }}>{error}</p>
      ) : (
        <p style={{ color: 'green' }}>{status}</p>
      )}
    </main>
  );
}

export default App;