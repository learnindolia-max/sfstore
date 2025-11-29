import React from 'react';

const Footer = () => {
    return (
        <footer style={{
            background: '#0a0a0a',
            borderTop: '1px solid #333',
            padding: '60px 20px 30px',
            marginTop: '80px'
        }}>
            <div className="container">
                <div style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
                    gap: '40px',
                    marginBottom: '40px'
                }}>
                    {/* About Section */}
                    <div>
                        <h3 style={{ color: 'var(--color-primary)', marginBottom: '20px', fontSize: '1.5rem' }}>
                            CAMOKIT
                        </h3>
                        <p style={{ color: '#aaa', lineHeight: '1.6' }}>
                            Premium tactical gear and apparel inspired by India's elite Special Forces.
                            Built for durability, designed for action.
                        </p>
                    </div>

                    {/* Quick Links */}
                    <div>
                        <h4 style={{ color: '#fff', marginBottom: '20px' }}>Quick Links</h4>
                        <ul style={{ listStyle: 'none', padding: 0 }}>
                            <li style={{ marginBottom: '10px' }}>
                                <a href="/garud" style={{ color: '#aaa', textDecoration: 'none' }}>Garud Gear</a>
                            </li>
                            <li style={{ marginBottom: '10px' }}>
                                <a href="/marcos" style={{ color: '#aaa', textDecoration: 'none' }}>Marcos Equipment</a>
                            </li>
                            <li style={{ marginBottom: '10px' }}>
                                <a href="/parasf" style={{ color: '#aaa', textDecoration: 'none' }}>Para SF Loadout</a>
                            </li>
                        </ul>
                    </div>

                    {/* Customer Service */}
                    <div>
                        <h4 style={{ color: '#fff', marginBottom: '20px' }}>Customer Service</h4>
                        <ul style={{ listStyle: 'none', padding: 0 }}>
                            <li style={{ marginBottom: '10px', color: '#aaa' }}>Contact Us</li>
                            <li style={{ marginBottom: '10px', color: '#aaa' }}>Shipping Info</li>
                            <li style={{ marginBottom: '10px', color: '#aaa' }}>Returns & Exchanges</li>
                            <li style={{ marginBottom: '10px', color: '#aaa' }}>FAQ</li>
                        </ul>
                    </div>

                    {/* Payment & Security */}
                    <div>
                        <h4 style={{ color: '#fff', marginBottom: '20px' }}>Secure Payments</h4>
                        <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap', marginBottom: '15px' }}>
                            <div style={{
                                background: '#1a1a1a',
                                padding: '10px 15px',
                                borderRadius: '4px',
                                border: '1px solid #333',
                                fontSize: '0.9rem',
                                color: '#64ffda'
                            }}>
                                Razorpay
                            </div>
                            <div style={{
                                background: '#1a1a1a',
                                padding: '10px 15px',
                                borderRadius: '4px',
                                border: '1px solid #333',
                                fontSize: '0.9rem',
                                color: '#aaa'
                            }}>
                                UPI
                            </div>
                            <div style={{
                                background: '#1a1a1a',
                                padding: '10px 15px',
                                borderRadius: '4px',
                                border: '1px solid #333',
                                fontSize: '0.9rem',
                                color: '#aaa'
                            }}>
                                Cards
                            </div>
                        </div>
                        <p style={{ color: '#aaa', fontSize: '0.85rem' }}>
                            🔒 SSL Encrypted Checkout
                        </p>
                    </div>
                </div>

                {/* Bottom Bar */}
                <div style={{
                    borderTop: '1px solid #333',
                    paddingTop: '30px',
                    textAlign: 'center',
                    color: '#666',
                    fontSize: '0.9rem'
                }}>
                    <p>© 2025 CamoKit. All rights reserved. | Built with pride for India's defenders.</p>
                    <p style={{ marginTop: '10px', fontSize: '0.8rem' }}>
                        Disclaimer: This is an e-commerce platform. Not affiliated with any military organization.
                    </p>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
