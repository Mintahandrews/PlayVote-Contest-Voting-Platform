export interface Contest {
  id: string;
  title: string;
  description: string;
  thumbnail: string;
  startDate: string;
  endDate: string;
  totalVotes: number;
  contestants: Contestant[];
  contestType: 'mvp' | 'allstar'; // MVP Contest or All-Star Selection
  mediaType: 'video' | 'photo'; // Play Highlights or Action Shots
  hasDivisions: boolean;
  divisions?: Division[];
  isPaid: boolean;
  pricePerVote?: number;
  sportType: string;
  featured: boolean;
}

export interface Contestant {
  id: string;
  name: string;
  team: string;
  media: Media[];
  votes: number;
  divisionId?: string;
}

export interface Media {
  id: string;
  type: 'image' | 'video';
  url: string;
  thumbnail?: string;
}

export interface Division {
  id: string;
  name: string;
}

export const activeContests: Contest[] = [
  {
    id: 'c1',
    title: 'Slam Dunk of the Season 2025',
    description: 'Vote for the most spectacular slam dunk from the 2024-2025 basketball season.',
    thumbnail: 'https://images.unsplash.com/photo-1546519638-68e109498ffc?q=80&w=1000&auto=format&fit=crop',
    startDate: '2025-06-15T00:00:00Z',
    endDate: '2025-07-15T00:00:00Z',
    totalVotes: 12453,
    contestType: 'mvp',
    mediaType: 'video',
    hasDivisions: false,
    isPaid: false,
    sportType: 'Basketball',
    featured: true,
    contestants: [
      {
        id: 'p1',
        name: 'LeBron James',
        team: 'LA Lakers',
        votes: 4231,
        media: [
          {
            id: 'm1',
            type: 'video',
            url: 'https://example.com/videos/lebron-dunk.mp4',
            thumbnail: 'https://images.unsplash.com/photo-1546519638-68e109498ffc?q=80&w=1000&auto=format&fit=crop'
          }
        ]
      },
      {
        id: 'p2',
        name: 'Giannis Antetokounmpo',
        team: 'Milwaukee Bucks',
        votes: 3876,
        media: [
          {
            id: 'm2',
            type: 'video',
            url: 'https://example.com/videos/giannis-dunk.mp4',
            thumbnail: 'https://images.unsplash.com/photo-1608245449230-4ac19066d2d0?q=80&w=1000&auto=format&fit=crop'
          }
        ]
      },
      {
        id: 'p3',
        name: 'Stephen Curry',
        team: 'Golden State Warriors',
        votes: 2765,
        media: [
          {
            id: 'm3',
            type: 'video',
            url: 'https://example.com/videos/curry-dunk.mp4',
            thumbnail: 'https://images.unsplash.com/photo-1504450758481-7338eba7524a?q=80&w=1000&auto=format&fit=crop'
          }
        ]
      },
      {
        id: 'p4',
        name: 'Kevin Durant',
        team: 'Phoenix Suns',
        votes: 1581,
        media: [
          {
            id: 'm4',
            type: 'video',
            url: 'https://example.com/videos/durant-dunk.mp4',
            thumbnail: 'https://images.unsplash.com/photo-1519861531473-9200262188bf?q=80&w=1000&auto=format&fit=crop'
          }
        ]
      }
    ]
  },
  {
    id: 'c2',
    title: 'Goal of the Month - June 2025',
    description: 'Vote for the most impressive soccer goal scored in June 2025.',
    thumbnail: 'https://images.unsplash.com/photo-1517466787929-bc90951d0974?q=80&w=1000&auto=format&fit=crop',
    startDate: '2025-06-01T00:00:00Z',
    endDate: '2025-07-05T00:00:00Z',
    totalVotes: 8762,
    contestType: 'mvp',
    mediaType: 'video',
    hasDivisions: false,
    isPaid: true,
    pricePerVote: 0.99,
    sportType: 'Soccer',
    featured: true,
    contestants: [
      {
        id: 'p5',
        name: 'Lionel Messi',
        team: 'Inter Miami',
        votes: 3214,
        media: [
          {
            id: 'm5',
            type: 'video',
            url: 'https://example.com/videos/messi-goal.mp4',
            thumbnail: 'https://images.unsplash.com/photo-1517466787929-bc90951d0974?q=80&w=1000&auto=format&fit=crop'
          }
        ]
      },
      {
        id: 'p6',
        name: 'Cristiano Ronaldo',
        team: 'Al Nassr',
        votes: 2987,
        media: [
          {
            id: 'm6',
            type: 'video',
            url: 'https://example.com/videos/ronaldo-goal.mp4',
            thumbnail: 'https://images.unsplash.com/photo-1431324155629-1a6deb1dec8d?q=80&w=1000&auto=format&fit=crop'
          }
        ]
      },
      {
        id: 'p7',
        name: 'Erling Haaland',
        team: 'Manchester City',
        votes: 1876,
        media: [
          {
            id: 'm7',
            type: 'video',
            url: 'https://example.com/videos/haaland-goal.mp4',
            thumbnail: 'https://images.unsplash.com/photo-1574629810360-7efbbe195018?q=80&w=1000&auto=format&fit=crop'
          }
        ]
      },
      {
        id: 'p8',
        name: 'Kylian Mbappé',
        team: 'Real Madrid',
        votes: 685,
        media: [
          {
            id: 'm8',
            type: 'video',
            url: 'https://example.com/videos/mbappe-goal.mp4',
            thumbnail: 'https://images.unsplash.com/photo-1624526267942-e3dcb8bdc91e?q=80&w=1000&auto=format&fit=crop'
          }
        ]
      }
    ]
  },
  {
    id: 'c3',
    title: 'NFL Top Plays 2025',
    description: 'Vote for the most impressive plays from the 2024-2025 NFL season.',
    thumbnail: 'https://images.unsplash.com/photo-1566577739112-5180d4bf9390?q=80&w=1000&auto=format&fit=crop',
    startDate: '2025-06-10T00:00:00Z',
    endDate: '2025-07-20T00:00:00Z',
    totalVotes: 6543,
    contestType: 'allstar',
    mediaType: 'video',
    hasDivisions: true,
    divisions: [
      { id: 'd1', name: 'Offense' },
      { id: 'd2', name: 'Defense' }
    ],
    isPaid: false,
    sportType: 'Football',
    featured: false,
    contestants: [
      {
        id: 'p9',
        name: 'Patrick Mahomes',
        team: 'Kansas City Chiefs',
        votes: 2341,
        divisionId: 'd1',
        media: [
          {
            id: 'm9',
            type: 'video',
            url: 'https://example.com/videos/mahomes-play.mp4',
            thumbnail: 'https://images.unsplash.com/photo-1566577739112-5180d4bf9390?q=80&w=1000&auto=format&fit=crop'
          }
        ]
      },
      {
        id: 'p10',
        name: 'Travis Kelce',
        team: 'Kansas City Chiefs',
        votes: 1876,
        divisionId: 'd1',
        media: [
          {
            id: 'm10',
            type: 'video',
            url: 'https://example.com/videos/kelce-play.mp4',
            thumbnail: 'https://images.unsplash.com/photo-1580692475446-1a3light-8f04?q=80&w=1000&auto=format&fit=crop'
          }
        ]
      },
      {
        id: 'p11',
        name: 'Aaron Donald',
        team: 'Los Angeles Rams',
        votes: 1543,
        divisionId: 'd2',
        media: [
          {
            id: 'm11',
            type: 'video',
            url: 'https://example.com/videos/donald-play.mp4',
            thumbnail: 'https://images.unsplash.com/photo-1541534741688-6078c6bfb5c5?q=80&w=1000&auto=format&fit=crop'
          }
        ]
      },
      {
        id: 'p12',
        name: 'Myles Garrett',
        team: 'Cleveland Browns',
        votes: 783,
        divisionId: 'd2',
        media: [
          {
            id: 'm12',
            type: 'video',
            url: 'https://example.com/videos/garrett-play.mp4',
            thumbnail: 'https://images.unsplash.com/photo-1587329310686-91414b8e3cb7?q=80&w=1000&auto=format&fit=crop'
          }
        ]
      }
    ]
  },
  {
    id: 'c4',
    title: 'Baseball Home Run Derby 2025',
    description: 'Vote for the most impressive home runs of the 2025 MLB season.',
    thumbnail: 'https://images.unsplash.com/photo-1471295253337-3ceaaedca402?q=80&w=1000&auto=format&fit=crop',
    startDate: '2025-06-20T00:00:00Z',
    endDate: '2025-07-25T00:00:00Z',
    totalVotes: 4321,
    contestType: 'mvp',
    mediaType: 'video',
    hasDivisions: false,
    isPaid: true,
    pricePerVote: 0.50,
    sportType: 'Baseball',
    featured: false,
    contestants: [
      {
        id: 'p13',
        name: 'Aaron Judge',
        team: 'New York Yankees',
        votes: 1876,
        media: [
          {
            id: 'm13',
            type: 'video',
            url: 'https://example.com/videos/judge-homerun.mp4',
            thumbnail: 'https://images.unsplash.com/photo-1471295253337-3ceaaedca402?q=80&w=1000&auto=format&fit=crop'
          }
        ]
      },
      {
        id: 'p14',
        name: 'Shohei Ohtani',
        team: 'Los Angeles Dodgers',
        votes: 1543,
        media: [
          {
            id: 'm14',
            type: 'video',
            url: 'https://example.com/videos/ohtani-homerun.mp4',
            thumbnail: 'https://images.unsplash.com/photo-1508344928928-7165b67de128?q=80&w=1000&auto=format&fit=crop'
          }
        ]
      },
      {
        id: 'p15',
        name: 'Vladimir Guerrero Jr.',
        team: 'Toronto Blue Jays',
        votes: 654,
        media: [
          {
            id: 'm15',
            type: 'video',
            url: 'https://example.com/videos/guerrero-homerun.mp4',
            thumbnail: 'https://images.unsplash.com/photo-1587329310686-91414b8e3cb7?q=80&w=1000&auto=format&fit=crop'
          }
        ]
      },
      {
        id: 'p16',
        name: 'Juan Soto',
        team: 'New York Yankees',
        votes: 248,
        media: [
          {
            id: 'm16',
            type: 'video',
            url: 'https://example.com/videos/soto-homerun.mp4',
            thumbnail: 'https://images.unsplash.com/photo-1587329310686-91414b8e3cb7?q=80&w=1000&auto=format&fit=crop'
          }
        ]
      }
    ]
  },
  {
    id: 'c5',
    title: 'Tennis Shot of the Year 2025',
    description: 'Vote for the most impressive tennis shots from the 2025 season.',
    thumbnail: 'https://images.unsplash.com/photo-1595435934249-5df7ed86e1c0?q=80&w=1000&auto=format&fit=crop',
    startDate: '2025-06-05T00:00:00Z',
    endDate: '2025-07-10T00:00:00Z',
    totalVotes: 3254,
    contestType: 'mvp',
    mediaType: 'video',
    hasDivisions: true,
    divisions: [
      { id: 'd3', name: 'Men\'s Singles' },
      { id: 'd4', name: 'Women\'s Singles' }
    ],
    isPaid: false,
    sportType: 'Tennis',
    featured: false,
    contestants: [
      {
        id: 'p17',
        name: 'Novak Djokovic',
        team: 'Serbia',
        votes: 1243,
        divisionId: 'd3',
        media: [
          {
            id: 'm17',
            type: 'video',
            url: 'https://example.com/videos/djokovic-shot.mp4',
            thumbnail: 'https://images.unsplash.com/photo-1595435934249-5df7ed86e1c0?q=80&w=1000&auto=format&fit=crop'
          }
        ]
      },
      {
        id: 'p18',
        name: 'Carlos Alcaraz',
        team: 'Spain',
        votes: 987,
        divisionId: 'd3',
        media: [
          {
            id: 'm18',
            type: 'video',
            url: 'https://example.com/videos/alcaraz-shot.mp4',
            thumbnail: 'https://images.unsplash.com/photo-1595435934249-5df7ed86e1c0?q=80&w=1000&auto=format&fit=crop'
          }
        ]
      },
      {
        id: 'p19',
        name: 'Iga Świątek',
        team: 'Poland',
        votes: 765,
        divisionId: 'd4',
        media: [
          {
            id: 'm19',
            type: 'video',
            url: 'https://example.com/videos/swiatek-shot.mp4',
            thumbnail: 'https://images.unsplash.com/photo-1595435934249-5df7ed86e1c0?q=80&w=1000&auto=format&fit=crop'
          }
        ]
      },
      {
        id: 'p20',
        name: 'Coco Gauff',
        team: 'USA',
        votes: 259,
        divisionId: 'd4',
        media: [
          {
            id: 'm20',
            type: 'video',
            url: 'https://example.com/videos/gauff-shot.mp4',
            thumbnail: 'https://images.unsplash.com/photo-1595435934249-5df7ed86e1c0?q=80&w=1000&auto=format&fit=crop'
          }
        ]
      }
    ]
  }
];

export const relatedContests = (contestId: string): Contest[] => {
  const currentContest = activeContests.find(contest => contest.id === contestId);
  if (!currentContest) return [];
  
  return activeContests
    .filter(contest => 
      contest.id !== contestId && 
      (contest.sportType === currentContest.sportType || 
       contest.contestType === currentContest.contestType)
    )
    .slice(0, 3);
};
