
import { useState } from "react";

function FarmerDashboard() {
  const [products, setProducts] = useState(["Tomato", "Onion", "Potato"]);
  const [name, setName] = useState("");

  function addProduct() {
    if (name !== "") {
      setProducts([...products, name]);
      setName("");
    }
  }

  function deleteProduct(index) {
    setProducts(products.filter((item, i) => i !== index));
  }

  return (
    <div className="bg-gray-100 min-h-screen p-8">
      <h1 className="text-3xl font-bold text-green-700">Welcome, Farmer!</h1>

      <div className="bg-white p-6 rounded-xl shadow mt-6">
        <h2 className="text-xl font-bold mb-4">My Products</h2>

        {products.map((item, index) => (
          <p key={index} className="mb-3">
            {item}
            <button onClick={() => deleteProduct(index)} className="text-red-600 ml-4">Delete</button>
          </p>
        ))}

        <input value={name} onChange={(e) => setName(e.target.value)}
          placeholder="Enter Product" className="border p-2 rounded" />

        <button onClick={addProduct} className="bg-green-600 text-white p-2 rounded ml-2">
          Add Product
        </button>
      </div>
    </div>
  );
}

export default FarmerDashboard;
