import { Activity, ShieldCheck, Users } from 'lucide-react';
import DashboardShell from '../../components/dashboard/DashboardShell.jsx';

export default function AdminDashboardPage() {
  return (
    <DashboardShell
      title="Admin Dashboard"
      subtitle="Oversee users, roles, event approvals, and platform health."
      accentTone="error"
      modules={[
        {
          icon: Users,
          title: 'User & Role Management',
          description: 'Provision scanner and admin accounts, verify organizers, and review account activity.',
          status: 'Next phase',
          tone: 'error',
        },
        {
          icon: ShieldCheck,
          title: 'Event Moderation',
          description: 'Review and approve public listings, campus festivals, and featured showcases.',
          status: 'Next phase',
          tone: 'neutral',
        },
        {
          icon: Activity,
          title: 'Platform Monitoring',
          description: 'Inspect API health, booking volume, and operational alerts.',
          status: 'Next phase',
          tone: 'lime',
        },
      ]}
      quickLinks={[
        { label: 'Browse All Events', to: '/events' },
        { label: 'Design System UI Kit', to: '/ui-kit' },
        { label: 'Edit Profile', to: '/profile' },
      ]}
    />
  );
}
