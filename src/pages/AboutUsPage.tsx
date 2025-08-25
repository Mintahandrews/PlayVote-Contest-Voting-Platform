import { Link } from "react-router-dom";
import { ArrowRight, Award, Globe, Heart, Users } from "lucide-react";

// Team member interface
interface TeamMember {
  name: string;
  role: string;
  bio: string;
  imageUrl: string;
}

export default function AboutUsPage() {
  // Sample team members data
  const teamMembers: TeamMember[] = [
    {
      name: "Sarah Johnson",
      role: "CEO & Co-Founder",
      bio: "Former product lead at a major social platform with 10+ years experience in audience engagement and gamification.",
      imageUrl:
        "https://images.unsplash.com/photo-1494790108377-be9c29b29330?ixlib=rb-1.2.1&ixid=eyJhcHBfaWQiOjEyMDd9&auto=format&fit=facearea&facepad=8&w=1024&h=1024&q=80",
    },
    {
      name: "Michael Chen",
      role: "CTO & Co-Founder",
      bio: "Full-stack developer with expertise in real-time applications and scalable voting systems.",
      imageUrl:
        "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?ixlib=rb-1.2.1&ixid=eyJhcHBfaWQiOjEyMDd9&auto=format&fit=facearea&facepad=8&w=1024&h=1024&q=80",
    },
    {
      name: "Aisha Patel",
      role: "Head of Design",
      bio: "Award-winning UX/UI designer focused on creating engaging and accessible user experiences.",
      imageUrl:
        "https://images.unsplash.com/photo-1517841905240-472988babdf9?ixlib=rb-1.2.1&ixid=eyJhcHBfaWQiOjEyMDd9&auto=format&fit=facearea&facepad=8&w=1024&h=1024&q=80",
    },
    {
      name: "David Rodriguez",
      role: "Head of Marketing",
      bio: "Digital marketing strategist with experience growing engagement platforms in competitive markets.",
      imageUrl:
        "https://images.unsplash.com/photo-1519345182560-3f2917c472ef?ixlib=rb-1.2.1&ixid=eyJhcHBfaWQiOjEyMDd9&auto=format&fit=facearea&facepad=8&w=1024&h=1024&q=80",
    },
    {
      name: "Emma Wilson",
      role: "Customer Success Lead",
      bio: "Passionate about helping creators and brands build meaningful connections with their audiences.",
      imageUrl:
        "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?ixlib=rb-1.2.1&ixid=eyJhcHBfaWQiOjEyMDd9&auto=format&fit=facearea&facepad=8&w=1024&h=1024&q=80",
    },
    {
      name: "James Taylor",
      role: "Lead Developer",
      bio: "Backend specialist with expertise in secure voting systems and real-time data processing.",
      imageUrl:
        "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-1.2.1&ixid=eyJhcHBfaWQiOjEyMDd9&auto=format&fit=facearea&facepad=8&w=1024&h=1024&q=80",
    },
  ];

  return (
    <>
      {/* Hero section */}
      <div className="relative bg-white overflow-hidden">
        <div className="max-w-7xl mx-auto">
          <div className="relative z-10 pb-8 bg-white sm:pb-16 md:pb-20 lg:max-w-2xl lg:w-full lg:pb-28 xl:pb-32">
            <main className="mt-10 mx-auto max-w-7xl px-4 sm:mt-12 sm:px-6 lg:mt-16 lg:px-8 xl:mt-20">
              <div className="sm:text-center lg:text-left">
                <h1 className="text-4xl tracking-tight font-extrabold text-gray-900 sm:text-5xl md:text-6xl">
                  <span className="block">Transforming how</span>
                  <span className="block text-blue-600">audiences engage</span>
                </h1>
                <p className="mt-3 text-base text-gray-500 sm:mt-5 sm:text-lg sm:max-w-xl sm:mx-auto md:mt-5 md:text-xl lg:mx-0">
                  At PlayVote, we're on a mission to make audience participation
                  more engaging, interactive, and meaningful for creators and
                  their communities.
                </p>
                <div className="mt-5 sm:mt-8 sm:flex sm:justify-center lg:justify-start">
                  <div className="rounded-md shadow">
                    <Link
                      to="/register"
                      className="w-full flex items-center justify-center px-8 py-3 border border-transparent text-base font-medium rounded-md text-white bg-blue-600 hover:bg-blue-700 md:py-4 md:text-lg md:px-10"
                    >
                      Get started
                    </Link>
                  </div>
                  <div className="mt-3 sm:mt-0 sm:ml-3">
                    <Link
                      to="/contact"
                      className="w-full flex items-center justify-center px-8 py-3 border border-gray-300 text-base font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50 md:py-4 md:text-lg md:px-10"
                    >
                      Contact us
                    </Link>
                  </div>
                </div>
              </div>
            </main>
          </div>
        </div>
        <div className="lg:absolute lg:inset-y-0 lg:right-0 lg:w-1/2">
          <img
            className="h-56 w-full object-cover sm:h-72 md:h-96 lg:w-full lg:h-full"
            src="https://images.unsplash.com/photo-1556761175-4b46a572b786?ixlib=rb-1.2.1&ixid=eyJhcHBfaWQiOjEyMDd9&auto=format&fit=crop&w=1567&q=80"
            alt="People collaborating"
          />
        </div>
      </div>

      {/* Our story section */}
      <div className="bg-white py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="lg:grid lg:grid-cols-2 lg:gap-8 lg:items-center">
            <div>
              <h2 className="text-3xl font-extrabold text-gray-900 sm:text-4xl">
                Our Story
              </h2>
              <p className="mt-3 max-w-3xl text-lg text-gray-500">
                PlayVote was born from a simple observation: traditional voting
                and polling systems were outdated, boring, and failed to capture
                the excitement of audience participation.
              </p>
              <p className="mt-3 max-w-3xl text-lg text-gray-500">
                Founded in 2022 by Sarah Johnson and Michael Chen, PlayVote
                started as a side project to help a local sports bar run more
                engaging game day predictions. What began as a simple tool
                quickly evolved as we saw the potential to transform how
                creators, brands, and communities engage with their audiences.
              </p>
              <p className="mt-3 max-w-3xl text-lg text-gray-500">
                Today, PlayVote powers thousands of interactive contests, polls,
                and prediction games across sports, entertainment, education,
                and community events. Our platform has facilitated over 10
                million votes, helping creators build deeper connections with
                their audiences.
              </p>
            </div>
            <div className="mt-10 lg:mt-0">
              <div className="pl-4 -ml-16 relative lg:ml-0 lg:pl-0">
                <img
                  className="w-full rounded-xl shadow-xl ring-1 ring-black ring-opacity-5 lg:absolute lg:left-0 lg:h-full lg:w-auto lg:max-w-none"
                  src="https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?ixlib=rb-1.2.1&ixid=eyJhcHBfaWQiOjEyMDd9&auto=format&fit=crop&w=1350&q=80"
                  alt="Team collaborating"
                />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Values section */}
      <div className="bg-blue-700 py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h2 className="text-3xl font-extrabold text-white sm:text-4xl">
              Our Values
            </h2>
            <p className="mt-4 max-w-2xl text-xl text-blue-200 mx-auto">
              The principles that guide everything we do at PlayVote
            </p>
          </div>

          <div className="mt-16">
            <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-4">
              <div className="bg-white rounded-lg shadow-lg p-6">
                <div className="bg-blue-100 rounded-lg p-3 inline-block">
                  <Users className="h-6 w-6 text-blue-700" />
                </div>
                <h3 className="mt-4 text-lg font-medium text-gray-900">
                  Community First
                </h3>
                <p className="mt-2 text-base text-gray-500">
                  We believe in the power of community engagement and design our
                  platform to foster meaningful connections.
                </p>
              </div>

              <div className="bg-white rounded-lg shadow-lg p-6">
                <div className="bg-blue-100 rounded-lg p-3 inline-block">
                  <Award className="h-6 w-6 text-blue-700" />
                </div>
                <h3 className="mt-4 text-lg font-medium text-gray-900">
                  Excellence
                </h3>
                <p className="mt-2 text-base text-gray-500">
                  We're committed to building the best platform possible with
                  attention to detail and continuous improvement.
                </p>
              </div>

              <div className="bg-white rounded-lg shadow-lg p-6">
                <div className="bg-blue-100 rounded-lg p-3 inline-block">
                  <Heart className="h-6 w-6 text-blue-700" />
                </div>
                <h3 className="mt-4 text-lg font-medium text-gray-900">
                  Passion
                </h3>
                <p className="mt-2 text-base text-gray-500">
                  We're genuinely excited about helping creators engage their
                  audiences in new and exciting ways.
                </p>
              </div>

              <div className="bg-white rounded-lg shadow-lg p-6">
                <div className="bg-blue-100 rounded-lg p-3 inline-block">
                  <Globe className="h-6 w-6 text-blue-700" />
                </div>
                <h3 className="mt-4 text-lg font-medium text-gray-900">
                  Inclusivity
                </h3>
                <p className="mt-2 text-base text-gray-500">
                  We design for accessibility and work to make our platform
                  welcoming and usable for everyone.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Team section */}
      <div className="bg-white py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h2 className="text-3xl font-extrabold text-gray-900 sm:text-4xl">
              Meet Our Team
            </h2>
            <p className="mt-4 max-w-2xl text-xl text-gray-500 mx-auto">
              The passionate people behind PlayVote
            </p>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {teamMembers.map((member) => (
              <div
                key={member.name}
                className="bg-white overflow-hidden shadow-lg rounded-lg"
              >
                <img
                  className="w-full h-64 object-cover"
                  src={member.imageUrl}
                  alt={member.name}
                />
                <div className="px-6 py-4">
                  <h3 className="text-lg font-medium text-gray-900">
                    {member.name}
                  </h3>
                  <p className="text-sm text-blue-600">{member.role}</p>
                  <p className="mt-3 text-base text-gray-500">{member.bio}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Stats section */}
      <div className="bg-gray-50 py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h2 className="text-3xl font-extrabold text-gray-900 sm:text-4xl">
              PlayVote by the Numbers
            </h2>
            <p className="mt-4 max-w-2xl text-xl text-gray-500 mx-auto">
              Our impact since launching in 2022
            </p>
          </div>

          <div className="mt-16 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {[
              { label: "Active Users", value: "50,000+" },
              { label: "Contests Created", value: "25,000+" },
              { label: "Votes Cast", value: "10M+" },
              { label: "Countries Reached", value: "45+" },
            ].map((stat) => (
              <div
                key={stat.label}
                className="bg-white overflow-hidden shadow-lg rounded-lg px-6 py-8 text-center"
              >
                <p className="text-4xl font-extrabold text-blue-600">
                  {stat.value}
                </p>
                <p className="mt-2 text-lg font-medium text-gray-900">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* CTA section */}
      <div className="bg-blue-700">
        <div className="max-w-2xl mx-auto py-16 px-4 text-center sm:py-20 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-extrabold text-white sm:text-4xl">
            Ready to transform how you engage your audience?
          </h2>
          <p className="mt-4 text-lg leading-6 text-blue-200">
            Join thousands of creators who use PlayVote to build deeper
            connections with their communities.
          </p>
          <div className="mt-8 flex justify-center">
            <div className="inline-flex rounded-md shadow">
              <Link
                to="/register"
                className="inline-flex items-center justify-center px-5 py-3 border border-transparent text-base font-medium rounded-md text-blue-700 bg-white hover:bg-blue-50"
              >
                Get started for free
              </Link>
            </div>
            <div className="ml-3 inline-flex">
              <Link
                to="/contact"
                className="inline-flex items-center justify-center px-5 py-3 border border-transparent text-base font-medium rounded-md text-white bg-blue-800 hover:bg-blue-900"
              >
                Contact our team <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
