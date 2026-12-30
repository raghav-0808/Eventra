import { CheckCircle2, QrCode, Shield } from 'lucide-react';
import DashboardShell from '../../components/dashboard/DashboardShell.jsx';

export default function ScannerDashboardPage() {
  return (
    <DashboardShell
      title="Scanner Dashboard"
      subtitle="Validate digital passes quickly at event entry gates."
      accentTone="neutral"
      modules={[
        {
          icon: QrCode,
          title: 'QR Gate Scanner',
          description: 'Camera-based pass verification and duplicate-entry prevention will connect here.',
          status: 'Next phase',
          tone: 'cyan',
        },
        {
          icon: CheckCircle2,
          title: 'Recent Check-ins',
          description: 'Live stream of validated ticket serials, entry gates, and timestamps.',
          status: 'Next phase',
          tone: 'neutral',
        },
        {
          icon: Shield,
          title: 'Assigned Events',
          description: 'View only the venues and entry gates assigned to your scanner account.',
          status: 'Next phase',
          tone: 'neutral',
        },
      ]}
      quickLinks={[
        { label: 'View Event Catalog', to: '/events' },
        { label: 'Edit Profile', to: '/profile' },
      ]}
    />
  );
}
