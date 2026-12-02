import Reveal from './Reveal';
import { OrnamentPaths, Medallion } from './Ornaments';
import { wedding } from '../lib/wedding';

// Tall arch with shoulders and a pointed crown, like the reference. Drawn on a 548 x 330 grid.
const CROWN =
  'M1 330 L1 317 C1 230 40 170 140 137 C190 120 232 100 236 62 C240 34 258 16 274 2 ' +
  'C290 16 308 34 312 62 C316 100 358 120 408 137 C508 170 547 230 547 317 L547 330';

// One full-screen page: the arch fills the height of the screen.
export default function Arch({ label, children }) {
  const [a, b] = wedding.monogram;
  return (
    <Reveal as="section" className="page" aria-label={label}>
      <div className="arch">
        <svg className="crown" viewBox="0 0 548 330" aria-hidden="true">
          <defs>
            <linearGradient id="goldLine" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0" stopColor="#E6C98A" />
              <stop offset="0.5" stopColor="#B88A35" />
              <stop offset="1" stopColor="#E6C98A" />
            </linearGradient>
          </defs>
          <path className="fill" d={`${CROWN} Z`} />
          <path className="glow" d={CROWN} />
          <path className="line" d={CROWN} stroke="url(#goldLine)" />
          <g className="orn" transform="translate(224 150)">
            <OrnamentPaths />
          </g>
        </svg>
        <div className="arch-body">
          {children}
          <div className="arch-foot">
            {wedding.coupleImage ? (
              <img className="couple" src={wedding.coupleImage} alt="" />
            ) : (
              <Medallion a={a} b={b} />
            )}
          </div>
        </div>
      </div>
    </Reveal>
  );
}
