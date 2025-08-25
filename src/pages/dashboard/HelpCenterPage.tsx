import { useState } from 'react';
import { toast } from 'sonner';
import { BookOpen, ChevronDown, ChevronRight, HelpCircle, MessageSquare, Search } from 'lucide-react';

interface FAQItem {
  question: string;
  answer: string;
}

const faqCategories: Array<{title: string; items: FAQItem[]}> = [
  {
    title: 'Getting Started',
    items: [
      {
        question: 'How do I create my first contest?',
        answer: 'To create your first contest, navigate to the Dashboard and click on the "Create New Contest" button. Follow the step-by-step wizard to set up your contest details, add contestants, customize voting options, and publish it to your audience.'
      },
      {
        question: 'What types of contests can I create?',
        answer: 'PlayVote supports various contest types including polls, predictions, rankings, and tournaments. You can create contests for sports events, entertainment awards, community recognition, or any scenario where you want to collect votes or predictions from your audience.'
      },
      {
        question: 'How do I invite people to vote in my contest?',
        answer: 'After creating your contest, you can share it via a direct link, embed it on your website, or use our social sharing options. You can also use our email invitation tool to send personalized invitations to your audience from the contest details page.'
      }
    ]
  },
  {
    title: 'Managing Contests',
    items: [
      {
        question: 'Can I edit a contest after it\'s published?',
        answer: 'Yes, you can edit certain aspects of your contest after publishing. You can update descriptions, add new contestants (if the contest allows), and adjust end dates. However, some fundamental settings like voting method cannot be changed once voting has begun to maintain integrity.'
      },
      {
        question: 'How do I view voting results?',
        answer: 'You can view real-time voting results on the contest details page. For active contests, you\'ll see live updates as votes come in. For completed contests, you\'ll have access to comprehensive results and analytics that you can also export for further analysis.'
      },
      {
        question: 'Can I extend the duration of my contest?',
        answer: 'Yes, you can extend the end date of an active contest from the contest settings page. This is useful if you want to allow more time for voting or if you\'re waiting for more participation before concluding the contest.'
      }
    ]
  },
  {
    title: 'Voting & Participation',
    items: [
      {
        question: 'How does the voting system work?',
        answer: 'PlayVote offers several voting methods including single choice, multiple choice, ranked choice, and point allocation. Each contest uses one of these methods, and voters follow the specific instructions for that contest type. All votes are securely recorded and counted in real-time.'
      },
      {
        question: 'Can voters change their votes after submitting?',
        answer: 'By default, votes are final once submitted. However, as the contest creator, you can enable the "Allow Vote Changes" option when setting up your contest, which permits voters to modify their choices until the contest ends.'
      },
      {
        question: 'Is voting anonymous?',
        answer: 'You can choose whether voting is anonymous or identified when creating your contest. In anonymous mode, individual voting data is not displayed publicly, though aggregate results are still available to the contest creator for analytics purposes.'
      }
    ]
  },
  {
    title: 'Account & Billing',
    items: [
      {
        question: 'What subscription plans do you offer?',
        answer: 'PlayVote offers several subscription tiers including Free, Standard, and Premium plans. Each tier provides different features, contest limits, and participant capacities. You can view detailed plan comparisons on our Pricing page.'
      },
      {
        question: 'How do I upgrade or downgrade my subscription?',
        answer: 'You can change your subscription plan at any time from the Subscription Management page in your account settings. Upgrades take effect immediately, while downgrades will apply at the end of your current billing cycle.'
      },
      {
        question: 'What payment methods do you accept?',
        answer: 'We accept major credit cards (Visa, Mastercard, American Express), PayPal, and in some regions, we support local payment methods. All payments are processed securely through our payment partners.'
      }
    ]
  }
];

