export const DEFAULT_CRM_STAGES = [
  {
    id: 1,
    name: 'New',
    sequence: 1,
    is_won: false,
    is_lost: false,
    color: 'bg-blue-100',
    textColor: 'text-blue-800'
  },
  {
    id: 2,
    name: 'Qualified',
    sequence: 2,
    is_won: false,
    is_lost: false,
    color: 'bg-green-100',
    textColor: 'text-green-800'
  },
  {
    id: 3,
    name: 'Proposition',
    sequence: 3,
    is_won: false,
    is_lost: false,
    color: 'bg-yellow-100',
    textColor: 'text-yellow-800'
  },
  {
    id: 4,
    name: 'Won',
    sequence: 4,
    is_won: true,
    is_lost: false,
    color: 'bg-purple-100',
    textColor: 'text-purple-800'
  },
  {
    id: 5,
    name: 'Lost',
    sequence: 5,
    is_won: false,
    is_lost: true,
    color: 'bg-red-100',
    textColor: 'text-red-800'
  }
];