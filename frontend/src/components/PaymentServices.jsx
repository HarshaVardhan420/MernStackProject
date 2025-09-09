import React, { useState } from 'react';
import { useLocation } from 'react-router-dom';
import axios from 'axios';

const API_URL = 'http://localhost:5000/api/payment/';

const createRazorpayOrder = async (amount) => {
  const response = await axios.post(API_URL + 'create-order', { amount });
  return response.data;
};

const verifyRazorpayPayment = async (verificationData) => {
  const response = await axios.post(API_URL + 'verify-payment', verificationData);
  return response.data;
};

const PaymentServices = () => {
  const location = useLocation();
  const amountFromState = location.state?.amount || 1000; // fallback to ₹1000 if not passed
  const amountInPaise = amountFromState * 100;

  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');

  const loadRazorpayScript = () => {
    return new Promise((resolve) => {
      if (window.Razorpay) {
        resolve(true);
      } else {
        console.error("Razorpay script not loaded.");
        resolve(false);
      }
    });
  };

  const handlePayment = async () => {
    setLoading(true);
    setMessage('');
    setError('');

    try {
      const scriptLoaded = await loadRazorpayScript();
      if (!scriptLoaded) {
        setError('Razorpay SDK failed to load.');
        setLoading(false);
        return;
      }

      const orderData = await createRazorpayOrder(amountFromState);

      const options = {
        key: orderData.key_id,
        amount: orderData.amount,
        currency: orderData.currency,
        name: 'Simple Payment Demo',
        description: `Donation of ₹${amountFromState}`,
        image: 'https://cdn.razorpay.com/logos/RxT_square.png',
        order_id: orderData.orderId,
        handler: async function (response) {
          setLoading(true);
          try {
            const verificationResult = await verifyRazorpayPayment({
              razorpay_order_id: response.razorpay_order_id,
              razorpay_payment_id: response.razorpay_payment_id,
              razorpay_signature: response.razorpay_signature,
            });
            setMessage(verificationResult.message);
          } catch (verificationError) {
            console.error('Payment verification failed:', verificationError);
            setError(verificationError.response?.data?.message || 'Payment verification failed.');
          } finally {
            setLoading(false);
          }
        },
        prefill: {
          name: 'Test User',
          email: 'test@example.com',
          contact: '9999999999',
        },
        notes: {
          purpose: 'Donation',
        },
        theme: {
          color: '#3399CC',
        },
      };

      const rzp = new window.Razorpay(options);
      rzp.on('payment.failed', function (response) {
        console.error('Payment failed:', response.error);
        alert(`Payment Failed: ${response.error.description}`);
        setError(response.error.description || 'Payment failed.');
        setLoading(false);
      });
      rzp.open();
    } catch (err) {
      console.error('Payment initiation error:', err);
      setError(err.response?.data?.message || 'Failed to initiate payment.');
    } finally {
      setLoading(false);
    }
  };

 return (
  <div className="flex flex-col items-center justify-center min-h-screen bg-gray-100 text-gray-800 p-4">
    <div className="bg-white p-8 rounded-lg shadow-lg text-center max-w-sm w-full">
      <h1 className="text-3xl font-bold mb-2 text-blue-700">Pay Now</h1>
      <p className="text-md italic text-gray-600 mb-6">
        Make a difference with every rupee — your support counts.
      </p>
      <p className="text-lg text-gray-700 mb-8">
        Proceed to donate ₹{amountFromState.toFixed(2)} securely.
      </p>
      <button
        onClick={handlePayment}
        disabled={loading}
        className="w-full bg-blue-600 text-white py-3 rounded-md text-xl font-semibold hover:bg-blue-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
      >
        {loading ? 'Processing...' : 'Pay Now'}
      </button>
      {message && <p className="mt-4 text-green-600 font-medium">{message}</p>}
      {error && <p className="mt-4 text-red-600 font-medium">{error}</p>}
    </div>
  </div>
);

};

export default PaymentServices;
