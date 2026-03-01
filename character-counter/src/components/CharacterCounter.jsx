import { useState } from "react";

// ✅ Maximum character limit
const MAX_LIMIT = 200;

function CharacterCounter() {

  // ✅ State Management - stores what user types
  const [text, setText] = useState("");
  const [savedBadge, setSavedBadge] = useState(false);

  // ✅ Live calculations
  const charCount = text.length;
  const wordCount  = text.trim() === "" ? 0 : text.trim().split(/\s+/).length;
  const remaining  = MAX_LIMIT - charCount;
  const percentage = Math.min((charCount / MAX_LIMIT) * 100, 100);

  // ✅ Conditional logic - warning and error states
  const isOver = charCount > MAX_LIMIT;
  const isWarn = !isOver && charCount >= MAX_LIMIT * 0.85;

  // ✅ Event Handling - fires on every keystroke
  const handleChange = (e) => {
    setText(e.target.value);
  };

  // Clear button handler
  const handleClear = () => {
    setText("");
    setSavedBadge(false);
  };

  // Save draft to localStorage
  const handleSave = () => {
    localStorage.setItem("draft", text);
    setSavedBadge(true);
    setTimeout(() => setSavedBadge(false), 2000);
  };

  return (
    <div style={styles.root}>
      <div style={styles.card}>

        {/* ✅ Title */}
        <h1 style={styles.title}>Live Character Counter</h1>
        <p style={styles.subtitle}>Type below to see live updates</p>

        {/* ✅ Textarea with onChange event handler */}
        <textarea
          style={{
            ...styles.textarea,
            borderColor: isOver ? "#dc2626" : isWarn ? "#d97706" : "#cbd5e1",
            boxShadow: isOver
              ? "0 0 0 3px rgba(220,38,38,0.15)"
              : isWarn
              ? "0 0 0 3px rgba(217,119,6,0.15)"
              : "none",
          }}
          placeholder="Start typing here..."
          value={text}
          onChange={handleChange}
        />

        {/* ✅ Progress Bar */}
        <div style={styles.progressTrack}>
          <div
            style={{
              ...styles.progressBar,
              width: `${percentage}%`,
              background: isOver ? "#dc2626" : isWarn ? "#d97706" : "#3b82f6",
            }}
          />
        </div>

        {/* ✅ Live Stats */}
        <div style={styles.statsRow}>
          <div style={styles.statBox}>
            <span style={styles.statLabel}>Characters</span>
            <span style={{
              ...styles.statNumber,
              color: isOver ? "#dc2626" : isWarn ? "#d97706" : "#1e293b",
            }}>
              {charCount}
            </span>
          </div>

          <div style={styles.statDivider} />

          <div style={styles.statBox}>
            <span style={styles.statLabel}>Words</span>
            <span style={styles.statNumber}>{wordCount}</span>
          </div>

          <div style={styles.statDivider} />

          <div style={styles.statBox}>
            <span style={styles.statLabel}>Remaining</span>
            <span style={{
              ...styles.statNumber,
              color: remaining < 0 ? "#dc2626" : isWarn ? "#d97706" : "#1e293b",
            }}>
              {remaining}
            </span>
          </div>

          <div style={styles.statDivider} />

          <div style={styles.statBox}>
            <span style={styles.statLabel}>Limit</span>
            <span style={styles.statNumber}>{MAX_LIMIT}</span>
          </div>
        </div>

        {/* ✅ Conditional Rendering - Warning Message */}
        {isWarn && (
          <div style={styles.warnMsg}>
            ⚠️ Approaching limit — only {remaining} characters left!
          </div>
        )}

        {/* ✅ Conditional Rendering - Error Message */}
        {isOver && (
          <div style={styles.errorMsg}>
            ❌ Character limit exceeded by {Math.abs(remaining)} character{Math.abs(remaining) !== 1 ? "s" : ""}!
          </div>
        )}

        {/* ✅ Buttons */}
        <div style={styles.btnRow}>

          {/* Save Draft Button - disabled if over limit or empty */}
          <button
            style={{
              ...styles.btnPrimary,
              opacity: isOver || charCount === 0 ? 0.4 : 1,
              cursor: isOver || charCount === 0 ? "not-allowed" : "pointer",
            }}
            onClick={handleSave}
            disabled={isOver || charCount === 0}
          >
            Save Draft
          </button>

          {/* Clear Button */}
          <button style={styles.btnGhost} onClick={handleClear}>
            Clear
          </button>

          {/* ✅ Conditional Rendering - Saved Badge */}
          {savedBadge && (
            <span style={styles.savedBadge}>✓ Saved!</span>
          )}
        </div>

      </div>
    </div>
  );
}

