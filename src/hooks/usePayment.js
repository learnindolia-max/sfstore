import { useAuth } from '../context/AuthContext';
import axios from 'axios';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000';

export const usePayment = () => {
    const { token, user } = useAuth();

    const initiatePayment = async (items, totalAmount) => {
        if (!user) {
            alert('Please login to make a purchase');
            return { success: false };
        }

        try {
            // Create order on backend
            const orderResponse = await axios.post(
                `${API_URL}/api/payment/create-order`,
                { amount: totalAmount, items },
                { headers: { Authorization: `Bearer ${token}` } }
            );

            const { orderId, amount, currency } = orderResponse.data;

            // Razorpay options
            const options = {
                key: import.meta.env.VITE_RAZORPAY_KEY_ID || 'rzp_test_RTJ4UYeTuNOfi2',
                amount: amount,
                currency: currency,
                name: 'CAMOKIT',
                description: 'Tactical Gear Purchase',
                order_id: orderId,
                handler: async function (response) {
                    // Verify payment on backend
                    try {
                        const verifyResponse = await axios.post(
                            `${API_URL}/api/payment/verify-payment`,
                            {
                                razorpay_order_id: response.razorpay_order_id,
                                razorpay_payment_id: response.razorpay_payment_id,
                                razorpay_signature: response.razorpay_signature
                            },
                            { headers: { Authorization: `Bearer ${token}` } }
                        );

                        if (verifyResponse.data.success) {
                            alert('Payment successful! Order confirmed.');
                            return { success: true };
                        }
                    } catch (error) {
                        alert('Payment verification failed');
                        console.error(error);
                    }
                },
                prefill: {
                    name: user.name || 'Customer',
                    email: user.email || 'customer@camokit.com'
                },
                theme: {
                    color: '#e94560'
                }
            };

            const razorpay = new window.Razorpay(options);
            razorpay.open();

            return { success: true };
        } catch (error) {
            console.error('Payment initiation failed:', error);
            alert('Failed to initiate payment');
            return { success: false };
        }
    };

    return { initiatePayment };
};
