import { useState } from 'react';
import { ChevronDown, ChevronUp } from 'lucide-react';

interface FAQItem {
  question: string;
  answer: string;
}

export default function CookiePolicyPage() {
  const [expandedFAQ, setExpandedFAQ] = useState<number | null>(null);
  
  const toggleFAQ = (index: number) => {
    if (expandedFAQ === index) {
      setExpandedFAQ(null);
    } else {
      setExpandedFAQ(index);
    }
  };
  
  const cookieFAQs: FAQItem[] = [
    {
      question: "What are cookies?",
      answer: "Cookies are small text files that are placed on your device when you visit a website. They are widely used to make websites work more efficiently and provide information to the website owners."
    },
    {
      question: "Why does PlayVote use cookies?",
      answer: "We use cookies to enhance your experience on our site, remember your preferences, analyze site usage, and assist in our marketing efforts. Some cookies are essential for the functioning of our platform."
    },
    {
      question: "How can I manage my cookie preferences?",
      answer: "You can manage your cookie preferences through our Cookie Consent Manager that appears when you first visit our site. You can also modify these settings at any time by clicking on 'Cookie Settings' in the footer of our website."
    },
    {
      question: "What happens if I decline cookies?",
      answer: "If you decline non-essential cookies, you can still use our website, but some features may not function properly. Essential cookies cannot be declined as they are necessary for the website to function."
    },
    {
      question: "How long do cookies stay on my device?",
      answer: "The duration varies depending on the type of cookie. Session cookies are temporary and expire when you close your browser. Persistent cookies remain on your device until they expire or you delete them manually."
    }
  ];

  return (
    <>
      <div className="bg-gradient-to-r from-gray-800 to-gray-900 text-white py-16">
        <div className="container mx-auto px-4">
          <h1 className="text-4xl font-bold mb-4">Cookie Policy</h1>
          <p className="text-xl text-gray-300 max-w-2xl">
            This policy explains how PlayVote uses cookies and similar technologies to recognize you when you visit our website and applications.
          </p>
          <p className="text-gray-400 mt-4">Last Updated: June 1, 2025</p>
        </div>
      </div>
      
      <div className="container mx-auto px-4 py-12">
        <div className="max-w-4xl mx-auto">
          <section className="mb-12">
            <h2 className="text-2xl font-bold mb-4">Overview</h2>
            <p className="text-gray-700 mb-4">
              This Cookie Policy explains how PlayVote ("we", "us", or "our") uses cookies and similar technologies when you visit our website at playvote.com or use our mobile applications (collectively, the "Services"). It explains what these technologies are and why we use them, as well as your rights to control our use of them.
            </p>
            <p className="text-gray-700">
              By using our Services, you consent to our use of cookies as described in this Cookie Policy. Please take a moment to read this Cookie Policy to understand how we use cookies and the options you have to manage them.
            </p>
          </section>
          
          <section className="mb-12">
            <h2 className="text-2xl font-bold mb-4">What Are Cookies?</h2>
            <p className="text-gray-700 mb-4">
              Cookies are small text files that are placed on your computer or mobile device when you visit a website. They are widely used to make websites work more efficiently and provide information to the website owners. Cookies allow us to recognize your device and store information about your preferences or past actions.
            </p>
            <p className="text-gray-700 mb-4">
              We also use other similar technologies like web beacons, pixel tags, and local storage, which work similarly to cookies and place small data files on your device to store information and help us enhance your experience.
            </p>
            <p className="text-gray-700">
              Cookies set by the website owner (in this case, PlayVote) are called "first-party cookies". Cookies set by parties other than the website owner are called "third-party cookies". Third-party cookies enable third-party features or functionality to be provided on or through the website (e.g., advertising, interactive content, and analytics).
            </p>
          </section>
          
          <section className="mb-12">
            <h2 className="text-2xl font-bold mb-4">Types of Cookies We Use</h2>
            <div className="space-y-6">
              <div className="bg-gray-50 p-6 rounded-lg">
                <h3 className="text-lg font-semibold mb-2">Essential Cookies</h3>
                <p className="text-gray-700">
                  These cookies are necessary for the website to function properly. They enable core functionality such as security, network management, and account access. You may not opt-out of these cookies.
                </p>
                <div className="mt-3 text-sm text-gray-600">
                  <p><strong>Examples:</strong> Authentication cookies, security cookies, load balancing cookies</p>
                </div>
              </div>
              
              <div className="bg-gray-50 p-6 rounded-lg">
                <h3 className="text-lg font-semibold mb-2">Performance and Analytics Cookies</h3>
                <p className="text-gray-700">
                  These cookies collect information about how visitors use our website, such as which pages visitors go to most often and if they receive error messages. We use this information to improve our website and your browsing experience.
                </p>
                <div className="mt-3 text-sm text-gray-600">
                  <p><strong>Examples:</strong> Google Analytics, Hotjar, Mixpanel</p>
                </div>
              </div>
              
              <div className="bg-gray-50 p-6 rounded-lg">
                <h3 className="text-lg font-semibold mb-2">Functionality Cookies</h3>
                <p className="text-gray-700">
                  These cookies allow our website to remember choices you make and provide enhanced, personalized features. They may be set by us or by third-party providers whose services we have added to our pages.
                </p>
                <div className="mt-3 text-sm text-gray-600">
                  <p><strong>Examples:</strong> Language preference cookies, theme preference cookies</p>
                </div>
              </div>
              
              <div className="bg-gray-50 p-6 rounded-lg">
                <h3 className="text-lg font-semibold mb-2">Targeting and Advertising Cookies</h3>
                <p className="text-gray-700">
                  These cookies are used to deliver advertisements that are more relevant to you and your interests. They are also used to limit the number of times you see an advertisement and help measure the effectiveness of advertising campaigns.
                </p>
                <div className="mt-3 text-sm text-gray-600">
                  <p><strong>Examples:</strong> Facebook Pixel, Google Ads, Twitter Ads</p>
                </div>
              </div>
              
              <div className="bg-gray-50 p-6 rounded-lg">
                <h3 className="text-lg font-semibold mb-2">Social Media Cookies</h3>
                <p className="text-gray-700">
                  These cookies are set by social media services that we have added to the site to enable you to share our content with your friends and networks. They are capable of tracking your browser across other sites and building a profile of your interests.
                </p>
                <div className="mt-3 text-sm text-gray-600">
                  <p><strong>Examples:</strong> Facebook, Twitter, LinkedIn</p>
                </div>
              </div>
            </div>
          </section>
          
          <section className="mb-12">
            <h2 className="text-2xl font-bold mb-4">How to Manage Cookies</h2>
            <p className="text-gray-700 mb-4">
              You can control and manage cookies in various ways. Please keep in mind that removing or blocking cookies can impact your user experience and parts of our website may no longer be fully accessible.
            </p>
            
            <h3 className="text-lg font-semibold mb-2">Browser Controls</h3>
            <p className="text-gray-700 mb-4">
              Most browsers allow you to control cookies through their settings, which may be found in the "Options" or "Preferences" menu. Here are links to instructions for managing cookies in popular browsers:
            </p>
            <ul className="list-disc pl-6 mb-6 text-gray-700 space-y-1">
              <li><a href="https://support.google.com/chrome/answer/95647" className="text-blue-600 hover:underline">Google Chrome</a></li>
              <li><a href="https://support.mozilla.org/en-US/kb/enhanced-tracking-protection-firefox-desktop" className="text-blue-600 hover:underline">Mozilla Firefox</a></li>
              <li><a href="https://support.apple.com/guide/safari/manage-cookies-and-website-data-sfri11471/mac" className="text-blue-600 hover:underline">Safari</a></li>
              <li><a href="https://support.microsoft.com/en-us/microsoft-edge/delete-cookies-in-microsoft-edge-63947406-40ac-c3b8-57b9-2a946a29ae09" className="text-blue-600 hover:underline">Microsoft Edge</a></li>
            </ul>
            
            <h3 className="text-lg font-semibold mb-2">Cookie Consent Manager</h3>
            <p className="text-gray-700 mb-4">
              When you first visit our website, you will be presented with a cookie consent banner that allows you to accept or decline non-essential cookies. You can change your preferences at any time by clicking on the "Cookie Settings" link in our website footer.
            </p>
            
            <h3 className="text-lg font-semibold mb-2">Do Not Track</h3>
            <p className="text-gray-700">
              Some browsers have a "Do Not Track" feature that signals to websites that you visit that you do not want to have your online activity tracked. These features are not yet uniform, so we do not currently respond to such signals.
            </p>
          </section>
          
          <section className="mb-12">
            <h2 className="text-2xl font-bold mb-4">Updates to This Cookie Policy</h2>
            <p className="text-gray-700">
              We may update this Cookie Policy from time to time to reflect changes in technology, regulation, or our business practices. Any changes will become effective when we post the revised Cookie Policy on our website. We encourage you to periodically review this page for the latest information on our cookie practices.
            </p>
          </section>
          
          <section className="mb-12">
            <h2 className="text-2xl font-bold mb-4">Contact Us</h2>
            <p className="text-gray-700 mb-4">
              If you have any questions about our use of cookies or this Cookie Policy, please contact us at:
            </p>
            <div className="bg-gray-50 p-6 rounded-lg">
              <p className="text-gray-700 mb-1"><strong>Email:</strong> privacy@playvote.com</p>
              <p className="text-gray-700 mb-1"><strong>Address:</strong> 123 Sports Avenue, Suite 500, San Francisco, CA 94107</p>
              <p className="text-gray-700"><strong>Phone:</strong> (555) 123-4567</p>
            </div>
          </section>
          
          <section className="mb-12">
            <h2 className="text-2xl font-bold mb-4">Frequently Asked Questions</h2>
            <div className="space-y-4">
              {cookieFAQs.map((faq, index) => (
                <div 
                  key={index} 
                  className="border border-gray-200 rounded-lg overflow-hidden"
                >
                  <button
                    className="flex items-center justify-between w-full p-4 text-left bg-white hover:bg-gray-50 focus:outline-none"
                    onClick={() => toggleFAQ(index)}
                  >
                    <span className="font-medium">{faq.question}</span>
                    {expandedFAQ === index ? (
                      <ChevronUp className="h-5 w-5 text-gray-500" />
                    ) : (
                      <ChevronDown className="h-5 w-5 text-gray-500" />
                    )}
                  </button>
                  {expandedFAQ === index && (
                    <div className="p-4 bg-gray-50 border-t border-gray-200">
                      <p className="text-gray-700">{faq.answer}</p>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </section>
        </div>
      </div>
    </>
  );
}
