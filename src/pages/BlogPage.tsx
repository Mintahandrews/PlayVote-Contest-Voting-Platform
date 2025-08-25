import { useState } from 'react';
import { Search, Calendar, User, ArrowRight } from 'lucide-react';

interface BlogPost {
  id: string;
  title: string;
  excerpt: string;
  category: string;
  date: string;
  author: string;
  imageUrl: string;
}

export default function BlogPage() {
  const [searchQuery, setSearchQuery] = useState('');
  
  // Sample blog posts data
  const blogPosts: BlogPost[] = [
    {
      id: '1',
      title: 'How Fan Engagement Drives Sports Success',
      excerpt: 'Learn how interactive voting and engagement can transform your sports organization and create deeper connections with fans.',
      category: 'Fan Engagement',
      date: 'June 28, 2025',
      author: 'Sarah Johnson',
      imageUrl: 'https://images.unsplash.com/photo-1556155092-490a1ba16284?ixlib=rb-1.2.1&auto=format&fit=crop&w=600&q=80',
    },
    {
      id: '2',
      title: 'The Future of Interactive Sports Experiences',
      excerpt: 'Discover how technology is changing the way fans interact with their favorite sports and athletes.',
      category: 'Technology',
      date: 'June 15, 2025',
      author: 'Michael Chen',
      imageUrl: 'https://images.unsplash.com/photo-1546519638-68e109498ffc?ixlib=rb-1.2.1&auto=format&fit=crop&w=600&q=80',
    },
    {
      id: '3',
      title: 'Building Community Through Competitive Voting',
      excerpt: 'How voting platforms are creating new communities and social connections around sports events.',
      category: 'Community',
      date: 'June 10, 2025',
      author: 'Emma Wilson',
      imageUrl: 'https://images.unsplash.com/photo-1540317580384-e5d43867caa6?ixlib=rb-1.2.1&auto=format&fit=crop&w=600&q=80',
    },
    {
      id: '4',
      title: 'Monetizing Fan Engagement: A Guide for Teams',
      excerpt: 'Strategic approaches to turning fan participation into sustainable revenue streams.',
      category: 'Business',
      date: 'May 28, 2025',
      author: 'David Rodriguez',
      imageUrl: 'https://images.unsplash.com/photo-1579952363873-27f3bade9f55?ixlib=rb-1.2.1&auto=format&fit=crop&w=600&q=80',
    },
    {
      id: '5',
      title: 'Data-Driven Fan Insights: What Voting Reveals',
      excerpt: 'How to use voting data to better understand your audience and improve engagement strategies.',
      category: 'Analytics',
      date: 'May 15, 2025',
      author: 'Aisha Patel',
      imageUrl: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?ixlib=rb-1.2.1&auto=format&fit=crop&w=600&q=80',
    },
    {
      id: '6',
      title: 'Creating Memorable Contest Experiences',
      excerpt: 'Best practices for designing contests that captivate and retain audience attention.',
      category: 'Contest Design',
      date: 'May 5, 2025',
      author: 'James Taylor',
      imageUrl: 'https://images.unsplash.com/photo-1517649763962-0c623066013b?ixlib=rb-1.2.1&auto=format&fit=crop&w=600&q=80',
    }
  ];
  
  const filteredPosts = blogPosts.filter(post => 
    post.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
    post.excerpt.toLowerCase().includes(searchQuery.toLowerCase()) ||
    post.category.toLowerCase().includes(searchQuery.toLowerCase())
  );
  
  const categories = Array.from(new Set(blogPosts.map(post => post.category)));

  return (
    <>
      <div className="bg-gradient-to-r from-blue-900 to-blue-700 text-white py-16">
        <div className="container mx-auto px-4">
          <h1 className="text-4xl font-bold mb-4">PlayVote Blog</h1>
          <p className="text-xl text-blue-100 max-w-2xl">
            Insights, updates, and stories about fan engagement, sports voting, and building interactive experiences.
          </p>
          
          <div className="mt-8 max-w-md relative">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <Search className="h-5 w-5 text-blue-300" />
            </div>
            <input
              type="text"
              className="block w-full pl-10 pr-4 py-3 border-0 rounded-lg bg-blue-800/50 placeholder-blue-300 text-white focus:ring-2 focus:ring-white focus:bg-blue-800"
              placeholder="Search articles..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
        </div>
      </div>
      
      <div className="container mx-auto px-4 py-12">
        <div className="flex flex-col md:flex-row">
          <div className="md:w-3/4 md:pr-8">
            <h2 className="text-2xl font-bold mb-6">Latest Articles</h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredPosts.map((post) => (
                <div key={post.id} className="bg-white rounded-lg shadow-md overflow-hidden transition-transform hover:translate-y-[-4px]">
                  <img src={post.imageUrl} alt={post.title} className="w-full h-48 object-cover" />
                  <div className="p-5">
                    <div className="text-xs font-semibold text-blue-600 uppercase tracking-wider mb-2">
                      {post.category}
                    </div>
                    <h3 className="text-lg font-bold mb-2 line-clamp-2">{post.title}</h3>
                    <p className="text-gray-600 text-sm mb-4 line-clamp-3">{post.excerpt}</p>
                    <div className="flex items-center text-sm text-gray-500 mb-4">
                      <Calendar className="h-4 w-4 mr-1" />
                      <span className="mr-3">{post.date}</span>
                      <User className="h-4 w-4 mr-1" />
                      <span>{post.author}</span>
                    </div>
                    <a href={`/blog/${post.id}`} className="inline-flex items-center text-blue-600 font-medium hover:text-blue-800">
                      Read more <ArrowRight className="ml-1 h-4 w-4" />
                    </a>
                  </div>
                </div>
              ))}
            </div>
            
            {filteredPosts.length === 0 && (
              <div className="text-center py-12">
                <p className="text-gray-500 text-lg">No articles found matching your search.</p>
                <button 
                  onClick={() => setSearchQuery('')}
                  className="mt-4 text-blue-600 hover:text-blue-800 font-medium"
                >
                  Clear search
                </button>
              </div>
            )}
          </div>
          
          <div className="md:w-1/4 mt-8 md:mt-0">
            <div className="bg-gray-50 rounded-lg p-6">
              <h3 className="font-bold text-lg mb-4">Categories</h3>
              <ul className="space-y-2">
                {categories.map((category) => (
                  <li key={category}>
                    <button 
                      onClick={() => setSearchQuery(category)}
                      className="text-gray-700 hover:text-blue-600 transition-colors"
                    >
                      {category}
                    </button>
                  </li>
                ))}
              </ul>
            </div>
            
            <div className="bg-blue-50 rounded-lg p-6 mt-6">
              <h3 className="font-bold text-lg mb-2">Subscribe to our newsletter</h3>
              <p className="text-sm text-gray-600 mb-4">Get the latest articles and insights delivered to your inbox.</p>
              <input
                type="email"
                placeholder="Your email address"
                className="w-full px-3 py-2 border border-gray-300 rounded-md mb-3"
              />
              <button className="w-full bg-blue-600 text-white py-2 rounded-md hover:bg-blue-700 transition-colors">
                Subscribe
              </button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
