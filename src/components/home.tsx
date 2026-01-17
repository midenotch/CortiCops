import { IncidentCommanderDashboard } from './dashboard/IncidentCommanderDashboard';
import { Toaster } from '@/components/ui/sonner';

function Home() {
  return (
    <>
      <IncidentCommanderDashboard />
      <Toaster 
        theme="dark"
        toastOptions={{
          style: {
            background: 'rgba(15, 20, 25, 0.9)',
            border: '1px solid rgba(0, 217, 255, 0.3)',
            color: '#fff',
            backdropFilter: 'blur(20px)'
          }
        }}
      />
    </>
  )
}

export default Home
