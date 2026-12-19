import Link from '@docusaurus/Link';
import {Speaker, Listener, Tile, followPointer} from '@site/src/components/PrintFaces';
import styles from './mural.module.css';

function Word() {
  return (
    <span className={styles.word}>
      <Tile width={160} ground="#087248">
        <path fill="#152ea3" d="M38 0H122L79 112Z" />
        <path fill="#ffcb23" d="M0 0H55L80 85L106 0H160L93 180H65Z" />
        <path className={styles.spark} fill="#fff1d2" d="M80 5Q83 29 99 30Q84 32 80 54Q77 32 61 30Q78 29 80 5Z" />
      </Tile>
      <Tile width={170} ground="#c7172c">
        <path fill="#ff96ac" fillRule="evenodd" d="M88 -2C141 -2 171 30 171 92C171 148 140 182 83 182C27 182 -1 145 -1 88C-1 35 31 -2 88 -2ZM84 52C64 52 54 68 54 91C54 114 66 129 86 129C105 129 117 115 117 89C117 67 104 52 84 52Z" />
        <path className={styles.star} stroke="#ffd544" strokeWidth="9" d="M85 62V119M60 76L110 104M61 104L109 76" />
      </Tile>
      <Tile width={110} ground="#182ea3">
        <path fill="#fff0cc" d="M26 0H83L85 180H25Z" />
        <g className={styles.checks} fill="#799bdd">
          <path d="M0 0H26V30H0ZM0 60H25V90H0ZM0 120H25V150H0ZM84 30H110V60H84ZM84 90H110V120H84ZM85 150H110V180H85Z" />
        </g>
      </Tile>
      <Tile width={160} ground="#ff9bb8">
        <path className={styles.cross} fill="#ed321a" d="M0 0H65L81 43L100 0H160L116 89L160 180H96L78 138L60 180H0L44 89Z" />
      </Tile>
    </span>
  );
}

export default function Mural() {
  return (
    <Link to="/" className={`${styles.mural} woven-print`} aria-label="Voix home" {...followPointer}>
      <Speaker />
      <Word />
      <Listener />
    </Link>
  );
}
