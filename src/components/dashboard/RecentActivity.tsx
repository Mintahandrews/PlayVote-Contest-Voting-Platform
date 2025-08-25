import { CircleCheck, Clock, DollarSign, Star, ThumbsUp, Users } from 'lucide-react';

const RecentActivity = () => {
  const activities = [
    {
      id: 1,
      type: 'vote',
      description: 'Goal of the Month received 156 new votes',
      time: '5 minutes ago',
      icon: <ThumbsUp size={16} className="text-blue-500" />,
      color: 'bg-blue-100',
    },
    {
      id: 2,
      type: 'contest',
      description: 'New contest "Best Dunk" was created',
      time: '2 hours ago',
      icon: <Star size={16} className="text-amber-500" />,
      color: 'bg-amber-100',
    },
    {
      id: 3,
      type: 'revenue',
      description: 'You earned $245.50 from paid votes today',
      time: '3 hours ago',
      icon: <DollarSign size={16} className="text-green-500" />,
      color: 'bg-green-100',
    },
    {
      id: 4,
      type: 'user',
      description: '32 new fans joined your platform',
      time: '5 hours ago',
      icon: <Users size={16} className="text-purple-500" />,
      color: 'bg-purple-100',
    },
    {
      id: 5,
      type: 'contest',
      description: '"Player of the Match" contest ended',
      time: '1 day ago',
      icon: <CircleCheck size={16} className="text-red-500" />,
      color: 'bg-red-100',
    },
    {
      id: 6,
      type: 'scheduled',
      description: '"Weekly Highlights" contest is scheduled to start tomorrow',
      time: '1 day ago',
      icon: <Clock size={16} className="text-indigo-500" />,
      color: 'bg-indigo-100',
    },
  ];

  return (
    <div className="bg-white rounded-xl shadow-sm overflow-hidden">
      <div className="p-5 border-b border-gray-200">
        <h2 className="text-lg font-semibold text-gray-900">Recent Activity</h2>
      </div>
      
      <div className="p-5">
        <div className="flow-root">
          <ul className="-mb-8">
            {activities.map((activity, index) => (
              <li key={activity.id}>
                <div className="relative pb-8">
                  {index !== activities.length - 1 ? (
                    <span
                      className="absolute top-5 left-5 -ml-px h-full w-0.5 bg-gray-200"
                      aria-hidden="true"
                    />
                  ) : null}
                  <div className="relative flex items-start space-x-3">
                    <div className={`relative p-2 rounded-full ${activity.color}`}>
                      {activity.icon}
                    </div>
                    <div className="min-w-0 flex-1">
                      <div>
                        <p className="text-sm text-gray-900">{activity.description}</p>
                        <p className="mt-1 text-xs text-gray-500">{activity.time}</p>
                      </div>
                    </div>
                  </div>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
};

export default RecentActivity;
