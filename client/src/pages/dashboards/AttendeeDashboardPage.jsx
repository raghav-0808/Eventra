import { Bookmark, Compass, Ticket } from 'lucide-react';
import DashboardShell from '../../components/dashboard/DashboardShell.jsx';

export default function AttendeeDashboardPage() {
  return (
    <DashboardShell
      title="Attendee Dashboard"
      subtitle="Manage your booked passes and discover upcoming live events."
      accentTone="lime"
      modules={[
        {
          icon: Ticket,
          title: 'My Tickets & Passes',
          description: 'Your digital QR passes and booking history will appear here once booking APIs are connected.',
          status: 'Next phase',
          tone: 'neutral',
        },
        {
          icon: Compass,
          title: 'Explore Events',
          description: 'Browse concerts, hackathons, workshops, sports events, and college fests across cities.',
          status: 'Available',
          tone: 'lime',
          to: '/events',
          linkLabel: 'Browse catalog',
        },
        {
          icon: Bookmark,
          title: 'Saved Events',
          description: 'Bookmark upcoming events to get quick reminders before tickets go live.',
          status: 'Next phase',
          tone: 'neutral',
        },
      ]}
      quickLinks={[
        { label: 'Explore All Events', to: '/events' },
        { label: 'College Events', to: '/events?college=true' },
        { label: 'Edit Profile', to: '/profile' },
      ]}
    />
  );
}
