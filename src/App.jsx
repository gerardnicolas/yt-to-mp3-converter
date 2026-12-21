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
  const [artistName, setArtistName] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [artworkUrl, setArtworkUrl] = useState('');

  async function handleSubmit(event) {
    event.preventDefault();
    const youtubeId = youtube_parser(inputUrl.trim());

    if (!youtubeId) {
      setErrorDisplay('That link doesn’t look right. Paste a valid YouTube video URL and try again.');
      setUrlResult('');
      setSongTitle('');
      setArtistName('');
      setArtworkUrl('');
      return;
    }

    setArtworkUrl(`https://i.ytimg.com/vi/${youtubeId}/hqdefault.jpg`);
    setIsLoading(true);
    setErrorDisplay('');
    setUrlResult('');
    setSongTitle('');
    setArtistName('');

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
        const artist = [
          response.data.artist,
          response.data.author,
          response.data.author_name,
          response.data.channel,
          response.data.channelTitle,
          response.data.uploader,
        ].find((value) => typeof value === 'string' && value.trim());
        setArtistName(artist ? artist.trim() : '');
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
    <div
      className={`app${artworkUrl ? ' app-with-artwork' : ''}`}
      style={{ '--video-artwork': artworkUrl ? `url("${artworkUrl}")` : 'none' }}
    >
      <Header />
      <main className="studio-layout" id="top">
        <aside className="info-rail" aria-label="Conversion guide">
          <p className="rail-caption">A SIMPLE LITTLE FLOW</p>
          <h2>
            From video
            <br />
            to audio.
          </h2>
          <ol className="rail-steps">
            <li>
              <span>01</span> Paste a link
            </li>
            <li>
              <span>02</span> Let it convert
            </li>
            <li>
              <span>03</span> Take it with you
            </li>
          </ol>
        </aside>

        <section className="listening-stage" aria-label="YouTube audio converter">
          <div className="stage-topline">
            <span className="eyebrow">
              <span className="eyebrow-dot" aria-hidden="true" />
              YOUR PERSONAL AUDIO STUDIO
            </span>
            <span className="stage-status">
              <span className="stage-status-dot" aria-hidden="true" />
              READY WHEN YOU ARE
            </span>
          </div>

          <div className={`cover-art${artworkUrl ? ' has-video-artwork' : ''}`}>
            {artworkUrl ? (
              <img
                className="video-artwork"
                src={artworkUrl}
                alt=""
                onError={() => setArtworkUrl('')}
              />
            ) : null}
            <div className="cover-scrim" />
            <div className="cover-copy">
              <span>{isLoading ? 'VIDEO PREVIEW' : 'YOUR VIDEO'}</span>
              <h1>
                {songTitle || (isLoading ? 'Finding your video…' : 'Your cover will appear here')}
              </h1>
              <p className="video-byline">
                {artistName ||
                  (isLoading
                    ? 'Loading video details'
                    : songTitle
                      ? 'Artist or channel not provided'
                      : 'Paste a link to get started')}
              </p>
            </div>
          </div>

          <section className="converter-card" aria-labelledby="converter-title">
            <div className="player-heading">
              <div className="player-copy">
                <span className="player-kicker">THE NEXT TRACK STARTS HERE</span>
                <h2 id="converter-title">{urlResult ? 'Your audio is ready' : 'Make it yours'}</h2>
              </div>
            </div>

            <form onSubmit={handleSubmit} className="converter-form">
              <label htmlFor="youtube-url">PASTE A YOUTUBE LINK</label>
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
                    placeholder="Drop your video link here"
                    autoComplete="url"
                    aria-invalid={Boolean(errorDisplay)}
                    aria-describedby={errorDisplay ? 'form-message' : 'input-hint'}
                    disabled={isLoading}
                  />
                </div>
                <button className="convert-button" type="submit" disabled={isLoading}>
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
                  YouTube videos, Shorts, and youtu.be links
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
                  <span className="result-label">READY TO GO</span>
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

          </section>
        </section>
      </main>
      <Footer />
    </div>
  );
}

export default App;
