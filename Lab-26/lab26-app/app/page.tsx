export default function HomePage() {
  return (
    <div>
      <h1>Lab 26: Connect MySQL, PostgreSQL &amp; MongoDB from Next.js</h1>
      <h2>API Endpoints</h2>
      <ul>
        <li><code>GET /api/mysql</code> — Fetch from MySQL</li>
        <li><code>GET /api/postgres</code> — Fetch from PostgreSQL</li>
        <li><code>GET /api/mongodb</code> — Fetch from MongoDB</li>
        <li><code>GET /api/students</code>, <code>/api/students/1</code>, <code>/api/students/search?q=Maanas</code></li>
        <li><code>GET /api/users</code>, <code>/api/users/1</code>, <code>/api/users/search?q=maanas</code></li>
        <li><code>GET /api/tasks</code>, <code>/api/tasks/1</code>, <code>/api/tasks/search?q=lab</code></li>
        <li><code>GET /api/users/1/tasks</code> — <code>getTasksByUserID</code></li>
      </ul>
    </div>
  );
}
