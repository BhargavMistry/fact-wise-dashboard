import { Link } from 'react-router-dom'
import { PATHS } from '../router/paths'

export function NotFoundPage() {
  return (
    <div className="card">
      <div className="card-header">
        <h1 className="h1">Page not found</h1>
        <p className="mutedText">The page you're looking for doesn't exist.</p>
      </div>
      <div className="card-body">
        <Link className="button" to={PATHS.dashboard}>
          Go to dashboard
        </Link>
      </div>
    </div>
  )
}
