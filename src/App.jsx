
import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import {
  ArrowDown,
  CalendarDays,
  Clock3,
  MapPin,
  Heart,
  Menu,
  X,
  Volume2,
  VolumeX,
} from "lucide-react";
import { weddingData as wedding } from "./data/weddingData";

const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.75, ease: "easeOut" },
  },
};

function FloatingPetals() {
  const petals = [
    { left: "7%", delay: 0, duration: 13 },
    { left: "22%", delay: 2, duration: 16 },
    { left: "39%", delay: 4, duration: 14 },
    { left: "61%", delay: 1, duration: 17 },
    { left: "78%", delay: 3, duration: 15 },
    { left: "92%", delay: 5, duration: 18 },
  ];

  return (
    <div
      className="floating-petals"
      aria-hidden="true"
      style={{
        position: "fixed",
        inset: 0,
        overflow: "hidden",
        pointerEvents: "none",
        zIndex: 5,
      }}
    >
      {petals.map((petal, index) => (
        <motion.span
          key={index}
          style={{
            position: "absolute",
            left: petal.left,
            top: -30,
            color: "#c9a45c",
            opacity: 0.5,
            fontSize: 13,
          }}
          animate={{
            y: [0, "110vh"],
            x: [0, index % 2 ? -30 : 30, 0],
            rotate: [0, 180, 360],
          }}
          transition={{
            duration: petal.duration,
            delay: petal.delay,
            repeat: Infinity,
            ease: "linear",
          }}
        >
          ✦
        </motion.span>
      ))}
    </div>
  );
}

function SectionTitle({ eyebrow, title, subtitle }) {
  return (
    <motion.div
      className="section-title"
      variants={fadeUp}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.3 }}
    >
      <span className="eyebrow">{eyebrow}</span>
      <h2>{title}</h2>
      {subtitle && <p>{subtitle}</p>}
      <div className="title-ornament">
        <span />✦<span />
      </div>
    </motion.div>
  );
}

function WelcomeScreen({ onEnter }) {
  return (
    <motion.div
      className="welcome-screen"
      initial={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.8 }}
    >
      <div className="welcome-frame">
        <motion.div
          className="welcome-emblem"
          animate={{ rotate: [0, 15, -15, 0], scale: [1, 1.1, 1] }}
          transition={{ duration: 5, repeat: Infinity }}
        >
          ✧
        </motion.div>

        <p className="welcome-kicker">
          Together with their families
        </p>

        <motion.h1
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
        >
          {wedding.groom}
          <br />
          <i>&</i>
          <br />
          {wedding.bride}
        </motion.h1>

        <div className="welcome-rule">
          <span />✦<span />
        </div>

        <p className="welcome-date">{wedding.date}</p>

        <motion.button
          className="gold-button"
          onClick={onEnter}
          whileHover={{ scale: 1.06, y: -3 }}
          whileTap={{ scale: 0.95 }}
        >
          Open Invitation <ArrowDown size={15} />
        </motion.button>

        <p className="welcome-bottom">
          A celebration of love, tradition & forever
        </p>
      </div>

      <div className="corner corner-tl" />
      <div className="corner corner-tr" />
      <div className="corner corner-bl" />
      <div className="corner corner-br" />
    </motion.div>
  );
}

function Countdown() {
  const target = new Date(wedding.dateISO).getTime();

  const [time, setTime] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
  });

  useEffect(() => {
    const update = () => {
      const diff = Math.max(0, target - Date.now());

      setTime({
        days: Math.floor(diff / 86400000),
        hours: Math.floor((diff % 86400000) / 3600000),
        minutes: Math.floor((diff % 3600000) / 60000),
        seconds: Math.floor((diff % 60000) / 1000),
      });
    };

    update();

    const timer = setInterval(update, 1000);

    return () => clearInterval(timer);
  }, [target]);

  return (
    <div className="countdown">
      {Object.entries(time).map(([label, value]) => (
        <motion.div
          className="count-item"
          key={label}
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <strong>{String(value).padStart(2, "0")}</strong>
          <span>{label}</span>
        </motion.div>
      ))}
    </div>
  );
}

