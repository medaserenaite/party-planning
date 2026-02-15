import { Link } from 'react-router-dom'
import { AdminLayout } from '../components/layout/AdminLayout'
import { EventList } from '../components/events/EventList'
import { Button } from '../components/ui/Button'

export default function Dashboard() {
  return (
    <AdminLayout>
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-2xl font-bold">Your Events</h1>
          <p className="mt-1 text-theme-text-muted">Manage your murder mystery parties</p>
        </div>
        <Link to="/events/new">
          <Button>Create Event</Button>
        </Link>
      </div>
      <EventList />
    </AdminLayout>
  )
}
