import React, { useState } from 'react';
import { usePayment } from '../hooks/usePayment';
import { useAuth } from '../context/AuthContext';

const Garud = () => {
    const [cart, setCart] = useState([]);
    const { initiatePayment } = usePayment();
    const { user } = useAuth();

    const products = [
        { id: 1, name: 'Garud Maroon Beret', price: 1499, category: 'Headgear', desc: 'Authentic issue wool beret with insignia' },
        { id: 2, name: 'Airborne Tactical Vest', price: 4999, category: 'Protection', desc: 'Lightweight plate carrier for high mobility' },
        { id: 3, name: 'High-Altitude Combat Boots', price: 8499, category: 'Footwear', desc: 'Insulated and rugged for diverse terrains' },
        { id: 4, name: 'Tactical Gloves (Kevlar)', price: 1299, category: 'Accessories', desc: 'Cut-resistant tactical gloves' },
        { id: 5, name: 'Parachute Jump Suit', price: 12999, category: 'Apparel', desc: 'Professional grade jump suit' },
        { id: 6, name: 'Night Vision Goggles', price: 45999, category: 'Optics', desc: 'Gen 3 night vision system' },
        { id: 7, name: 'Tactical Backpack 50L', price: 5499, category: 'Gear', desc: 'Airborne operations backpack' },
        { id: 8, name: 'Combat Knife Set', price: 2999, category: 'Weapons', desc: 'Fixed blade tactical knife with sheath' },
        { id: 9, name: 'Tactical Watch', price: 3499, category: 'Accessories', desc: 'Military grade tactical watch' },
        { id: 10, name: 'Hydration Pack 3L', price: 1899, category: 'Gear', desc: 'Camelbak style hydration system' },
        { id: 11, name: 'Tactical Sunglasses', price: 2499, category: 'Eyewear', desc: 'Ballistic rated sunglasses' },
        { id: 12, name: 'Combat Uniform Set', price: 6999, category: 'Apparel', desc: 'Complete IAF digital camo uniform' }
    ];

    const addToCart = (product) => {
        setCart([...cart, { ...product, quantity: 1 }]);
        alert(`${product.name} added to cart!`);
    };

    const removeFromCart = (index) => {
        const newCart = cart.filter((_, i) => i !== index);
        setCart(newCart);
    };

    const getTotalAmount = () => {
        return cart.reduce((total, item) => total + item.price, 0);
    };

    const handleCheckout = async () => {
        if (!user) {
            alert('Please login to checkout');
            return;
        }
        if (cart.length === 0) {
            alert('Your cart is empty');
            return;
        }

        const items = cart.map(item => ({
            name: item.name,
            price: item.price,
            quantity: item.quantity,
            category: item.category
        }));

        const result = await initiatePayment(items, getTotalAmount());
        if (result.success) {
            setCart([]);
        }
    };

    return (
        <div style={{
            minHeight: '100vh',
            background: 'linear-gradient(135deg, #1a1a2e 0%, #16213e 50%, #0f3460 100%)',
            backgroundAttachment: 'fixed',
            color: '#fff',
            paddingBottom: '80px'
        }}>
            <div style={{
                backgroundImage: 'url(/images/garud-badge.png)',
                backgroundSize: 'contain',
                backgroundPosition: 'center',
                backgroundRepeat: 'no-repeat',
                padding: '100px 20px',
                position: 'relative',
                backgroundColor: '#1a1a2e'
            }}>
                <div style={{
                    position: 'absolute',
                    top: 0,
                    left: 0,
                    right: 0,
                    bottom: 0,
                    background: 'linear-gradient(rgba(26,26,46,0.75), rgba(15,52,96,0.85))'
                }}></div>
                <div className="container" style={{ position: 'relative', zIndex: 1, textAlign: 'center' }}>
                    <h1 style={{ fontSize: '3.5rem', color: '#e94560', marginBottom: '20px', textShadow: '2px 2px 8px rgba(0,0,0,0.8)' }}>
                        GARUD COMMANDO FORCE
                    </h1>
                    <p style={{ fontSize: '1.5rem', fontStyle: 'italic', color: '#f0f0f0', marginBottom: '20px' }}>
                        "Offence is the best form of Defence."
                    </p>
                    <div style={{ maxWidth: '800px', margin: '0 auto', lineHeight: '1.8', fontSize: '1.1rem' }}>
                        <p>
                            The elite special forces unit of the Indian Air Force.
                            Specialized in Airfield Seizure, Special Reconnaissance, Airborne Operations,
                            Air Assault, and Counter-Terrorism.
                        </p>
                    </div>
                </div>
            </div>

            {/* Cart Summary */}
            {cart.length > 0 && (
                <div style={{
                    position: 'fixed',
                    bottom: 0,
                    left: 0,
                    right: 0,
                    background: 'rgba(26,26,46,0.95)',
                    backdropFilter: 'blur(10px)',
                    padding: '20px',
                    borderTop: '2px solid #e94560',
                    zIndex: 100
                }}>
                    <div className="container" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '15px' }}>
                        <div>
                            <span style={{ fontSize: '1.2rem', color: '#fff' }}>Cart: {cart.length} items</span>
                            <span style={{ fontSize: '1.4rem', color: '#e94560', fontWeight: 'bold', marginLeft: '20px' }}>
                                Total: ₹{getTotalAmount().toLocaleString('en-IN')}
                            </span>
                        </div>
                        <div style={{ display: 'flex', gap: '10px' }}>
                            <button
                                onClick={() => setCart([])}
                                style={{
                                    padding: '12px 24px',
                                    background: '#555',
                                    border: 'none',
                                    borderRadius: '6px',
                                    color: '#fff',
                                    cursor: 'pointer'
                                }}
                            >
                                Clear Cart
                            </button>
                            <button
                                onClick={handleCheckout}
                                style={{
                                    padding: '12px 32px',
                                    background: 'linear-gradient(135deg, #e94560 0%, #c73550 100%)',
                                    border: 'none',
                                    borderRadius: '6px',
                                    color: '#fff',
                                    fontSize: '1.1rem',
                                    fontWeight: 'bold',
                                    cursor: 'pointer'
                                }}
                            >
                                Checkout with Razorpay
                            </button>
                        </div>
                    </div>
                </div>
            )}

            <div className="container" style={{ padding: '60px 20px' }}>
                <h2 style={{ borderBottom: '3px solid #e94560', paddingBottom: '15px', marginBottom: '40px', fontSize: '2.5rem' }}>
                    Tactical Gear Arsenal
                </h2>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '30px' }}>
                    {products.map(product => (
                        <div key={product.id} style={{
                            background: 'rgba(255,255,255,0.05)',
                            backdropFilter: 'blur(10px)',
                            padding: '25px',
                            borderRadius: '12px',
                            border: '1px solid rgba(233,69,96,0.3)',
                            transition: 'transform 0.3s, box-shadow 0.3s',
                            cursor: 'pointer'
                        }}
                            onMouseEnter={(e) => {
                                e.currentTarget.style.transform = 'translateY(-5px)';
                                e.currentTarget.style.boxShadow = '0 10px 30px rgba(233,69,96,0.3)';
                            }}
                            onMouseLeave={(e) => {
                                e.currentTarget.style.transform = 'translateY(0)';
                                e.currentTarget.style.boxShadow = 'none';
                            }}>
                            <div style={{
                                height: '200px',
                                background: 'linear-gradient(135deg, #2a2a3e 0%, #1a1a2e 100%)',
                                marginBottom: '20px',
                                borderRadius: '8px',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                fontSize: '0.9rem',
                                color: '#888'
                            }}>
                                [{product.category}]
                            </div>
                            <h3 style={{ fontSize: '1.3rem', marginBottom: '10px', color: '#fff' }}>{product.name}</h3>
                            <p style={{ color: '#aaa', fontSize: '0.9rem', margin: '10px 0', minHeight: '40px' }}>{product.desc}</p>
                            <p style={{ color: '#e94560', fontWeight: 'bold', fontSize: '1.4rem', margin: '15px 0' }}>
                                ₹{product.price.toLocaleString('en-IN')}
                            </p>
                            <button
                                onClick={() => addToCart(product)}
                                style={{
                                    width: '100%',
                                    padding: '12px',
                                    background: 'linear-gradient(135deg, #e94560 0%, #c73550 100%)',
                                    border: 'none',
                                    borderRadius: '6px',
                                    color: '#fff',
                                    fontSize: '1rem',
                                    fontWeight: 'bold',
                                    cursor: 'pointer',
                                    transition: 'all 0.3s'
                                }}
                                onMouseEnter={(e) => e.currentTarget.style.background = 'linear-gradient(135deg, #c73550 0%, #a52540 100%)'}
                                onMouseLeave={(e) => e.currentTarget.style.background = 'linear-gradient(135deg, #e94560 0%, #c73550 100%)'}
                            >
                                Add to Cart
                            </button>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default Garud;
