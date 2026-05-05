import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import { ArrowRight, Terminal, ShieldCheck } from 'lucide-react';
import { motion } from 'framer-motion';

const Login = () => {
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const { login, loading, error } = useAuth();
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        const result = await login(username, password);
        if (result.success) {
            navigate('/dashboard');
        }
    };

    return (
        <div className="auth-container">
            {/* Left Side - Editorial Content */}
            <div style={{ 
                flex: 1, 
                display: 'flex', 
                flexDirection: 'column', 
                justifyContent: 'center', 
                padding: '10%',
                background: 'linear-gradient(to bottom right, #080808, #000)',
                borderRight: '1px solid var(--border)',
                position: 'relative'
            }} className="hide-mobile">
                <div style={{ position: 'absolute', top: '40px', left: '40px', display: 'flex', alignItems: 'center', gap: '10px' }}>
                    <div style={{ width: '12px', height: '12px', borderRadius: '50%', background: 'var(--accent)' }}></div>
                    <span style={{ fontFamily: 'var(--font-accent)', fontSize: '0.8rem', letterSpacing: '2px', color: 'var(--text-secondary)' }}>AUTH_SYSTEM_V1</span>
                </div>

                <motion.div
                    initial={{ opacity: 0, x: -30 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.8 }}
                >
                    <h1 style={{ 
                        fontSize: 'clamp(3rem, 6vw, 5rem)', 
                        fontWeight: '800', 
                        lineHeight: '0.9', 
                        marginBottom: '2rem',
                        fontFamily: 'var(--font-accent)',
                        letterSpacing: '-2px'
                    }}>
                        SECURE <br/> 
                        <span style={{ color: 'var(--accent)' }}>GATEWAY</span>
                    </h1>
                    <p style={{ color: 'var(--text-secondary)', maxWidth: '400px', fontSize: '1.1rem', marginBottom: '3rem' }}>
                        Experience the next generation of e-commerce security. Precision-engineered JWT authentication for high-scale operations.
                    </p>
                    
                    <div style={{ display: 'flex', gap: '20px' }}>
                        <Stat label="Uptime" value="99.99%" />
                        <Stat label="Encryption" value="AES-256" />
                        <Stat label="Tokens" value="ECDSA" />
                    </div>
                </motion.div>
            </div>

            {/* Right Side - Login Form */}
            <div style={{ 
                flex: '0 0 500px', 
                display: 'flex', 
                alignItems: 'center', 
                justifyContent: 'center',
                padding: '2rem',
                zIndex: 1
            }}>
                <motion.div 
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="premium-card"
                    style={{ width: '100%' }}
                >
                    <div style={{ marginBottom: '3rem' }}>
                        <span className="badge">Authentication Required</span>
                        <h2 style={{ marginTop: '1rem', fontSize: '1.5rem', fontWeight: '700' }}>Identity Verification</h2>
                    </div>

                    <form onSubmit={handleSubmit}>
                        {error && (
                            <div style={{ padding: '1rem', border: '1px solid var(--accent)', color: 'var(--accent)', marginBottom: '2rem', fontSize: '0.8rem', fontFamily: 'var(--font-accent)' }}>
                                {`> ERROR: ${error.toUpperCase()}`}
                            </div>
                        )}

                        <div className="input-wrapper">
                            <label className="input-label">User Principal</label>
                            <input 
                                type="text" 
                                className="premium-input" 
                                placeholder="Enter system username"
                                value={username}
                                onChange={(e) => setUsername(e.target.value)}
                                required
                            />
                        </div>

                        <div className="input-wrapper">
                            <label className="input-label">Access Code</label>
                            <input 
                                type="password" 
                                className="premium-input" 
                                placeholder="••••••••"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                required
                            />
                        </div>

                        <button 
                            type="submit" 
                            className="btn-neon" 
                            disabled={loading}
                        >
                            {loading ? 'Processing...' : (
                                <>
                                    Verify Identity
                                    <ArrowRight size={20} />
                                </>
                            )}
                        </button>
                    </form>

                    <div style={{ marginTop: '4rem', padding: '1.5rem', border: '1px dashed var(--border)', fontSize: '0.75rem', color: 'var(--text-secondary)' }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '8px' }}>
                            <Terminal size={14} />
                            <span>DEMO_SYSTEM_ACCESS:</span>
                        </div>
                        <code>USER: admin | PASS: password123</code>
                    </div>
                </motion.div>
            </div>
            
            <style>{`
                @media (max-width: 1024px) {
                    .hide-mobile { display: none !important; }
                    .auth-container { justify-content: center; }
                }
            `}</style>
        </div>
    );
};

const Stat = ({ label, value }) => (
    <div>
        <p style={{ color: 'var(--accent)', fontSize: '1.2rem', fontWeight: '800', fontFamily: 'var(--font-accent)' }}>{value}</p>
        <p style={{ color: 'var(--text-secondary)', fontSize: '0.7rem', textTransform: 'uppercase', letterSpacing: '1px' }}>{label}</p>
    </div>
);

export default Login;
