import "./App.css";
import { useState, useEffect } from "react";

function App() {
  const [quote, setQuote] = useState("");
  const [author, setAuthor] = useState("");
  const [loading, setLoading] = useState(false);
  const [likedQuotes, setLikedQuotes] = useState([]);
  const [showLiked, setShowLiked] = useState(false);
  

  const fetchQuote = async () => {
    setLoading(true);

    const response = await fetch("https://dummyjson.com/quotes/random");
    const data = await response.json();

    setQuote(data.quote);
    setAuthor(data.author);

    setLoading(false);
  };

  useEffect(() => {
    //reload karne pr 1 baar fetchquote run karega
    fetchQuote();
  }, []);

  const likeQuote = () => {
    const alreadyLiked = likedQuotes.find((item) => item.quote === quote);

    if (alreadyLiked) {
      // Remove from liked
      setLikedQuotes(likedQuotes.filter((item) => item.quote !== quote));
    } else {
      // Add to liked
      setLikedQuotes([...likedQuotes, { quote, author }]);
    }
  };

 return (
  <div className="container">
    <h1>🌞 Daily Motivation Dashboard</h1>

    <button onClick={() => setShowLiked(!showLiked)}>
      {showLiked ? "Back to Quote" : "Show Liked Quotes"}
    </button>

    {!showLiked && (
      <>
        <button onClick={fetchQuote}>
          {loading ? "Loading..." : "Get Quote"}
        </button>

        <div className="quote-card">
          <p className="quote">"{quote}"</p>
          <p className="author">- {author}</p>
        </div>

        <button onClick={likeQuote}>
          {likedQuotes.find((item) => item.quote === quote)
            ? "Unlike 💔"
            : "Like ❤️"}
        </button>
      </>
    )}

    {showLiked && (
      <>
        <h3>Total Liked: {likedQuotes.length}</h3>

        {likedQuotes.length === 0 ? (
          <p>No liked quotes yet.</p>
        ) : (
          likedQuotes.map((item, index) => (
            <div key={index} className="liked-card">
              <p>"{item.quote}"</p>
              <p>- {item.author}</p>
            </div>
          ))
        )}
      </>
    )}
  </div>
);
}

export default App;
