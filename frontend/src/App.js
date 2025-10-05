import React from 'react';
import FileUploader from './components/FileUploader';
import './App.css';

function App() {
  return (
    <div className="App">
      <header className="App-header">
        <h1>📄 PDF Portal</h1>
        <p>Convert your images and documents to PDF instantly</p>
      </header>
      <main className="App-main">
        <FileUploader />
      </main>
    </div>
  );
}

export default App;