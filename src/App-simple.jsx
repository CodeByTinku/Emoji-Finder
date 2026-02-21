import { useState } from 'react';
import Picker from 'emoji-picker-react';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import './App.css';

function App() {
  const [showPicker, setShowPicker] = useState(false);
  const [selectedEmoji, setSelectedEmoji] = useState(null);

  const handleEmojiClick = (emojiObject) => {
    console.log('Emoji Data:', emojiObject);
    setSelectedEmoji(emojiObject.emoji);
    toast.success(`Selected: ${emojiObject.emoji}`, {
      position: "top-right",
      autoClose: 2000,
    });
  };

  return (
    <div className="app-container">
      <ToastContainer />
      
      <header className="app-header">
        <h1 className="app-title">🎉 Emoji Picker App</h1>
      </header>

      <main className="main-content">
        {selectedEmoji && (
          <div className="preview-box">
            <div className="preview-emoji">{selectedEmoji}</div>
          </div>
        )}

        <button 
          className="btn-picker-toggle"
          onClick={() => setShowPicker(!showPicker)}
        >
          {showPicker ? '❌ Close Picker' : '😊 Open Emoji Picker'}
        </button>

        {showPicker && (
          <div className="picker-container">
            <Picker
              onEmojiClick={handleEmojiClick}
              width="100%"
              height="400px"
            />
          </div>
        )}
      </main>

      <footer className="app-footer">
        <p>Made with ❤️ using React & emoji-picker-react</p>
      </footer>
    </div>
  );
}

export default App;
