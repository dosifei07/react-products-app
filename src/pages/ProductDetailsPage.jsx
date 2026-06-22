import { useEffect, useState, useRef, Suspense } from 'react'; 
import { useParams, NavLink, Outlet, Link, useLocation } from 'react-router-dom';
import { fetchProductById } from '../services/api';

export default function ProductDetailsPage() {
  const { productId } = useParams();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  
  const location = useLocation();
  
  const backLinkHref = useRef(location.state?.from ?? '/products');

  useEffect(() => {
    fetchProductById(productId)
      .then(setProduct)
      .catch(err => console.error(err))
      .finally(() => setLoading(false));
  }, [productId]);

  if (loading) return <h2>Loading..</h2>;
  if (!product) return <h2>Couldn't find product</h2>;

  return (
    <div>
      <Link to={backLinkHref.current} style={{ display: 'inline-block', marginBottom: '20px', color: '#007bff', textDecoration: 'none' }}>
        Return
      </Link>
      
      <div style={{ display: 'flex', gap: '30px', marginBottom: '30px' }}>
        <img src={product.image} alt={product.title} style={{ width: '300px', height: '300px', objectFit: 'contain' }} />
        <div>
          <h1>{product.title}</h1>
          <p style={{ fontSize: '20px', fontWeight: 'bold' }}>Price: {product.price} $</p>
        </div>
      </div>

      <hr />

      <nav style={{ display: 'flex', gap: '15px', margin: '20px 0' }}>
        <NavLink to="description" style={({ isActive }) => ({ fontWeight: isActive ? 'bold' : 'normal', color: isActive ? 'green' : 'black' })}>Description</NavLink>
        <NavLink to="reviews" style={({ isActive }) => ({ fontWeight: isActive ? 'bold' : 'normal', color: isActive ? 'green' : 'black' })}>Reviews</NavLink>
      </nav>

      <div style={{ padding: '15px', border: '1px solid #303030', borderRadius: '6px' }}>
        <Suspense fallback={<div>Loading...</div>}>
          <Outlet context={{ description: product.description }} />
        </Suspense>
      </div>
    </div>
  );
}