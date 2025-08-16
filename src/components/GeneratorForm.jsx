import { useState } from "react";

// Define our form options
const GENRES = [
  "Cinematic",
  "Synthwave",
  "Lo-fi",
  "Orchestral",
  "Acoustic",
  "Electronic",
  "Rock",
  "Jazz",
];
const INSTRUMENTS = [
  "Piano",
  "Guitar",
  "Violin",
  "Drums",
  "Synthesizer",
  "Bass",
  "Flute",
  "Saxophone",
];
const TIME_SIGNATURES = ["4/4", "3/4", "6/8", "2/4"];

export function GeneratorForm({ onSubmit, isLoading }) {
  const [formData, setFormData] = useState({
    context: "A chase scene in a futuristic city at night.",
    duration: 8,
    genre: "Synthwave",
    instruments: ["Synthesizer", "Drums"],
    time_signature: "4/4",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  // New handler specifically for checkboxes
  const handleCheckboxChange = (instrument) => {
    setFormData((prev) => {
      const newInstruments = prev.instruments.includes(instrument)
        ? prev.instruments.filter((i) => i !== instrument) // Remove instrument
        : [...prev.instruments, instrument]; // Add instrument
      return { ...prev, instruments: newInstruments };
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit(formData);
  };

  return (
    <form onSubmit={handleSubmit} className="generator-form">
      <label htmlFor="context">Describe the context or mood:</label>
      <textarea
        id="context"
        name="context"
        value={formData.context}
        onChange={handleChange}
        rows="3"
      />

      <label htmlFor="duration">Duration (seconds): {formData.duration}s</label>
      <input
        type="range"
        id="duration"
        name="duration"
        min="4"
        max="60"
        value={formData.duration}
        onChange={handleChange}
        className="slider"
      />

      <div className="select-group">
        <div>
          <label htmlFor="genre">Genre:</label>
          <select name="genre" value={formData.genre} onChange={handleChange}>
            {GENRES.map((g) => (
              <option key={g} value={g}>
                {g}
              </option>
            ))}
          </select>
        </div>
        <div>
          <label htmlFor="time_signature">Time Signature:</label>
          <select
            name="time_signature"
            value={formData.time_signature}
            onChange={handleChange}
          >
            {TIME_SIGNATURES.map((ts) => (
              <option key={ts} value={ts}>
                {ts}
              </option>
            ))}
          </select>
        </div>
      </div>

      <label>Instruments:</label>
      <div className="checkbox-group">
        {INSTRUMENTS.map((instrument) => (
          <div key={instrument} className="checkbox-item">
            <input
              type="checkbox"
              id={instrument}
              value={instrument}
              checked={formData.instruments.includes(instrument)}
              onChange={() => handleCheckboxChange(instrument)}
            />
            <label htmlFor={instrument}>{instrument}</label>
          </div>
        ))}
      </div>

      <button type="submit" disabled={isLoading}>
        {isLoading ? "Generating..." : "Generate Music"}
      </button>
    </form>
  );
}
