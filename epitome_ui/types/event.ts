export interface Event {
  id: number;
  name: string;
  description: string;
  type: 'individual' | 'team';
  teamSize?: number;
  date: string;
  time: string;
  venue: string;
  prizePool: string;
  category: string;
}
