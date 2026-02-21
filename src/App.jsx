import { useState, useEffect } from 'react';
import Picker from 'emoji-picker-react';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import './App.css';

function App() {
  const [showPicker, setShowPicker] = useState(false);
  const [selectedEmoji, setSelectedEmoji] = useState(null);
  const [darkMode, setDarkMode] = useState(() => {
    const saved = localStorage.getItem('darkMode');
    return saved ? JSON.parse(saved) : false;
  });
  const [recentEmojis, setRecentEmojis] = useState(() => {
    const saved = localStorage.getItem('recentEmojis');
    return saved ? JSON.parse(saved) : [];
  });
  const [favoriteEmojis, setFavoriteEmojis] = useState(() => {
    const saved = localStorage.getItem('favoriteEmojis');
    return saved ? JSON.parse(saved) : [];
  });

  // Save dark mode preference
  useEffect(() => {
    localStorage.setItem('darkMode', JSON.stringify(darkMode));
    if (darkMode) {
      document.body.classList.add('dark-mode');
    } else {
      document.body.classList.remove('dark-mode');
    }
  }, [darkMode]);

  // Save recent emojis
  useEffect(() => {
    localStorage.setItem('recentEmojis', JSON.stringify(recentEmojis));
  }, [recentEmojis]);

  // Save favorite emojis
  useEffect(() => {
    localStorage.setItem('favoriteEmojis', JSON.stringify(favoriteEmojis));
  }, [favoriteEmojis]);

  const handleEmojiClick = (emojiObject) => {
    try {
      console.log('Emoji clicked:', emojiObject);
      
      const emojiObj = {
        emoji: emojiObject.emoji,
        name: emojiObject.names?.[0] || emojiObject.name || 'emoji',
        unified: emojiObject.unified
      };
      
      setSelectedEmoji(emojiObj);
      
      // Add to recent emojis (max 10)
      setRecentEmojis(prev => {
        const filtered = prev.filter(e => e.unified !== emojiObj.unified);
        return [emojiObj, ...filtered].slice(0, 10);
      });
      
      // Show toast notification
      toast.success(`${emojiObj.emoji} ${emojiObj.name}`, {
        position: "top-right",
        autoClose: 2000,
        hideProgressBar: false,
        closeOnClick: true,
        pauseOnHover: true,
        draggable: true,
        theme: darkMode ? "dark" : "light",
      });
    } catch (error) {
      console.error('Error handling emoji click:', error);
      toast.error('Error selecting emoji');
    }
  };

  const copyToClipboard = (emoji) => {
    navigator.clipboard.writeText(emoji);
    toast.info('Copied to clipboard! 📋', {
      position: "bottom-center",
      autoClose: 1500,
      theme: darkMode ? "dark" : "light",
    });
  };

  const toggleFavorite = (emojiObj) => {
    setFavoriteEmojis(prev => {
      const exists = prev.find(e => e.unified === emojiObj.unified);
      if (exists) {
        return prev.filter(e => e.unified !== emojiObj.unified);
      } else {
        return [...prev, emojiObj];
      }
    });
  };

  const isFavorite = (unified) => {
    return favoriteEmojis.some(e => e.unified === unified);
  };

  return (
    <div className={`app-container ${darkMode ? 'dark' : ''}`}>
      <ToastContainer />
      
      {/* Header */}
      <header className="app-header">
        <h1 className="app-title">🎉 Emoji Picker App</h1>
        <button 
          className="dark-mode-toggle"
          onClick={() => setDarkMode(!darkMode)}
          aria-label="Toggle dark mode"
        >
          {darkMode ? '☀️' : '🌙'}
        </button>
      </header>

      {/* Main Content */}
      <main className="main-content">
        {/* Emoji Preview Box */}
        {selectedEmoji && (
          <div className="preview-box">
            <div className="preview-emoji">{selectedEmoji.emoji}</div>
            <div className="preview-info">
              <h2 className="preview-name">{selectedEmoji.name}</h2>
              <div className="preview-actions">
                <button 
                  className="btn-copy"
                  onClick={() => copyToClipboard(selectedEmoji.emoji)}
                >
                  📋 Copy
                </button>
                <button 
                  className={`btn-favorite ${isFavorite(selectedEmoji.unified) ? 'active' : ''}`}
                  onClick={() => toggleFavorite(selectedEmoji)}
                >
                  {isFavorite(selectedEmoji.unified) ? '❤️' : '🤍'} Favorite
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Picker Toggle Button */}
        <button 
          className="btn-picker-toggle"
          onClick={() => setShowPicker(!showPicker)}
        >
          {showPicker ? '❌ Close Picker' : '😊 Open Emoji Picker'}
        </button>

        {/* Emoji Picker */}
        {showPicker && (
          <div className="picker-container">
            <Picker
              onEmojiClick={handleEmojiClick}
              theme={darkMode ? 'dark' : 'light'}
              width="100%"
              height="400px"
            />
          </div>
        )}

        {/* Favorite Emojis */}
        {favoriteEmojis.length > 0 && (
          <div className="emoji-section">
            <h3 className="section-title">❤️ Favorite Emojis</h3>
            <div className="emoji-grid">
              {favoriteEmojis.map((emoji) => (
                <div 
                  key={emoji.unified}
                  className="emoji-item"
                  onClick={() => {
                    setSelectedEmoji(emoji);
                    copyToClipboard(emoji.emoji);
                  }}
                  title={emoji.name}
                >
                  <span className="emoji-char">{emoji.emoji}</span>
                  <button
                    className="emoji-remove"
                    onClick={(e) => {
                      e.stopPropagation();
                      toggleFavorite(emoji);
                    }}
                  >
                    ×
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Recently Used Emojis */}
        {recentEmojis.length > 0 && (
          <div className="emoji-section">
            <h3 className="section-title">🕒 Recently Used</h3>
            <div className="emoji-grid">
              {recentEmojis.map((emoji) => (
                <div 
                  key={emoji.unified}
                  className="emoji-item"
                  onClick={() => {
                    setSelectedEmoji(emoji);
                    copyToClipboard(emoji.emoji);
                  }}
                  title={emoji.name}
                >
                  <span className="emoji-char">{emoji.emoji}</span>
                </div>
              ))}
            </div>
          </div>
        )}
      </main>

      {/* Footer */}
      <footer className="app-footer">
        <p>Made with ❤️ using React & emoji-picker-react</p>
      </footer>
    </div>
  );
}

export default App;
