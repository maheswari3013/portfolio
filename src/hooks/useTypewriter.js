import { useEffect, useState } from 'react';

/**
 * Cycles through role phrases with a typing and erasing animation.
 */
export function useTypewriter(words, typingSpeed = 100, erasingSpeed = 50, pauseDelay = 2000) {
  const [wordIndex, setWordIndex] = useState(0);
  const [charIndex, setCharIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    if (!words.length) return undefined;

    const currentWord = words[wordIndex];
    let delay = isDeleting ? erasingSpeed : typingSpeed;

    if (!isDeleting && charIndex === currentWord.length) {
      delay = pauseDelay;
    } else if (isDeleting && charIndex === 0) {
      delay = typingSpeed + 500;
    }

    const timer = setTimeout(() => {
      if (!isDeleting && charIndex < currentWord.length) {
        setCharIndex((prev) => prev + 1);
      } else if (!isDeleting && charIndex === currentWord.length) {
        setIsDeleting(true);
      } else if (isDeleting && charIndex > 0) {
        setCharIndex((prev) => prev - 1);
      } else {
        setIsDeleting(false);
        setWordIndex((prev) => (prev + 1) % words.length);
      }
    }, delay);

    return () => clearTimeout(timer);
  }, [words, wordIndex, charIndex, isDeleting, typingSpeed, erasingSpeed, pauseDelay]);

  return words.length ? words[wordIndex].slice(0, charIndex) : '';
}
