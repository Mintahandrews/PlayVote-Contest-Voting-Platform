import { useState } from 'react';
import { ChevronDown, ChevronUp } from 'lucide-react';

interface SectionProps {
  title: string;
  children: React.ReactNode;
  defaultOpen?: boolean;
}

const Section: React.FC<SectionProps> = ({ title, children, defaultOpen = false }) => {
  const [isOpen, setIsOpen] = useState(defaultOpen);
  
  return (
    <div className="border-b border-gray-200 py-6">
      <button
        className="flex w-full items-center justify-between text-left"
        onClick={() => setIsOpen(!isOpen)}
      >
        <h2 className="text-xl font-semibold text-gray-900">{title}</h2>
        {isOpen ? (
          <ChevronUp className="h-5 w-5 text-gray-500" />
        ) : (
          <ChevronDown className="h-5 w-5 text-gray-500" />
        )}
      </button>
      {isOpen && (
        <div className="mt-4 text-gray-700 space-y-4">
          {children}
        </div>
      )}
    </div>
  );
};

export default function PrivacyPolicyPage() {
  return (
    <>
      <div className="bg-gradient-to-r from-indigo-800 to-purple-800 text-white py-16">
        <div className="container mx-auto px-4">
          <h1 className="text-4xl font-bold mb-4">Privacy Policy</h1>
          <p className="text-xl text-indigo-200 max-w-2xl">
            We are committed to protecting your privacy and ensuring the security of your personal information.
          </p>
          <p className="text-indigo-300 mt-4">Last Updated: June 1, 2025</p>
        </div>
      </div>
      
      <div className="container mx-auto px-4 py-12">
        <div className="max-w-4xl mx-auto">
          <div className="bg-white rounded-lg shadow-sm p-8">
            <p className="text-gray-700 mb-8">
              This Privacy Policy describes how PlayVote ("we", "us", or "our") collects, uses, and discloses your personal information when you use our website, mobile applications, and services (collectively, the "Services"). Please read this Privacy Policy carefully to understand our practices regarding your personal information.
            </p>
            
            <Section title="1. Information We Collect" defaultOpen={true}>
              <p>
                We collect several types of information from and about users of our Services, including:
              </p>
              <h3 className="font-semibold text-gray-900 mt-4 mb-2">1.1 Personal Information</h3>
              <p>
                Personal information is information that identifies you as an individual. We may collect the following personal information:
              </p>
              <ul className="list-disc pl-6 space-y-1 mt-2">
                <li>Contact information (such as name, email address, mailing address, and phone number)</li>
                <li>Account credentials (such as username and password)</li>
                <li>Profile information (such as profile picture, bio, and preferences)</li>
                <li>Payment information (such as credit card details and billing address)</li>
                <li>Communication information (such as messages, feedback, and survey responses)</li>
              </ul>
              
              <h3 className="font-semibold text-gray-900 mt-4 mb-2">1.2 Usage Information</h3>
              <p>
                We collect information about your interactions with our Services, including:
              </p>
              <ul className="list-disc pl-6 space-y-1 mt-2">
                <li>Log data (such as IP address, browser type, operating system, and pages visited)</li>
                <li>Device information (such as device type, model, and unique identifiers)</li>
                <li>Location information (such as general location based on IP address)</li>
                <li>Voting activity (such as competitions you participate in and votes you cast)</li>
                <li>Usage patterns (such as features used and time spent on the Services)</li>
              </ul>
            </Section>
            
            <Section title="2. How We Collect Information">
              <p>
                We collect information through various methods, including:
              </p>
              <ul className="list-disc pl-6 space-y-1 mt-2">
                <li><strong>Direct Collection:</strong> Information you provide when you register for an account, update your profile, make a purchase, participate in competitions, or communicate with us.</li>
                <li><strong>Automated Collection:</strong> Information collected automatically through cookies, web beacons, and similar technologies when you use our Services.</li>
                <li><strong>Third-Party Sources:</strong> Information we may receive from third-party partners, such as social media platforms, payment processors, and analytics providers.</li>
              </ul>
              
              <h3 className="font-semibold text-gray-900 mt-4 mb-2">2.1 Cookies and Similar Technologies</h3>
              <p>
                We use cookies and similar technologies to collect information about your browsing activities and to personalize your experience on our Services. You can manage your cookie preferences through your browser settings. For more information, please see our <a href="/cookie-policy" className="text-blue-600 hover:underline">Cookie Policy</a>.
              </p>
            </Section>
            
            <Section title="3. How We Use Your Information">
              <p>
                We use the information we collect for various purposes, including:
              </p>
              <ul className="list-disc pl-6 space-y-1 mt-2">
                <li><strong>Providing Services:</strong> To operate, maintain, and improve our Services, including processing transactions, managing accounts, and facilitating voting.</li>
                <li><strong>Communication:</strong> To communicate with you about your account, respond to inquiries, provide customer support, and send important notices and updates.</li>
                <li><strong>Personalization:</strong> To personalize your experience, recommend content, and display targeted advertisements based on your interests and preferences.</li>
                <li><strong>Analytics:</strong> To analyze usage patterns, monitor the effectiveness of our Services, and improve user experience.</li>
                <li><strong>Security:</strong> To detect, prevent, and address technical issues, fraud, and other illegal activities.</li>
                <li><strong>Legal Compliance:</strong> To comply with applicable laws, regulations, and legal processes.</li>
              </ul>
            </Section>
            
            <Section title="4. How We Share Your Information">
              <p>
                We may share your information with the following categories of recipients:
              </p>
              <ul className="list-disc pl-6 space-y-1 mt-2">
                <li><strong>Service Providers:</strong> Third-party vendors who perform services on our behalf, such as hosting, payment processing, analytics, and customer support.</li>
                <li><strong>Business Partners:</strong> Companies we partner with to offer joint promotions, co-branded services, or related products and services.</li>
                <li><strong>Competition Organizers:</strong> When you participate in competitions, we may share your information with the organizers to facilitate your participation.</li>
                <li><strong>Legal Authorities:</strong> When required by law, court order, or governmental regulation, or to protect our rights, property, or safety.</li>
                <li><strong>Corporate Transactions:</strong> In connection with a merger, acquisition, reorganization, sale of assets, or bankruptcy.</li>
              </ul>
              
              <p className="mt-4">
                We do not sell your personal information to third parties for their own marketing purposes without your explicit consent.
              </p>
            </Section>
            
            <Section title="5. Your Rights and Choices">
              <p>
                Depending on your location, you may have certain rights regarding your personal information, including:
              </p>
              <ul className="list-disc pl-6 space-y-1 mt-2">
                <li><strong>Access:</strong> You can request access to the personal information we hold about you.</li>
                <li><strong>Correction:</strong> You can request that we correct inaccurate or incomplete information.</li>
                <li><strong>Deletion:</strong> You can request that we delete your personal information in certain circumstances.</li>
                <li><strong>Restriction:</strong> You can request that we restrict the processing of your personal information.</li>
                <li><strong>Data Portability:</strong> You can request a copy of your personal information in a structured, machine-readable format.</li>
                <li><strong>Objection:</strong> You can object to our processing of your personal information in certain circumstances.</li>
              </ul>
              
              <p className="mt-4">
                To exercise these rights, please contact us using the information provided in the "Contact Us" section below. Please note that some of these rights may be subject to limitations and exceptions under applicable law.
              </p>
              
              <h3 className="font-semibold text-gray-900 mt-4 mb-2">5.1 Account Settings</h3>
              <p>
                You can update certain personal information and adjust your privacy preferences through your account settings. You can also unsubscribe from marketing communications by following the instructions in the communications or contacting us directly.
              </p>
            </Section>
            
            <Section title="6. Data Security">
              <p>
                We implement appropriate technical and organizational measures to protect your personal information against unauthorized access, disclosure, alteration, and destruction. However, no method of transmission over the Internet or electronic storage is 100% secure, and we cannot guarantee absolute security.
              </p>
              <p className="mt-4">
                We regularly review our security procedures and consider appropriate new security technologies and methods. However, despite our efforts, no security measures are perfect or impenetrable.
              </p>
            </Section>
            
            <Section title="7. Data Retention">
              <p>
                We retain your personal information for as long as necessary to fulfill the purposes for which it was collected, including for the purposes of satisfying any legal, accounting, or reporting requirements. To determine the appropriate retention period, we consider the amount, nature, and sensitivity of the data, the potential risk of harm from unauthorized use or disclosure, the purposes for which we process the data, and applicable legal requirements.
              </p>
              <p className="mt-4">
                When we no longer need your personal information, we will securely delete or anonymize it.
              </p>
            </Section>
            
            <Section title="8. International Data Transfers">
              <p>
                We may transfer your personal information to countries other than the country in which you reside. These countries may have different data protection laws than your country of residence. When we transfer your personal information internationally, we take steps to ensure that it receives an adequate level of protection, including through appropriate contractual safeguards.
              </p>
            </Section>
            
            <Section title="9. Children's Privacy">
              <p>
                Our Services are not directed to children under the age of 13 (or the applicable age of digital consent in your jurisdiction). We do not knowingly collect personal information from children. If you are a parent or guardian and believe that your child has provided us with personal information, please contact us, and we will take steps to delete such information.
              </p>
            </Section>
            
            <Section title="10. Third-Party Links and Services">
              <p>
                Our Services may contain links to third-party websites, applications, and services that are not operated by us. These third parties have their own privacy policies, and we encourage you to review them before providing any personal information. We are not responsible for the privacy practices or content of these third parties.
              </p>
            </Section>
            
            <Section title="11. Changes to This Privacy Policy">
              <p>
                We may update this Privacy Policy from time to time to reflect changes in our practices or for other operational, legal, or regulatory reasons. We will notify you of any material changes by posting the updated Privacy Policy on our website and updating the "Last Updated" date. Your continued use of our Services after such modifications constitutes your acknowledgment of the modified Privacy Policy and your agreement to abide and be bound by it.
              </p>
            </Section>
            
            <Section title="12. Contact Us">
              <p>
                If you have any questions, concerns, or requests regarding this Privacy Policy or our privacy practices, please contact us at:
              </p>
              <div className="bg-gray-50 p-6 rounded-lg mt-4">
                <p className="mb-1"><strong>Email:</strong> privacy@playvote.com</p>
                <p className="mb-1"><strong>Address:</strong> 123 Sports Avenue, Suite 500, San Francisco, CA 94107</p>
                <p><strong>Phone:</strong> (555) 123-4567</p>
              </div>
              <p className="mt-4">
                We will respond to your request within a reasonable timeframe and in accordance with applicable data protection laws.
              </p>
            </Section>
            
            <Section title="13. Jurisdiction-Specific Provisions">
              <h3 className="font-semibold text-gray-900 mb-2">13.1 California Residents</h3>
              <p>
                If you are a California resident, you may have additional rights under the California Consumer Privacy Act (CCPA) and the California Privacy Rights Act (CPRA), including the right to know what personal information we collect, the right to delete your personal information, the right to opt-out of the sale of your personal information, and the right to non-discrimination for exercising your privacy rights.
              </p>
              
              <h3 className="font-semibold text-gray-900 mt-4 mb-2">13.2 European Economic Area (EEA), United Kingdom, and Switzerland</h3>
              <p>
                If you are located in the EEA, United Kingdom, or Switzerland, we process your personal information in accordance with the General Data Protection Regulation (GDPR) or equivalent data protection laws. The legal bases for processing your personal information include consent, contractual necessity, legal obligation, and legitimate interests.
              </p>
              
              <h3 className="font-semibold text-gray-900 mt-4 mb-2">13.3 Other Jurisdictions</h3>
              <p>
                Depending on your location, you may have additional rights under local data protection laws. We are committed to complying with all applicable data protection laws and regulations.
              </p>
            </Section>
          </div>
          
          <div className="mt-8 text-center">
            <p className="text-gray-600">
              By using our Services, you acknowledge that you have read and understood this Privacy Policy.
            </p>
            <div className="mt-6">
              <a href="/contact" className="text-blue-600 hover:underline">Contact Us</a>
              <span className="mx-2 text-gray-400">|</span>
              <a href="/terms" className="text-blue-600 hover:underline">Terms of Service</a>
              <span className="mx-2 text-gray-400">|</span>
              <a href="/cookie-policy" className="text-blue-600 hover:underline">Cookie Policy</a>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
