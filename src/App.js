// src/App.js

import React from 'react';
import CommentSection from './components/CommentSection';
import './firebase'; // Firebase設定ファイルをインポート

function App() {
  return (
    <div className="App">
      <CommentSection />
    </div>
  );
}

export default App;