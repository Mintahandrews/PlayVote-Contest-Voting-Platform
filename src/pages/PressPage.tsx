import { useState } from 'react';
import { Search, Calendar, ArrowRight, Download } from 'lucide-react';

interface PressRelease {
  id: string;
  title: string;
  date: string;
  summary: string;
  category: string;
  imageUrl: string;
  pdfUrl: string;
}

interface MediaMention {
  id: string;
  title: string;
  publication: string;
  date: string;
  excerpt: string;
  imageUrl: string;
  externalUrl: string;
}

export default function PressPage() {
  const [activeTab, setActiveTab] = useState<'releases' | 'mentions'>('releases');
  const [searchQuery, setSearchQuery] = useState('');
  
  // Sample press releases data
  const pressReleases: PressRelease[] = [
    {
      id: '1',
      title: 'PlayVote Raises $12M Series A to Revolutionize Fan Engagement in Sports',
      date: 'June 15, 2025',
      summary: 'Funding will accelerate product development and market expansion for the leading sports voting platform.',
      category: 'Funding',
      imageUrl: 'https://images.unsplash.com/photo-1553484771-371a605b060b?ixlib=rb-1.2.1&auto=format&fit=crop&w=1200&q=80',
      pdfUrl: '/press/playvote-series-a-funding.pdf',
    },
    {
      id: '2',
      title: 'PlayVote Partners with National Basketball Federation to Power Fan MVP Voting',
      date: 'May 28, 2025',
      summary: 'New partnership brings interactive fan voting to professional basketball games nationwide.',
      category: 'Partnership',
      imageUrl: 'https://images.unsplash.com/photo-1546519638-68e109498ffc?ixlib=rb-1.2.1&auto=format&fit=crop&w=1200&q=80',
      pdfUrl: '/press/playvote-basketball-partnership.pdf',
    },
    {
      id: '3',
      title: 'PlayVote Launches New Mobile App for Real-time Sports Voting',
      date: 'April 10, 2025',
      summary: 'New mobile application allows fans to vote on player performances and game moments in real-time.',
      category: 'Product Launch',
      imageUrl: 'https://images.unsplash.com/photo-1551650975-87deedd944c3?ixlib=rb-1.2.1&auto=format&fit=crop&w=1200&q=80',
      pdfUrl: '/press/playvote-mobile-app-launch.pdf',
    },
    {
      id: '4',
      title: 'PlayVote Expands to European Markets with Soccer Voting Platform',
      date: 'March 5, 2025',
      summary: 'Company announces international expansion to bring interactive voting experiences to European soccer fans.',
      category: 'Expansion',
      imageUrl: 'https://images.unsplash.com/photo-1517466787929-bc90951d0974?ixlib=rb-1.2.1&auto=format&fit=crop&w=1200&q=80',
      pdfUrl: '/press/playvote-european-expansion.pdf',
    },
    {
      id: '5',
      title: 'PlayVote Surpasses 5 Million Users Milestone',
      date: 'February 12, 2025',
      summary: 'Sports voting platform celebrates rapid growth as user base exceeds 5 million sports fans worldwide.',
      category: 'Growth',
      imageUrl: 'https://images.unsplash.com/photo-1531861184681-f2de7dd72da5?ixlib=rb-1.2.1&auto=format&fit=crop&w=1200&q=80',
      pdfUrl: '/press/playvote-5-million-users.pdf',
    },
  ];
  
  // Sample media mentions data
  const mediaMentions: MediaMention[] = [
    {
      id: '1',
      title: 'How PlayVote is Changing the Way Fans Interact with Sports',
      publication: 'TechCrunch',
      date: 'June 20, 2025',
      excerpt: 'The innovative platform is creating new opportunities for fan engagement and transforming the sports viewing experience.',
      imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/b/b9/TechCrunch_logo.svg/1200px-TechCrunch_logo.svg.png',
      externalUrl: 'https://techcrunch.com/playvote-fan-engagement',
    },
    {
      id: '2',
      title: 'PlayVote Named in "Top 50 Sports Tech Companies to Watch"',
      publication: 'Sports Business Journal',
      date: 'May 15, 2025',
      excerpt: 'The rapidly growing voting platform has been recognized for its innovative approach to fan participation.',
      imageUrl: 'https://pbs.twimg.com/profile_images/875392068125769732/DXr_tc-u_400x400.jpg',
      externalUrl: 'https://sportsbusinessjournal.com/top-50-sports-tech',
    },
    {
      id: '3',
      title: 'The Future of Fan Engagement: Interview with PlayVote CEO',
      publication: 'Forbes',
      date: 'April 25, 2025',
      excerpt: "PlayVote's founder discusses how interactive voting is creating deeper connections between sports teams and their fans.",
      imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/0/0c/Forbes_logo.svg/1200px-Forbes_logo.svg.png',
      externalUrl: 'https://forbes.com/playvote-ceo-interview',
    },
    {
      id: '4',
      title: 'How Data from Fan Voting is Reshaping Sports Analytics',
      publication: 'MIT Technology Review',
      date: 'March 30, 2025',
      excerpt: "PlayVote's platform is generating valuable insights that teams and leagues are using to enhance the fan experience.",
      imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/7/72/MIT_Technology_Review_logo.svg/1200px-MIT_Technology_Review_logo.svg.png',
      externalUrl: 'https://technologyreview.mit.edu/sports-analytics-fan-voting',
    },
    {
      id: '5',
      title: 'PlayVote App Sees Record Engagement During Championship Finals',
      publication: 'The Athletic',
      date: 'February 28, 2025',
      excerpt: 'The sports voting platform processed over 2 million votes during the basketball championship finals last weekend.',
      imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/0/01/The_Athletic_wordmark_logo.svg/1200px-The_Athletic_wordmark_logo.svg.png',
      externalUrl: 'https://theathletic.com/playvote-championship-engagement',
    },
  ];
  
  const filteredReleases = pressReleases.filter(release => 
    release.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
    release.summary.toLowerCase().includes(searchQuery.toLowerCase()) ||
    release.category.toLowerCase().includes(searchQuery.toLowerCase())
  );
  
  const filteredMentions = mediaMentions.filter(mention => 
    mention.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
    mention.excerpt.toLowerCase().includes(searchQuery.toLowerCase()) ||
    mention.publication.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <>
      <div className="bg-gradient-to-r from-blue-800 to-indigo-800 text-white py-16">
        <div className="container mx-auto px-4">
          <h1 className="text-4xl font-bold mb-4">Press & Media</h1>
          <p className="text-xl text-blue-100 max-w-2xl">
            Latest news, press releases, and media coverage about PlayVote and our mission to transform fan engagement in sports.
          </p>
          
          <div className="mt-8 max-w-md relative">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <Search className="h-5 w-5 text-blue-300" />
            </div>
            <input
              type="text"
              className="block w-full pl-10 pr-4 py-3 border-0 rounded-lg bg-blue-700/50 placeholder-blue-300 text-white focus:ring-2 focus:ring-white focus:bg-blue-700"
              placeholder="Search press releases and media mentions..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
        </div>
      </div>
      
      <div className="container mx-auto px-4 py-12">
        <div className="flex border-b border-gray-200 mb-8">
          <button 
            className={`pb-4 px-4 font-medium ${activeTab === 'releases' ? 'border-b-2 border-blue-600 text-blue-600' : 'text-gray-500 hover:text-gray-700'}`}
            onClick={() => setActiveTab('releases')}
          >
            Press Releases
          </button>
          <button 
            className={`pb-4 px-4 font-medium ${activeTab === 'mentions' ? 'border-b-2 border-blue-600 text-blue-600' : 'text-gray-500 hover:text-gray-700'}`}
            onClick={() => setActiveTab('mentions')}
          >
            Media Mentions
          </button>
        </div>
        
        {activeTab === 'releases' && (
          <>
            {filteredReleases.length > 0 ? (
              <div className="space-y-8">
                {filteredReleases.map((release) => (
                  <div key={release.id} className="bg-white rounded-lg shadow-md overflow-hidden transition-transform hover:translate-y-[-2px]">
                    <div className="md:flex">
                      <div className="md:w-1/3">
                        <img src={release.imageUrl} alt={release.title} className="w-full h-full object-cover" />
                      </div>
                      <div className="p-6 md:w-2/3">
                        <div className="flex items-center mb-2">
                          <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
                            {release.category}
                          </span>
                          <div className="flex items-center text-sm text-gray-500 ml-3">
                            <Calendar className="h-4 w-4 mr-1" />
                            <span>{release.date}</span>
                          </div>
                        </div>
                        
                        <h3 className="text-xl font-bold mb-3">{release.title}</h3>
                        <p className="text-gray-600 mb-4">{release.summary}</p>
                        
                        <div className="flex flex-wrap items-center">
                          <a 
                            href={`/press/releases/${release.id}`}
                            className="inline-flex items-center text-blue-600 font-medium hover:text-blue-800 mr-6"
                          >
                            Read more <ArrowRight className="ml-1 h-4 w-4" />
                          </a>
                          
                          <a 
                            href={release.pdfUrl}
                            className="inline-flex items-center text-gray-600 font-medium hover:text-gray-800"
                          >
                            <Download className="mr-1 h-4 w-4" /> Download PDF
                          </a>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-12 bg-gray-50 rounded-lg">
                <p className="text-gray-500 text-lg mb-4">No press releases found matching your search.</p>
                <button 
                  onClick={() => setSearchQuery('')}
                  className="text-blue-600 hover:text-blue-800 font-medium"
                >
                  Clear search
                </button>
              </div>
            )}
          </>
        )}
        
        {activeTab === 'mentions' && (
          <>
            {filteredMentions.length > 0 ? (
              <div className="space-y-8">
                {filteredMentions.map((mention) => (
                  <div key={mention.id} className="bg-white rounded-lg shadow-md overflow-hidden transition-transform hover:translate-y-[-2px]">
                    <div className="md:flex">
                      <div className="p-6 md:w-2/3">
                        <div className="flex items-center mb-2">
                          <span className="font-medium text-gray-800">
                            {mention.publication}
                          </span>
                          <div className="flex items-center text-sm text-gray-500 ml-3">
                            <Calendar className="h-4 w-4 mr-1" />
                            <span>{mention.date}</span>
                          </div>
                        </div>
                        
                        <h3 className="text-xl font-bold mb-3">{mention.title}</h3>
                        <p className="text-gray-600 mb-4">{mention.excerpt}</p>
                        
                        <a 
                          href={mention.externalUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center text-blue-600 font-medium hover:text-blue-800"
                        >
                          Read full article <ArrowRight className="ml-1 h-4 w-4" />
                        </a>
                      </div>
                      <div className="md:w-1/3 flex items-center justify-center p-6 bg-gray-50">
                        <img src={mention.imageUrl} alt={mention.publication} className="max-h-16" />
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-12 bg-gray-50 rounded-lg">
                <p className="text-gray-500 text-lg mb-4">No media mentions found matching your search.</p>
                <button 
                  onClick={() => setSearchQuery('')}
                  className="text-blue-600 hover:text-blue-800 font-medium"
                >
                  Clear search
                </button>
              </div>
            )}
          </>
        )}
        
        <div className="mt-16 bg-blue-50 rounded-lg p-8">
          <div className="text-center max-w-2xl mx-auto">
            <h2 className="text-2xl font-bold mb-4">Media Inquiries</h2>
            <p className="text-gray-600 mb-6">
              For press inquiries, interview requests, or additional information about PlayVote, please contact our media relations team.
            </p>
            
            <div className="bg-white p-6 rounded-lg shadow-sm">
              <h3 className="font-bold text-lg mb-2">Media Contact</h3>
              <p className="text-gray-600 mb-1">Sarah Johnson, Director of Communications</p>
              <p className="text-gray-600 mb-1">Email: press@playvote.com</p>
              <p className="text-gray-600">Phone: (555) 123-4567</p>
            </div>
            
            <div className="mt-8">
              <h3 className="font-bold text-lg mb-4">Media Resources</h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <a 
                  href="/press/brand-assets"
                  className="bg-white p-4 rounded-lg shadow-sm hover:shadow-md transition-shadow"
                >
                  <h4 className="font-semibold mb-1">Brand Assets</h4>
                  <p className="text-sm text-gray-600">Logos, icons, and brand guidelines</p>
                </a>
                <a 
                  href="/press/executive-bios"
                  className="bg-white p-4 rounded-lg shadow-sm hover:shadow-md transition-shadow"
                >
                  <h4 className="font-semibold mb-1">Executive Bios</h4>
                  <p className="text-sm text-gray-600">Leadership team profiles and photos</p>
                </a>
                <a 
                  href="/press/fact-sheet"
                  className="bg-white p-4 rounded-lg shadow-sm hover:shadow-md transition-shadow"
                >
                  <h4 className="font-semibold mb-1">Fact Sheet</h4>
                  <p className="text-sm text-gray-600">Company overview and key statistics</p>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
