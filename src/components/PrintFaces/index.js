import styles from './styles.module.css';

export function Tile({className, children, width = 180, ground}) {
  return (
    <svg className={className} viewBox={`0 0 ${width} 180`} preserveAspectRatio="none"
      aria-hidden="true" focusable="false">
      <path fill={ground} d={`M0 0H${width}V180H0Z`} />
      {children}
    </svg>
  );
}

function Eye({x, y, colour}) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <g className={styles.eye}>
        <path fill="#fff1d2" d="M-35 2Q-4-32 35-2Q1 28-35 2Z" />
        <g className={styles.pupil}>
          <ellipse rx="12.4" ry="13.8" fill={colour} />
          <circle r="3" cx="4" cy="-5" fill="#fff1d2" />
        </g>
      </g>
    </g>
  );
}

export function Speaker() {
  return (
    <Tile width={200} ground="#ff97b2">
      <path fill="#ffcc25" d="M126 0H200V35L160 61L169 31L135 49L149 21L115 30Z" />
      <path fill="#f4361e" d="M0 0H116Q136 24 141 63L173 93L144 99L150 113L144 119L154 129L145 135Q149 154 126 152L96 150L100 180H0Z" />
      <path fill="#18152a" d="M0 0H121C106 30 88 43 47 45Q79 80 37 102Q72 130 43 156L54 180H0Z" />
      <path fill="#ffbe24" d="M0 30Q46 18 42 0H13Q15 12 0 11Z" />
      <path fill="#fff1d2" d="M0 180Q44 142 58 180Z" />
      <path fill="#1535a4" d="M52 180Q84 151 121 180Z" />
      <path fill="#fa849d" d="M42 89C22 66 66 55 74 87L59 102Z" />
      <path fill="#18152a" d="M66 89Q47 64 48 90Q53 81 66 89Z" />
      <circle cx="57" cy="111" r="13" fill="#ffcd29" />
      <circle cx="57" cy="111" r="6" fill="#14152c" />
      <path fill="#ffcd29" d="M56 126L69 143L55 161L42 143Z" />
      <Eye x={110} y={65} colour="#14152c" />
      <path fill="#891422" d="M118 118L146 111L154 118L147 126Z" />
      <path className={styles.breath} fill="#fff2d6" d="M126 118L200 84V103L143 118L200 112V130L142 122L200 145V166Z" />
      <path fill="#162798" d="M170 58L187 43L190 55L173 64Z" />
    </Tile>
  );
}

export function Listener() {
  return (
    <Tile className={styles.right} width={200} ground="#ffca2a">
      <path fill="#f34622" d="M0 0H91L65 14L83 38L46 29L39 61L24 35L0 49Z" />
      <path fill="#172ca7" d="M200 0H98Q64 8 56 66L28 96L55 98L49 111L56 119L45 132L55 136Q47 153 67 155L107 152L100 180H200Z" />
      <path fill="#111736" d="M200 0H100Q126 35 175 33C141 62 151 92 174 103Q139 143 174 180H200Z" />
      <path fill="#fe92b1" d="M200 18Q163 18 150 0H174Q185 8 200 7ZM200 132Q154 153 200 174Z" />
      <path fill="#fd9fbd" d="M200 180H72Q84 159 108 170Q144 147 165 175Z" />
      <path fill="#0b1528" d="M136 100Q147 67 164 83Q176 98 136 100Z" />
      <path fill="#fe96b1" d="M49 111L83 119L51 129L44 120Z" />
      <path className={styles.breath} fill="#fff1d2" d="M75 119L0 95V109L56 120L0 117V135L56 123L0 149V168Z" />
      <Eye x={92} y={65} colour="#12162a" />
      <path fill="#fff1d2" d="M150 103L154 124L173 130L155 135L150 158L144 136L124 131L144 125Z" />
    </Tile>
  );
}

function look(event) {
  if (event.pointerType === 'touch' || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const strip = event.currentTarget;
  const {left, top, width, height} = strip.getBoundingClientRect();
  strip.style.setProperty('--look-x', `${(event.clientX - left) / width * 12 - 6}px`);
  strip.style.setProperty('--look-y', `${(event.clientY - top) / height * 4 - 2}px`);
}

// Keep the gaze local to the strip under the pointer.
export const followPointer = {
  onPointerMove: look,
  onPointerLeave({currentTarget}) {
    currentTarget.style.removeProperty('--look-x');
    currentTarget.style.removeProperty('--look-y');
  },
};
