import { useState } from 'react';
import { Search, ChevronDown, ChevronUp, ArrowRight } from 'lucide-react';

interface FAQCategory {
  id: string;
  name: string;
  faqs: FAQ[];
}

interface FAQ {
  id: string;
  question: string;
  answer: string;
}

export default function HelpCenterPage() {
  const [searchQuery, setSearchQuery] = useState('');
  const [expandedFAQ, setExpandedFAQ] = useState<string | null>(null);
  
  const toggleFAQ = (id: string) => {
    if (expandedFAQ === id) {
      setExpandedFAQ(null);
    } else {
      setExpandedFAQ(id);
    }
  };
  
  // Sample FAQ categories and questions
  const faqCategories: FAQCategory[] = [
    {
      id: 'account',
      name: 'Account & Profile',
      faqs: [
        {
          id: 'account-1',
          question: 'How do I create an account?',
          answer: 'To create an account, click on the "Sign Up" button in the top right corner of the homepage. You can register using your email address, or sign up with your Google or Facebook account for a quicker registration process. Follow the prompts to complete your profile setup.'
        },
        {
          id: 'account-2',
          question: 'How do I reset my password?',
          answer: 'If you\'ve forgotten your password, click on the "Login" button, then select "Forgot Password". Enter the email address associated with your account, and we\'ll send you instructions to reset your password. Be sure to check your spam folder if you don\'t see the email in your inbox.'
        },
        {
          id: 'account-3',
          question: 'How do I update my profile information?',
          answer: 'To update your profile, log in to your account and click on your profile picture in the top right corner. Select "Profile Settings" from the dropdown menu. From there, you can update your personal information, change your profile picture, and adjust your notification preferences.'
        },
        {
          id: 'account-4',
          question: 'Can I link my social media accounts?',
          answer: 'Yes, you can link your social media accounts to your PlayVote profile. Go to "Profile Settings" and select the "Connected Accounts" tab. From there, you can connect your Facebook, Twitter, Instagram, or other social media accounts to easily share your voting activities.'
        }
      ]
    },
    {
      id: 'voting',
      name: 'Voting & Competitions',
      faqs: [
        {
          id: 'voting-1',
          question: 'How do I vote in a competition?',
          answer: 'To vote in a competition, navigate to the competition page and browse the contestants. Each contestant will have a "Vote" button. Click on it and select the number of votes you wish to cast. If you have sufficient vote credits, your votes will be registered immediately.'
        },
        {
          id: 'voting-2',
          question: 'How many times can I vote?',
          answer: 'The number of votes you can cast depends on your vote package. Free users receive a limited number of votes daily, while premium subscribers have access to more votes. You can view your remaining votes in your account dashboard. Some competitions may also have specific voting limits per user.'
        },
        {
          id: 'voting-3',
          question: 'Can I change my vote after submitting?',
          answer: 'Once votes are cast, they cannot be changed or retracted. Please make sure you\'re voting for your intended contestant before confirming your vote. This policy ensures the integrity and fairness of our voting system.'
        },
        {
          id: 'voting-4',
          question: 'How are winners determined?',
          answer: 'Winners are typically determined by the total number of votes received during the competition period. Some competitions may use a combination of public votes and judges\' scores. The specific voting mechanism for each competition is clearly explained on the competition details page.'
        }
      ]
    },
    {
      id: 'packages',
      name: 'Vote Packages & Billing',
      faqs: [
        {
          id: 'packages-1',
          question: 'What vote packages are available?',
          answer: 'We offer several vote packages to suit different needs. These range from basic packages with a small number of votes to premium packages with thousands of votes. Visit our Vote Packages page to see current offerings and special promotions.'
        },
        {
          id: 'packages-2',
          question: 'How do I purchase vote packages?',
          answer: 'To purchase vote packages, go to the "Vote Packages" section in your account dashboard. Select the package that best suits your needs, proceed to checkout, and complete the payment using your preferred payment method. Votes will be added to your account immediately after successful payment.'
        },
        {
          id: 'packages-3',
          question: 'Are there any subscription options?',
          answer: 'Yes, we offer monthly and annual subscription plans that provide you with a regular allocation of votes. Subscribers also enjoy additional benefits such as early access to new competitions, exclusive content, and discounted rates on additional vote purchases.'
        },
        {
          id: 'packages-4',
          question: 'What payment methods do you accept?',
          answer: 'We accept major credit cards (Visa, Mastercard, American Express), PayPal, and in some regions, Apple Pay and Google Pay. All transactions are processed securely through our payment partners with industry-standard encryption.'
        }
      ]
    },
    {
      id: 'technical',
      name: 'Technical Support',
      faqs: [
        {
          id: 'technical-1',
          question: 'The website is not loading properly. What should I do?',
          answer: 'If you\'re experiencing issues with the website loading, try clearing your browser cache and cookies, or try using a different browser. Make sure your internet connection is stable. If the problem persists, please contact our technical support team with details about your device and browser.'
        },
        {
          id: 'technical-2',
          question: 'I\'m having trouble with the mobile app. How can I fix it?',
          answer: 'For mobile app issues, first ensure you have the latest version installed. Try closing and reopening the app, or restarting your device. If problems persist, you can try uninstalling and reinstalling the app. Please note that you\'ll need to log in again, but your account data will be preserved.'
        },
        {
          id: 'technical-3',
          question: 'My votes aren\'t being counted. What\'s wrong?',
          answer: 'If your votes aren\'t being counted, check your internet connection and refresh the page. Verify that you have sufficient vote credits in your account. If the issue continues, take a screenshot of the error message (if any) and contact our support team for assistance.'
        },
        {
          id: 'technical-4',
          question: 'How do I report a bug or technical issue?',
          answer: 'To report a bug or technical issue, go to the "Contact Support" page and select "Report a Technical Issue" from the dropdown menu. Please provide as much detail as possible, including steps to reproduce the issue, your device type, browser version, and screenshots if applicable.'
        }
      ]
    }
  ];
  
  // Filter FAQs based on search query
  const filteredFAQs = searchQuery 
    ? faqCategories.map(category => ({
        ...category,
        faqs: category.faqs.filter(faq => 
          faq.question.toLowerCase().includes(searchQuery.toLowerCase()) || 
          faq.answer.toLowerCase().includes(searchQuery.toLowerCase())
        )
      })).filter(category => category.faqs.length > 0)
    : faqCategories;

  return (
    <>
      <div className="bg-gradient-to-r from-cyan-600 to-blue-600 text-white py-16">
        <div className="container mx-auto px-4">
          <h1 className="text-4xl font-bold mb-4">Help Center</h1>
          <p className="text-xl text-blue-100 max-w-2xl">
            Find answers to frequently asked questions and get support for any issues you may encounter.
          </p>
          
          <div className="mt-8 max-w-2xl relative">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <Search className="h-5 w-5 text-blue-300" />
            </div>
            <input
              type="text"
              className="block w-full pl-10 pr-4 py-3 border-0 rounded-lg bg-blue-700/50 placeholder-blue-300 text-white focus:ring-2 focus:ring-white focus:bg-blue-700"
              placeholder="Search for answers..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
        </div>
      </div>
      
      <div className="container mx-auto px-4 py-12">
        <div className="max-w-4xl mx-auto">
          {filteredFAQs.length > 0 ? (
            <div className="space-y-8">
              {filteredFAQs.map((category) => (
                <div key={category.id} className="bg-white rounded-lg shadow-md overflow-hidden">
                  <h2 className="text-xl font-bold p-6 bg-gray-50 border-b border-gray-200">
                    {category.name}
                  </h2>
                  
                  <div className="divide-y divide-gray-200">
                    {category.faqs.map((faq) => (
                      <div key={faq.id} className="border-t border-gray-200">
                        <button
                          className="flex items-center justify-between w-full p-6 text-left hover:bg-gray-50 focus:outline-none"
                          onClick={() => toggleFAQ(faq.id)}
                        >
                          <h3 className="text-lg font-medium text-gray-900">{faq.question}</h3>
                          {expandedFAQ === faq.id ? (
                            <ChevronUp className="h-5 w-5 text-gray-500" />
                          ) : (
                            <ChevronDown className="h-5 w-5 text-gray-500" />
                          )}
                        </button>
                        
                        {expandedFAQ === faq.id && (
                          <div className="px-6 pb-6">
                            <p className="text-gray-700">{faq.answer}</p>
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-12 bg-gray-50 rounded-lg">
              <p className="text-gray-500 text-lg mb-4">No results found for "{searchQuery}"</p>
              <button 
                onClick={() => setSearchQuery('')}
                className="text-blue-600 hover:text-blue-800 font-medium"
              >
                Clear search
              </button>
            </div>
          )}
          
          <div className="mt-16 bg-blue-50 rounded-lg p-8">
            <div className="text-center">
              <h2 className="text-2xl font-bold mb-4">Still Need Help?</h2>
              <p className="text-gray-600 mb-8 max-w-2xl mx-auto">
                Can't find what you're looking for? Our support team is ready to assist you with any questions or issues you may have.
              </p>
              
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <a 
                  href="/contact"
                  className="bg-white p-6 rounded-lg shadow-sm hover:shadow-md transition-shadow"
                >
                  <h3 className="font-bold text-lg mb-2">Contact Support</h3>
                  <p className="text-gray-600 text-sm mb-4">
                    Get personalized help from our support team.
                  </p>
                  <span className="inline-flex items-center text-blue-600 font-medium">
                    Submit a request <ArrowRight className="ml-1 h-4 w-4" />
                  </span>
                </a>
                
                <a 
                  href="/community"
                  className="bg-white p-6 rounded-lg shadow-sm hover:shadow-md transition-shadow"
                >
                  <h3 className="font-bold text-lg mb-2">Community Forum</h3>
                  <p className="text-gray-600 text-sm mb-4">
                    Connect with other users and share experiences.
                  </p>
                  <span className="inline-flex items-center text-blue-600 font-medium">
                    Join discussion <ArrowRight className="ml-1 h-4 w-4" />
                  </span>
                </a>
                
                <a 
                  href="/tutorials"
                  className="bg-white p-6 rounded-lg shadow-sm hover:shadow-md transition-shadow"
                >
                  <h3 className="font-bold text-lg mb-2">Video Tutorials</h3>
                  <p className="text-gray-600 text-sm mb-4">
                    Watch step-by-step guides on using PlayVote.
                  </p>
                  <span className="inline-flex items-center text-blue-600 font-medium">
                    Watch now <ArrowRight className="ml-1 h-4 w-4" />
                  </span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
