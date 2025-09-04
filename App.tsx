import React from 'react';
import { HashRouter, Routes, Route, useLocation } from 'react-router-dom';

import Header from './components/Header';
import Footer from './components/Footer';
import LandingPage from './pages/LandingPage';
import AuthPage from './pages/AuthPage';
import HomePage from './pages/HomePage';
import DiscoverPage from './pages/DiscoverPage';
import QuizPage from './pages/QuizPage';
import QuizResultsPage from './pages/QuizResultsPage';
import TimelinePage from './pages/TimelinePage';
import LibraryPage from './pages/LibraryPage';
import ProfilePage from './pages/ProfilePage';
import CourseDetailPage from './pages/CourseDetailPage';
import CollegeDetailPage from './pages/CollegeDetailPage';

const MainLayout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  return (
    <div className="flex flex-col min-h-screen bg-gray-50">
      <Header />
      <main className="flex-grow container mx-auto px-4 py-8">
        {children}
      </main>
      <Footer />
    </div>
  );
};

const AppContent: React.FC = () => {
    const location = useLocation();
    const isAuthPage = location.pathname === '/' || location.pathname === '/auth';

    if (isAuthPage) {
        return (
            <Routes>
                <Route path="/" element={<LandingPage />} />
                <Route path="/auth" element={<AuthPage />} />
            </Routes>
        );
    }
    
    return (
        <MainLayout>
            <Routes>
                <Route path="/home" element={<HomePage />} />
                <Route path="/discover" element={<DiscoverPage />} />
                <Route path="/quiz/results" element={<QuizResultsPage />} />
                <Route path="/quiz" element={<QuizPage />} />
                <Route path="/timeline" element={<TimelinePage />} />
                <Route path="/library" element={<LibraryPage />} />
                <Route path="/profile" element={<ProfilePage />} />
                <Route path="/courses/:id" element={<CourseDetailPage />} />
                <Route path="/colleges/:id" element={<CollegeDetailPage />} />
            </Routes>
        </MainLayout>
    );
};


const App: React.FC = () => {
  return (
    <HashRouter>
        <AppContent />
    </HashRouter>
  );
};

export default App;