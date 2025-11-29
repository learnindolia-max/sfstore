import React, { useState } from 'react';
import { usePayment } from '../hooks/usePayment';
import { useAuth } from '../context/AuthContext';

const Marcos = () => {
    const [cart, setCart] = useState([]);
    const { initiatePayment } = usePayment();
    const { user } = useAuth();

    const products = [
        { id: 1, name: 'Tactical Diver Watch', price: 12999, category: 'Accessories', desc: 'Water resistant up to 300m. Night vision compatible' },
        { id: 2, name: 'Waterproof Assault Pack', price: 6499, category: 'Gear', desc: 'Fully submersible dry bag for maritime ops' },
        { id: 3, name: 'Marine Combat Knife', price: 3299, category: 'Weapons', desc: 'Titanium coated blade with serrated edge' },
        { id: 4, name: 'Diving Fins (Professional)', price: 4999, category: 'Diving', desc: 'High-performance tactical diving fins' },
        { id: 5, name: 'Wetsuit (5mm)', price: 15999, category: 'Diving', desc: 'Military grade neoprene wetsuit' },
        { id: 6, name: 'Underwater Flashlight', price: 2499, category: 'Equipment', desc: 'Waterproof LED tactical flashlight' },
        { id: 7, name: 'Tactical Vest (Maritime)', price: 8999, category: 'Protection', desc: 'Buoyant tactical vest for water operations' },
        { id: 8, name: 'Combat Boots (Amphibious)', price: 7499, category: 'Footwear', desc: 'Quick-dry amphibious combat boots' },
        { id: 9, name: 'Diving Mask & Snorkel', price: 3999, category: 'Diving', desc: 'Professional diving mask set' },
        { id: 10, name: 'Waterproof Radio', price: 9999, category: 'Communication', desc: 'Tactical waterproof communication device' },
        { id: 11, name: 'Tactical Gloves (Neoprene)', price: 1799, category: 'Accessories', desc: 'Waterproof tactical gloves' },
        { id: 12, name: 'Combat Uniform (Navy Digital)', price: 7999, category: 'Apparel', desc: 'Complete navy digital camo uniform' }
    ];

    const addToCart = (product) => {
        setCart([...cart, { ...product, quantity: 1 }]);
        alert(`${product.name} added to cart!`);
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
            background: 'linear-gradient(135deg, #0a192f 0%, #112240 50%, #1a365d 100%)',
            backgroundAttachment: 'fixed',
            color: '#fff',
            paddingBottom: '80px'
        }}>
            <div style={{
                backgroundImage: 'url(/images/marcos-badge.png)',
                backgroundSize: 'contain',
                backgroundPosition: 'center',
                backgroundRepeat: 'no-repeat',
                padding: '100px 20px',
                position: 'relative',
                backgroundColor: '#0a192f'
            }}>
                <div style={{
                    position: 'absolute',
                    top: 0,
                    left: 0,
                    right: 0,
                    bottom: 0,
                    background: 'linear-gradient(rgba(10,25,47,0.75), rgba(26,54,93,0.85))'
                }}></div>
                <div className="container" style={{ position: 'relative', zIndex: 1, textAlign: 'center' }}>
                    <h1 style={{ fontSize: '3.5rem', color: '#64ffda', marginBottom: '20px', textShadow: '2px 2px 8px rgba(0,0,0,0.8)' }}>
                        MARCOS (Marine Commandos)
                    </h1>
                    <p style={{ fontSize: '1.5rem', fontStyle: 'italic', color: '#f0f0f0', marginBottom: '20px' }}>
                        "The Few, The Fearless."
                    </p>
                    <div style={{ maxWidth: '800px', margin: '0 auto', lineHeight: '1.8', fontSize: '1.1rem' }}>
                        <p>
                            The elite special operations unit of the Indian Navy.
                            Specialized in Amphibious Warfare, Counter-Terrorism, Direct Action,
                            and Special Reconnaissance. Known as the "Dadiwala Fauj".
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
                    background: 'rgba(10, 25, 47, 0.95)',
                    backdropFilter: 'blur(10px)',
                    padding: '20px',
                    borderTop: '2px solid #64ffda',
                    zIndex: 100
                }}>
                    <div className="container" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '15px' }}>
                        <div>
                            <span style={{ fontSize: '1.2rem', color: '#fff' }}>Cart: {cart.length} items</span>
                            <span style={{ fontSize: '1.4rem', color: '#64ffda', fontWeight: 'bold', marginLeft: '20px' }}>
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
                                    background: 'linear-gradient(135deg, #64ffda 0%, #3dd9b3 100%)',
                                    border: 'none',
                                    borderRadius: '6px',
                                    color: '#0a192f',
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
                <h2 style={{ borderBottom: '3px solid #64ffda', paddingBottom: '15px', marginBottom: '40px', fontSize: '2.5rem' }}>
                    Maritime Tactical Gear
                </h2>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '30px' }}>
                    {products.map(product => (
                        <div key={product.id} style={{
                            background: 'rgba(100,255,218,0.05)',
                            backdropFilter: 'blur(10px)',
                            padding: '25px',
                            borderRadius: '12px',
                            border: '1px solid rgba(100,255,218,0.3)',
                            transition: 'transform 0.3s, box-shadow 0.3s',
                            cursor: 'pointer'
                        }}
                            onMouseEnter={(e) => {
                                e.currentTarget.style.transform = 'translateY(-5px)';
                                e.currentTarget.style.boxShadow = '0 10px 30px rgba(100,255,218,0.3)';
                            }}
                            onMouseLeave={(e) => {
                                e.currentTarget.style.transform = 'translateY(0)';
                                e.currentTarget.style.boxShadow = 'none';
                            }}>
                            <div style={{
                                height: '200px',
                                background: 'linear-gradient(135deg, #1a365d 0%, #0a192f 100%)',
                                marginBottom: '20px',
                                borderRadius: '8px',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                fontSize: '0.9rem',
                                color: '#64ffda'
                            }}>
                                [{product.category}]
                            </div>
                            <h3 style={{ fontSize: '1.3rem', marginBottom: '10px', color: '#fff' }}>{product.name}</h3>
                            <p style={{ color: '#aaa', fontSize: '0.9rem', margin: '10px 0', minHeight: '40px' }}>{product.desc}</p>
                            <p style={{ color: '#64ffda', fontWeight: 'bold', fontSize: '1.4rem', margin: '15px 0' }}>
                                ₹{product.price.toLocaleString('en-IN')}
                            </p>
                            <button
                                onClick={() => addToCart(product)}
                                style={{
                                    width: '100%',
                                    padding: '12px',
                                    background: 'linear-gradient(135deg, #64ffda 0%, #3dd9b3 100%)',
                                    border: 'none',
                                    borderRadius: '6px',
                                    color: '#0a192f',
                                    fontSize: '1rem',
                                    fontWeight: 'bold',
                                    cursor: 'pointer',
                                    transition: 'all 0.3s'
                                }}
                                onMouseEnter={(e) => e.currentTarget.style.background = 'linear-gradient(135deg, #3dd9b3 0%, #2bb89a 100%)'}
                                onMouseLeave={(e) => e.currentTarget.style.background = 'linear-gradient(135deg, #64ffda 0%, #3dd9b3 100%)'}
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

export default Marcos;
