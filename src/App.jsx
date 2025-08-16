import { useState } from "react";
import axios from "axios";
import "./App.css";
import { GeneratorForm } from "./components/GeneratorForm";

function App() {
  const [audioUrl, setAudioUrl] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");

  const handleGenerate = async (formData) => {
    setIsLoading(true);
    setAudioUrl(null);
    setError("");

    try {
      const response = await axios.post(
        "http://127.0.0.1:8000/generate-soundtrack",
        formData, // Send the whole form data object
        { responseType: "blob" }
      );
      const url = URL.createObjectURL(response.data);
      setAudioUrl(url);
    } catch (err) {
      console.error("Error generating audio:", err);
      setError("Failed to generate audio. Is the backend server running?");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="App">
      <header className="App-header">
        <h1>Sound AI 🎵</h1>
        <GeneratorForm onSubmit={handleGenerate} isLoading={isLoading} />

        {error && <p className="error-message">{error}</p>}
        {isLoading && <div className="loading-spinner"></div>}

        {audioUrl && (
          <div className="audio-player">
            <h2>Your Soundtrack:</h2>
            <audio controls src={audioUrl} />
            <a href={audioUrl} className="audio-link" download="soundtrack.wav">
              Download Audio
            </a>
          </div>
        )}
      </header>
    </div>
  );
}

export default App;
