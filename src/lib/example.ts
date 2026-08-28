import type { DB, Drill, Session } from './types';

/* Authored demonstration content.
 *
 * Every record here is flagged `example: true`, is shown as an example in the
 * interface, and can be removed in one action. These are ordinary training
 * drills written to exercise the plot at realistic density — they are NOT
 * prescriptions, and they are attributed to nobody. */

let counter = 0;
const id = (prefix: string) => `${prefix}-ex-${(counter += 1)}`;

const DRILLS: Array<Omit<Drill, 'id' | 'updatedAt'>> = [
  {
    name: 'Movement prep',
    detail: 'Raise, activate, mobilise. Build to change-of-direction at pace.',
    defaultMinutes: 10,
    load: 'low',
    tags: ['warm-up'],
    example: true,
  },
  {
    name: 'Grid handling — 4 corners',
    detail: 'Two balls in a 20m grid. Hands through the line, no dropped catch resets.',
    defaultMinutes: 10,
    load: 'low',
    tags: ['handling', 'warm-up'],
    example: true,
  },
  {
    name: 'Passing off both hands',
    detail: 'Static to moving. Cut the ball out one extra body each round.',
    defaultMinutes: 10,
    load: 'low',
    tags: ['handling', 'skills'],
    example: true,
  },
  {
    name: 'Tackle technique — footwork to contact',
    detail: 'Short approach, cheek to cheek, leg drive through. Both shoulders.',
    defaultMinutes: 15,
    load: 'moderate',
    tags: ['contact', 'defence'],
    example: true,
  },
  {
    name: 'Collision tolerance ladder',
    detail: 'Progressive contact into the bags, then live from the knees.',
    defaultMinutes: 10,
    load: 'high',
    tags: ['contact'],
    example: true,
  },
  {
    name: '2v1 and 3v2 decision grids',
    detail: 'Narrow the grid each round so the decision arrives earlier.',
    defaultMinutes: 15,
    load: 'moderate',
    tags: ['skills', 'attack'],
    example: true,
  },
  {
    name: 'Defensive line — speed and connection',
    detail: 'Line moves off one call. Hold the inside shoulder, no dog-legs.',
    defaultMinutes: 15,
    load: 'moderate',
    tags: ['defence', 'units'],
    example: true,
  },
  {
    name: 'Breakdown / ball presentation',
    detail: 'Long placement, first support square. Two-second ball or reset.',
    defaultMinutes: 15,
    load: 'high',
    tags: ['contact', 'units'],
    example: true,
  },
  {
    name: 'Exit from own end',
    detail: 'Set the first phase, clear long, chase in a connected line.',
    defaultMinutes: 15,
    load: 'moderate',
    tags: ['units', 'kicking'],
    example: true,
  },
  {
    name: 'Kick chase and retrieval',
    detail: 'Contest in the air, second man secures. Reload both directions.',
    defaultMinutes: 10,
    load: 'moderate',
    tags: ['kicking', 'skills'],
    example: true,
  },
  {
    name: 'Opposed phase play',
    detail: 'Six phases against defenders on shields. Score or turnover ends it.',
    defaultMinutes: 20,
    load: 'high',
    tags: ['team', 'attack'],
    example: true,
  },
  {
    name: 'Repeat-effort conditioning',
    detail: 'Four rounds: 40 seconds work, 20 seconds walk-back. Ball in hand.',
    defaultMinutes: 10,
    load: 'high',
    tags: ['conditioning'],
    example: true,
  },
  {
    name: 'Team run — starter plays',
    detail: 'Unopposed at three-quarter pace. Calls out loud, no walk-throughs.',
    defaultMinutes: 15,
    load: 'moderate',
    tags: ['team'],
    example: true,
  },
  {
    name: 'Cool-down and review',
    detail: 'Easy movement, then two things kept and one thing to fix.',
    defaultMinutes: 10,
    load: 'low',
    tags: ['cool-down'],
    example: true,
  },
];

function block(name: string, minutes: number, load: Drill['load'], note = '') {
  return { id: id('b'), drillId: null, name, minutes, load, note };
}

function sessions(now: number): Session[] {
  return [
    {
      id: id('s'),
      name: 'Tuesday — contact and phase play',
      date: nextWeekday(2),
      startTime: '19:00',
      budgetMinutes: 90,
      example: true,
      createdAt: now,
      updatedAt: now,
      zones: [
        {
          id: id('z'),
          name: 'Warm-up',
          blocks: [
            block('Movement prep', 10, 'low'),
            block('Grid handling — 4 corners', 10, 'low', 'Two balls once they settle'),
          ],
        },
        {
          id: id('z'),
          name: 'Skills',
          blocks: [
            block('Tackle technique — footwork to contact', 15, 'moderate'),
            block('2v1 and 3v2 decision grids', 15, 'moderate'),
          ],
        },
        {
          id: id('z'),
          name: 'Units',
          blocks: [
            block('Breakdown / ball presentation', 15, 'high', 'Two-second ball or reset'),
          ],
        },
        {
          id: id('z'),
          name: 'Team',
          blocks: [
            block('Opposed phase play', 20, 'high'),
            block('Cool-down and review', 5, 'low'),
          ],
        },
      ],
    },
    {
      id: id('s'),
      name: 'Thursday — captain’s run',
      date: nextWeekday(4),
      startTime: '19:15',
      budgetMinutes: 60,
      example: true,
      createdAt: now,
      updatedAt: now,
      zones: [
        {
          id: id('z'),
          name: 'Warm-up',
          blocks: [block('Movement prep', 10, 'low')],
        },
        {
          id: id('z'),
          name: 'Skills',
          blocks: [
            block('Passing off both hands', 10, 'low'),
            block('Kick chase and retrieval', 10, 'moderate'),
          ],
        },
        {
          id: id('z'),
          name: 'Team',
          blocks: [
            block('Team run — starter plays', 15, 'moderate', 'Calls out loud'),
            block('Exit from own end', 10, 'moderate'),
            block('Cool-down and review', 5, 'low'),
          ],
        },
      ],
    },
  ];
}

/** The next date that really falls on this weekday, so an example named
 *  "Tuesday" is dated a Tuesday. 0 = Sunday. */
function nextWeekday(weekday: number): string {
  const date = new Date();
  const ahead = (weekday - date.getDay() + 7) % 7 || 7;
  date.setDate(date.getDate() + ahead);
  const offset = date.getTimezoneOffset() * 60000;
  return new Date(date.getTime() - offset).toISOString().slice(0, 10);
}

export function exampleDB(): Pick<DB, 'sessions' | 'drills'> {
  const now = Date.now();
  counter = 0;
  return {
    sessions: sessions(now),
    drills: DRILLS.map((drill) => ({ ...drill, id: id('d'), updatedAt: now })),
  };
}
