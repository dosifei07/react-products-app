import { lazy, Suspense } from 'react';
import { Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';

const HomePage = lazy(() => import('./pages/HomePage'));
const ProductsPage = lazy(() => import('./pages/ProductsPage'));
const ProductDetailsPage = lazy(() => import('./pages/ProductDetailsPage'));
const ProductDescription = lazy(() => import('./components/ProductDescription'));
const ProductReviews = lazy(() => import('./components/ProductReviews'));

function App() {
  return (
    <Suspense fallback={<div style={{ padding: '20px', textAlign: 'center' }}><h3>Loading...</h3></div>}>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<HomePage />} />
          <Route path="products" element={<ProductsPage />} />
          <Route path="products/:productId" element={<ProductDetailsPage />}>
            <Route path="description" element={<ProductDescription />} />
            <Route path="reviews" element={<ProductReviews />} />
          </Route>
        </Route>
      </Routes>
    </Suspense>
  );
}

export default App;