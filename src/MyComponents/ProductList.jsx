import React,{useState} from 'react'

const ProductList = () => {

  const [showPrice, setShowPrice] = useState(true);

  const products = [
    { id: 1, name: "Laptop", price: 15000 },
    { id: 2, name: "Phone", price: 8000 },
    { id: 3, name: "Headphones", price: 1200 },
  ];

  const togglePrice = () => {
    setShowPrice(!showPrice);
  };


  return (
      <div>
      <h2>Product List</h2>

      <button onClick={togglePrice}>
        {showPrice ? "Hide Price" : "Show Price"}
      </button>

      {products.map((product) => (
        <div key={product.id}>
          <h3>{product.name}</h3>
          {showPrice && <p>Price: {product.price}</p>}
        </div>
      ))}
    </div>
  );
}

export default ProductList
