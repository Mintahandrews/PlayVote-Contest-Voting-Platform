import { useState } from 'react';
import { Search, ArrowRight, Filter, ChevronDown } from 'lucide-react';

interface CaseStudy {
  id: string;
  title: string;
  client: string;
  industry: string;
  summary: string;
  results: string[];
  imageUrl: string;
  logo: string;
}

export default function CaseStudiesPage() {
  const [searchQuery, setSearchQuery] = useState('');
  const [industryFilter, setIndustryFilter] = useState<string>('');
  
  // Sample case studies data
  const caseStudies: CaseStudy[] = [
    {
      id: '1',
      title: 'Increasing Fan Engagement for City Basketball League',
      client: 'City Basketball Association',
      industry: 'Basketball',
      summary: 'How we helped a local basketball league increase fan engagement by 230% through interactive voting and player spotlights.',
      results: [
        '230% increase in fan engagement',
        '185% growth in social media following',
        '45% increase in game attendance'
      ],
      imageUrl: 'https://images.unsplash.com/photo-1546519638-68e109498ffc?ixlib=rb-1.2.1&auto=format&fit=crop&w=1200&q=80',
      logo: 'https://i.pravatar.cc/150?img=1',
    },
    {
      id: '2',
      title: 'Revolutionizing College Football MVP Selection',
      client: 'National College Sports Network',
      industry: 'Football',
      summary: 'Creating a transparent, fan-driven MVP selection process that increased student participation and media coverage.',
      results: [
        '350,000+ votes collected',
        '78% of student body participated',
        '42% increase in media coverage'
      ],
      imageUrl: 'https://images.unsplash.com/photo-1566577739112-5180d4bf9390?ixlib=rb-1.2.1&auto=format&fit=crop&w=1200&q=80',
      logo: 'https://i.pravatar.cc/150?img=6',
    },
    {
      id: '3',
      title: 'Building Community Around Youth Soccer',
      client: 'Regional Youth Soccer League',
      industry: 'Soccer',
      summary: 'How our platform helped connect parents, players, and coaches through interactive voting and recognition programs.',
      results: [
        '95% parent participation rate',
        '120% increase in volunteer sign-ups',
        '32% growth in league registration'
      ],
      imageUrl: 'https://images.unsplash.com/photo-1517466787929-bc90951d0974?ixlib=rb-1.2.1&auto=format&fit=crop&w=1200&q=80',
      logo: 'https://i.pravatar.cc/150?img=2',
    },
    {
      id: '4',
      title: 'Transforming Marathon Spectator Experience',
      client: 'City Marathon Foundation',
      industry: 'Running',
      summary: 'Creating an interactive voting system that allowed spectators to support runners in real-time during the city marathon.',
      results: [
        '85,000+ votes cast during event',
        '64% of spectators participated',
        '28% increase in runner satisfaction'
      ],
      imageUrl: 'https://images.unsplash.com/photo-1513593771513-7b58b6c4af38?ixlib=rb-1.2.1&auto=format&fit=crop&w=1200&q=80',
      logo: 'https://i.pravatar.cc/150?img=5',
    },
    {
      id: '5',
      title: 'Revitalizing High School Swimming Championships',
      client: 'State Education Department',
      industry: 'Swimming',
      summary: 'How we helped increase interest and participation in state swimming championships through interactive voting and athlete spotlights.',
      results: [
        '156% increase in livestream viewers',
        '42% growth in event sponsorship',
        '38% increase in student participation'
      ],
      imageUrl: 'https://images.unsplash.com/photo-1530549387789-4c1017266635?ixlib=rb-1.2.1&auto=format&fit=crop&w=1200&q=80',
      logo: 'https://i.pravatar.cc/150?img=4',
    },
    {
      id: '6',
      title: 'Modernizing Tennis Tournament Engagement',
      client: 'National Tennis Association',
      industry: 'Tennis',
      summary: 'Implementing a voting platform that allowed fans to participate in player recognition and tournament highlights.',
      results: [
        '210,000+ votes during tournament',
        '45% increase in social media mentions',
        '32% growth in streaming subscriptions'
      ],
      imageUrl: 'https://images.unsplash.com/photo-1595435934249-5df7ed86e1c0?ixlib=rb-1.2.1&auto=format&fit=crop&w=1200&q=80',
      logo: 'https://i.pravatar.cc/150?img=3',
    },
  ];
  
  const filteredCaseStudies = caseStudies.filter(study => {
    const matchesSearch = study.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          study.client.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          study.summary.toLowerCase().includes(searchQuery.toLowerCase());
    
    const matchesIndustry = !industryFilter || study.industry === industryFilter;
    
    return matchesSearch && matchesIndustry;
  });
  
  const industries = Array.from(new Set(caseStudies.map(study => study.industry)));

  return (
    <>
      <div className="bg-gradient-to-r from-indigo-700 to-purple-700 text-white py-16">
        <div className="container mx-auto px-4">
          <h1 className="text-4xl font-bold mb-4">Case Studies</h1>
          <p className="text-xl text-indigo-100 max-w-2xl">
            Discover how organizations are using PlayVote to transform fan engagement and create interactive sports experiences.
          </p>
          
          <div className="mt-8 max-w-md relative">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <Search className="h-5 w-5 text-indigo-300" />
            </div>
            <input
              type="text"
              className="block w-full pl-10 pr-4 py-3 border-0 rounded-lg bg-indigo-800/50 placeholder-indigo-300 text-white focus:ring-2 focus:ring-white focus:bg-indigo-800"
              placeholder="Search case studies..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
        </div>
      </div>
      
      <div className="container mx-auto px-4 py-12">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-8">
          <h2 className="text-2xl font-bold mb-4 md:mb-0">Success Stories</h2>
          
          <div className="relative">
            <div className="flex items-center border border-gray-300 rounded-md p-2">
              <Filter className="h-4 w-4 text-gray-500 mr-2" />
              <select 
                className="appearance-none bg-transparent pr-8 focus:outline-none"
                value={industryFilter}
                onChange={(e) => setIndustryFilter(e.target.value)}
              >
                <option value="">All Industries</option>
                {industries.map(industry => (
                  <option key={industry} value={industry}>{industry}</option>
                ))}
              </select>
              <ChevronDown className="h-4 w-4 text-gray-500 absolute right-3" />
            </div>
          </div>
        </div>
        
        {filteredCaseStudies.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredCaseStudies.map((study) => (
              <div key={study.id} className="bg-white rounded-lg shadow-md overflow-hidden transition-transform hover:translate-y-[-4px]">
                <div className="h-48 relative">
                  <img src={study.imageUrl} alt={study.title} className="w-full h-full object-cover" />
                  <div className="absolute top-0 left-0 m-3">
                    <div className="bg-white rounded-full p-1 shadow-md">
                      <img src={study.logo} alt={study.client} className="w-8 h-8 rounded-full" />
                    </div>
                  </div>
                </div>
                
                <div className="p-5">
                  <div className="text-xs font-semibold text-indigo-600 uppercase tracking-wider mb-2">
                    {study.industry}
                  </div>
                  
                  <h3 className="text-lg font-bold mb-2 line-clamp-2">{study.title}</h3>
                  <p className="text-sm text-gray-600 mb-4">{study.client}</p>
                  
                  <p className="text-gray-600 mb-4 line-clamp-3">{study.summary}</p>
                  
                  <div className="mb-4">
                    <h4 className="text-sm font-semibold mb-2">Key Results:</h4>
                    <ul className="text-sm text-gray-600 space-y-1">
                      {study.results.map((result, index) => (
                        <li key={index} className="flex items-start">
                          <span className="text-indigo-500 mr-2">•</span>
                          <span>{result}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  
                  <a 
                    href={`/case-studies/${study.id}`}
                    className="inline-flex items-center text-indigo-600 font-medium hover:text-indigo-800"
                  >
                    Read full case study <ArrowRight className="ml-1 h-4 w-4" />
                  </a>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-12 bg-gray-50 rounded-lg">
            <p className="text-gray-500 text-lg mb-4">No case studies found matching your criteria.</p>
            <button 
              onClick={() => {
                setSearchQuery('');
                setIndustryFilter('');
              }}
              className="text-indigo-600 hover:text-indigo-800 font-medium"
            >
              Clear all filters
            </button>
          </div>
        )}
        
        <div className="mt-16 bg-indigo-50 rounded-lg p-8">
          <div className="flex flex-col md:flex-row items-center">
            <div className="md:w-2/3 md:pr-8 mb-6 md:mb-0">
              <h2 className="text-2xl font-bold mb-4">Want to be our next success story?</h2>
              <p className="text-gray-600 mb-6">
                Learn how PlayVote can help your organization increase fan engagement, create interactive experiences, and build stronger communities around your sports events.
              </p>
              <a 
                href="/contact"
                className="inline-flex items-center bg-indigo-600 text-white px-6 py-3 rounded-md hover:bg-indigo-700 transition-colors"
              >
                Schedule a Demo <ArrowRight className="ml-2 h-5 w-5" />
              </a>
            </div>
            <div className="md:w-1/3">
              <img 
                src="https://images.unsplash.com/photo-1552581234-26160f608093?ixlib=rb-1.2.1&auto=format&fit=crop&w=600&q=80" 
                alt="Team collaboration" 
                className="rounded-lg shadow-md"
              />
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
