import { useState, useEffect } from 'react';
import { Clock } from 'lucide-react';

interface CountdownTimerProps {
  endDate: string;
}

const CountdownTimer = ({ endDate }: CountdownTimerProps) => {
  const [timeLeft, setTimeLeft] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0
  });
  
  const [isActive, setIsActive] = useState(true);
  
  useEffect(() => {
    const calculateTimeLeft = () => {
      const difference = new Date(endDate).getTime() - new Date().getTime();
      
      if (difference <= 0) {
        setIsActive(false);
        return {
          days: 0,
          hours: 0,
          minutes: 0,
          seconds: 0
        };
      }
      
      return {
        days: Math.floor(difference / (1000 * 60 * 60 * 24)),
        hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
        minutes: Math.floor((difference / 1000 / 60) % 60),
        seconds: Math.floor((difference / 1000) % 60)
      };
    };
    
    setTimeLeft(calculateTimeLeft());
    
    const timer = setInterval(() => {
      setTimeLeft(calculateTimeLeft());
    }, 1000);
    
    return () => clearInterval(timer);
  }, [endDate]);
  
  if (!isActive) {
    return (
      <div className="bg-gray-100 rounded-lg p-4 flex items-center justify-center">
        <span className="text-gray-600 font-medium">Contest has ended</span>
      </div>
    );
  }
  
  return (
    <div className="bg-amber-50 rounded-lg p-4">
      <div className="flex items-center mb-2">
        <Clock size={18} className="text-amber-600 mr-2" />
        <h3 className="text-sm font-medium text-gray-700">Contest ends in</h3>
      </div>
      
      <div className="grid grid-cols-4 gap-2 text-center">
        <div className="bg-white rounded-md p-2 shadow-sm">
          <div className="text-xl font-bold text-amber-600">{timeLeft.days}</div>
          <div className="text-xs text-gray-500">Days</div>
        </div>
        <div className="bg-white rounded-md p-2 shadow-sm">
          <div className="text-xl font-bold text-amber-600">{timeLeft.hours}</div>
          <div className="text-xs text-gray-500">Hours</div>
        </div>
        <div className="bg-white rounded-md p-2 shadow-sm">
          <div className="text-xl font-bold text-amber-600">{timeLeft.minutes}</div>
          <div className="text-xs text-gray-500">Minutes</div>
        </div>
        <div className="bg-white rounded-md p-2 shadow-sm">
          <div className="text-xl font-bold text-amber-600">{timeLeft.seconds}</div>
          <div className="text-xs text-gray-500">Seconds</div>
        </div>
      </div>
    </div>
  );
};

export default CountdownTimer;
