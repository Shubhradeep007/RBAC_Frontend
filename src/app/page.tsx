import Link from 'next/link';

export default function Home() {
  return (
    <div style={{ textAlign: 'center', marginTop: '4rem' }}>
      <h1 className="page-title">Welcome to RBAC Next.js</h1>
      <p style={{ marginBottom: '2rem', color: 'var(--text-muted)' }}>
        A simple frontend application to manage authentication and products.
      </p>
      <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center' }}>
        <Link href="/dashboard" className="btn btn-primary">
          Go to Dashboard
        </Link>
        <Link href="/login" className="btn btn-secondary">
          Login
        </Link>
      </div>
    </div>
  );
}
