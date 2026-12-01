import { useState } from 'react';
import './App.css';

const PASS_HOURS_THRESHOLD = 5;

/**
 * Evaluate whether a student passes or fails based on study hours.
 */
function evaluateStudyHours(rawValue) {
  const trimmed = rawValue.trim();
  if (!trimmed) {
    return { status: 'error', message: 'Please enter student study hours.' };
  }

  const hours = Number(trimmed);
  if (Number.isNaN(hours) || hours < 0 || hours > 24) {
    return {
      status: 'error',
      message: 'Please enter a valid number between 0 and 24.',
    };
  }

  const passed = hours >= PASS_HOURS_THRESHOLD;
  return {
    status: passed ? 'pass' : 'fail',
    message: passed ? 'Student Pass' : 'Student Fail',
  };
}

export default function App() {
  const [studyHours, setStudyHours] = useState('');
  const [result, setResult] = useState(null);

  const handleSubmit = (event) => {
    event.preventDefault();
    setResult(evaluateStudyHours(studyHours));
  };

  return (
    <div className="page">
      <header className="header">
        <h1 className="header-title">Student Result Checker</h1>
      </header>

      <main className="main">
        <form className="card-form" onSubmit={handleSubmit} noValidate>
          <div className="field-group">
            <label className="field-label" htmlFor="study-hours">
              Enter Student Study Hr
            </label>
            <input
              id="study-hours"
              className="field-input"
              type="text"
              inputMode="decimal"
              placeholder="e.g. 6.5"
              value={studyHours}
              onChange={(e) => setStudyHours(e.target.value)}
            />
          </div>

          <button className="submit-btn" type="submit">
            Check Result
          </button>

          {result && (
            <p className={`result-msg result-${result.status}`} role="status">
              {result.message}
            </p>
          )}
        </form>
      </main>

      <footer className="footer">
        <p className="footer-text">
          &copy; {new Date().getFullYear()} Student Result Checker
        </p>
      </footer>
    </div>
  );
}
