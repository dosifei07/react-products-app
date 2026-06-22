import { useEffect, useState } from 'react';
import { Link, useSearchParams, useLocation } from 'react-router-dom';
import { fetchProducts } from '../services/api';

export default function ProductsPage() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  
  const [searchParams, setSearchParams] = useSearchParams();
  const location = useLocation();

  const productNameFilter = searchParams.get('name') ?? '';

  useEffect(() => {
    fetchProducts()
      .then(setProducts)
      .catch(err => console.error(err))
      .finally(() => setLoading(false));
  }, []);

  const handleSearchChange = (e) => {
    const value = e.target.value;
    if (value === '') {
      searchParams.delete('name');
      setSearchParams(searchParams);
    } else {
      setSearchParams({ name: value });
    }
  };

  const filteredProducts = products.filter(product =>
    product.title.toLowerCase().includes(productNameFilter.toLowerCase())
  );

  if (loading) return <h2>Loading....</h2>;

  return (
    <div>
      <h1>Products Catalog</h1>
      
      <div style={{ marginBottom: '20px' }}>
        <input
          type="text"
          value={productNameFilter}
          onChange={handleSearchChange}
          style={{ padding: '8px 12px', width: '300px', fontSize: '16px', borderRadius: '4px', border: '1px solid #ccc' }}
        />
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))', gap: '20px' }}>
        {filteredProducts.map(product => (
          <div key={product.id} style={{ border: '1px solid #ddd', padding: '10px', borderRadius: '8px' }}>
            <img src={product.image} alt={product.title} style={{ width: '100%', height: '150px', objectFit: 'contain' }} />
            <h3>{product.title}</h3>
            <p>Price: {product.price} $</p>
            
            <Link 
              to={`/products/${product.id}`} 
              state={{ from: location }} 
              style={{ display: 'inline-block', marginTop: '10px', padding: '5px 10px', background: '#007bff', color: '#fff', textDecoration: 'none', borderRadius: '4px' }}
            >
              More
            </Link>
          </div>
        ))}
      </div>
      
      {filteredProducts.length === 0 && <p>Couldn't find anything</p>}
    </div>
  );
}