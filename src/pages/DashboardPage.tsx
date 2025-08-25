import { useEffect } from "react";
import { useNavigate } from "react-router-dom";

const DashboardPage = () => {
  const navigate = useNavigate();
  
  useEffect(() => {
    // For demo purposes, redirect back to home page
    // In a real app, this would be a protected route with a dashboard
    const timer = setTimeout(() => {
      navigate("/");
    }, 3000);
    
    return () => clearTimeout(timer);
  }, [navigate]);

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
      <div className="text-center max-w-md">
        <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
          <svg className="w-8 h-8 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path>
          </svg>
        </div>
        <h1 className="text-2xl font-bold mb-2">Welcome to VoteStash!</h1>
        <p className="text-gray-600 mb-4">
          Your account has been created successfully. In a real application, this would be your dashboard.
        </p>
        <p className="text-blue-600">
          Redirecting back to home page...
        </p>
      </div>
    </div>
  );
};

export default DashboardPage;
