import HeroSection from "../components/home/HeroSection";
import FeaturedVideos from "../components/home/FeaturedVideos";
import HowItWorks from "../components/home/HowItWorks";
import { topPlaysVideos, skillsChallengesVideos, goalOfMonthVideos } from "../data/mockData";
import { motion } from "framer-motion";
import { Trophy, ArrowRight, Star, Calendar, TrendingUp } from "lucide-react";
import { Link } from "react-router-dom";
import React from "react";

const HomePage: React.FC = () => {
  // Scroll to top on page load
  React.useEffect(() => {
    window.scrollTo(0, 0);
  }, []);
  
  return (
    <div className="min-h-screen bg-white">
      <HeroSection />
      
      <FeaturedVideos 
        title="Goal of the Month"
        subtitle="The most impressive goals from top leagues around the world"
        videos={goalOfMonthVideos}
      />
      
      <HowItWorks />
      
      {/* Category Highlights with Icons */}
      <section className="py-16 bg-gradient-to-b from-gray-50 to-white">
        <div className="container mx-auto px-4">
          <motion.div 
            className="text-center mb-12"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <div className="inline-flex items-center px-3 py-1 rounded-full bg-primary-50 text-primary-700 font-medium text-sm mb-3">
              <span>Trending Categories</span>
            </div>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4 tracking-tight">Explore by Category</h2>
            <p className="text-gray-600 max-w-2xl mx-auto text-lg">
              Find the most exciting plays across different sports categories
            </p>
          </motion.div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
            {[
              { 
                icon: <TrendingUp className="w-6 h-6 text-primary-600" />, 
                title: "Top Plays", 
                description: "Game-changing moments from various sports",
                link: "/category/top-plays"
              },
              { 
                icon: <Star className="w-6 h-6 text-primary-600" />, 
                title: "Skills Challenges", 
                description: "Athletes showing off their impressive skills and tricks",
                link: "/category/skills"
              },
              { 
                icon: <Calendar className="w-6 h-6 text-primary-600" />, 
                title: "Upcoming Events", 
                description: "Stay updated with the latest sports events and contests",
                link: "/events"
              }
            ].map((category, index) => (
              <motion.div
                key={index}
                className="bg-white rounded-xl shadow-card border border-gray-100 overflow-hidden hover:shadow-xl transition-all duration-300"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                whileHover={{ y: -5 }}
              >
                <Link to={category.link} className="block p-6 md:p-8">
                  <div className="bg-primary-50 w-14 h-14 rounded-xl flex items-center justify-center mb-5 shadow-sm">
                    {category.icon}
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-3">{category.title}</h3>
                  <p className="text-gray-600 mb-4">{category.description}</p>
                  <div className="flex items-center text-primary-600 font-medium">
                    Explore <ArrowRight className="ml-2 w-4 h-4" />
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
      
      <FeaturedVideos 
        title="Top Plays"
        subtitle="Game-changing moments from various sports"
        videos={topPlaysVideos}
      />
      
      <FeaturedVideos 
        title="Skills Challenges"
        subtitle="Athletes showing off their impressive skills and tricks"
        videos={skillsChallengesVideos}
      />
      
      {/* Active Contests CTA */}
      <section className="py-16 md:py-20 bg-gradient-to-r from-primary-600 to-primary-500 text-white relative overflow-hidden">
        {/* Decorative elements */}
        <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full -translate-y-1/2 translate-x-1/2 blur-2xl"></div>
        <div className="absolute bottom-0 left-0 w-48 h-48 bg-primary-400/20 rounded-full translate-y-1/2 -translate-x-1/2 blur-xl"></div>
        
        <div className="container mx-auto px-4 relative z-10">
          <motion.div 
            className="max-w-4xl mx-auto text-center"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
          >
            <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-white/20 backdrop-blur-sm mb-6">
              <Trophy className="text-white" size={36} />
            </div>
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Vote on Active Contests</h2>
            <p className="text-xl mb-8 opacity-90 max-w-2xl mx-auto">Discover exciting sports contests and vote for your favorite plays and athletes</p>
            
            <motion.div
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <Link 
                to="/contests"
                className="inline-flex items-center justify-center bg-white text-primary-600 font-semibold px-8 py-4 rounded-lg hover:bg-primary-50 transition-all shadow-lg hover:shadow-xl"
              >
                Browse All Contests <ArrowRight className="ml-2" size={18} />
              </Link>
            </motion.div>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default HomePage;
