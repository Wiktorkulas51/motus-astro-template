// Why: geometria zdjęć żyje w jednym miejscu. Szczeble liczymy od podłogi, a każda klatka ma szczebel,
// przy którym są na niej dłonie, więc znacznik i postać zawsze pokazują to samo.
export const PLATE = { width: 1536, height: 1024, firstRung: 930, rungGap: 48, soles: 0.968 };

/** Położenie szczebla od góry zdjęcia sali, w procentach. */
export const rungTop = (rung: number) => ((PLATE.firstRung - (rung - 1) * PLATE.rungGap) / PLATE.height) * 100;

export interface Move {
  /** Wysokość kadru klatki względem zdjęcia sali. */
  scale: number;
  /** Lewa krawędź kadru klatki w procentach szerokości sali. */
  left: number;
  start: number;
  goal: number;
  /** Szczebel przy dłoniach w kolejnych klatkach. */
  frames: { file: number; rung: number }[];
  /** Szczebel pokazany na początku. */
  initial: number;
}

export const moves: Record<'reach' | 'bend' | 'squat', Move> = {
  reach: {
    scale: 0.83, left: 27, start: 4, goal: 15, initial: 11,
    frames: [{ file: 1, rung: 4 }, { file: 2, rung: 5.4 }, { file: 3, rung: 7.2 }, { file: 4, rung: 9.6 }, { file: 5, rung: 11.6 }, { file: 6, rung: 14 }, { file: 7, rung: 15 }],
  },
  bend: {
    scale: 0.667, left: 33.5, start: 5, goal: 1, initial: 3,
    frames: [{ file: 1, rung: 5 }, { file: 2, rung: 4 }, { file: 3, rung: 3 }, { file: 4, rung: 2 }, { file: 5, rung: 1.4 }, { file: 6, rung: 1 }],
  },
  squat: {
    scale: 0.637, left: 30.5, start: 10, goal: 6, initial: 8,
    frames: [{ file: 2, rung: 10 }, { file: 3, rung: 8.3 }, { file: 4, rung: 7.6 }, { file: 5, rung: 7 }, { file: 6, rung: 6 }],
  },
};

export const nearestFrame = (move: Move, rung: number) =>
  move.frames.reduce((best, frame, index) => (Math.abs(frame.rung - rung) < Math.abs(move.frames[best].rung - rung) ? index : best), 0);

/** Polskie formy liczebnika: 1 szczebel, 2 do 4 szczeble, 5 i więcej szczebli. */
export const pluralKey = (count: number): 'one' | 'few' | 'many' => {
  if (count === 1) return 'one';
  const unit = count % 10;
  const teen = count % 100;
  return unit >= 2 && unit <= 4 && (teen < 12 || teen > 14) ? 'few' : 'many';
};
