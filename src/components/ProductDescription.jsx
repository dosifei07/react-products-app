import { useOutletContext } from 'react-router-dom';

export default function ProductDescription() {
  const { description } = useOutletContext();
  return (
    <div>
      <h3>Product description</h3>
      <p>{description || "No description for this product"}</p>
    </div>
  );
}