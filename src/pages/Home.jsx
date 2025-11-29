import React from 'react';
import { Link } from 'react-router-dom';

const Home = () => {
    const units = [
        {
            name: 'GARUD',
            fullName: 'Garud Commando Force',
            description: 'Indian Air Force Special Forces',
            motto: 'Offence is the best form of Defence',
            color: '#e94560',
            path: '/garud',
            badge: '/images/garud-badge.png'
        },
        {
            name: 'MARCOS',
            fullName: 'Marine Commandos',
            description: 'Indian Navy Special Operations',
            motto: 'The Few, The Fearless',
            color: '#64ffda',
            path: '/marcos',
            badge: '/images/marcos-badge.png'
        },
        {
            name: 'PARA SF',
            fullName: 'Parachute Regiment SF',
            description: 'Indian Army Special Forces',
            motto: 'Men apart, every man an emperor',
            color: '#90ee90',
            path: '/parasf',
            badge: '/images/para-sf-badge.jpg'
        }
    ];

    return (
        <>
            {/* Hero Section */}
            <header style={{
                padding: '120px 20px',
                textAlign: 'center',
                background: 'linear-gradient(135deg, #0a0a0a 0%, #1a1a1a 50%, #0a0a0a 100%)',
                minHeight: '70vh',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                position: 'relative',
                overflow: 'hidden'
            }}>
                <div style={{
                    position: 'absolute',
                    top: 0,
                    left: 0,
                    right: 0,
                    bottom: 0,
                    background: 'radial-gradient(circle at 50% 50%, rgba(100,255,218,0.1) 0%, transparent 50%)',
                    animation: 'pulse 4s ease-in-out infinite'
                }}></div>
                <div className="container" style={{ position: 'relative', zIndex: 1 }}>
                    <h2 style={{
                        fontSize: '4.5rem',
                        marginBottom: '20px',
                        textShadow: '2px 2px 8px rgba(0,0,0,0.8)',
                        background: 'linear-gradient(135deg, #64ffda 0%, #e94560 50%, #90ee90 100%)',
                        WebkitBackgroundClip: 'text',
                        WebkitTextFillColor: 'transparent',
                        backgroundClip: 'text'
                    }}>
                        Mission Ready Gear
                    </h2>
                    <p style={{
                        fontSize: '1.3rem',
                        maxWidth: '700px',
                        margin: '0 auto 40px',
                        color: '#ccc',
                        lineHeight: '1.8'
                    }}>
                        Premium tactical apparel and equipment inspired by India's elite Special Forces.
                        <br />
                        <strong style={{ color: 'var(--color-primary)' }}>Built for durability. Designed for action.</strong>
                    </p>
                    <div style={{ display: 'flex', gap: '20px', justifyContent: 'center', flexWrap: 'wrap' }}>
                        <a href="#units" style={{
                            padding: '15px 40px',
                            background: 'linear-gradient(135deg, #64ffda 0%, #3dd9b3 100%)',
                            border: 'none',
                            borderRadius: '6px',
                            color: '#0a0a0a',
                            fontSize: '1.1rem',
                            fontWeight: 'bold',
                            textDecoration: 'none',
                            cursor: 'pointer',
                            transition: 'transform 0.3s',
                            display: 'inline-block'
                        }}
                            onMouseEnter={(e) => e.currentTarget.style.transform = 'translateY(-3px)'}
                            onMouseLeave={(e) => e.currentTarget.style.transform = 'translateY(0)'}
                        >
                            Explore Collections
                        </a>
                    </div>
                </div>
            </header>

            {/* Special Forces Units Section */}
            <section id="units" style={{ padding: '100px 20px', background: '#0a0a0a' }}>
                <div className="container">
                    <h3 style={{
                        textAlign: 'center',
                        marginBottom: '20px',
                        fontSize: '3rem',
                        color: '#fff'
                    }}>
                        Elite Units Collection
                    </h3>
                    <p style={{
                        textAlign: 'center',
                        marginBottom: '60px',
                        fontSize: '1.1rem',
                        color: '#aaa',
                        maxWidth: '600px',
                        margin: '0 auto 60px'
                    }}>
                        Gear inspired by India's most elite special operations forces
                    </p>
                    <div style={{
                        display: 'grid',
                        gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
                        gap: '40px'
                    }}>
                        {units.map((unit, index) => (
                            <Link key={index} to={unit.path} style={{ textDecoration: 'none', color: 'inherit' }}>
                                <div style={{
                                    background: 'linear-gradient(135deg, #1a1a1a 0%, #0f0f0f 100%)',
                                    padding: '30px',
                                    borderRadius: '12px',
                                    textAlign: 'center',
                                    cursor: 'pointer',
                                    border: `2px solid ${unit.color}30`,
                                    transition: 'all 0.3s',
                                    position: 'relative',
                                    overflow: 'hidden'
                                }}
                                    onMouseEnter={(e) => {
                                        e.currentTarget.style.transform = 'translateY(-10px)';
                                        e.currentTarget.style.boxShadow = `0 20px 40px ${unit.color}40`;
                                        e.currentTarget.style.borderColor = unit.color;
                                    }}
                                    onMouseLeave={(e) => {
                                        e.currentTarget.style.transform = 'translateY(0)';
                                        e.currentTarget.style.boxShadow = 'none';
                                        e.currentTarget.style.borderColor = `${unit.color}30`;
                                    }}
                                >
                                    {/* Badge Image */}
                                    <div style={{
                                        width: '150px',
                                        height: '150px',
                                        margin: '0 auto 25px',
                                        backgroundImage: `url(${unit.badge})`,
                                        backgroundSize: 'contain',
                                        backgroundPosition: 'center',
                                        backgroundRepeat: 'no-repeat',
                                        filter: 'drop-shadow(0 0 20px rgba(0,0,0,0.5))'
                                    }}></div>

                                    <h4 style={{
                                        fontSize: '2rem',
                                        marginBottom: '10px',
                                        color: unit.color,
                                        fontWeight: 'bold'
                                    }}>
                                        {unit.name}
                                    </h4>
                                    <p style={{
                                        color: '#fff',
                                        fontSize: '1.1rem',
                                        marginBottom: '10px'
                                    }}>
                                        {unit.fullName}
                                    </p>
                                    <p style={{
                                        color: '#aaa',
                                        fontSize: '0.95rem',
                                        marginBottom: '15px'
                                    }}>
                                        {unit.description}
                                    </p>
                                    <p style={{
                                        color: unit.color,
                                        fontStyle: 'italic',
                                        fontSize: '0.9rem',
                                        opacity: 0.8
                                    }}>
                                        "{unit.motto}"
                                    </p>

                                    {/* Shop Now Button */}
                                    <div style={{
                                        marginTop: '25px',
                                        padding: '12px 30px',
                                        background: `linear-gradient(135deg, ${unit.color} 0%, ${unit.color}dd 100%)`,
                                        borderRadius: '6px',
                                        color: unit.color === '#90ee90' || unit.color === '#64ffda' ? '#0a0a0a' : '#fff',
                                        fontWeight: 'bold',
                                        display: 'inline-block'
                                    }}>
                                        Shop {unit.name} Gear →
                                    </div>
                                </div>
                            </Link>
                        ))}
                    </div>
                </div>
            </section>

            {/* Features Section */}
            <section style={{ padding: '80px 20px', background: '#1a1a1a' }}>
                <div className="container">
                    <h3 style={{
                        textAlign: 'center',
                        marginBottom: '60px',
                        fontSize: '2.5rem',
                        color: '#fff'
                    }}>
                        Why Choose CamoKit
                    </h3>
                    <div style={{
                        display: 'grid',
                        gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
                        gap: '40px'
                    }}>
                        <div style={{ textAlign: 'center' }}>
                            <div style={{
                                fontSize: '3rem',
                                marginBottom: '15px'
                            }}>🎖️</div>
                            <h4 style={{ color: '#64ffda', marginBottom: '10px' }}>Military Grade</h4>
                            <p style={{ color: '#aaa' }}>Premium quality tactical gear built to last</p>
                        </div>
                        <div style={{ textAlign: 'center' }}>
                            <div style={{
                                fontSize: '3rem',
                                marginBottom: '15px'
                            }}>🔒</div>
                            <h4 style={{ color: '#e94560', marginBottom: '10px' }}>Secure Payments</h4>
                            <p style={{ color: '#aaa' }}>SSL encrypted checkout with Razorpay</p>
                        </div>
                        <div style={{ textAlign: 'center' }}>
                            <div style={{
                                fontSize: '3rem',
                                marginBottom: '15px'
                            }}>🚚</div>
                            <h4 style={{ color: '#90ee90', marginBottom: '10px' }}>Fast Shipping</h4>
                            <p style={{ color: '#aaa' }}>Quick delivery across India</p>
                        </div>
                        <div style={{ textAlign: 'center' }}>
                            <div style={{
                                fontSize: '3rem',
                                marginBottom: '15px'
                            }}>💯</div>
                            <h4 style={{ color: '#64ffda', marginBottom: '10px' }}>Authentic Gear</h4>
                            <p style={{ color: '#aaa' }}>Inspired by real SF equipment</p>
                        </div>
                    </div>
                </div>
            </section>
        </>
    );
};

export default Home;