export default function HelpCenterPage() {
  const [searchQuery, setSearchQuery] = useState('');
  const [expandedCategory, setExpandedCategory] = useState<string | null>('Getting Started');
  const [expandedQuestions, setExpandedQuestions] = useState<Record<string, boolean>>({});
  
  const toggleCategory = (category: string) => {
    setExpandedCategory(expandedCategory === category ? null : category);
  };
  
  const toggleQuestion = (question: string) => {
    setExpandedQuestions({
      ...expandedQuestions,
      [question]: !expandedQuestions[question]
    });
  };
  
  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      toast.success(`Searching for: ${searchQuery}`);
    }
  };
  
  // Filter FAQs based on search query
  const filteredFAQs = searchQuery.trim() 
    ? faqCategories.map(category => ({
        ...category,
        items: category.items.filter(item => 
          item.question.toLowerCase().includes(searchQuery.toLowerCase()) || 
          item.answer.toLowerCase().includes(searchQuery.toLowerCase())
        )
      })).filter(category => category.items.length > 0)
    : faqCategories;
  
  return (
    <div className="space-y-6">
        <h1 className="text-2xl font-bold text-gray-900">Help Center</h1>
        
        {/* Search */}
        <div className="bg-white rounded-lg shadow p-6">
          <h2 className="text-lg font-medium mb-4">How can we help you today?</h2>
          <form onSubmit={handleSearch} className="relative">
            <input
              type="text"
              placeholder="Search for help articles, FAQs, or topics..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <Search size={18} className="text-gray-400" />
            </div>
            <button
              type="submit"
              className="absolute inset-y-0 right-0 px-4 text-sm font-medium text-white bg-blue-600 rounded-r-lg hover:bg-blue-700 focus:outline-none"
            >
              Search
            </button>
          </form>
        </div>
        
        {/* Quick links */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div 
            className="bg-white rounded-lg shadow p-6 hover:shadow-md transition-shadow cursor-pointer"
            onClick={() => toast.success('Navigating to Getting Started guide')}
          >
            <div className="flex items-start">
              <div className="p-2 bg-blue-50 rounded-lg">
                <BookOpen size={24} className="text-blue-600" />
              </div>
              <div className="ml-4">
                <h3 className="font-medium">Getting Started Guide</h3>
                <p className="text-sm text-gray-500 mt-1">Learn the basics of creating and managing contests</p>
              </div>
            </div>
          </div>
          
          <div 
            className="bg-white rounded-lg shadow p-6 hover:shadow-md transition-shadow cursor-pointer"
            onClick={() => toast.success('Opening live chat support')}
          >
            <div className="flex items-start">
              <div className="p-2 bg-green-50 rounded-lg">
                <MessageSquare size={24} className="text-green-600" />
              </div>
              <div className="ml-4">
                <h3 className="font-medium">Live Chat Support</h3>
                <p className="text-sm text-gray-500 mt-1">Chat with our support team in real-time</p>
              </div>
            </div>
          </div>
          
          <div 
            className="bg-white rounded-lg shadow p-6 hover:shadow-md transition-shadow cursor-pointer"
            onClick={() => toast.success('Opening video tutorials')}
          >
            <div className="flex items-start">
              <div className="p-2 bg-purple-50 rounded-lg">
                <HelpCircle size={24} className="text-purple-600" />
              </div>
              <div className="ml-4">
                <h3 className="font-medium">Video Tutorials</h3>
                <p className="text-sm text-gray-500 mt-1">Watch step-by-step video guides</p>
              </div>
            </div>
          </div>
        </div>
        
        {/* FAQs */}
        <div className="bg-white rounded-lg shadow overflow-hidden">
          <div className="p-6 border-b border-gray-200">
            <h2 className="text-lg font-medium">Frequently Asked Questions</h2>
          </div>
          
          <div className="divide-y divide-gray-200">
            {filteredFAQs.map((category) => (
              <div key={category.title} className="p-6">
                <button
                  onClick={() => toggleCategory(category.title)}
                  className="flex justify-between items-center w-full text-left"
                >
                  <h3 className="text-base font-medium text-gray-900">{category.title}</h3>
                  {expandedCategory === category.title ? (
                    <ChevronDown size={20} className="text-gray-500" />
                  ) : (
                    <ChevronRight size={20} className="text-gray-500" />
                  )}
                </button>
                
                {expandedCategory === category.title && (
                  <div className="mt-4 space-y-4">
                    {category.items.map((item, index) => (
                      <div key={index} className="border border-gray-200 rounded-lg overflow-hidden">
                        <button
                          onClick={() => toggleQuestion(item.question)}
                          className="flex justify-between items-center w-full p-4 text-left bg-gray-50 hover:bg-gray-100"
                        >
                          <h4 className="text-sm font-medium text-gray-900">{item.question}</h4>
                          {expandedQuestions[item.question] ? (
                            <ChevronDown size={16} className="text-gray-500" />
                          ) : (
                            <ChevronRight size={16} className="text-gray-500" />
                          )}
                        </button>
                        
                        {expandedQuestions[item.question] && (
                          <div className="p-4 bg-white">
                            <p className="text-sm text-gray-600">{item.answer}</p>
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>
          
          {/* Contact support */}
          <div className="p-6 bg-gray-50 border-t border-gray-200">
            <div className="text-center">
              <h3 className="text-sm font-medium text-gray-900">Still need help?</h3>
              <div className="mt-3 flex justify-center space-x-3">
                <button
                  onClick={() => toast.success('Support ticket created')}
                  className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
                >
                  Contact Support
                </button>
                <button
                  onClick={() => toast.success('Scheduling support call')}
                  className="inline-flex items-center px-4 py-2 border border-gray-300 shadow-sm text-sm font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
                >
                  Schedule a Call
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
  );
}
