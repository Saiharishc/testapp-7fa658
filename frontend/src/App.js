import React, { useState } from 'react';
import './App.css';

function App() {
  const [backendMessage, setBackendMessage] = useState('');
  const [postMessage, setPostMessage] = useState('');

  const fetchTest = async () => {
    const response = await fetch('/test');
    const data = await response.json();
    setBackendMessage(data.message);
  };

  const sendPostTest = async () => {
    const response = await fetch('/test', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({})
    });
    const data = await response.json();
    setPostMessage(data.message);
  };

  return (
    <div className="App">
      <header className="App-header">
        <h1>TestApp</h1>
        <button onClick={fetchTest}>Test GET Endpoint</button>
        {backendMessage && <p>{backendMessage}</p>}
        <button onClick={sendPostTest}>Test POST Endpoint</button>
        {postMessage && <p>{postMessage}</p>}
      </header>
    </div>
  );
}

export default App;
