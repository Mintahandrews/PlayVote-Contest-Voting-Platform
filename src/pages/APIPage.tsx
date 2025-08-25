import { useState } from 'react';
import { Copy, Check, ChevronDown, ChevronUp, ExternalLink } from 'lucide-react';

interface CodeSnippet {
  language: string;
  title: string;
  code: string;
}

interface APIEndpoint {
  id: string;
  name: string;
  description: string;
  method: 'GET' | 'POST' | 'PUT' | 'DELETE';
  endpoint: string;
  parameters?: {
    name: string;
    type: string;
    required: boolean;
    description: string;
  }[];
  responses: {
    status: string;
    description: string;
  }[];
  snippets: CodeSnippet[];
}

export default function APIPage() {
  const [expandedEndpoint, setExpandedEndpoint] = useState<string | null>(null);
  const [copiedSnippet, setCopiedSnippet] = useState<string | null>(null);
  
  const toggleEndpoint = (id: string) => {
    if (expandedEndpoint === id) {
      setExpandedEndpoint(null);
    } else {
      setExpandedEndpoint(id);
    }
  };
  
  const copyToClipboard = (code: string, id: string) => {
    navigator.clipboard.writeText(code);
    setCopiedSnippet(id);
    setTimeout(() => setCopiedSnippet(null), 2000);
  };
  
  // Sample API endpoints data
  const apiEndpoints: APIEndpoint[] = [
    {
      id: '1',
      name: 'List Competitions',
      description: 'Retrieve a list of all active, upcoming, or completed competitions.',
      method: 'GET',
      endpoint: '/api/v1/competitions',
      parameters: [
        {
          name: 'status',
          type: 'string',
          required: false,
          description: 'Filter by competition status (active, upcoming, completed)'
        },
        {
          name: 'category',
          type: 'string',
          required: false,
          description: 'Filter by competition category'
        },
        {
          name: 'limit',
          type: 'integer',
          required: false,
          description: 'Number of results to return (default: 20, max: 100)'
        },
        {
          name: 'offset',
          type: 'integer',
          required: false,
          description: 'Number of results to skip (default: 0)'
        }
      ],
      responses: [
        {
          status: '200',
          description: 'A list of competitions matching the query parameters'
        },
        {
          status: '400',
          description: 'Bad request, invalid parameters'
        },
        {
          status: '401',
          description: 'Unauthorized, authentication required'
        }
      ],
      snippets: [
        {
          language: 'curl',
          title: 'cURL',
          code: 'curl -X GET "https://api.playvote.com/v1/competitions?status=active" \\\n  -H "Authorization: Bearer YOUR_API_KEY"'
        },
        {
          language: 'javascript',
          title: 'JavaScript',
          code: 'const response = await fetch("https://api.playvote.com/v1/competitions?status=active", {\n  headers: {\n    "Authorization": "Bearer YOUR_API_KEY"\n  }\n});\n\nconst data = await response.json();'
        },
        {
          language: 'python',
          title: 'Python',
          code: 'import requests\n\nheaders = {\n    "Authorization": "Bearer YOUR_API_KEY"\n}\n\nresponse = requests.get("https://api.playvote.com/v1/competitions", \n                     params={"status": "active"}, \n                     headers=headers)\n\ndata = response.json()'
        }
      ]
    },
    {
      id: '2',
      name: 'Get Competition Details',
      description: 'Retrieve detailed information about a specific competition.',
      method: 'GET',
      endpoint: '/api/v1/competitions/{competition_id}',
      parameters: [
        {
          name: 'competition_id',
          type: 'string',
          required: true,
          description: 'Unique identifier of the competition'
        }
      ],
      responses: [
        {
          status: '200',
          description: 'Detailed competition information'
        },
        {
          status: '404',
          description: 'Competition not found'
        },
        {
          status: '401',
          description: 'Unauthorized, authentication required'
        }
      ],
      snippets: [
        {
          language: 'curl',
          title: 'cURL',
          code: 'curl -X GET "https://api.playvote.com/v1/competitions/abc123" \\\n  -H "Authorization: Bearer YOUR_API_KEY"'
        },
        {
          language: 'javascript',
          title: 'JavaScript',
          code: 'const competitionId = "abc123";\nconst response = await fetch(`https://api.playvote.com/v1/competitions/${competitionId}`, {\n  headers: {\n    "Authorization": "Bearer YOUR_API_KEY"\n  }\n});\n\nconst data = await response.json();'
        },
        {
          language: 'python',
          title: 'Python',
          code: 'import requests\n\ncompetition_id = "abc123"\nheaders = {\n    "Authorization": "Bearer YOUR_API_KEY"\n}\n\nresponse = requests.get(f"https://api.playvote.com/v1/competitions/{competition_id}", \n                     headers=headers)\n\ndata = response.json()'
        }
      ]
    },
    {
      id: '3',
      name: 'Submit Vote',
      description: 'Submit a vote for a contestant in a competition.',
      method: 'POST',
      endpoint: '/api/v1/votes',
      parameters: [
        {
          name: 'competition_id',
          type: 'string',
          required: true,
          description: 'ID of the competition'
        },
        {
          name: 'contestant_id',
          type: 'string',
          required: true,
          description: 'ID of the contestant receiving the vote'
        },
        {
          name: 'vote_count',
          type: 'integer',
          required: true,
          description: 'Number of votes to cast (must be within user\'s available votes)'
        }
      ],
      responses: [
        {
          status: '201',
          description: 'Vote successfully submitted'
        },
        {
          status: '400',
          description: 'Bad request, invalid parameters'
        },
        {
          status: '401',
          description: 'Unauthorized, authentication required'
        },
        {
          status: '403',
          description: 'Forbidden, insufficient voting credits or competition closed'
        }
      ],
      snippets: [
        {
          language: 'curl',
          title: 'cURL',
          code: 'curl -X POST "https://api.playvote.com/v1/votes" \\\n  -H "Authorization: Bearer YOUR_API_KEY" \\\n  -H "Content-Type: application/json" \\\n  -d \'{\n    "competition_id": "abc123",\n    "contestant_id": "xyz789",\n    "vote_count": 5\n  }\''
        },
        {
          language: 'javascript',
          title: 'JavaScript',
          code: 'const response = await fetch("https://api.playvote.com/v1/votes", {\n  method: "POST",\n  headers: {\n    "Authorization": "Bearer YOUR_API_KEY",\n    "Content-Type": "application/json"\n  },\n  body: JSON.stringify({\n    competition_id: "abc123",\n    contestant_id: "xyz789",\n    vote_count: 5\n  })\n});\n\nconst data = await response.json();'
        },
        {
          language: 'python',
          title: 'Python',
          code: 'import requests\n\nheaders = {\n    "Authorization": "Bearer YOUR_API_KEY",\n    "Content-Type": "application/json"\n}\n\npayload = {\n    "competition_id": "abc123",\n    "contestant_id": "xyz789",\n    "vote_count": 5\n}\n\nresponse = requests.post("https://api.playvote.com/v1/votes", \n                      json=payload, \n                      headers=headers)\n\ndata = response.json()'
        }
      ]
    }
  ];

  return (
    <>
      <div className="bg-gradient-to-r from-gray-900 to-gray-800 text-white py-16">
        <div className="container mx-auto px-4">
          <h1 className="text-4xl font-bold mb-4">PlayVote API</h1>
          <p className="text-xl text-gray-300 max-w-2xl">
            Integrate voting capabilities into your applications with our powerful and flexible API.
          </p>
          
          <div className="mt-8 flex flex-wrap gap-4">
            <a 
              href="#getting-started" 
              className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-md transition-colors"
            >
              Get Started
            </a>
            <a 
              href="https://docs.playvote.com" 
              className="bg-gray-700 hover:bg-gray-600 text-white px-4 py-2 rounded-md transition-colors flex items-center"
              target="_blank"
              rel="noopener noreferrer"
            >
              Full Documentation <ExternalLink className="ml-1 h-4 w-4" />
            </a>
          </div>
        </div>
      </div>
      
      <div className="container mx-auto px-4 py-12">
        <div className="max-w-4xl mx-auto">
          <section id="getting-started" className="mb-12">
            <h2 className="text-2xl font-bold mb-4">Getting Started</h2>
            <p className="text-gray-700 mb-4">
              The PlayVote API allows you to integrate voting functionality into your own applications. 
              You can create competitions, manage contestants, collect votes, and retrieve results.
            </p>
            
            <div className="bg-gray-50 p-6 rounded-lg mb-6">
              <h3 className="text-lg font-semibold mb-2">Authentication</h3>
              <p className="text-gray-700 mb-4">
                All API requests require authentication using an API key. You can obtain your API key from your 
                <a href="/dashboard/api-keys" className="text-blue-600 hover:underline"> developer dashboard</a>.
              </p>
              <div className="bg-gray-100 p-4 rounded-md">
                <code className="text-sm">
                  Authorization: Bearer YOUR_API_KEY
                </code>
              </div>
            </div>
            
            <div className="bg-gray-50 p-6 rounded-lg">
              <h3 className="text-lg font-semibold mb-2">Base URL</h3>
              <p className="text-gray-700 mb-4">
                All API endpoints are relative to the following base URL:
              </p>
              <div className="bg-gray-100 p-4 rounded-md">
                <code className="text-sm">
                  https://api.playvote.com/v1
                </code>
              </div>
            </div>
          </section>
          
          <section className="mb-12">
            <h2 className="text-2xl font-bold mb-6">API Reference</h2>
            
            <div className="space-y-4">
              {apiEndpoints.map((endpoint) => (
                <div 
                  key={endpoint.id} 
                  className="border border-gray-200 rounded-lg overflow-hidden"
                >
                  <button
                    className="flex items-center justify-between w-full p-4 text-left bg-white hover:bg-gray-50 focus:outline-none"
                    onClick={() => toggleEndpoint(endpoint.id)}
                  >
                    <div className="flex items-center">
                      <span className={`inline-block px-2 py-1 text-xs font-bold rounded mr-3 ${
                        endpoint.method === 'GET' ? 'bg-blue-100 text-blue-800' :
                        endpoint.method === 'POST' ? 'bg-green-100 text-green-800' :
                        endpoint.method === 'PUT' ? 'bg-amber-100 text-amber-800' :
                        'bg-red-100 text-red-800'
                      }`}>
                        {endpoint.method}
                      </span>
                      <span className="font-medium">{endpoint.name}</span>
                    </div>
                    {expandedEndpoint === endpoint.id ? (
                      <ChevronUp className="h-5 w-5 text-gray-500" />
                    ) : (
                      <ChevronDown className="h-5 w-5 text-gray-500" />
                    )}
                  </button>
                  
                  {expandedEndpoint === endpoint.id && (
                    <div className="p-4 bg-gray-50 border-t border-gray-200">
                      <p className="text-gray-700 mb-4">{endpoint.description}</p>
                      
                      <div className="mb-4">
                        <h4 className="text-sm font-semibold mb-2">Endpoint</h4>
                        <div className="bg-gray-100 p-3 rounded-md">
                          <code className="text-sm font-mono">
                            {endpoint.endpoint}
                          </code>
                        </div>
                      </div>
                      
                      {endpoint.parameters && endpoint.parameters.length > 0 && (
                        <div className="mb-4">
                          <h4 className="text-sm font-semibold mb-2">Parameters</h4>
                          <div className="bg-white rounded-md overflow-hidden border border-gray-200">
                            <table className="min-w-full divide-y divide-gray-200">
                              <thead className="bg-gray-50">
                                <tr>
                                  <th scope="col" className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                    Name
                                  </th>
                                  <th scope="col" className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                    Type
                                  </th>
                                  <th scope="col" className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                    Required
                                  </th>
                                  <th scope="col" className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                    Description
                                  </th>
                                </tr>
                              </thead>
                              <tbody className="bg-white divide-y divide-gray-200">
                                {endpoint.parameters.map((param, index) => (
                                  <tr key={index}>
                                    <td className="px-4 py-2 whitespace-nowrap text-sm font-mono text-gray-900">
                                      {param.name}
                                    </td>
                                    <td className="px-4 py-2 whitespace-nowrap text-sm text-gray-500">
                                      {param.type}
                                    </td>
                                    <td className="px-4 py-2 whitespace-nowrap text-sm text-gray-500">
                                      {param.required ? 'Yes' : 'No'}
                                    </td>
                                    <td className="px-4 py-2 text-sm text-gray-500">
                                      {param.description}
                                    </td>
                                  </tr>
                                ))}
                              </tbody>
                            </table>
                          </div>
                        </div>
                      )}
                      
                      <div className="mb-4">
                        <h4 className="text-sm font-semibold mb-2">Responses</h4>
                        <div className="bg-white rounded-md overflow-hidden border border-gray-200">
                          <table className="min-w-full divide-y divide-gray-200">
                            <thead className="bg-gray-50">
                              <tr>
                                <th scope="col" className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                  Status
                                </th>
                                <th scope="col" className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                  Description
                                </th>
                              </tr>
                            </thead>
                            <tbody className="bg-white divide-y divide-gray-200">
                              {endpoint.responses.map((response, index) => (
                                <tr key={index}>
                                  <td className="px-4 py-2 whitespace-nowrap text-sm font-mono text-gray-900">
                                    {response.status}
                                  </td>
                                  <td className="px-4 py-2 text-sm text-gray-500">
                                    {response.description}
                                  </td>
                                </tr>
                              ))}
                            </tbody>
                          </table>
                        </div>
                      </div>
                      
                      <div>
                        <h4 className="text-sm font-semibold mb-2">Code Examples</h4>
                        <div className="bg-gray-800 rounded-md overflow-hidden">
                          <div className="flex border-b border-gray-700">
                            {endpoint.snippets.map((snippet, index) => (
                              <button
                                key={index}
                                className={`px-4 py-2 text-sm font-medium ${
                                  index === 0 ? 'bg-gray-700 text-white' : 'text-gray-400 hover:text-white'
                                }`}
                              >
                                {snippet.title}
                              </button>
                            ))}
                          </div>
                          
                          {endpoint.snippets.map((snippet, index) => (
                            index === 0 && (
                              <div key={index} className="relative">
                                <pre className="p-4 text-sm text-gray-300 overflow-x-auto">
                                  <code>{snippet.code}</code>
                                </pre>
                                <button
                                  className="absolute top-2 right-2 p-1 rounded-md bg-gray-700 hover:bg-gray-600 text-gray-300"
                                  onClick={() => copyToClipboard(snippet.code, `${endpoint.id}-${index}`)}
                                >
                                  {copiedSnippet === `${endpoint.id}-${index}` ? (
                                    <Check className="h-4 w-4" />
                                  ) : (
                                    <Copy className="h-4 w-4" />
                                  )}
                                </button>
                              </div>
                            )
                          ))}
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </section>
          
          <section className="mb-12">
            <h2 className="text-2xl font-bold mb-4">Rate Limits</h2>
            <p className="text-gray-700 mb-4">
              The API has rate limits to ensure fair usage and system stability. The default rate limits are:
            </p>
            <ul className="list-disc pl-6 mb-6 text-gray-700 space-y-1">
              <li>100 requests per minute for standard API keys</li>
              <li>1,000 requests per minute for premium API keys</li>
              <li>Custom limits available for enterprise customers</li>
            </ul>
            <p className="text-gray-700">
              Rate limit information is included in the response headers:
            </p>
            <div className="bg-gray-50 p-4 rounded-md mt-2">
              <code className="text-sm">
                X-RateLimit-Limit: 100<br />
                X-RateLimit-Remaining: 95<br />
                X-RateLimit-Reset: 1625097600
              </code>
            </div>
          </section>
          
          <section>
            <h2 className="text-2xl font-bold mb-4">Need Help?</h2>
            <p className="text-gray-700 mb-6">
              If you have any questions or need assistance with our API, please don't hesitate to reach out to our developer support team.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <a 
                href="https://docs.playvote.com"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-gray-50 p-6 rounded-lg hover:bg-gray-100 transition-colors block"
              >
                <h3 className="font-bold text-lg mb-2">Documentation</h3>
                <p className="text-gray-600 text-sm">
                  Explore our comprehensive API documentation with detailed guides and examples.
                </p>
              </a>
              <a 
                href="/contact"
                className="bg-gray-50 p-6 rounded-lg hover:bg-gray-100 transition-colors block"
              >
                <h3 className="font-bold text-lg mb-2">Contact Support</h3>
                <p className="text-gray-600 text-sm">
                  Get in touch with our developer support team for technical assistance.
                </p>
              </a>
            </div>
          </section>
        </div>
      </div>
    </>
  );
}
