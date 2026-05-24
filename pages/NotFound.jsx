import { Link } from 'react-router-dom';

function NotFound() {
  return (
    <div className="not-found">
      <h1>404</h1>
      <h2>Page Not Found</h2>
      <p>Oops! The page you're looking for doesn't exist.</p>
      
      <div style={{ marginBottom: '2rem' }}>
        <p>Here are some valid pages:</p>
        <ul style={{ listStyle: 'none', padding: 0 }}>
          <li>✓ <Link to="/">Home</Link></li>
          <li>✓ <Link to="/directors">All Directors</Link></li>
          <li>✓ <Link to="/adddirector">Add New Director</Link></li>
        </ul>
      </div>
      
      <Link to="/">
        <button className="view-button" style={{ width: 'auto', padding: '10px 30px' }}>
          Go Back Home
        </button>
      </Link>
    </div>
  );
}

export default NotFound;