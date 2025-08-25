import { useState } from 'react';
import { Search, Filter, Calendar, Users, Trophy, ChevronDown } from 'lucide-react';
import { Link } from 'react-router-dom';

interface Competition {
  id: string;
  title: string;
  category: string;
  status: 'active' | 'upcoming' | 'completed';
  startDate: string;
  endDate: string;
  participants: number;
  votes: number;
  imageUrl: string;
  organizer: {
    name: string;
    logo: string;
  };
}

export default function CompetitionsPage() {
  const [activeFilter, setActiveFilter] = useState<'all' | 'active' | 'upcoming' | 'completed'>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [categoryFilter, setCategoryFilter] = useState<string>('');
  
  // Sample competitions data
  const competitions: Competition[] = [
    {
      id: '1',
      title: 'Summer Basketball Tournament 2025',
      category: 'Basketball',
      status: 'active',
      startDate: 'Jun 15, 2025',
      endDate: 'Jul 30, 2025',
      participants: 24,
      votes: 15420,
      imageUrl: 'https://images.unsplash.com/photo-1546519638-68e109498ffc?ixlib=rb-1.2.1&auto=format&fit=crop&w=1200&q=80',
      organizer: {
        name: 'City League Association',
        logo: 'https://i.pravatar.cc/150?img=1',
      },
    },
    {
      id: '2',
      title: 'Regional Soccer Championship',
      category: 'Soccer',
      status: 'active',
      startDate: 'Jun 10, 2025',
      endDate: 'Aug 5, 2025',
      participants: 32,
      votes: 28650,
      imageUrl: 'https://images.unsplash.com/photo-1517466787929-bc90951d0974?ixlib=rb-1.2.1&auto=format&fit=crop&w=1200&q=80',
      organizer: {
        name: 'Regional Sports Council',
        logo: 'https://i.pravatar.cc/150?img=2',
      },
    },
    {
      id: '3',
      title: 'Tennis Masters Series',
      category: 'Tennis',
      status: 'upcoming',
      startDate: 'Aug 1, 2025',
      endDate: 'Aug 15, 2025',
      participants: 64,
      votes: 0,
      imageUrl: 'https://images.unsplash.com/photo-1595435934249-5df7ed86e1c0?ixlib=rb-1.2.1&auto=format&fit=crop&w=1200&q=80',
      organizer: {
        name: 'National Tennis Association',
        logo: 'https://i.pravatar.cc/150?img=3',
      },
    },
    {
      id: '4',
      title: 'High School Swimming Championship',
      category: 'Swimming',
      status: 'completed',
      startDate: 'May 5, 2025',
      endDate: 'May 20, 2025',
      participants: 120,
      votes: 34280,
      imageUrl: 'https://images.unsplash.com/photo-1530549387789-4c1017266635?ixlib=rb-1.2.1&auto=format&fit=crop&w=1200&q=80',
      organizer: {
        name: 'State Education Department',
        logo: 'https://i.pravatar.cc/150?img=4',
      },
    },
    {
      id: '5',
      title: 'Marathon City Run 2025',
      category: 'Running',
      status: 'upcoming',
      startDate: 'Sep 10, 2025',
      endDate: 'Sep 10, 2025',
      participants: 1500,
      votes: 0,
      imageUrl: 'https://images.unsplash.com/photo-1513593771513-7b58b6c4af38?ixlib=rb-1.2.1&auto=format&fit=crop&w=1200&q=80',
      organizer: {
        name: 'City Marathon Foundation',
        logo: 'https://i.pravatar.cc/150?img=5',
      },
    },
    {
      id: '6',
      title: 'College Football Tournament',
      category: 'Football',
      status: 'active',
      startDate: 'Jun 20, 2025',
      endDate: 'Nov 30, 2025',
      participants: 16,
      votes: 45780,
      imageUrl: 'https://images.unsplash.com/photo-1566577739112-5180d4bf9390?ixlib=rb-1.2.1&auto=format&fit=crop&w=1200&q=80',
      organizer: {
        name: 'National College Sports',
        logo: 'https://i.pravatar.cc/150?img=6',
      },
    },
    {
      id: '7',
      title: 'Youth Volleyball League',
      category: 'Volleyball',
      status: 'completed',
      startDate: 'Apr 5, 2025',
      endDate: 'Jun 1, 2025',
      participants: 24,
      votes: 18920,
      imageUrl: 'https://images.unsplash.com/photo-1592656094267-764a45160876?ixlib=rb-1.2.1&auto=format&fit=crop&w=1200&q=80',
      organizer: {
        name: 'Youth Sports Development',
        logo: 'https://i.pravatar.cc/150?img=7',
      },
    },
    {
      id: '8',
      title: 'Professional Golf Open',
      category: 'Golf',
      status: 'upcoming',
      startDate: 'Aug 15, 2025',
      endDate: 'Aug 22, 2025',
      participants: 120,
      votes: 0,
      imageUrl: 'https://images.unsplash.com/photo-1535131749006-b7d58e929eac?ixlib=rb-1.2.1&auto=format&fit=crop&w=1200&q=80',
      organizer: {
        name: 'Pro Golf Association',
        logo: 'https://i.pravatar.cc/150?img=8',
      },
    },
    {
      id: '9',
      title: 'Winter Ice Hockey Championship',
      category: 'Ice Hockey',
      status: 'completed',
      startDate: 'Jan 10, 2025',
      endDate: 'Mar 15, 2025',
      participants: 12,
      votes: 32450,
      imageUrl: 'https://images.unsplash.com/photo-1580748141549-71748dbe0bdc?ixlib=rb-1.2.1&auto=format&fit=crop&w=1200&q=80',
      organizer: {
        name: 'National Hockey League',
        logo: 'https://i.pravatar.cc/150?img=9',
      },
    },
  ];
  
  const filteredCompetitions = competitions.filter(comp => {
    const matchesSearch = comp.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          comp.category.toLowerCase().includes(searchQuery.toLowerCase());
    
    const matchesStatus = activeFilter === 'all' || comp.status === activeFilter;
    
    const matchesCategory = !categoryFilter || comp.category === categoryFilter;
    
    return matchesSearch && matchesStatus && matchesCategory;
  });
  
  const categories = Array.from(new Set(competitions.map(comp => comp.category)));

  return (
    <>
      <div className="bg-gradient-to-r from-blue-600 to-blue-800 text-white py-16">
        <div className="container mx-auto px-4">
          <h1 className="text-4xl font-bold mb-4">Sports Competitions</h1>
          <p className="text-xl text-blue-100 max-w-2xl">
            Discover and participate in exciting sports competitions. Vote for your favorites and help decide the winners!
          </p>
          
          <div className="mt-8 max-w-md relative">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <Search className="h-5 w-5 text-blue-300" />
            </div>
            <input
              type="text"
              className="block w-full pl-10 pr-4 py-3 border-0 rounded-lg bg-blue-700/50 placeholder-blue-300 text-white focus:ring-2 focus:ring-white focus:bg-blue-700"
              placeholder="Search competitions..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
        </div>
      </div>
      
      <div className="container mx-auto px-4 py-12">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-8">
          <div className="flex space-x-2 mb-4 md:mb-0">
            <button 
              className={`px-4 py-2 rounded-md ${activeFilter === 'all' ? 'bg-blue-100 text-blue-800' : 'hover:bg-gray-100'}`}
              onClick={() => setActiveFilter('all')}
            >
              All
            </button>
            <button 
              className={`px-4 py-2 rounded-md ${activeFilter === 'active' ? 'bg-green-100 text-green-800' : 'hover:bg-gray-100'}`}
              onClick={() => setActiveFilter('active')}
            >
              Active
            </button>
            <button 
              className={`px-4 py-2 rounded-md ${activeFilter === 'upcoming' ? 'bg-amber-100 text-amber-800' : 'hover:bg-gray-100'}`}
              onClick={() => setActiveFilter('upcoming')}
            >
              Upcoming
            </button>
            <button 
              className={`px-4 py-2 rounded-md ${activeFilter === 'completed' ? 'bg-gray-100 text-gray-800' : 'hover:bg-gray-100'}`}
              onClick={() => setActiveFilter('completed')}
            >
              Completed
            </button>
          </div>
          
          <div className="relative">
            <div className="flex items-center border border-gray-300 rounded-md p-2">
              <Filter className="h-4 w-4 text-gray-500 mr-2" />
              <select 
                className="appearance-none bg-transparent pr-8 focus:outline-none"
                value={categoryFilter}
                onChange={(e) => setCategoryFilter(e.target.value)}
              >
                <option value="">All Categories</option>
                {categories.map(category => (
                  <option key={category} value={category}>{category}</option>
                ))}
              </select>
              <ChevronDown className="h-4 w-4 text-gray-500 absolute right-3" />
            </div>
          </div>
        </div>
        
        {filteredCompetitions.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredCompetitions.map((competition) => (
              <div key={competition.id} className="bg-white rounded-lg shadow-md overflow-hidden transition-transform hover:translate-y-[-4px]">
                <div className="relative h-48">
                  <img src={competition.imageUrl} alt={competition.title} className="w-full h-full object-cover" />
                  <div className="absolute top-0 right-0 m-3">
                    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                      competition.status === 'active' ? 'bg-green-100 text-green-800' : 
                      competition.status === 'upcoming' ? 'bg-amber-100 text-amber-800' : 
                      'bg-gray-100 text-gray-800'
                    }`}>
                      {competition.status === 'active' ? 'Active' : 
                       competition.status === 'upcoming' ? 'Upcoming' : 
                       'Completed'}
                    </span>
                  </div>
                </div>
                
                <div className="p-5">
                  <div className="flex items-center mb-3">
                    <img src={competition.organizer.logo} alt={competition.organizer.name} className="w-8 h-8 rounded-full mr-2" />
                    <span className="text-sm text-gray-600">{competition.organizer.name}</span>
                  </div>
                  
                  <h3 className="text-xl font-bold mb-2">{competition.title}</h3>
                  
                  <div className="text-xs font-semibold text-blue-600 uppercase tracking-wider mb-3">
                    {competition.category}
                  </div>
                  
                  <div className="flex items-center text-sm text-gray-500 mb-3">
                    <Calendar className="h-4 w-4 mr-1" />
                    <span>{competition.startDate} - {competition.endDate}</span>
                  </div>
                  
                  <div className="flex justify-between mb-4">
                    <div className="flex items-center text-sm text-gray-500">
                      <Users className="h-4 w-4 mr-1" />
                      <span>{competition.participants} participants</span>
                    </div>
                    {competition.status !== 'upcoming' && (
                      <div className="flex items-center text-sm text-gray-500">
                        <Trophy className="h-4 w-4 mr-1" />
                        <span>{competition.votes.toLocaleString()} votes</span>
                      </div>
                    )}
                  </div>
                  
                  <Link 
                    to={`/competitions/${competition.id}`} 
                    className="block w-full text-center bg-blue-600 hover:bg-blue-700 text-white py-2 rounded-md transition-colors"
                  >
                    {competition.status === 'active' ? 'Vote Now' : 
                     competition.status === 'upcoming' ? 'Get Notified' : 
                     'View Results'}
                  </Link>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-12 bg-gray-50 rounded-lg">
            <p className="text-gray-500 text-lg mb-4">No competitions found matching your criteria.</p>
            <button 
              onClick={() => {
                setSearchQuery('');
                setActiveFilter('all');
                setCategoryFilter('');
              }}
              className="text-blue-600 hover:text-blue-800 font-medium"
            >
              Clear all filters
            </button>
          </div>
        )}
      </div>
    </>
  );
}
