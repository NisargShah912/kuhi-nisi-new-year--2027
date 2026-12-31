
import React, { useState } from 'react';
import { createRoot } from 'react-dom/client';

import {
  Heart,
  Sparkles,
  Stars,
  MailOpen,
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Gift,
} from 'lucide-react';

import './style.css';

const pages = [
  {
    id: 'letter',
    label: 'A little letter',
    icon: MailOpen,
  },
  {
    id: 'adore',
    label: 'Things I adore',
    icon: Heart,
  },
  {
    id: 'wishes',
    label: 'My wishes for you',
    icon: Stars,
  },
  {
    id: 'final',
    label: 'One last thing',
    icon: Gift,
  },
];

function App() {
  const [started, setStarted] = useState(false);
  const [page, setPage] = useState(0);
  const [hearts, setHearts] = useState([]);
  const [fireworks, setFireworks] = useState([]);

  const launchFireworks = () => {
    const batch = Array.from({ length: 5 }, (_, i) => ({
      id: Date.now() + i,
      left: 12 + Math.random() * 76,
      top: 12 + Math.random() * 58,
      delay: i * 130,
    }));

    setFireworks(batch);

    setTimeout(() => {
      setFireworks([]);
    }, 1900);
  };

  const go = (n) => {
    const next = Math.max(0, Math.min(pages.length - 1, n));

    if (next !== page) {
      launchFireworks();
    }

    setPage(next);
  };

  const burst = () => {
    const batch = Array.from({ length: 18 }, (_, i) => ({
      id: Date.now() + i,
      left: 8 + Math.random() * 84,
      delay: Math.random() * 0.45,
    }));

    setHearts(batch);

    setTimeout(() => {
      setHearts([]);
    }, 2300);
  };

  return (
    <main className="scene">

      <div className="stars" aria-hidden="true">
        {Array.from({ length: 70 }, (_, i) => (
          <i
            key={i}
            style={{
              left: `${(i * 37) % 100}%`,
              top: `${(i * 61) % 100}%`,
              animationDelay: `${(i % 9) * 0.3}s`,
            }}
          />
        ))}
      </div>

      <div className="glow glow-one" />
      <div className="glow glow-two" />

      {hearts.map((h) => (
        <span
          className="burst-heart"
          key={h.id}
          style={{
            left: `${h.left}%`,
            animationDelay: `${h.delay}s`,
          }}
        >
          ♥
        </span>
      ))}

      {fireworks.map((f) => (
        <div
          className="firework"
          key={f.id}
          style={{
            left: `${f.left}%`,
            top: `${f.top}%`,
            animationDelay: `${f.delay}ms`,
          }}
          aria-hidden="true"
        >
          {Array.from({ length: 18 }, (_, i) => (
            <i
              key={i}
              style={{
                '--angle': `${i * 20}deg`,
              }}
            />
          ))}
        </div>
      ))}

      {!started ? (
        <section className="welcome glass">

          <div className="eyebrow">
            <Sparkles size={15} />
            A LITTLE NEW YEAR SURPRISE
            <Sparkles size={15} />
          </div>

          <div className="big-heart">♡</div>

          <p className="script">For someone special</p>

          <h1>
            Happy New Year,
            <br />
            <em>Kuhi</em>
            <span className="pink"> ✨</span>
          </h1>

          <p className="intro">
            A tiny little corner of the internet, made just for you.
          </p>

          <button
            className="primary"
            onClick={() => {
              setStarted(true);
              burst();
              launchFireworks();
            }}
          >
            Open your surprise
            <ArrowRight size={17} />
          </button>

          <div className="from">
            with love, <b>your Nisi</b>
          </div>

        </section>
      ) : (

        <section className="content-wrap">

          <header className="topbar">
            <div className="brand">
              <span>✦</span> for kuhi
            </div>

            <div className="counter">
              {page + 1} <small>/ 4</small>
            </div>
          </header>

          <article className="card glass" key={pages[page].id}>

            {page === 0 && (
              <>
                <div className="section-icon">
                  <MailOpen />
                </div>

                <p className="kicker">A LITTLE LETTER</p>

                <h2>
                  Dekh Kuhiiii, <span>❤️</span>
                </h2>

                <div className="letter">
                  <p>
                    2026 mein tere saath jo bhi bura hua, I hope tu sab
                    piche chhodkar naye saal ki khushiya cherish kare.
                    It's time for a fresh beginning and lots of beautiful
                    memories!
                  </p>

                  <p>
                    Jinhone tere saath bura kiya, ek din unhe jrur realise
                    hoga ki unhone kitna precious gem kho diya.
                  </p>

                  <p>
                    Aur yaad rakh, tu kisi bhi situation mein ho, tera ye
                    Nisi hamesha tere saath khada hai. You can always
                    count on me.
                  </p>

                  <p>
                    Tu mere liye bohot special hai, and I just want to see
                    you smiling and happy.
                  </p>
                </div>

                <p className="signoff">
                  Happy New Year, Kuhiiii!
                  <br />
                  <b>Lots of love, tera Nisi ❤️</b>
                </p>
              </>
            )}

            {page === 1 && (
              <>
                <div className="section-icon">
                  <Heart />
                </div>

                <p className="kicker">LITTLE THINGS I NOTICE</p>

                <h2>
                  Things I adore <em>about you</em>
                </h2>

                <p className="sub">
                  Okay madam, ab teri tareef! 🤭
                </p>

                <div className="adore-grid">
                  {[
                    'Teri snaps mein woh blinking eyes.',
                    'Tera zoom in–out karna.',
                    'Teri pyaari si smile aur those CAT EYESSS!',
                    'Teri gundigardi aur mujhe darane ki aadat. 😂',
                    'Aur teri voiceee! I could listen to you forever.',
                  ].map((x, i) => (
                    <div className="adore-item" key={i}>
                      <span>
                        {['👀', '📸', '✨', '😼', '🎧'][i]}
                      </span>

                      <p>{x}</p>
                    </div>
                  ))}
                </div>

                <p className="bottom-note">
                  Tujhe shayad ye sab normal lagta hoga, but mujhe teri
                  ye chhoti-chhoti things bohot adorable lagti hain.{' '}
                  <b>Never stop being you, Kuhi! ❤️</b>
                </p>
              </>
            )}

            {page === 2 && (
              <>
                <div className="section-icon">
                  <Stars />
                </div>

                <p className="kicker">A WISH FOR YOUR 2027</p>

                <h2>
                  My wishes <em>for you</em>
                </h2>

                <div className="letter">
                  <p>
                    Iss saal bas itna chahta hoon ki tu khush rahe,
                    apne dreams pure kare aur life mein boht aage
                    badhe.
                  </p>

                  <p>
                    Tujhe jo karna hai kar apne mnn ka, London ja tu, teri
                    treatment achhe se ho aur tu ekdum fit ho jaye.
                    Phir toh apni favourite cheezein aur bhi maze se
                    kha sakti hai (vo toh abhi bhi khati hi hai hehe). 😂
                  </p>

                  <p>
                    May 2027 bring you happiness, peace, good health
                    and countless reasons to smile.
                  </p>

                  <p>
                    Aur haan, har step par tera Nisi tujhe cheer karne
                    ke liye yahin hai!
                  </p>
                </div>

                <p className="signoff">
                  Have the most beautiful year, Kuhiiii! ❤️
                </p>
              </>
            )}

            {page === 3 && (
              <div className="finale">

                <div className="orbit-heart">♥</div>

                <p className="kicker">ONE LAST THING</p>

                <h2>
                  To my <em>Kuhi</em>
                </h2>

                <p className="final-line">
                  Thank you for making 2026 a little more special.
                </p>

                <p>
                  I hope 2027 brings you everything your heart wishes
                  for. Keep smiling, keep being your crazy self and
                  never forget how precious you are.
                </p>

                <h3>
                  Happy New Year,
                  <br />
                  Kuhiiii! 🥹❤️
                </h3>

                <p className="signature">
                  Always cheering for you,
                  <br />
                  <b>Your Nisi</b>
                </p>

                <button className="heart-button" onClick={burst}>
                  <Heart size={17} fill="currentColor" />
                  Send some love
                </button>

              </div>
            )}

          </article>

          <footer className="controls">

            <button
              className="secondary"
              onClick={() => go(page - 1)}
              disabled={page === 0}
            >
              <ChevronLeft size={17} />
              Back
            </button>

            <span className="dots">
              {pages.map((_, i) => (
                <button
                  key={i}
                  onClick={() => go(i)}
                  className={page === i ? 'dot current' : 'dot'}
                  aria-label={`Go to section ${i + 1}`}
                />
              ))}
            </span>

            <button
              className="primary next"
              onClick={() =>
                page === 3
                  ? (setStarted(false), setPage(0))
                  : go(page + 1)
              }
            >
              {page === 3 ? 'Replay' : 'Next'}
              <ChevronRight size={17} />
            </button>

          </footer>

          <p className="tiny-footer">
            made with a little extra love · 2027
          </p>

        </section>
      )}

    </main>
  );
}

createRoot(document.getElementById('root')).render(<App />);
