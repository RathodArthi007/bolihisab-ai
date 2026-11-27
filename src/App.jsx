
import { useState, useEffect } from "react";
import "./App.css";

function App() {
  const [sales, setSales] = useState(() => {
    return JSON.parse(localStorage.getItem("boliSales") || "[]");
  });

  const [command, setCommand] = useState("");
  const [pendingSale, setPendingSale] = useState(null);
  const [message, setMessage] = useState("");
  const [listening, setListening] = useState(false);
  const [language, setLanguage] = useState("en-IN");

  useEffect(() => {
    localStorage.setItem("boliSales", JSON.stringify(sales));
  }, [sales]);

  const totalSales = sales.reduce(
    (total, sale) => total + sale.amount,
    0
  );

  function parseCommand(text) {
    const amountMatch = text.match(
      /(?:₹|rs\.?|rupees?)\s*([\d,]+)|([\d,]+)\s*(?:rupees?|rs\.?)/i
    );

    if (!amountMatch) {
      setMessage("Please mention the sale amount.");
      return;
    }

    const amount = Number(
      (amountMatch[1] || amountMatch[2]).replace(/,/g, "")
    );

    if (!Number.isFinite(amount) || amount <= 0) {
      setMessage("Please enter a valid amount.");
      return;
    }

    let product = text
      .replace(amountMatch[0], "")
      .replace(/\b(i\s+)?(sold|sell|sale|for|rupees|rs)\b/gi, "")
      .replace(/[₹,]/g, "")
      .trim();

    if (!product) {
      product = "General sale";
    }

    setPendingSale({
      product,
      amount,
      date: new Date().toLocaleString()
    });

    setMessage("Please check your sale before saving.");
  }

  function startListening() {
    const SpeechRecognition =
      window.SpeechRecognition ||
      window.webkitSpeechRecognition;

    if (!SpeechRecognition) {
      setMessage(
        "Voice recognition is not supported in this browser. Please type your sale."
      );
      return;
    }

    const recognition = new SpeechRecognition();

    recognition.lang = language;
    recognition.continuous = false;
    recognition.interimResults = false;

    recognition.onstart = () => {
      setListening(true);
      setMessage("Listening... Speak your sale.");
    };

    recognition.onresult = (event) => {
      const spokenText = event.results[0][0].transcript;
      setCommand(spokenText);
      setMessage("Voice recognised successfully.");
      parseCommand(spokenText);
    };

    recognition.onerror = () => {
      setMessage("Could not recognise your voice. Please try again.");
    };

    recognition.onend = () => {
      setListening(false);
    };

    recognition.start();
  }

  function confirmSale() {
    if (!pendingSale) return;

    setSales((previousSales) => [
      {
        ...pendingSale,
        id: Date.now()
      },
      ...previousSales
    ]);

    const savedAmount = pendingSale.amount;

    setPendingSale(null);
    setCommand("");
    setMessage("Sale saved successfully!");

    if ("speechSynthesis" in window) {
      const speech = new SpeechSynthesisUtterance(
        `Sale of ${savedAmount} rupees recorded successfully`
      );
      speech.lang = language;
      window.speechSynthesis.speak(speech);
    }
  }

  function cancelSale() {
    setPendingSale(null);
    setMessage("Sale cancelled. Nothing was saved.");
  }

  function handleManualSubmit(event) {
    event.preventDefault();
    parseCommand(command);
  }

  return (
    <div className="app">
      <header className="header">
        <div className="brand">
          <div className="brand-icon">B</div>
          <div>
            <h1>BoliHisab AI</h1>
            <p>Your Business. Your Voice. Your हिसाब.</p>
          </div>
        </div>

        <span className="status">● Local Mode</span>
      </header>

      <main className="main">
        <section className="welcome">
          <div>
            <p className="eyebrow">YOUR BUSINESS ASSISTANT</p>
            <h2>Manage your business with your voice.</h2>
            <p>
              Record your daily sales easily. Just speak, confirm
              and save.
            </p>
          </div>
        </section>

        <section className="stats">
          <div className="stat-card">
            <p>Today's Recorded Sales</p>
            <h2>₹{totalSales.toLocaleString("en-IN")}</h2>
            <span>{sales.length} transactions recorded</span>
          </div>

          <div className="stat-card">
            <p>Total Transactions</p>
            <h2>{sales.length}</h2>
            <span>Your saved sales records</span>
          </div>
        </section>

        <section className="voice-card">
          <p className="eyebrow">VOICE ASSISTANT</p>
          <h2>Record a new sale</h2>
          <p className="helper">
            Example: "I sold rice for 500 rupees."
          </p>

          <label htmlFor="language">Choose voice language</label>
          <select
            id="language"
            value={language}
            onChange={(event) => setLanguage(event.target.value)}
          >
            <option value="en-IN">English (India)</option>
            <option value="hi-IN">Hindi (India)</option>
          </select>

          <button
            className={`mic-button ${listening ? "active" : ""}`}
            onClick={startListening}
            disabled={listening}
          >
            <span>🎙️</span>
            {listening ? "Listening..." : "Tap to Speak"}
          </button>

          <p className="voice-note">
            Allow microphone permission when your browser asks.
          </p>

          <div className="divider">
            <span>OR TYPE YOUR COMMAND</span>
          </div>

          <form onSubmit={handleManualSubmit}>
            <input
              type="text"
              value={command}
              onChange={(event) => setCommand(event.target.value)}
              placeholder="I sold rice for 500 rupees"
            />
            <button className="submit-button" type="submit">
              Process Sale
            </button>
          </form>

          {message && <p className="message">{message}</p>}

          {pendingSale && (
            <div className="confirmation">
              <h3>Confirm your sale</h3>
              <p>Product: <strong>{pendingSale.product}</strong></p>
              <p>Amount: <strong>₹{pendingSale.amount}</strong></p>
              <p className="confirm-note">
                Is this information correct?
              </p>

              <div className="actions">
                <button onClick={confirmSale}>
                  Confirm & Save
                </button>
                <button className="cancel" onClick={cancelSale}>
                  Cancel
                </button>
              </div>
            </div>
          )}
        </section>

        <section className="history-card">
          <div className="history-heading">
            <div>
              <p className="eyebrow">BUSINESS RECORDS</p>
              <h2>Recent Transactions</h2>
            </div>
            <span>{sales.length} records</span>
          </div>

          {sales.length === 0 ? (
            <div className="empty">
              <span>📒</span>
              <h3>No sales recorded yet</h3>
              <p>Your confirmed sales will appear here.</p>
            </div>
          ) : (
            <div className="transactions">
              {sales.map((sale) => (
                <div className="transaction" key={sale.id}>
                  <div className="transaction-icon">₹</div>
                  <div className="transaction-info">
                    <strong>{sale.product}</strong>
                    <span>{sale.date}</span>
                  </div>
                  <strong className="amount">
                    +₹{sale.amount.toLocaleString("en-IN")}
                  </strong>
                </div>
              ))}
            </div>
          )}
        </section>

        <footer>
          BoliHisab AI · Simple voice-first business management
        </footer>
      </main>
    </div>
  );
}

export default App;
