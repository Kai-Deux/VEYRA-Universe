import poems from "../data/poems";
import MemoryHeading from "./MemoryHeading";
import { useState, useRef, useEffect } from "react";
import {
  playCelestialChime,
  playManuscriptClose,
} from "../assets/utils/audioEngine";
import ManuscriptParticles from "./ManuscriptParticles";
import {
  ACHIEVEMENTS,
  hasAchievement,
} from "../assets/utils/achievementEngine"

function Archive() {
  const [selectedPoem, setSelectedPoem] = useState(null);
  const [isClosing, setIsClosing] = useState(false);
  const [isSecretUnlocked] = useState(() =>
    hasAchievement(ACHIEVEMENTS.LOST_FRAGMENTS_COMPLETED)
  ); 
  const availablePoems = poems.map((poem) =>({
    ...poem,
    locked: poem.locked && !isSecretUnlocked,
  }));

  const manuscriptRef = useRef(null);
  useEffect(() => {
    if (!selectedPoem || !manuscriptRef.current) return;

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion:reduce)",
    ).matches;

    manuscriptRef.current.scrollIntoView({
      behavior: reducedMotion ? "instant" : "smooth",
      block: "start",
    });
  }, [selectedPoem]);

  function openManuscript(poem) {
    if (poem.locked || isClosing) return;

    setSelectedPoem(poem);

    playCelestialChime().catch((error) => {
      console.warn("Audio playback failed:", error);
    });
  }

  function closeManuscript() {
    if (isClosing) return;

    playManuscriptClose().catch((error) => {
      console.warn("Closing audio failed:", error);
    });

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    if (reducedMotion) {
      setSelectedPoem(null);
      setIsClosing(false);
      return;
    }

    setIsClosing(true);
  }
  return (
    <div className="archive">
      <MemoryHeading sequence="003" title="The Arcane Library" />
      <p className="archive-introduction">
        Not every story is written in code.
      </p>

      <div className="tomes-grid">
        {availablePoems.map((poem) => (
          <article key={poem.id} className={`poetry-tome ${poem.locked ? "sealed-tome" : ""}`}>
            <span className="tome-symbol">ᛟ</span>

            <span className="tome-category">{poem.category}</span>

            <h3>{poem.title}</h3>

            <p>{poem.inscription}</p>
            <button
              className="open-tome-button"
              onClick={() => openManuscript(poem)}
              disabled={isClosing || poem.locked}
            >
              {poem.locked ? "🔒 Manuscript Sealed" : "Open Manuscript"}
            </button>
          </article>
        ))}
      </div>
      {selectedPoem && (
        <section className="manuscript-reader" ref={manuscriptRef}>
          <ManuscriptParticles />
          <div className="scroll-roller scroll-roller-top" aria-hidden="true" />

          <div
            className={`scroll-reveal ${isClosing ? "closing" : ""}`}
            onAnimationEnd={(event) => {
              if (
                event.target === event.currentTarget &&
                event.animationName === "unrollScroll" &&
                !isClosing
              ) {
                manuscriptRef.current?.scrollIntoView({
                  behavior: "smooth",
                  block: "end",
                });
              }
              if (
                event.target === event.currentTarget &&
                event.animationName === "rollUpScroll" &&
                isClosing
              ) {
                setSelectedPoem(null);
                setIsClosing(false);
              }
            }}
          >
            <div className="scroll-clip">
              <div className="scroll-parchment">
                <span className="eyebrow">ANCIENT MANUSCRIPT</span>

                <h2>{selectedPoem.title}</h2>

                <p className="enchanted-ink">{selectedPoem.content}</p>

                <button className="explore-button" onClick={closeManuscript}>
                  Close Manuscript
                </button>
              </div>
            </div>
          </div>
          <div
            className="scroll-roller scroll-roller-bottom"
            aria-hidden="true"
          />
        </section>
      )}
    </div>
  );
}

export default Archive;
