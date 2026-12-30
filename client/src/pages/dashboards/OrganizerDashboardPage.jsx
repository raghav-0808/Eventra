import { BarChart3, CalendarPlus, Ticket } from 'lucide-react';
import DashboardShell from '../../components/dashboard/DashboardShell.jsx';

export default function OrganizerDashboardPage() {
  return (
    <DashboardShell
      title="Organizer Dashboard"
      subtitle="Create events, configure ticket tiers, and track attendance."
      accentTone="cyan"
      modules={[
        {
          icon: CalendarPlus,
          title: 'Create & Manage Events',
          description: 'Publish concerts, campus fests, hackathons, and workshops with custom venue details.',
          status: 'Next phase',
          tone: 'cyan',
        },
        {
          icon: Ticket,
          title: 'Ticket Tiers & Pricing',
          description: 'Configure early-bird, general, VIP, and student passes with live capacity limits.',
          status: 'Next phase',
          tone: 'neutral',
        },
        {
          icon: BarChart3,
          title: 'Sales & Check-in Analytics',
          description: 'Monitor bookings, attendee lists, and real-time gate check-in progress.',
          status: 'Next phase',
          tone: 'neutral',
        },
      ]}
      quickLinks={[
        { label: 'Preview Public Catalog', to: '/events' },
        { label: 'UI Kit Specimen', to: '/ui-kit' },
        { label: 'Edit Profile', to: '/profile' },
      ]}
    />
  );
}
