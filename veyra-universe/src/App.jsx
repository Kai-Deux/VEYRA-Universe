import "./App.css";
import { useState, useEffect } from "react";
import Starfield from "./components/Starfield.jsx";
import Lab from "./components/Lab.jsx";
import destinations from "./data/destinations.js";
import SyncSymbol from "./components/SyncSymbol.jsx";
import Archive from "./components/Archive.jsx";
import {
  getMuted,
  setMuted,
  playSoundtrack,
  stopSoundtrack,
  fadeOutSoundtrack,
} from "./assets/utils/audioEngine";
import Arcade from "./components/Arcade.jsx";
import SecurityLab from "./components/SecurityLab.jsx";
import UniverseHeader from "./components/UniverseHeader.jsx";

function App() {
  const [isExploring, setIsExploring] = useState(false);
  const [isSynchronizing, setIsSynchronizing] = useState(false);
  const [syncProgress, setSyncProgress] = useState(0);
  const [selectedDestination, setSelectedDestination] = useState(null);
  const [audioMuted, setAudioMuted] = useState(getMuted);
  const [activeGameWorld, setActiveGameWorld] = useState(null);

  const activeDestination = destinations.find(
    (destination) => destination.id === selectedDestination,
  );

  function startSynchronization() {
    setIsSynchronizing(true);
    setSyncProgress(0);
  }

  function handleNavigation(destinationId) {
    setActiveGameWorld(null);

    if (destinationId === "home") {
      setSelectedDestination(null);
      setIsExploring(true);
      return;
    }

    setSelectedDestination(destinationId);
    setIsExploring(true);
  }

  function toggleAudio() {
    const nextMuted = !audioMuted;

    setMuted(nextMuted);
    setAudioMuted(nextMuted);
  }

  useEffect(() => {
    if (!isSynchronizing) return;

    let progress = 0;
    let completionTimer;

    const timer = setInterval(() => {
      progress += 5;
      setSyncProgress(progress);

      if (progress >= 100) {
        clearInterval(timer);

        completionTimer = setTimeout(() => {
          setIsSynchronizing(false);
          setIsExploring(true);
        }, 800);
      }
    }, 100);

    return () => {
      clearInterval(timer);
      clearTimeout(completionTimer);
    };
  }, [isSynchronizing]);

  useEffect(() => {
    if (activeGameWorld) {
      playSoundtrack(activeGameWorld);
    } else {
      fadeOutSoundtrack();
    }
  }, [activeGameWorld]);

  useEffect(() => {
    return () => {
      stopSoundtrack();
    };
  }, []);

  return (
    <main
      className={`universe realm-${selectedDestination || "home"} ${
        activeGameWorld ? `world-${activeGameWorld}` : ""
      }`}
    >
      <Starfield />
      {isExploring && !isSynchronizing && (
        <UniverseHeader
          activeDestination={selectedDestination || "home"}
          onNavigate={handleNavigation}
        />
      )}

      <button
        type="button"
        className="audio-toggle"
        onClick={toggleAudio}
        aria-label={audioMuted ? "Unmute sound" : "Mute sound"}
        aria-pressed={audioMuted}
      >
        {audioMuted ? "🔇" : "🔊"}
      </button>

      {isSynchronizing ? (
        <section className="hero synchronization">
          <span className="eyebrow">MEMORY SEQUENCE 001</span>
          <SyncSymbol />

          <h1>
            {syncProgress === 100
              ? "Synchronization Complete"
              : "Synchronizing..."}
          </h1>

          <span className="sync-percentage">{syncProgress}%</span>
          <div
            className="sync-track"
            role="progressbar"
            aria-label="Universe synchronization"
            aria-valuenow={syncProgress}
            aria-valuemin={0}
            aria-valuemax={100}
          >
            <div className="sync-fill" style={{ width: `${syncProgress}%` }} />
          </div>
          <p className="tagline">Accessing the VEYRA Universe</p>
        </section>
      ) : activeDestination ? (
        <section className="hero">
          {!activeGameWorld && selectedDestination !== "security" && (
            <>
              <h1>{activeDestination.name}</h1>
              <p className="tagline">{activeDestination.description}</p>
            </>
          )}

          {selectedDestination === "lab" && <Lab />}
          {selectedDestination === "archive" && <Archive />}
          {selectedDestination === "security" && <SecurityLab />}
          {selectedDestination === "arcade" && (
            <Arcade onGameChange={setActiveGameWorld} />
          )}

          <button
            className="explore-button"
            onClick={() => handleNavigation("home")}
          >
            Return to Universe
          </button>
        </section>
      ) : isExploring ? (
        <section className="hero">
          <h1>The VEYRA Universe</h1>

          <p className="tagline">Choose your destination</p>
          <div className="destinations-grid">
            {destinations.map((destination) => (
              <button
                key={destination.id}
                className="destination-card"
                onClick={() => handleNavigation(destination.id)}
              >
                <span className="destination-icon">{destination.icon}</span>
                <span className="destination-name">{destination.name}</span>
                <span className="destination-description">
                  {destination.description}
                </span>
              </button>
            ))}
          </div>
        </section>
      ) : (
        <section className="hero">
          <span className="eyebrow">WELCOME TO MY WORLD</span>

          <h1>Rohisha Ramauthar</h1>

          <p className="tagline">
            An engineer's mind. A gamer's curiosity. A poet's soul.
          </p>

          <button className="explore-button" onClick={startSynchronization}>
            Explore My Universe
          </button>
        </section>
      )}
    </main>
  );
}

export default App;
