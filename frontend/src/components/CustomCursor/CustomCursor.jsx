import { useEffect, useRef } from 'react';
import styles from './CustomCursor.module.css';

const CustomCursor = () => {
  const cursorRef = useRef(null);
  const cursorDotRef = useRef(null);
  const isHoveringRef = useRef(false);
  const positionRef = useRef({ mouseX: 0, mouseY: 0, cursorX: 0, cursorY: 0 });
  const rafRef = useRef(null);

  useEffect(() => {
    const cursor = cursorRef.current;
    const cursorDot = cursorDotRef.current;

    if (!cursor || !cursorDot) return;

    // Don't show cursor on touch devices
    if ('ontouchstart' in window || navigator.maxTouchPoints > 0) {
      return;
    }

    const handleMouseMove = (e) => {
      positionRef.current.mouseX = e.clientX;
      positionRef.current.mouseY = e.clientY;
    };

    const handleElementMouseEnter = (e) => {
      const target = e.target;
      if (
        target.tagName === 'BUTTON' ||
        target.tagName === 'A' ||
        target.tagName === 'INPUT' ||
        target.tagName === 'TEXTAREA' ||
        target.tagName === 'SELECT' ||
        target.tagName === 'LABEL' ||
        target.closest('button') ||
        target.closest('a') ||
        target.closest('[role="button"]') ||
        target.closest('[data-cursor]')
      ) {
        isHoveringRef.current = true;
        cursor.classList.add(styles.hover);
      }
    };

    const handleElementMouseLeave = (e) => {
      const target = e.target;
      if (
        target.tagName === 'BUTTON' ||
        target.tagName === 'A' ||
        target.tagName === 'INPUT' ||
        target.tagName === 'TEXTAREA' ||
        target.tagName === 'SELECT' ||
        target.tagName === 'LABEL' ||
        target.closest('button') ||
        target.closest('a') ||
        target.closest('[role="button"]') ||
        target.closest('[data-cursor]')
      ) {
        isHoveringRef.current = false;
        cursor.classList.remove(styles.hover);
      }
    };

    // Smooth cursor animation
    const animateCursor = () => {
      const { mouseX, mouseY } = positionRef.current;
      const dx = mouseX - positionRef.current.cursorX;
      const dy = mouseY - positionRef.current.cursorY;
      
      // Smooth follow with easing
      positionRef.current.cursorX += dx * 0.2;
      positionRef.current.cursorY += dy * 0.2;
      
      // Update cursor ring position
      cursor.style.left = `${positionRef.current.cursorX}px`;
      cursor.style.top = `${positionRef.current.cursorY}px`;
      
      // Update dot immediately
      cursorDot.style.left = `${mouseX}px`;
      cursorDot.style.top = `${mouseY}px`;
      
      rafRef.current = requestAnimationFrame(animateCursor);
    };

    // Start animation loop
    rafRef.current = requestAnimationFrame(animateCursor);

    // Add event listeners
    document.addEventListener('mousemove', handleMouseMove);
    document.addEventListener('mouseover', handleElementMouseEnter);
    document.addEventListener('mouseout', handleElementMouseLeave);

    return () => {
      if (rafRef.current) {
        cancelAnimationFrame(rafRef.current);
      }
      document.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseover', handleElementMouseEnter);
      document.removeEventListener('mouseout', handleElementMouseLeave);
    };
  }, []);

  return (
    <>
      <div 
        ref={cursorRef}
        className={styles.cursor}
        aria-hidden="true"
      />
      <div 
        ref={cursorDotRef}
        className={styles.cursorDot}
        aria-hidden="true"
      />
    </>
  );
};

export default CustomCursor;
