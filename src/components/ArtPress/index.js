import {useRef, useState} from 'react';
import {ArrowLeft} from '@phosphor-icons/react/dist/ssr/ArrowLeft';
import {ArrowRight} from '@phosphor-icons/react/dist/ssr/ArrowRight';
import {X} from '@phosphor-icons/react/dist/ssr/X';
import styles from './styles.module.css';

const PRINTS = [
  ['alphabet', 'Woven words', 'A woven grid of bright letters, eyes and flowers, with VOIX across the first row.'],
  ['dialogue', 'In conversation', 'Red and blue profiles exchange punctuation and a flower.'],
  ['typewriter', 'First draft', 'A red typewriter surrounded by a jumble of colorful letters.'],
  ['atlas', 'Mother tongue', 'Letters orbit a globe between the sun and the moon.'],
  ['composition', 'Building blocks', 'A hand adds a red V to a stack of alphabet blocks.'],
  ['numbers', 'By the numbers', 'A woven grid of numbers interspersed with stars, flowers and arithmetic signs.'],
  ['post', 'Letters home', 'The four letters of VOIX spill from an envelope beneath the sun and moon.'],
  ['flight', 'Off the page', 'An ivory bird takes flight from an open book.'],
  ['aviation', 'Into the blue', 'An ivory aeroplane trails three ribbons of colour across a blue sky.'],
  ['engineering', 'In gear', 'Red and blue gears meet above a black spanner on yellow cloth.'],
  ['medical', 'In good hands', 'A blue hand holds a red heart with an ivory pulse line.'],
];

const pad = (value) => String(value).padStart(2, '0');
const src = (index) => '/img/art/' + PRINTS[index][0] + '.webp';

// The seams are irregular in the woven alphabet. Map the hover targets to
// the woven blocks so a lifted tile carries its whole letter.
const columns = [0, 164, 313, 457, 605, 755, 905, 1050, 1200];
const rows = [0, 168, 327, 481, 636, 773, 900];

function LetterBlocks() {
  return (
    <span className={styles.blocks} aria-hidden="true">
      {rows.slice(1).map((bottom, y) => columns.slice(1).map((right, x) => {
        const w = right - columns[x];
        const h = bottom - rows[y];
        return (
          <span
            key={y * 8 + x}
            style={{
              left: columns[x] / 12 + '%',
              top: rows[y] / 9 + '%',
              width: w / 12 + '%',
              height: h / 9 + '%',
              backgroundSize: (120000 / w) + '% ' + (90000 / h) + '%',
              backgroundPosition: (100 * columns[x] / (1200 - w)) + '% ' +
                (100 * rows[y] / (900 - h)) + '%',
              '--tilt': (x + y) % 2 ? '5deg' : '-5deg',
            }}
          />
        );
      }))}
    </span>
  );
}

export default function ArtPress() {
  const [index, setIndex] = useState(0);
  const [previous, setPrevious] = useState(null);
  const dialog = useRef(null);
  const touch = useRef(null);
  const next = useRef(0);

  // Keep the current print in place until the requested one has decoded.
  // A second fast click supersedes a pending transition.
  async function turn(step) {
    const target = (next.current + step + PRINTS.length) % PRINTS.length;
    next.current = target;
    if (target === index) return;
    const image = new Image();
    image.src = src(target);
    try {
      await image.decode();
    } catch {
      // The visible <img> can still load on browsers without decode support.
    }
    if (target !== next.current) return;
    setPrevious(index);
    setIndex(target);
  }

  function navigate(event) {
    if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
      event.preventDefault();
      turn(event.key === 'ArrowLeft' ? -1 : 1);
    }
  }

  const swipe = {
    onTouchStart(event) {
      touch.current = event.touches.length === 1 ? event.touches[0] : null;
    },
    onTouchEnd(event) {
      if (!touch.current) return;
      const end = event.changedTouches[0];
      const dx = end.clientX - touch.current.clientX;
      const dy = end.clientY - touch.current.clientY;
      if (Math.abs(dx) > Math.max(45, Math.abs(dy) * 1.5)) {
        turn(dx < 0 ? 1 : -1);
      }
      touch.current = null;
    },
  };

  const controls = (
    <div className={styles.controls}>
      <span className={styles.label} aria-live="polite" aria-atomic="true">
        <span>Fig. {pad(index + 1)}</span> <span aria-hidden="true">—</span> {PRINTS[index][1]}
      </span>
      <button type="button" onClick={() => turn(-1)} aria-label="Previous artwork">
        <ArrowLeft size={22} aria-hidden />
      </button>
      <button type="button" onClick={() => turn(1)} aria-label="Next artwork">
        <ArrowRight size={22} aria-hidden />
      </button>
    </div>
  );

  return (
    <figure className={styles.gallery} onKeyDown={navigate} aria-label="Voix print collection">
      <button
        type="button"
        className={styles.print}
        aria-label={'Enlarge artwork: ' + PRINTS[index][2]}
        onClick={() => dialog.current.showModal()}
        {...swipe}>
        <img src={src(index)} width="1200" height="900" alt={PRINTS[index][2]} fetchPriority="high" />
        {previous !== null && (
          <span className={styles.transition} aria-hidden="true" key={index}>
            {columns.slice(1).map((_, x) => (
              <span
                key={x}
                style={{
                  backgroundImage: 'url(' + src(previous) + ')',
                  backgroundPosition: (x * 100 / 7) + '% center',
                  animationDelay: x * 35 + 'ms',
                }}
                onAnimationEnd={x === 7 ? () => setPrevious(null) : undefined}
              />
            ))}
          </span>
        )}
        {index === 0 && <LetterBlocks />}
      </button>
      <figcaption>
        {controls}
        <p className={styles.credit}>
          Inspired by Alighiero Boetti, <cite>Thinking Italian – A Tribute</cite>.
        </p>
      </figcaption>
      <dialog
        ref={dialog}
        className={styles.viewer}
        aria-label="Enlarged artwork"
        onClick={(event) => {
          if (event.target === dialog.current) dialog.current.close();
        }}>
        <div>
          <button type="button" className={styles.close} aria-label="Close artwork"
            onClick={() => dialog.current.close()}>
            <X size={21} aria-hidden />
          </button>
          <img src={src(index)} alt={PRINTS[index][2]} width="1200" height="900" {...swipe} />
          {controls}
        </div>
      </dialog>
    </figure>
  );
}
