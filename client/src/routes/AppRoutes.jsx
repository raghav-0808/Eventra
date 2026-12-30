import { Route, Routes } from 'react-router-dom';
import DesignSystemPage from '../pages/DesignSystemPage.jsx';
import EventDetailPage from '../pages/EventDetailPage.jsx';
import EventsPage from '../pages/EventsPage.jsx';
import HomePage from '../pages/HomePage.jsx';
import NotFoundPage from '../pages/NotFoundPage.jsx';
import OrganizerRegisterPage from '../pages/OrganizerRegisterPage.jsx';

export default function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/events" element={<EventsPage />} />
      <Route path="/events/:id" element={<EventDetailPage />} />
      <Route path="/organizer/register" element={<OrganizerRegisterPage />} />
      <Route path="/ui-kit" element={<DesignSystemPage />} />
      <Route path="*" element={<NotFoundPage />} />
    </Routes>
  );
}
