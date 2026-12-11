import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AppStoreProvider } from './hooks/useAppStore';
import PortalLayout from './layouts/PortalLayout';

import HomePage from './pages/HomePage';
import CampusNewsPage from './pages/CampusNewsPage';
import ArticleDetailPage from './pages/ArticleDetailPage';
import TechRadarPage from './pages/TechRadarPage';
import AchievementsPage from './pages/AchievementsPage';
import MagazineLibraryPage from './pages/MagazineLibraryPage';
import CampusVoiceModule from './modules/campus-voice/CampusVoiceModule';
import PollsModule from './modules/polls/PollsModule';
import CalendarModule from './modules/calendar/CalendarModule';
import AlumniCornerPage from './pages/AlumniCornerPage';
import WeeklyDigestPage from './pages/WeeklyDigestPage';
import AudioNewsPage from './pages/AudioNewsPage';
import MySpacePage from './pages/MySpacePage';
import GamesZonePage from './pages/GamesZonePage';
import FaqsHelpPage from './pages/FaqsHelpPage';
import ProblemStatementsPage from './pages/ProblemStatementsPage';
import LeaderboardPage from './pages/LeaderboardPage';
import AboutPage from './pages/AboutPage';
import LoginRolePage from './pages/LoginRolePage';
import PublishingStudioPage from './pages/PublishingStudioPage';

export default function App() {
  return (
    <AppStoreProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/studio" element={<PublishingStudioPage />} />
          <Route path="/" element={<PortalLayout />}>
            <Route index element={<HomePage />} />
            <Route path="campus-news" element={<CampusNewsPage />} />
            <Route path="article/:id" element={<ArticleDetailPage />} />
            <Route path="tech-radar" element={<TechRadarPage />} />
            <Route path="achievements" element={<AchievementsPage />} />
            <Route path="magazine" element={<MagazineLibraryPage />} />
            <Route path="campus-voice" element={<CampusVoiceModule />} />
            <Route path="polls" element={<PollsModule />} />
            <Route path="calendar" element={<CalendarModule />} />
            <Route path="alumni" element={<AlumniCornerPage />} />
            <Route path="weekly-digest" element={<WeeklyDigestPage />} />
            <Route path="audio-news" element={<AudioNewsPage />} />
            <Route path="my-space" element={<MySpacePage />} />
            <Route path="games" element={<GamesZonePage />} />
            <Route path="faqs" element={<FaqsHelpPage />} />
            <Route path="problem-statements" element={<ProblemStatementsPage />} />
            <Route path="leaderboard" element={<LeaderboardPage />} />
            <Route path="about" element={<AboutPage />} />
            <Route path="login" element={<LoginRolePage />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </AppStoreProvider>
  );
}
