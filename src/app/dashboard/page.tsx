'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { fetchAPI } from '@/lib/api';

interface Product {
  _id: string;
  productName: string;
  productDescription: string;
  productPrice: number;
}

export default function Dashboard() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [userRole, setUserRole] = useState<string | null>(null);
  const router = useRouter();

  const loadProducts = async () => {
    try {
      const data = await fetchAPI('/product/all');
      if (data.data) {
        setProducts(data.data);
      } else {
        setProducts(data); // If the API directly returns the array
      }
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const [deleteError, setDeleteError] = useState('');

  useEffect(() => {
    const token = localStorage.getItem('token');
    const role = localStorage.getItem('role');
    if (!token) {
      router.push('/login');
      return;
    }
    setUserRole(role);
    loadProducts();
  }, [router]);

  const handleDelete = async (id: string) => {
    setDeleteError('');
    try {
      await fetchAPI(`/product/delete/${id}`, { method: 'DELETE' });
      setProducts(products.filter((p) => p._id !== id));
    } catch (err: any) {
      setDeleteError('Delete failed: ' + err.message);
    }
  };

  if (loading) return <div className="container" style={{ marginTop: '2rem' }}>Loading products...</div>;

  return (
    <div style={{ marginTop: '2rem' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
        <h2 className="page-title" style={{ marginBottom: 0 }}>Products Dashboard</h2>
        <Link href="/product/create" className="btn btn-primary">
          Create Product
        </Link>
      </div>

      {error && <div className="error-message">{error}</div>}
      {deleteError && <div className="error-message" style={{ padding: '1rem', backgroundColor: '#fee2e2', borderRadius: '0.5rem', marginBottom: '1rem' }}>{deleteError}</div>}

      {products.length === 0 ? (
        <div style={{ textAlign: 'center', padding: '3rem', backgroundColor: 'var(--surface-color)', borderRadius: '0.5rem' }}>
          No products found. Create one to get started!
        </div>
      ) : (
        <div className="card-grid">
          {products.map((product) => (
            <div key={product._id} className="card">
              <h3 className="card-title">{product.productName}</h3>
              <div className="card-price">${product.productPrice}</div>
              <p className="card-desc">{product.productDescription}</p>
              <div className="card-actions">
                {(userRole === 'admin' || userRole === 'manager') && (
                  <Link href={`/product/edit/${product._id}`} className="btn btn-secondary">
                    Edit
                  </Link>
                )}
                {userRole === 'admin' && (
                  <button onClick={() => handleDelete(product._id)} className="btn btn-danger">
                    Delete
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
