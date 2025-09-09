import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import assamJohaRice from '../assets/assam-joha-rice.jpg';
import tripuraQueenPineapple from '../assets/tripura-queen-pineapple.jpg';
import organicBetelNuts from '../assets/organic-betel-nuts.jpeg';
import ladakTurmeric from '../assets/ladak-turmeric.jpg';
import birdsEyeChilli from '../assets/birds-eye-chilli.jpg';

const products = [
  {
    id: 1,
    name: 'Assam Joha Rice',
    price: 600,
    description: 'Fragrant and flavorful traditional rice from Assam.',
    image: assamJohaRice,
  },
  {
    id: 2,
    name: 'Tripura Queen Pineapple',
    price: 300,
    description: 'Juicy, sweet pineapples grown in Tripura hills.',
    image: tripuraQueenPineapple,
  },
  {
    id: 3,
    name: 'Organic Betel Nuts',
    price: 250,
    description: 'Natural areca nuts from the plantations of Tripura.',
    image: organicBetelNuts,
  },
  {
    id: 4,
    name: 'Lakadong Turmeric Powder',
    price: 400,
    description: 'Premium yellow turmeric with strong medicinal properties.',
    image: ladakTurmeric,
  },
  {
    id: 5,
    name: 'Bird’s Eye Chili Pack',
    price: 200,
    description: 'Spicy and aromatic chilis grown in Assam.',
    image: birdsEyeChilli,
  },
];

const Market = () => {
  const [quantities, setQuantities] = useState({});
  const [showModal, setShowModal] = useState(false);
  const [totalAmount, setTotalAmount] = useState(0);
  const navigate = useNavigate();

  const handleQuantityChange = (productId, value) => {
    setQuantities((prev) => ({
      ...prev,
      [productId]: parseInt(value) || 0,
    }));
  };

  const handleCheckout = () => {
    const total = products.reduce((sum, product) => {
      const qty = quantities[product.id] || 0;
      return sum + product.price * qty;
    }, 0);

    if (total <= 0) {
      alert('Please select at least one product.');
      return;
    }

    setTotalAmount(total);
    setShowModal(true);
  };

  const confirmPayment = () => {
    setShowModal(false);
    navigate('/payment', { state: { amount: totalAmount } });
  };

  return (
    <div className="min-h-screen bg-gray-100 p-6 relative">
      <h1 className="text-3xl font-bold text-center mb-8">Market</h1>
      <div className="grid gap-6 grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
        {products.map((product) => (
          <div key={product.id} className="bg-white p-4 rounded-lg shadow-md">
            <img
              src={product.image}
              alt={product.name}
              className="h-40 w-full object-cover rounded-md mb-4"
            />
            <h2 className="text-xl font-semibold">{product.name}</h2>
            <h3 className="text-md font-bold mt-1 mb-2">Price: ₹{product.price}/-</h3>
            <p className="text-sm text-gray-700 mb-4">{product.description}</p>
            <input
              type="number"
              min="0"
              placeholder="Enter quantity"
              className="w-full border rounded-md px-3 py-2 mb-2"
              onChange={(e) => handleQuantityChange(product.id, e.target.value)}
              value={quantities[product.id] || ''}
            />
          </div>
        ))}
      </div>

      <div className="flex justify-center mt-10">
        <button
          onClick={handleCheckout}
          className="bg-blue-600 text-white px-6 py-3 rounded-full text-lg hover:bg-blue-700"
        >
          Checkout
        </button>
      </div>

      {showModal && (
        <div className="fixed inset-0 bg-black bg-opacity-40 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-6 w-full max-w-lg">
            <h2 className="text-xl font-bold mb-4">Cart Summary</h2>
            <ul className="mb-4">
              {products
                .filter((product) => quantities[product.id] > 0)
                .map((product) => (
                  <li key={product.id} className="mb-2">
                    <span className="font-medium">{product.name}</span> x{' '}
                    {quantities[product.id]} = ₹
                    {product.price * quantities[product.id]}
                  </li>
                ))}
            </ul>
            <h3 className="text-lg font-semibold mb-4">Total: ₹{totalAmount}</h3>
            <div className="flex justify-end gap-4">
              <button
                className="px-4 py-2 bg-gray-300 rounded hover:bg-gray-400"
                onClick={() => setShowModal(false)}
              >
                Cancel
              </button>
              <button
                className="px-4 py-2 bg-green-600 text-white rounded hover:bg-green-700"
                onClick={confirmPayment}
              >
                Confirm & Pay
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Market;
