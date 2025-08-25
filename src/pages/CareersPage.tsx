import { useState } from 'react';
import { Search, MapPin, Briefcase, ChevronDown, Filter, ArrowRight } from 'lucide-react';

interface JobPosting {
  id: string;
  title: string;
  department: string;
  location: string;
  type: 'Full-time' | 'Part-time' | 'Contract' | 'Remote';
  description: string;
  requirements: string[];
  postedDate: string;
}

const CareersPage = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [departmentFilter, setDepartmentFilter] = useState<string>('');
  const [locationFilter, setLocationFilter] = useState<string>('');
  
  // Sample job postings data
  const jobPostings: JobPosting[] = [
    {
      id: '1',
      title: 'Senior Frontend Developer',
      department: 'Engineering',
      location: 'San Francisco, CA',
      type: 'Full-time',
      description: "We're looking for a Senior Frontend Developer to join our team and help build the next generation of our sports voting platform. You'll work on creating intuitive, responsive, and engaging user interfaces that delight our users.",
      requirements: [
        '5+ years of experience with React and TypeScript',
        'Strong understanding of modern CSS and responsive design',
        'Experience with state management libraries like Redux or Context API',
        'Knowledge of performance optimization techniques',
        'Excellent problem-solving skills and attention to detail'
      ],
      postedDate: '2 days ago'
    },
    {
      id: '2',
      title: 'Backend Engineer',
      department: 'Engineering',
      location: 'San Francisco, CA',
      type: 'Full-time',
      description: "Join our backend team to build scalable and reliable APIs that power our voting platform. You'll work on designing and implementing high-performance services that can handle millions of votes during peak events.",
      requirements: [
        '4+ years of experience with Node.js or similar backend technologies',
        'Strong knowledge of database design and optimization',
        'Experience with RESTful API design and implementation',
        'Understanding of caching strategies and performance optimization',
        'Familiarity with cloud services (AWS, GCP, or Azure)'
      ],
      postedDate: '1 week ago'
    },
    {
      id: '3',
      title: 'Product Manager',
      department: 'Product',
      location: 'Remote',
      type: 'Full-time',
      description: "We're seeking a Product Manager to help shape the future of our sports voting platform. You'll work closely with engineering, design, and business teams to define product strategy and roadmap.",
      requirements: [
        '3+ years of product management experience in SaaS or consumer products',
        'Strong analytical skills and data-driven decision making',
        'Excellent communication and stakeholder management abilities',
        'Experience with agile methodologies and product development cycles',
        'Passion for sports and fan engagement'
      ],
      postedDate: '3 days ago'
    },
    {
      id: '4',
      title: 'UI/UX Designer',
      department: 'Design',
      location: 'New York, NY',
      type: 'Full-time',
      description: "Join our design team to create beautiful, intuitive, and engaging user experiences for our sports voting platform. You'll work on everything from user research to visual design and interaction patterns.",
      requirements: [
        '3+ years of experience in UI/UX design for web and mobile applications',
        'Proficiency with design tools like Figma, Sketch, or Adobe XD',
        'Strong portfolio demonstrating user-centered design process',
        'Experience with design systems and component libraries',
        'Knowledge of accessibility standards and best practices'
      ],
      postedDate: '2 weeks ago'
    },
    {
      id: '5',
      title: 'Marketing Specialist',
      department: 'Marketing',
      location: 'Remote',
      type: 'Full-time',
      description: "We're looking for a Marketing Specialist to help grow our user base and increase engagement with our sports voting platform. You'll develop and execute marketing campaigns across various channels.",
      requirements: [
        '2+ years of experience in digital marketing',
        'Strong understanding of social media marketing and content creation',
        'Experience with email marketing and campaign analytics',
        'Knowledge of SEO and SEM principles',
        'Excellent writing and communication skills'
      ],
      postedDate: '5 days ago'
    },
    {
      id: '6',
      title: 'DevOps Engineer',
      department: 'Engineering',
      location: 'San Francisco, CA',
      type: 'Full-time',
      description: "Join our infrastructure team to build and maintain the systems that keep our platform running smoothly. You'll work on CI/CD pipelines, monitoring, and ensuring our services can scale during high-traffic events.",
      requirements: [
        '3+ years of experience in DevOps or Site Reliability Engineering',
        'Strong knowledge of containerization and orchestration (Docker, Kubernetes)',
        'Experience with infrastructure as code (Terraform, CloudFormation)',
        'Familiarity with monitoring and alerting systems',
        'Understanding of security best practices'
      ],
      postedDate: '1 week ago'
    },
    {
      id: '7',
      title: 'Customer Success Manager',
      department: 'Customer Success',
      location: 'Chicago, IL',
      type: 'Full-time',
      description: "We're seeking a Customer Success Manager to help our clients get the most value from our platform. You'll work with sports organizations to implement our voting solutions and ensure their success.",
      requirements: [
        '3+ years of experience in customer success or account management',
        'Strong communication and relationship-building skills',
        'Experience with SaaS products and customer onboarding',
        'Problem-solving abilities and attention to detail',
        'Passion for sports and fan engagement'
      ],
      postedDate: '3 days ago'
    },
    {
      id: '8',
      title: 'Data Analyst',
      department: 'Data',
      location: 'Remote',
      type: 'Full-time',
      description: "Join our data team to help extract insights from millions of votes and user interactions. You'll build dashboards, analyze trends, and help inform product decisions with data.",
      requirements: [
        '2+ years of experience in data analysis or business intelligence',
        'Proficiency with SQL and data visualization tools',
        'Experience with Python or R for data processing',
        'Strong analytical thinking and problem-solving skills',
        'Ability to communicate complex findings to non-technical stakeholders'
      ],
      postedDate: '1 week ago'
    }
  ];
  
  const filteredJobs = jobPostings.filter(job => {
    const matchesSearch = job.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          job.description.toLowerCase().includes(searchQuery.toLowerCase());
    
    const matchesDepartment = !departmentFilter || job.department === departmentFilter;
    const matchesLocation = !locationFilter || job.location === locationFilter;
    
    return matchesSearch && matchesDepartment && matchesLocation;
  });
  
  const departments = Array.from(new Set(jobPostings.map(job => job.department)));
  const locations = Array.from(new Set(jobPostings.map(job => job.location)));

  return (
    <>
      <div className="bg-gradient-to-r from-purple-600 to-indigo-600 text-white py-16">
        <div className="container mx-auto px-4">
          <h1 className="text-4xl font-bold mb-4">Join Our Team</h1>
          <p className="text-xl text-purple-100 max-w-2xl">
            Help us revolutionize fan engagement in sports. We're building the future of interactive voting experiences.
          </p>
          
          <div className="mt-8 max-w-md relative">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <Search className="h-5 w-5 text-purple-300" />
            </div>
            <input
              type="text"
              className="block w-full pl-10 pr-4 py-3 border-0 rounded-lg bg-purple-700/50 placeholder-purple-300 text-white focus:ring-2 focus:ring-white focus:bg-purple-700"
              placeholder="Search job openings..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
        </div>
      </div>
      
      <div className="container mx-auto px-4 py-12">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-8">
          <h2 className="text-2xl font-bold mb-4 md:mb-0">Open Positions</h2>
          
          <div className="flex flex-col md:flex-row space-y-3 md:space-y-0 md:space-x-4">
            <div className="relative">
              <div className="flex items-center border border-gray-300 rounded-md p-2">
                <Briefcase className="h-4 w-4 text-gray-500 mr-2" />
                <select 
                  className="appearance-none bg-transparent pr-8 focus:outline-none"
                  value={departmentFilter}
                  onChange={(e) => setDepartmentFilter(e.target.value)}
                >
                  <option value="">All Departments</option>
                  {departments.map(department => (
                    <option key={department} value={department}>{department}</option>
                  ))}
                </select>
                <ChevronDown className="h-4 w-4 text-gray-500 absolute right-3" />
              </div>
            </div>
            
            <div className="relative">
              <div className="flex items-center border border-gray-300 rounded-md p-2">
                <MapPin className="h-4 w-4 text-gray-500 mr-2" />
                <select 
                  className="appearance-none bg-transparent pr-8 focus:outline-none"
                  value={locationFilter}
                  onChange={(e) => setLocationFilter(e.target.value)}
                >
                  <option value="">All Locations</option>
                  {locations.map(location => (
                    <option key={location} value={location}>{location}</option>
                  ))}
                </select>
                <ChevronDown className="h-4 w-4 text-gray-500 absolute right-3" />
              </div>
            </div>
          </div>
        </div>
        
        {filteredJobs.length > 0 ? (
          <div className="space-y-6">
            {filteredJobs.map((job) => (
              <div key={job.id} className="bg-white rounded-lg shadow-md overflow-hidden transition-transform hover:translate-y-[-2px]">
                <div className="p-6">
                  <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-4">
                    <div>
                      <h3 className="text-xl font-bold">{job.title}</h3>
                      <div className="flex flex-wrap items-center mt-2 text-sm text-gray-600">
                        <div className="flex items-center mr-4 mb-2 md:mb-0">
                          <Briefcase className="h-4 w-4 mr-1" />
                          <span>{job.department}</span>
                        </div>
                        <div className="flex items-center mr-4 mb-2 md:mb-0">
                          <MapPin className="h-4 w-4 mr-1" />
                          <span>{job.location}</span>
                        </div>
                        <div className="flex items-center">
                          <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                            job.type === 'Remote' ? 'bg-green-100 text-green-800' : 'bg-blue-100 text-blue-800'
                          }`}>
                            {job.type}
                          </span>
                        </div>
                      </div>
                    </div>
                    <div className="mt-4 md:mt-0 text-sm text-gray-500">
                      Posted {job.postedDate}
                    </div>
                  </div>
                  
                  <p className="text-gray-600 mb-4">{job.description}</p>
                  
                  <div className="mb-4">
                    <h4 className="text-sm font-semibold mb-2">Requirements:</h4>
                    <ul className="text-sm text-gray-600 space-y-1">
                      {job.requirements.map((requirement, index) => (
                        <li key={index} className="flex items-start">
                          <span className="text-purple-500 mr-2">•</span>
                          <span>{requirement}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  
                  <a 
                    href={`/careers/${job.id}`}
                    className="inline-flex items-center bg-purple-600 text-white px-4 py-2 rounded-md hover:bg-purple-700 transition-colors"
                  >
                    Apply Now <ArrowRight className="ml-1 h-4 w-4" />
                  </a>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-12 bg-gray-50 rounded-lg">
            <p className="text-gray-500 text-lg mb-4">No job openings found matching your criteria.</p>
            <button 
              onClick={() => {
                setSearchQuery('');
                setDepartmentFilter('');
                setLocationFilter('');
              }}
              className="text-purple-600 hover:text-purple-800 font-medium"
            >
              Clear all filters
            </button>
          </div>
        )}
        
        <div className="mt-16 bg-purple-50 rounded-lg p-8">
          <div className="text-center max-w-2xl mx-auto">
            <h2 className="text-2xl font-bold mb-4">Our Culture</h2>
            <p className="text-gray-600 mb-8">
              At PlayVote, we're passionate about sports, technology, and creating amazing user experiences. 
              We value creativity, collaboration, and continuous learning. Join our diverse team of innovators 
              who are changing how fans engage with their favorite sports.
            </p>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="bg-white p-5 rounded-lg shadow-sm">
                <h3 className="font-bold text-lg mb-2">Innovation</h3>
                <p className="text-gray-600 text-sm">
                  We encourage creative thinking and bold ideas to solve complex problems.
                </p>
              </div>
              <div className="bg-white p-5 rounded-lg shadow-sm">
                <h3 className="font-bold text-lg mb-2">Collaboration</h3>
                <p className="text-gray-600 text-sm">
                  We work together across teams to achieve our shared mission.
                </p>
              </div>
              <div className="bg-white p-5 rounded-lg shadow-sm">
                <h3 className="font-bold text-lg mb-2">Growth</h3>
                <p className="text-gray-600 text-sm">
                  We invest in our team's development and celebrate their achievements.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default CareersPage;
