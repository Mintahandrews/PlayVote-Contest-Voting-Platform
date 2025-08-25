import { motion } from 'framer-motion';

export default function HowItWorksPage() {
  const steps = [
    {
      title: 'Create an Account',
      description: 'Sign up for a free account to start participating in contests, polls, and predictions.',
      icon: '👤',
    },
    {
      title: 'Browse Contests',
      description: 'Explore ongoing contests across various categories like music, sports, entertainment, and more.',
      icon: '🔍',
    },
    {
      title: 'Vote for Your Favorites',
      description: 'Use your votes to support your favorite contestants. Purchase vote packages to get more voting power.',
      icon: '🗳️',
    },
    {
      title: 'Make Predictions',
      description: 'Predict contest outcomes and earn points for correct predictions to climb the leaderboard.',
      icon: '🔮',
    },
    {
      title: 'Participate in Polls',
      description: 'Share your opinion by participating in community polls related to contests.',
      icon: '📊',
    },
    {
      title: 'Create Your Own Contest',
      description: 'Premium subscribers can create and manage their own contests, polls, and engage with the community.',
      icon: '✨',
    },
  ];

  const fadeIn = {
    hidden: { opacity: 0, y: 20 },
    visible: (i: number) => ({
      opacity: 1,
      y: 0,
      transition: {
        delay: i * 0.1,
        duration: 0.5,
      },
    }),
  };

  return (
    <div className="container mx-auto px-4 py-12">
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="text-center mb-12"
      >
        <h1 className="text-4xl font-bold mb-4">How PlayVote Works</h1>
        <p className="text-xl text-gray-600 max-w-3xl mx-auto">
          PlayVote is a platform that lets you vote in contests, make predictions, and engage with communities around your favorite events.
        </p>
      </motion.div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
        {steps.map((step, index) => (
          <motion.div
            key={index}
            custom={index}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={fadeIn}
            className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow"
          >
            <div className="text-4xl mb-4">{step.icon}</div>
            <h3 className="text-xl font-semibold mb-2">{step.title}</h3>
            <p className="text-gray-600">{step.description}</p>
          </motion.div>
        ))}
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="bg-gradient-to-r from-amber-500 to-amber-600 rounded-xl p-8 text-white text-center"
      >
        <h2 className="text-3xl font-bold mb-4">Ready to Get Started?</h2>
        <p className="text-xl mb-6">Join thousands of users already enjoying PlayVote!</p>
        <div className="flex flex-wrap justify-center gap-4">
          <a
            href="/auth/register"
            className="px-6 py-3 bg-white text-amber-600 font-medium rounded-lg hover:bg-gray-100 transition-colors"
          >
            Sign Up Now
          </a>
          <a
            href="/contests"
            className="px-6 py-3 bg-transparent border-2 border-white text-white font-medium rounded-lg hover:bg-white/10 transition-colors"
          >
            Browse Contests
          </a>
        </div>
      </motion.div>

      <div className="mt-16">
        <h2 className="text-2xl font-bold mb-6 text-center">Frequently Asked Questions</h2>
        <div className="max-w-3xl mx-auto space-y-4">
          <div className="bg-white rounded-lg shadow p-6">
            <h3 className="font-semibold text-lg mb-2">How do I earn votes?</h3>
            <p className="text-gray-600">You can purchase vote packages from our store or earn bonus votes by participating regularly in the platform activities.</p>
          </div>
          <div className="bg-white rounded-lg shadow p-6">
            <h3 className="font-semibold text-lg mb-2">Can I create my own contest?</h3>
            <p className="text-gray-600">Yes! Premium subscribers can create and manage their own contests. Upgrade your account to access these features.</p>
          </div>
          <div className="bg-white rounded-lg shadow p-6">
            <h3 className="font-semibold text-lg mb-2">How do predictions work?</h3>
            <p className="text-gray-600">Make predictions about contest outcomes and earn points based on accuracy. Higher confidence levels mean more points for correct predictions, but also more points lost for incorrect ones.</p>
          </div>
          <div className="bg-white rounded-lg shadow p-6">
            <h3 className="font-semibold text-lg mb-2">Is my payment information secure?</h3>
            <p className="text-gray-600">Absolutely! We use industry-standard encryption and secure payment processors. We never store your full credit card information on our servers.</p>
          </div>
        </div>
      </div>
    </div>
  );
}
