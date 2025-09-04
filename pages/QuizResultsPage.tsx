
import React from 'react';
import { Link } from 'react-router-dom';
import Card from '../components/Card';
import { ScienceIcon } from '../components/icons/ScienceIcon';
import { CommerceIcon } from '../components/icons/CommerceIcon';
import { ArtsIcon } from '../components/icons/ArtsIcon';
import { Stream } from '../types';

const recommendationData = [
    { 
        stream: Stream.Science, 
        icon: <ScienceIcon className="w-10 h-10 text-blue-500"/>,
        score: 85,
        color: 'blue',
        description: "Your answers show a strong aptitude for logical reasoning and problem-solving. You enjoy subjects that are analytical and inquiry-based.",
        courses: ["B.Sc (Physics)", "B.Tech (CS)", "MBBS"],
    },
    { 
        stream: Stream.Commerce, 
        icon: <CommerceIcon className="w-10 h-10 text-green-500"/>,
        score: 72,
        color: 'green',
        description: "You have an interest in business, finance, and economics. You are practical and organized, making you a good fit for this field.",
        courses: ["B.Com", "BBA", "CA"],
    },
    { 
        stream: Stream.Arts, 
        icon: <ArtsIcon className="w-10 h-10 text-red-500"/>,
        score: 65,
        color: 'red',
        description: "You are creative, expressive, and interested in understanding human society and culture. This stream offers diverse career options.",
        courses: ["B.A. (English)", "Journalism", "Law"],
    },
];

const QuizResultsPage: React.FC = () => {
  const topRecommendation = recommendationData[0];
  const otherRecommendations = recommendationData.slice(1);

  return (
    <div className="max-w-4xl mx-auto">
      <div className="text-center mb-8">
        <h1 className="text-4xl font-extrabold text-gray-800">Your Quiz Results</h1>
        <p className="text-lg text-gray-600 mt-2">Based on your answers, here are our personalized recommendations.</p>
      </div>

      {/* Top Recommendation */}
      <Card className={`border-t-4 border-${topRecommendation.color}-500 mb-8`}>
        <div className="p-8">
            <span className="text-sm font-bold uppercase tracking-wider text-sky-600">Top Recommendation</span>
            <div className="flex items-center my-4">
                {topRecommendation.icon}
                <h2 className="text-3xl font-bold text-gray-800 ml-4">{topRecommendation.stream}</h2>
                <span className={`ml-auto text-3xl font-bold text-${topRecommendation.color}-500`}>{topRecommendation.score}% Match</span>
            </div>
            <p className="text-gray-600 mb-4">{topRecommendation.description}</p>
            <div className="mt-4">
                <h4 className="font-semibold mb-2">Suggested Courses:</h4>
                <div className="flex flex-wrap gap-2">
                    {topRecommendation.courses.map(course => (
                        <span key={course} className={`bg-${topRecommendation.color}-100 text-${topRecommendation.color}-800 px-3 py-1 rounded-full text-sm`}>{course}</span>
                    ))}
                </div>
            </div>
        </div>
      </Card>
      
      {/* Other Recommendations */}
      <div>
        <h3 className="text-2xl font-bold text-gray-800 mb-4 text-center">Other Potential Paths</h3>
        <div className="grid md:grid-cols-2 gap-6">
            {otherRecommendations.map(rec => (
                 <Card key={rec.stream} className={`border-t-4 border-${rec.color}-400`}>
                    <div className="p-6">
                        <div className="flex items-center mb-3">
                            {rec.icon}
                            <h3 className="text-2xl font-bold text-gray-800 ml-3">{rec.stream}</h3>
                            <span className={`ml-auto text-2xl font-bold text-${rec.color}-500`}>{rec.score}%</span>
                        </div>
                        <p className="text-sm text-gray-600 mb-3">{rec.description}</p>
                         <h4 className="font-semibold text-sm mb-2">Courses to consider:</h4>
                        <div className="flex flex-wrap gap-1">
                            {rec.courses.map(course => (
                                <span key={course} className={`bg-${rec.color}-100 text-${rec.color}-800 px-2 py-0.5 rounded-full text-xs`}>{course}</span>
                            ))}
                        </div>
                    </div>
                </Card>
            ))}
        </div>
      </div>
      
      {/* Actions */}
      <div className="mt-10 text-center">
        <p className="text-gray-600 mb-4">Ready to take the next step?</p>
        <div className="flex justify-center space-x-4">
            <Link to="/discover" className="bg-sky-600 text-white px-8 py-3 rounded-full font-semibold shadow-lg hover:bg-sky-700 transition-colors">
                Explore Courses & Colleges
            </Link>
             <button className="bg-white text-gray-700 px-6 py-3 rounded-full font-semibold shadow-lg border border-gray-300 hover:bg-gray-50">
                Share My Results
            </button>
        </div>
      </div>
    </div>
  );
};

export default QuizResultsPage;
