export interface User {
  id: number;
  name: string;
  role: string;
  team: string;
  joinedOn: string;
  /** Written by the user on their profile page. May contain basic HTML. */
  bio: string;
}
