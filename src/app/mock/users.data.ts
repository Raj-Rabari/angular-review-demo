import { User } from '../users/user.model';

type Row = [name: string, role: string, team: string, joinedOn: string, bio: string];

const ROWS: Row[] = [
  ['Anna Kowalski', 'Frontend Engineer', 'Web', '2019-03-11', 'Design systems and <b>a11y</b>.'],
  ['Arjun Mehta', 'Staff Engineer', 'Platform', '2017-08-01', 'Keeps the lights on.'],
  ['Beatriz Santos', 'Product Manager', 'Growth', '2021-01-18', 'Ships small, ships often.'],
  ['Carlos Rivera', 'Backend Engineer', 'Payments', '2020-06-22', 'Idempotency enthusiast.'],
  ['Diana Petrova', 'Data Scientist', 'R&D', '2022-02-14', 'Asks for the confidence interval.'],
  ['Ethan Brooks', 'Designer', 'Web', '2023-04-03', 'Moves things by <i>one</i> pixel.'],
  ['Fatima Al-Sayed', 'Engineering Manager', 'Payments', '2018-11-05', 'Coffee first.'],
  ['Grace Liu', 'ML Engineer', 'R&D', '2021-09-27', 'Trains models and houseplants.'],
  ['Hannah Weiss', 'QA Engineer', 'Platform', '2020-10-12', 'Breaks it before you do.'],
  ['Ivan Horvat', 'Security Engineer', 'Platform', '2019-07-30', 'Please rotate your keys.'],
  ['Joanna Reed', 'Frontend Engineer', 'Growth', '2024-01-08', 'A/B tests everything.'],
  [
    'Mallory Stone',
    'Contractor',
    'Growth',
    '2025-05-19',
    'Hi there!<img src="x" width="0" height="0" onerror="alert(\'Mallory just ran code in your browser 😈\')">',
  ],
];

export const USERS: User[] = ROWS.map(([name, role, team, joinedOn, bio], index) => ({
  id: index + 1,
  name,
  role,
  team,
  joinedOn,
  bio,
}));
