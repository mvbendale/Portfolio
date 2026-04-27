/**
 * useTypingEffect.js — Custom hook for animated typing / typewriter effect.
 * Cycles through an array of strings with typing and erasing animations.
 *
 * Usage:
 *   const text = useTypingEffect(['Hello', 'World'], 100, 60, 1800);
 */
import { useState, useEffect } from 'react';

const useTypingEffect = (
  strings     = [],
  typeSpeed   = 90,    // ms per character typed
  deleteSpeed = 50,    // ms per character deleted
  pauseTime   = 2000   // ms to wait after full string is typed
) => {
  const [displayText,    setDisplayText]    = useState('');
  const [stringIndex,    setStringIndex]    = useState(0);
  const [charIndex,      setCharIndex]      = useState(0);
  const [isDeleting,     setIsDeleting]     = useState(false);
  const [isPaused,       setIsPaused]       = useState(false);

  useEffect(() => {
    if (!strings.length) return;

    const currentString = strings[stringIndex % strings.length];

    if (isPaused) {
      const pauseTimer = setTimeout(() => {
        setIsPaused(false);
        setIsDeleting(true);
      }, pauseTime);
      return () => clearTimeout(pauseTimer);
    }

    if (isDeleting) {
      if (charIndex === 0) {
        setIsDeleting(false);
        setStringIndex(i => (i + 1) % strings.length);
        return;
      }
      const deleteTimer = setTimeout(() => {
        setDisplayText(currentString.substring(0, charIndex - 1));
        setCharIndex(i => i - 1);
      }, deleteSpeed);
      return () => clearTimeout(deleteTimer);
    }

    if (charIndex < currentString.length) {
      const typeTimer = setTimeout(() => {
        setDisplayText(currentString.substring(0, charIndex + 1));
        setCharIndex(i => i + 1);
      }, typeSpeed);
      return () => clearTimeout(typeTimer);
    }

    // Full string typed → pause before deleting
    setIsPaused(true);
  }, [charIndex, isDeleting, isPaused, stringIndex, strings, typeSpeed, deleteSpeed, pauseTime]);

  return displayText;
};

export default useTypingEffect;
