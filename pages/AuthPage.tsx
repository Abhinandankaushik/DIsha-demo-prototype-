import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom'; // Updated import for React Router v6

const AuthPage: React.FC = () => {
  const navigate = useNavigate(); // Updated hook for React Router v6
  const [phoneNumber, setPhoneNumber] = useState('');

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    // Validate phone number
    if (phoneNumber.length === 10 && /^\d+$/.test(phoneNumber)) {
      navigate('/home'); // Updated navigation method
    }
  };

  const handleGoogleSignIn = () => {
    navigate('/home'); // Updated navigation method
  };
    
  return (
    <div className="min-h-screen flex items-center justify-center bg-sky-50">
      <div className="w-full max-w-md p-8 space-y-8 bg-white rounded-xl shadow-lg">
        <div>
          <h2 className="text-center text-3xl font-extrabold text-gray-900">
            Sign in to Disha
          </h2>
          <p className="mt-2 text-center text-sm text-gray-600">
            to start planning your future
          </p>
        </div>
        <form className="mt-8 space-y-6" onSubmit={handleLogin}>
          <div className="rounded-md shadow-sm -space-y-px">
            <div>
              <label htmlFor="phone-number" className="sr-only">Phone Number</label>
              <input 
                id="phone-number" 
                name="phone" 
                type="tel" 
                autoComplete="tel" 
                required 
                value={phoneNumber}
                onChange={(e) => setPhoneNumber(e.target.value)}
                className="appearance-none rounded-md relative block w-full px-3 py-3 border border-gray-300 placeholder-gray-500 text-gray-900 focus:outline-none focus:ring-sky-500 focus:border-sky-500 focus:z-10 sm:text-sm" 
                placeholder="Enter your 10-digit phone number"
              />
            </div>
          </div>

          <div>
            <button type="submit" className="group relative w-full flex justify-center py-3 px-4 border border-transparent text-sm font-medium rounded-md text-white bg-sky-600 hover:bg-sky-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-sky-500">
              Send OTP
            </button>
          </div>
        </form>
        <div className="relative flex py-2 items-center">
            <div className="flex-grow border-t border-gray-300"></div>
            <span className="flex-shrink mx-4 text-gray-500">Or continue with</span>
            <div className="flex-grow border-t border-gray-300"></div>
        </div>
        <div>
            <button 
              onClick={handleGoogleSignIn} 
              className="group relative w-full flex justify-center py-3 px-4 border border-gray-300 text-sm font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-sky-500"
            >
                <svg className="w-5 h-5 mr-2" viewBox="0 0 48 48">
                    <path fill="#4285F4" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z"></path>
                    <path fill="#34A853" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z"></path>
                    <path fill="#FBBC05" d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z"></path>
                    <path fill="#EA4335" d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.52 1.7-5.94 2.68-9.16 2.68-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z"></path>
                    <path fill="none" d="M0 0h48v48H0z"></path>
                </svg>
                Sign in with Google
            </button>
        </div>
        <div className="text-sm text-center">
            <a href="#" className="font-medium text-sky-600 hover:text-sky-500">
                Parent/Teacher? Switch mode
            </a>
        </div>
      </div>
    </div>
  );
};

export default AuthPage;