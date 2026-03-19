'use client';

import { useState, useEffect } from 'react';
import { useRouter, useParams } from 'next/navigation';
import { fetchAPI } from '@/lib/api';
import Link from 'next/link';

export default function EditProduct() {
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [price, setPrice] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [fetching, setFetching] = useState(true);
  
  const router = useRouter();
  const params = useParams();
  const id = params?.id as string;

  useEffect(() => {
    if (!localStorage.getItem('token')) {
      router.push('/login');
      return;
    }

    const loadProduct = async () => {
      try {
        const data = await fetchAPI(`/product/${id}`);
        // Adjust depending on whether the API returns { data: product } or product directly
        const product = data.data || data;
        setName(product.productName);
        setDescription(product.productDescription);
        setPrice(product.productPrice?.toString());
      } catch (err: any) {
        setError('Failed to fetch product details: ' + err.message);
      } finally {
        setFetching(false);
      }
    };

    if (id) {
      loadProduct();
    }
  }, [id, router]);

  const handleUpdate = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      await fetchAPI(`/product/update/${id}`, {
        method: 'PUT',
        body: JSON.stringify({
          productName: name,
          productDescription: description,
          productPrice: Number(price),
        }),
      });
      router.push('/dashboard');
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  if (fetching) return <div className="container" style={{ marginTop: '2rem' }}>Loading product details...</div>;

  return (
    <div className="form-container" style={{ maxWidth: '600px' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
        <h2 className="page-title" style={{ marginBottom: 0 }}>Edit Product</h2>
        <Link href="/dashboard" className="btn btn-secondary">Back</Link>
      </div>

      {error && <div className="error-message">{error}</div>}
      
      <form onSubmit={handleUpdate}>
        <div className="form-group">
          <label className="form-label">Product Name</label>
          <input
            type="text"
            className="form-input"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
          />
        </div>
        <div className="form-group">
          <label className="form-label">Description</label>
          <textarea
            className="form-input"
            rows={4}
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            required
          />
        </div>
        <div className="form-group">
          <label className="form-label">Price ($)</label>
          <input
            type="number"
            className="form-input"
            value={price}
            onChange={(e) => setPrice(e.target.value)}
            min="0"
            step="0.01"
            required
          />
        </div>
        <button type="submit" className="btn btn-primary" style={{ width: '100%' }} disabled={loading}>
          {loading ? 'Updating...' : 'Update Product'}
        </button>
      </form>
    </div>
  );
}
