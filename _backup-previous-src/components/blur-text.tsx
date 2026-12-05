/* React Bits BlurText, adapted for a one-time headline reveal in this application.
   MIT + Commons Clause. https://github.com/DavidHDev/react-bits/blob/main/LICENSE.md */
'use client';

import { motion, MotionConfig, type Easing, type Transition } from 'motion-reactbits/react';
import { useMemo } from 'react';

type Snapshot = Record<string, string | number>;
type Keyframes = Record<string, Array<string | number>>;

type BlurTextProps = {
  text?: string;
  delay?: number;
  className?: string;
  direction?: 'top' | 'bottom' | 'left' | 'right';
  stepDuration?: number;
  blur?: number;
  distance?: number;
};

const AXES: Record<NonNullable<BlurTextProps['direction']>, ['x' | 'y', number]> = {
  top: ['y', -1],
  bottom: ['y', 1],
  left: ['x', -1],
  right: ['x', 1]
};

const blurTo = (px: number) => `blur(${Math.max(0, px)}px)`;

const buildEffect = (direction: NonNullable<BlurTextProps['direction']>, blur: number, distance: number) => {
  const [axis, sign] = AXES[direction];
  const b = Math.max(0, blur);
  return {
    from: { filter: blurTo(b), opacity: 0, [axis]: sign * distance },
    steps: [
      { filter: blurTo(b / 2), opacity: 0.5, [axis]: (-sign * distance) / 10 },
      { filter: blurTo(0), opacity: 1, [axis]: 0 }
    ],
    fade: 'linear' as Easing,
    bounce: 0.35,
    settle: 0.5
  };
};

const buildKeyframes = (from: Snapshot, steps: Snapshot[]): Keyframes => {
  const keys = new Set<string>([...Object.keys(from), ...steps.flatMap(s => Object.keys(s))]);
  const keyframes: Keyframes = {};
  keys.forEach(k => {
    keyframes[k] = [from[k], ...steps.map(s => s[k])];
  });
  return keyframes;
};

const BlurText = ({
  text = '',
  delay = 200,
  className = '',
  direction = 'top',
  stepDuration = 0.35,
  blur = 10,
  distance = 50
}: BlurTextProps) => {
  const fx = useMemo(() => buildEffect(direction, blur, distance), [direction, blur, distance]);
  const restSnapshot = fx.steps[fx.steps.length - 1];
  const animateKeyframes = useMemo(() => buildKeyframes(fx.from, [restSnapshot]), [fx.from, restSnapshot]);
  const totalDuration = stepDuration * fx.steps.length;
  const stagger = Math.max(0, delay) / 1000;
  const words = useMemo(() => text.split(' '), [text]);

  const inTransition = (rank: number): Transition => {
    const delayed = rank * stagger;
    const transition: Record<string, unknown> = { duration: totalDuration, delay: delayed, ease: fx.fade };
    const move = { type: 'spring', visualDuration: totalDuration * fx.settle, bounce: fx.bounce, delay: delayed };
    (['x', 'y'] as const).forEach(key => {
      if (key in fx.from) transition[key] = move;
    });
    return transition as Transition;
  };

  return (
    <MotionConfig reducedMotion="user">
      <span className={`blur-text flex flex-wrap ${className}`}>
        <span className="sr-only select-none">{text}</span>
        {words.map((word, rank) => (
          <span key={rank} className="inline-flex">
            <motion.span
              aria-hidden="true"
              className="inline-block will-change-[transform,filter,opacity]"
              initial={fx.from}
              animate={animateKeyframes}
              transition={inTransition(rank)}
            >
              {rank === words.length - 1 ? word : `${word}\u00A0`}
            </motion.span>
          </span>
        ))}
      </span>
    </MotionConfig>
  );
};

export default BlurText;

