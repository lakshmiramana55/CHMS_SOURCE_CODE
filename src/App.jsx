import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { LoginPage, SpiritualPathPage } from './pages';
import DashboardPage from './pages/DashboardPage';
import PeoplePage from './pages/PeoplePage';
import { WallOfWonderPage } from './components/WallOfWonder';
import { MyFamilyPage } from './components/MyFamily';
import { SidebarProvider } from './contexts/SidebarContext';
import './App.css';

function App() {
  return (
    <SidebarProvider>
      <Router>
        <Routes>
          <Route path="/" element={<LoginPage />} />
          <Route path="/dashboard" element={<DashboardPage />} />
          <Route path="/people" element={<PeoplePage />} />
          <Route path="/wall-of-wonder" element={<WallOfWonderPage />} />
          <Route path="/my-family" element={<MyFamilyPage />} />
          <Route path="/spiritual-path" element={<SpiritualPathPage />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </Router>
    </SidebarProvider>
  );
}

export default App;
