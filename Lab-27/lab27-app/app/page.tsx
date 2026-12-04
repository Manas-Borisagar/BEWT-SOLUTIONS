export default function HomePage() {
  return (
    <div>
      <h1>Lab 27: Prisma ORM with MySQL</h1>
      <h2>API Endpoints</h2>
      <ul>
        <li><code>GET /api/users</code> — getAll users</li>
        <li><code>GET /api/users/1</code> — getByID user</li>
        <li><code>GET /api/users/search?q=maanas</code> — search users</li>
        <li><code>GET /api/users/1/tasks</code> — getTasksByUserID</li>
        <li><code>GET /api/tasks</code> — getAll tasks</li>
        <li><code>GET /api/tasks/1</code> — getByID task</li>
        <li><code>GET /api/tasks/search?q=lab</code> — search tasks</li>
      </ul>
    </div>
  );
}