// ✅ All styles as JS object (no external CSS needed for component)
const styles = {
  root: {
    minHeight: "100vh",
    background: "#f0f4f8",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    padding: "2rem 1rem",
  },
  card: {
    background: "#ffffff",
    borderRadius: "16px",
    padding: "2.5rem 2rem",
    width: "100%",
    maxWidth: "520px",
    boxShadow: "0 4px 24px rgba(0,0,0,0.08)",
  },
  title: {
    fontSize: "1.75rem",
    fontWeight: "700",
    color: "#0f172a",
    marginBottom: "0.4rem",
    textAlign: "center",
  },
  subtitle: {
    fontSize: "0.85rem",
    color: "#94a3b8",
    textAlign: "center",
    marginBottom: "1.5rem",
  },
  textarea: {
    width: "100%",
    minHeight: "160px",
    resize: "vertical",
    border: "2px solid #cbd5e1",
    borderRadius: "10px",
    padding: "1rem",
    fontSize: "0.95rem",
    color: "#1e293b",
    lineHeight: "1.6",
    outline: "none",
    fontFamily: "inherit",
    transition: "border-color 0.2s, box-shadow 0.2s",
    marginBottom: "0.75rem",
    display: "block",
    boxSizing: "border-box",
  },
  progressTrack: {
    width: "100%",
    height: "6px",
    background: "#e2e8f0",
    borderRadius: "999px",
    marginBottom: "1.25rem",
    overflow: "hidden",
  },
  progressBar: {
    height: "100%",
    borderRadius: "999px",
    transition: "width 0.2s ease, background 0.3s",
  },
  statsRow: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    background: "#f8fafc",
    borderRadius: "10px",
    padding: "1rem",
    marginBottom: "1rem",
    flexWrap: "wrap",
    gap: "0.5rem",
  },
  statBox: {
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    gap: "0.2rem",
    flex: 1,
  },
  statLabel: {
    fontSize: "0.65rem",
    fontWeight: "600",
    letterSpacing: "0.08em",
    textTransform: "uppercase",
    color: "#94a3b8",
  },
  statNumber: {
    fontSize: "1.4rem",
    fontWeight: "700",
    color: "#1e293b",
    transition: "color 0.2s",
  },
  statDivider: {
    width: "1px",
    height: "36px",
    background: "#e2e8f0",
  },
  warnMsg: {
    background: "#fef3c7",
    color: "#92400e",
    border: "1px solid #fcd34d",
    borderRadius: "8px",
    padding: "0.65rem 1rem",
    fontSize: "0.82rem",
    marginBottom: "1rem",
  },
  errorMsg: {
    background: "#fee2e2",
    color: "#991b1b",
    border: "1px solid #fca5a5",
    borderRadius: "8px",
    padding: "0.65rem 1rem",
    fontSize: "0.82rem",
    marginBottom: "1rem",
  },
  btnRow: {
    display: "flex",
    gap: "0.75rem",
    alignItems: "center",
    flexWrap: "wrap",
  },
  btnPrimary: {
    background: "#3b82f6",
    color: "#fff",
    border: "none",
    borderRadius: "8px",
    padding: "0.6rem 1.25rem",
    fontSize: "0.85rem",
    fontWeight: "600",
    cursor: "pointer",
    transition: "background 0.2s",
  },
  btnGhost: {
    background: "transparent",
    color: "#64748b",
    border: "1.5px solid #cbd5e1",
    borderRadius: "8px",
    padding: "0.6rem 1.25rem",
    fontSize: "0.85rem",
    fontWeight: "600",
    cursor: "pointer",
  },
  savedBadge: {
    fontSize: "0.78rem",
    color: "#16a34a",
    background: "#dcfce7",
    border: "1px solid #86efac",
    borderRadius: "6px",
    padding: "0.3rem 0.7rem",
    fontWeight: "600",
  },
};

export default CharacterCounter;