function App() {
  const [entered, setEntered] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [musicOn, setMusicOn] = useState(false);
  const [musicError, setMusicError] = useState("");

  const audioRef = useRef(null);

  const navItems = [
    "Our Story",
    "Celebrations",
    "The Venue",
    "Gallery",
  ];

  const scrollTo = (name) => {
    document
      .getElementById(name.toLowerCase().replaceAll(" ", "-"))
      ?.scrollIntoView({ behavior: "smooth" });

    setMenuOpen(false);
  };

  const startMusic = async () => {
    const audio = audioRef.current;
    if (!audio) return;

    setMusicError("");

    try {
      await audio.play();
      setMusicOn(true);
    } catch (error) {
      console.error("Wedding music playback failed:", error);
      setMusicOn(false);
      setMusicError(
        "Song play nahi hua. public folder mein wedding-song.mp3 file check karo."
      );
    }
  };

  const handleEnter = async () => {
    setEntered(true);
    await startMusic();
  };

  const toggleMusic = async () => {
    const audio = audioRef.current;

    if (!audio) return;

    setMusicError("");

    if (!audio.paused) {
      audio.pause();
      setMusicOn(false);
      return;
    }

    await startMusic();
  };

  return (
    <main>
      <audio
        ref={audioRef}
        src={`${import.meta.env.BASE_URL}wedding-song.mp3`}
        loop
        preload="auto"
        onPlay={() => {
          setMusicOn(true);
          setMusicError("");
        }}
        onPause={() => setMusicOn(false)}
        onError={() => {
          setMusicOn(false);
          setMusicError(
            "Song file nahi mili. public/wedding-song.mp3 mein MP3 file rakho."
          );
        }}
      />

      {!entered && <WelcomeScreen onEnter={handleEnter} />}

      <FloatingPetals />

      <header className="navbar">
        <a
          className="brand"
          href="#top"
          onClick={(e) => {
            e.preventDefault();
            window.scrollTo({ top: 0, behavior: "smooth" });
          }}
        >
          A <span>&</span> A
        </a>

        <nav className={menuOpen ? "nav-links open" : "nav-links"}>
          {navItems.map((item) => (
            <button
              key={item}
              onClick={() => scrollTo(item)}
            >
              {item}
            </button>
          ))}
        </nav>

        <div className="nav-actions">
          <motion.button
            className="music-toggle"
            aria-label={musicOn ? "Pause wedding music" : "Play wedding music"}
            aria-pressed={musicOn}
            onClick={toggleMusic}
            whileHover={{ scale: 1.12 }}
            whileTap={{ scale: 0.9 }}
          >
            {musicOn ? <Volume2 size={17} /> : <VolumeX size={17} />}
          </motion.button>

          <button
            className="menu-toggle"
            aria-label="Toggle menu"
            onClick={() => setMenuOpen(!menuOpen)}
          >
            {menuOpen ? <X /> : <Menu />}
          </button>
        </div>
      </header>

      {musicError && (
        <p
          role="alert"
          style={{
            position: "fixed",
            top: 76,
            right: 16,
            zIndex: 20,
            maxWidth: 320,
            padding: "10px 14px",
            borderRadius: 8,
            background: "#fff7ed",
            color: "#9a3412",
            border: "1px solid #fed7aa",
            fontSize: 13,
          }}
        >
          {musicError}
        </p>
      )}

      <section className="hero" id="top">
        <div className="hero-shade" />

        <div className="hero-content">
          <motion.span
            className="eyebrow light"
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
          >
            The beginning of forever
          </motion.span>

          <motion.h1
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 1 }}
          >
            {wedding.groom}
            <br />
            <em>&</em> {wedding.bride}
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.8 }}
          >
            Invite you to celebrate their wedding
          </motion.p>

          <motion.div
            className="hero-date"
            initial={{ opacity: 0, scale: 0.85 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.7, type: "spring" }}
          >
            <span />
            {wedding.date}
            <span />
          </motion.div>

          <motion.a
            className="scroll-cue"
            href="#our-story"
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
          >
            <span>Scroll to explore</span>
            <ArrowDown size={16} />
          </motion.a>
        </div>

        <div className="hero-side-note">
          A ROYAL CELEBRATION · 2027
        </div>
      </section>

      <section className="intro-section">
        <motion.div
          className="mandala mandala-left"
          animate={{ rotate: 360 }}
          transition={{ duration: 60, repeat: Infinity, ease: "linear" }}
        >
          ✺
        </motion.div>

        <motion.div
          className="mandala mandala-right"
          animate={{ rotate: -360 }}
          transition={{ duration: 60, repeat: Infinity, ease: "linear" }}
        >
          ✺
        </motion.div>

        <SectionTitle
          eyebrow="With the blessings of our families"
          title="Two hearts, one beautiful journey"
          subtitle="With immense joy and gratitude, we invite you to be a part of our most cherished celebration."
        />

        <motion.div
          className="family-line"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <span>The Sisodiya Family</span>
          <Heart size={18} />
          <span>The Panwar Family</span>
        </motion.div>
      </section>

      <section
        className="story-section section-pad"
        id="our-story"
      >
        <motion.div
          className="story-image"
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.9 }}
          viewport={{ once: true, amount: 0.25 }}
        >
          <motion.img
            whileHover={{ scale: 1.06 }}
            transition={{ duration: 0.6 }}
            src="/aa2.jpeg"
            alt="Aarav and Ananya wedding"
          />
          <span className="image-caption">
            A love written in the stars
          </span>
        </motion.div>

        <motion.div
          className="story-copy"
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.9, delay: 0.15 }}
          viewport={{ once: true, amount: 0.25 }}
        >
          <span className="eyebrow">A little about us</span>

          <h2>
            It was always
            <br />
            <i>meant to be.</i>
          </h2>

          <p>
            Some stories are written in the stars, and ours began
            with a simple hello. Through laughter, little moments
            and countless memories, we found a love we can't wait
            to celebrate with all of you.
          </p>

          <p>
            As we step into this beautiful new chapter, your
            presence and blessings would mean the world to us.
          </p>

          <div className="signature">
            {wedding.groom} <span>&</span> {wedding.bride}
          </div>
        </motion.div>
      </section>

      <section
        className="events-section section-pad"
        id="celebrations"
      >
        <SectionTitle
          eyebrow="Save the celebrations"
          title="Wedding festivities"
          subtitle="Three beautiful celebrations, countless unforgettable memories."
        />

        <div className="event-grid">
          {wedding.events.map((event, index) => (
            <motion.article
              className="event-card"
              key={event.name}
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.2 }}
              whileHover={{ y: -10, scale: 1.025 }}
              transition={{ duration: 0.35 }}
            >
              <div className="event-number">
                0{index + 1}
              </div>

              <div className="event-icon">
                {event.icon}
              </div>

              <h3>{event.name}</h3>
              <p>{event.description}</p>

              <div className="event-detail">
                <CalendarDays size={15} />
                {event.date}
              </div>

              <div className="event-detail">
                <Clock3 size={15} />
                {event.time}
              </div>

              <div className="event-detail">
                <MapPin size={15} />
                {event.place}
              </div>
            </motion.article>
          ))}
        </div>
      </section>

      <section className="countdown-section">
        <div className="countdown-overlay" />

        <div className="countdown-content">
          <span className="eyebrow light">
            The big day is almost here
          </span>

          <h2>
            Counting down to <i>forever</i>
          </h2>

          <Countdown />

          <p>We can't wait to celebrate with you.</p>
        </div>
      </section>

      <section
        className="venue-section section-pad"
        id="the-venue"
      >
        <motion.div
          className="venue-copy"
          initial={{ opacity: 0, x: -45 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.85 }}
          viewport={{ once: true, amount: 0.25 }}
        >
          <span className="eyebrow">
            Where the magic happens
          </span>

          <h2>
            A royal setting
            <br />
            <i>for our forever.</i>
          </h2>

          <p>
            Join us in a place as timeless as the promise we're
            making. We look forward to welcoming you for an
            evening of love, laughter and celebration.
          </p>

          <div className="venue-name">
            {wedding.venue}
          </div>

          <div className="event-detail">
            <MapPin size={16} />
            {wedding.address}
          </div>

          <a
            className="outline-button"
            href={wedding.mapUrl}
            target="_blank"
            rel="noreferrer"
          >
            Get directions
            <ArrowDown size={15} className="rotate-arrow" />
          </a>
        </motion.div>

        <motion.div
          className="venue-image"
          initial={{ opacity: 0, x: 45, scale: 0.96 }}
          whileInView={{ opacity: 1, x: 0, scale: 1 }}
          transition={{ duration: 0.85 }}
          viewport={{ once: true, amount: 0.25 }}
        >
          <img
            src="https://images.unsplash.com/photo-1606800052052-a08af7148866?auto=format&fit=crop&w=1100&q=90"
            alt="Wedding venue decoration"
          />
        </motion.div>
      </section>

      <section
        className="gallery-section section-pad"
        id="gallery"
      >
        <SectionTitle
          eyebrow="Moments to remember"
          title="A glimpse of our love"
          subtitle="A few frames from the journey that brought us here."
        />

        <div className="gallery-grid">
          {wedding.gallery.map((src, index) => (
            <motion.div
              className={`gallery-item gallery-${index + 1}`}
              key={src}
              initial={{ opacity: 0, y: 35, scale: 0.96 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              transition={{
                duration: 0.65,
                delay: index * 0.08,
              }}
              viewport={{ once: true, amount: 0.15 }}
              whileHover={{ scale: 1.045, y: -6 }}
            >
              <img
                src={src}
                alt={`Wedding memory ${index + 1}`}
                loading="lazy"
              />
            </motion.div>
          ))}
        </div>
      </section>

      <footer className="footer">
        <motion.div
          className="footer-ornament"
          animate={{ rotate: [0, 15, -15, 0] }}
          transition={{ duration: 5, repeat: Infinity }}
        >
          ✧
        </motion.div>

        <p className="eyebrow light">
          With love & gratitude
        </p>

        <h2>
          {wedding.groom} <i>&</i> {wedding.bride}
        </h2>

        <p>We can't wait to celebrate with you.</p>

        <div className="footer-date">
          {wedding.date}
        </div>

        <div className="footer-bottom">
          <span>Made with love</span>
          <Heart size={13} />
          <span>© 2027</span>
        </div>
      </footer>

      <motion.button
        className="back-top"
        whileHover={{ y: -5, scale: 1.08 }}
        whileTap={{ scale: 0.92 }}
        onClick={() =>
          window.scrollTo({
            top: 0,
            behavior: "smooth",
          })
        }
        aria-label="Back to top"
      >
        <ArrowDown size={18} />
      </motion.button>
    </main>
  );
}

export default App;
