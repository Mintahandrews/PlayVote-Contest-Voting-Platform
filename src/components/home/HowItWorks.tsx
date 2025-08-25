import { motion } from 'framer-motion';
import { ArrowRight, Award, ThumbsUp, Video, Users, Trophy, Star } from 'lucide-react';
import { Link } from 'react-router-dom';

const HowItWorks: React.FC = () => {
  const features = [
    {
      icon: <Video className="w-6 h-6 text-primary-600" />,
      title: 'Upload Your Plays',
      description: 'Share your best sports moments with our community. Upload videos directly from your device.'
    },
    {
      icon: <ThumbsUp className="w-6 h-6 text-primary-600" />,
      title: 'Vote & Comment',
      description: 'Vote for your favorite plays and leave comments to engage with other sports enthusiasts.'
    },
    {
      icon: <Trophy className="w-6 h-6 text-primary-600" />,
      title: 'Win Contests',
      description: 'Participate in weekly and monthly contests to win prizes and get your plays featured.'
    },
    {
      icon: <Users className="w-6 h-6 text-primary-600" />,
      title: 'Join Teams',
      description: 'Create or join teams to collaborate with other athletes and coaches in your sport.'
    },
    {
      icon: <Star className="w-6 h-6 text-primary-600" />,
      title: 'Get Discovered',
      description: 'Showcase your talent to scouts, coaches, and fans looking for the next big star.'
    },
    {
      icon: <Award className="w-6 h-6 text-primary-600" />,
      title: 'Earn Rewards',
      description: 'Earn badges, points, and real rewards as you climb the leaderboards with your plays.'
    }
  ];

  return (
    <section className="py-20 bg-gradient-to-b from-white to-gray-50">
      <div className="container mx-auto px-4">
        <motion.div 
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <div className="inline-flex items-center px-3 py-1 rounded-full bg-primary-50 text-primary-700 font-medium text-sm mb-3">
            <span>Simple Process</span>
          </div>
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4 tracking-tight">How VoteStash Works</h2>
          <p className="text-gray-600 max-w-2xl mx-auto text-lg">
            VoteStash is the ultimate platform for sports enthusiasts to share, vote, and celebrate the best plays across all sports.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8 mb-16">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              className="bg-white p-6 md:p-8 rounded-xl shadow-card border border-gray-100 hover:border-primary-100 hover:shadow-xl transition-all duration-300"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ y: -5 }}
            >
              <div className="bg-primary-50 w-14 h-14 rounded-xl flex items-center justify-center mb-5 shadow-sm">
                {feature.icon}
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">{feature.title}</h3>
              <p className="text-gray-600 leading-relaxed">{feature.description}</p>
            </motion.div>
          ))}
        </div>

        <motion.div 
          className="relative bg-gradient-to-r from-primary-600 to-primary-500 rounded-2xl p-8 md:p-12 text-white text-center overflow-hidden"
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          {/* Decorative elements */}
          <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full -translate-y-1/2 translate-x-1/2 blur-2xl"></div>
          <div className="absolute bottom-0 left-0 w-48 h-48 bg-primary-400/20 rounded-full translate-y-1/2 -translate-x-1/2 blur-xl"></div>
          
          <div className="relative z-10">
            <h3 className="text-2xl md:text-3xl font-bold mb-4">Ready to showcase your skills?</h3>
            <p className="mb-6 max-w-2xl mx-auto text-primary-50">Join thousands of sports enthusiasts already sharing and voting on the best plays.</p>
            
            <div className="flex flex-col md:flex-row justify-center items-center gap-6 mb-8">
              <Link 
                to="/signup"
                className="bg-white text-primary-600 font-medium px-6 py-3 rounded-lg hover:bg-primary-50 transition-all inline-flex items-center shadow-lg hover:shadow-xl w-full md:w-auto justify-center"
              >
                Get Started <ArrowRight className="ml-2 w-4 h-4" />
              </Link>
              
              <Link 
                to="/contests"
                className="bg-primary-700/30 backdrop-blur-sm text-white font-medium px-6 py-3 rounded-lg hover:bg-primary-700/50 transition-colors inline-flex items-center border border-primary-400/30 w-full md:w-auto justify-center"
              >
                View Contests <Trophy className="ml-2 w-4 h-4" />
              </Link>
            </div>
            
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 md:gap-4 max-w-3xl mx-auto">
              {[
                { value: '1K+', label: 'Organizations' },
                { value: '87%', label: 'Engagement Increase' },
                { value: '5M+', label: 'Monthly Votes' },
                { value: '24/7', label: 'Support' }
              ].map((stat, index) => (
                <motion.div 
                  key={index} 
                  className="bg-white/10 backdrop-blur-sm p-4 rounded-lg border border-white/10"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.3, delay: index * 0.1 }}
                >
                  <div className="text-2xl md:text-3xl font-bold">{stat.value}</div>
                  <div className="text-primary-50 text-sm">{stat.label}</div>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default HowItWorks;
