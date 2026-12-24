import type { Squad } from '../types';

export const squads: Squad[] = [
  {
    id: 'squad-garuda',
    name: 'Garuda Voyagers',
    schools: ['SMAN 3 Bandung', 'SMK Telkom Malang', 'MAN 2 Makassar'],
    targetOpportunityId: 'opp-jp-exchange',
    baseXp: 820,
    memberCount: 9,
    weeklyGrowth: 140,
  },
  {
    id: 'squad-nusantara',
    name: 'Nusantara Navigators',
    schools: ['SMAN 8 Jakarta', 'MA Al-Hikmah Surabaya'],
    targetOpportunityId: 'opp-id-camp',
    baseXp: 690,
    memberCount: 8,
    weeklyGrowth: 180,
  },
  {
    id: 'squad-kuala',
    name: 'Kuala Bridge',
    schools: ['SMA Negeri 1 Medan', 'Sekolah Menengah di Kuala Lumpur'],
    targetOpportunityId: 'opp-sg-competition',
    baseXp: 760,
    memberCount: 7,
    weeklyGrowth: 95,
  },
  {
    id: 'squad-pacific',
    name: 'Pacific Pathfinders',
    schools: ['SMA Kristen Manado', 'Darwin High School'],
    targetOpportunityId: 'opp-gb-scholarship',
    baseXp: 540,
    memberCount: 6,
    weeklyGrowth: 60,
  },
  {
    id: 'squad-rinjani',
    name: 'Rinjani Rangers',
    schools: ['SMKN 1 Mataram', 'SMAN 1 Denpasar'],
    targetOpportunityId: 'opp-id-camp',
    baseXp: 410,
    memberCount: 5,
    weeklyGrowth: 120,
  },
];
