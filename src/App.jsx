import axios from 'axios';
import { useState } from 'react';
import { youtube_parser } from './utils';
import Header from './components/Header';
import Footer from './components/Footer';
import './App.css';

function App() {
  const [inputUrl, setInputUrl] = useState('');
  const [urlResult, setUrlResult] = useState('');
  const [errorDisplay, setErrorDisplay] = useState('');
  const [songTitle, setSongTitle] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  async function handleSubmit(event) {
    event.preventDefault();
    const youtubeId = youtube_parser(inputUrl.trim());

    if (!youtubeId) {
      setErrorDisplay('That link doesn’t look right. Paste a valid YouTube video URL and try again.');
      setUrlResult('');
      setSongTitle('');
      return;
    }

    setIsLoading(true);
    setErrorDisplay('');
    setUrlResult('');
    setSongTitle('');

    try {
      const response = await axios({
        method: 'GET',
        url: 'https://youtube-mp36.p.rapidapi.com/dl',
        params: { id: youtubeId },
        headers: {
          'X-RapidAPI-Key': import.meta.env.VITE_RAPID_API_KEY,
          'X-RapidAPI-Host': 'youtube-mp36.p.rapidapi.com',
        },
      });

      if (response.data.link) {
        setUrlResult(response.data.link);
        setSongTitle(response.data.title || 'Your audio file');
      } else {
        setErrorDisplay('We couldn’t convert that video. Please check the link and try another.');
      }
    } catch (error) {
      console.error('Error converting video:', error);
      setErrorDisplay('Conversion failed. Please try again in a moment.');
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <div className="app">
      <Header />
      <main className="main-content" id="top">
        <div className="hero">
          <div className="eyebrow">
            <span className="eyebrow-dot" aria-hidden="true" />
            YOUR MUSIC, YOUR WAY
          </div>
          <h1>
            Good sound.
            <br />
            <span>One link away.</span>
          </h1>
          <p className="hero-copy">
            Turn a YouTube video into an MP3 you can take anywhere.
            <br className="desktop-break" /> Just paste a link to get started.
          </p>
        </div>

        <section className="converter-card" aria-labelledby="converter-title">
          <div className="card-heading">
            <div className="card-icon" aria-hidden="true">
              <svg viewBox="0 0 24 24" fill="none">
                <path d="M9 18V5l12-2v13" />
                <circle cx="6" cy="18" r="3" />
                <circle cx="18" cy="16" r="3" />
              </svg>
            </div>
            <div>
              <h2 id="converter-title">Start your conversion</h2>
              <p>Paste a link to a YouTube video below</p>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="converter-form">
            <label htmlFor="youtube-url">YouTube video link</label>
            <div className={`input-row${errorDisplay ? ' has-error' : ''}`}>
              <div className="input-wrap">
                <svg className="link-icon" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                  <path d="M10 13a5 5 0 0 0 7.07 0l3-3A5 5 0 0 0 13 2.93l-1.72 1.71" />
                  <path d="M14 11a5 5 0 0 0-7.07 0l-3 3A5 5 0 0 0 11 21.07l1.71-1.71" />
                </svg>
                <input
                  id="youtube-url"
                  name="youtube-url"
                  type="text"
                  value={inputUrl}
                  onChange={(event) => {
                    setInputUrl(event.target.value);
                    if (errorDisplay) setErrorDisplay('');
                  }}
                  placeholder="https://www.youtube.com/watch?v=..."
                  autoComplete="url"
                  aria-invalid={Boolean(errorDisplay)}
                  aria-describedby={errorDisplay ? 'form-message' : 'input-hint'}
                  disabled={isLoading}
                />
              </div>
              <button className="convert-button" type="submit" disabled={isLoading || !inputUrl.trim()}>
                {isLoading ? (
                  <>
                    <span className="spinner" aria-hidden="true" />
                    Converting
                  </>
                ) : (
                  <>
                    Convert
                    <svg viewBox="0 0 20 20" fill="none" aria-hidden="true">
                      <path d="M4 10h12m-5-5 5 5-5 5" />
                    </svg>
                  </>
                )}
              </button>
            </div>
            {errorDisplay ? (
              <p className="form-message error-message" id="form-message" role="alert">
                <svg viewBox="0 0 20 20" fill="none" aria-hidden="true">
                  <circle cx="10" cy="10" r="7.5" />
                  <path d="M10 6v4m0 3h.01" />
                </svg>
                {errorDisplay}
              </p>
            ) : (
              <p className="form-message input-hint" id="input-hint">
                Supports standard YouTube video links
              </p>
            )}
          </form>

          {isLoading && (
            <div className="status-panel loading-panel" role="status" aria-live="polite">
              <span className="status-pulse" aria-hidden="true" />
              <span>Getting your audio ready…</span>
            </div>
          )}

          {urlResult && songTitle && (
            <div className="status-panel result-panel" role="status" aria-live="polite">
              <div className="result-art" aria-hidden="true">
                <svg viewBox="0 0 24 24" fill="none">
                  <path d="M9 18V5l12-2v13" />
                  <circle cx="6" cy="18" r="3" />
                  <circle cx="18" cy="16" r="3" />
                </svg>
              </div>
              <div className="result-copy">
                <span className="result-label">Your MP3 is ready</span>
                <p title={songTitle}>{songTitle}</p>
              </div>
              <a className="download-button" href={urlResult} target="_blank" rel="noreferrer">
                <svg viewBox="0 0 20 20" fill="none" aria-hidden="true">
                  <path d="M10 3v9m0 0 3.5-3.5M10 12 6.5 8.5M4 14v2.5h12V14" />
                </svg>
                Download
              </a>
            </div>
          )}

          <div className="card-footnote">
            <svg viewBox="0 0 20 20" fill="none" aria-hidden="true">
              <path d="M10 2.5 3.5 5v4.75c0 3.7 2.77 6.88 6.5 7.75 3.73-.87 6.5-4.05 6.5-7.75V5L10 2.5Z" />
              <path d="m7.5 10 1.67 1.67L12.75 8" />
            </svg>
            Fast, simple, and free to use
          </div>
        </section>

        <div className="steps" aria-label="How it works">
          <div className="step">
            <span className="step-number">01</span>
            <span>Paste a video link</span>
          </div>
          <span className="step-divider" aria-hidden="true" />
          <div className="step">
            <span className="step-number">02</span>
            <span>We convert the audio</span>
          </div>
          <span className="step-divider" aria-hidden="true" />
          <div className="step">
            <span className="step-number">03</span>
            <span>Download your MP3</span>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}

export default App;
