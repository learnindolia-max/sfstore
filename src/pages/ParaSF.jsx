import React, { useState } from 'react';
import { usePayment } from '../hooks/usePayment';
import { useAuth } from '../context/AuthContext';

const ParaSF = () => {
    const [cart, setCart] = useState([]);
    const { initiatePayment } = usePayment();
    const { user } = useAuth();

    const products = [
        { id: 1, name: 'Balidan Patch (Velcro)', price: 499, category: 'Insignia', desc: 'High-quality embroidered patch' },
        { id: 2, name: '90L Expedition Rucksack', price: 7999, category: 'Gear', desc: 'Heavy-duty frame pack for long-range patrols' },
        { id: 3, name: 'Sniper Ghillie Suit', price: 5499, category: 'Camouflage', desc: 'Complete camouflage system for woodland environments' },
        { id: 4, name: 'Tactical Helmet (Ballistic)', price: 18999, category: 'Protection', desc: 'Level IIIA ballistic helmet' },
        { id: 5, name: 'Combat Boots (Jungle)', price: 6999, category: 'Footwear', desc: 'High-ankle jungle warfare boots' },
        { id: 6, name: 'Tactical Vest (Modular)', price: 9999, category: 'Protection', desc: 'MOLLE compatible plate carrier' },
        { id: 7, name: 'Night Vision Monocular', price: 35999, category: 'Optics', desc: 'Gen 2+ night vision device' },
        { id: 8, name: 'Parachute Wings Badge', price: 899, category: 'Insignia', desc: 'Official Para SF wings badge' },
        { id: 9, name: 'Tactical Gloves (Full Finger)', price: 1499, category: 'Accessories', desc: 'Reinforced knuckle tactical gloves' },
        { id: 10, name: 'Combat Knife (Kukri Style)', price: 4999, category: 'Weapons', desc: 'Traditional kukri tactical knife' },
        { id: 11, name: 'Field Binoculars', price: 8999, category: 'Optics', desc: 'Military grade 10x50 binoculars' },
        { id: 12, name: 'Combat Uniform (Woodland)', price: 8499, category: 'Apparel', desc: 'Complete woodland camo uniform set' }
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
            background: 'linear-gradient(135deg, #1a2a1a 0%, #2d4a2d 50%, #3d5a3d 100%)',
            backgroundAttachment: 'fixed',
            color: '#fff',
            paddingBottom: '80px'
        }}>
            <div style={{
                backgroundImage: 'url(/images/para-sf-badge.jpg)',
                backgroundSize: 'contain',
                backgroundPosition: 'center',
                backgroundRepeat: 'no-repeat',
                padding: '100px 20px',
                position: 'relative',
                backgroundColor: '#1a2a1a'
            }}>
                <div style={{
                    position: 'absolute',
                    top: 0,
                    left: 0,
                    right: 0,
                    bottom: 0,
                    background: 'linear-gradient(rgba(26,42,26,0.75), rgba(61,90,61,0.85))'
                }}></div>
                <div className="container" style={{ position: 'relative', zIndex: 1, textAlign: 'center' }}>
                    <h1 style={{ fontSize: '3.5rem', color: '#90ee90', marginBottom: '20px', textShadow: '2px 2px 8px rgba(0,0,0,0.8)' }}>
                        PARA SF (Special Forces)
                    </h1>
                    <p style={{ fontSize: '1.5rem', fontStyle: 'italic', color: '#f0f0f0', marginBottom: '20px' }}>
                        "Men apart, every man an emperor."
                    </p>
                    <div style={{ maxWidth: '800px', margin: '0 auto', lineHeight: '1.8', fontSize: '1.1rem' }}>
                        <p>
                            The special operations unit of the Indian Army's Parachute Regiment.
                            Specialized in Hostage Rescue, Counter-Insurgency, Unconventional Warfare,
                            and Special Reconnaissance. The "Glass Eaters".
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
                    background: 'rgba(26, 42, 26, 0.95)',
                    backdropFilter: 'blur(10px)',
                    padding: '20px',
                    borderTop: '2px solid #90ee90',
                    zIndex: 100
                }}>
                    <div className="container" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '15px' }}>
                        <div>
                            <span style={{ fontSize: '1.2rem', color: '#fff' }}>Cart: {cart.length} items</span>
                            <span style={{ fontSize: '1.4rem', color: '#90ee90', fontWeight: 'bold', marginLeft: '20px' }}>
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
                                    background: 'linear-gradient(135deg, #90ee90 0%, #70ce70 100%)',
                                    border: 'none',
                                    borderRadius: '6px',
                                    color: '#1a2a1a',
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
                <h2 style={{ borderBottom: '3px solid #90ee90', paddingBottom: '15px', marginBottom: '40px', fontSize: '2.5rem' }}>
                    Elite Combat Equipment
                </h2>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '30px' }}>
                    {products.map(product => (
                        <div key={product.id} style={{
                            background: 'rgba(144,238,144,0.05)',
                            backdropFilter: 'blur(10px)',
                            padding: '25px',
                            borderRadius: '12px',
                            border: '1px solid rgba(144,238,144,0.3)',
                            transition: 'transform 0.3s, box-shadow 0.3s',
                            cursor: 'pointer'
                        }}
                            onMouseEnter={(e) => {
                                e.currentTarget.style.transform = 'translateY(-5px)';
                                e.currentTarget.style.boxShadow = '0 10px 30px rgba(144,238,144,0.3)';
                            }}
                            onMouseLeave={(e) => {
                                e.currentTarget.style.transform = 'translateY(0)';
                                e.currentTarget.style.boxShadow = 'none';
                            }}>
                            <div style={{
                                height: '200px',
                                background: 'linear-gradient(135deg, #3d5a3d 0%, #1a2a1a 100%)',
                                marginBottom: '20px',
                                borderRadius: '8px',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                fontSize: '0.9rem',
                                color: '#90ee90'
                            }}>
                                [{product.category}]
                            </div>
                            <h3 style={{ fontSize: '1.3rem', marginBottom: '10px', color: '#fff' }}>{product.name}</h3>
                            <p style={{ color: '#aaa', fontSize: '0.9rem', margin: '10px 0', minHeight: '40px' }}>{product.desc}</p>
                            <p style={{ color: '#90ee90', fontWeight: 'bold', fontSize: '1.4rem', margin: '15px 0' }}>
                                ₹{product.price.toLocaleString('en-IN')}
                            </p>
                            <button
                                onClick={() => addToCart(product)}
                                style={{
                                    width: '100%',
                                    padding: '12px',
                                    background: 'linear-gradient(135deg, #90ee90 0%, #70ce70 100%)',
                                    border: 'none',
                                    borderRadius: '6px',
                                    color: '#1a2a1a',
                                    fontSize: '1rem',
                                    fontWeight: 'bold',
                                    cursor: 'pointer',
                                    transition: 'all 0.3s'
                                }}
                                onMouseEnter={(e) => e.currentTarget.style.background = 'linear-gradient(135deg, #70ce70 0%, #50ae50 100%)'}
                                onMouseLeave={(e) => e.currentTarget.style.background = 'linear-gradient(135deg, #90ee90 0%, #70ce70 100%)'}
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

export default ParaSF;
