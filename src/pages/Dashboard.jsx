import React from 'react';
import { useAuth } from '../context/AuthContext';
import { 
    LogOut, 
    User, 
    Shield, 
    Activity, 
    Zap, 
    Key, 
    Globe, 
    ArrowUpRight,
    Command
} from 'lucide-react';
import { motion } from 'framer-motion';

const Dashboard = () => {
    const { user, logout } = useAuth();

    if (!user) return null;

    return (
        <div style={{ display: 'flex', minHeight: '100vh', background: 'var(--bg-main)' }}>
            {/* Minimal Sidebar */}
            <div style={{ 
                width: '80px', 
                borderRight: '1px solid var(--border)', 
                display: 'flex', 
                flexDirection: 'column', 
                alignItems: 'center', 
                padding: '2rem 0',
                gap: '2rem'
            }}>
                <div style={{ color: 'var(--accent)' }}>
                    <Command size={28} />
                </div>
                
                <NavIcon icon={<Activity size={20} />} active />
                <NavIcon icon={<User size={20} />} />
                <NavIcon icon={<Globe size={20} />} />
                <NavIcon icon={<Zap size={20} />} />

                <div style={{ marginTop: 'auto' }}>
                    <button 
                        onClick={logout} 
                        style={{ background: 'transparent', border: 'none', color: 'var(--text-secondary)', cursor: 'pointer' }}
                    >
                        <LogOut size={20} />
                    </button>
                </div>
            </div>

            {/* Main Workspace */}
            <div style={{ flex: 1, padding: '3rem' }}>
                <header style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: '4rem' }}>
                    <div>
                        <span className="badge" style={{ marginBottom: '1rem', display: 'inline-block' }}>Session Active</span>
                        <h1 style={{ fontSize: '2.5rem', fontWeight: '800', fontFamily: 'var(--font-accent)' }}>OPERATOR_CORE</h1>
                    </div>
                    <div style={{ display: 'flex', gap: '20px', alignItems: 'center' }}>
                        <div style={{ textAlign: 'right' }}>
                            <p style={{ fontWeight: '700' }}>{user.name}</p>
                            <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>{user.role}</p>
                        </div>
                        <img src={user.avatar} alt="avatar" style={{ width: '48px', height: '48px', borderRadius: '50%', border: '1px solid var(--accent)' }} />
                    </div>
                </header>

                <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '2rem' }}>
                    {/* Primary Data Card */}
                    <motion.div 
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="premium-card"
                        style={{ padding: '2.5rem' }}
                    >
                        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '3rem' }}>
                            <h3 style={{ fontFamily: 'var(--font-accent)', letterSpacing: '1px' }}>SECURITY_PROFILE</h3>
                            <ArrowUpRight size={20} color="var(--text-secondary)" />
                        </div>

                        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '3rem' }}>
                            <div>
                                <DetailItem label="Full Legal Name" value={user.name} />
                                <DetailItem label="Network Identity" value={user.username} />
                                <DetailItem label="Contact Point" value={user.email} />
                            </div>
                            <div>
                                <DetailItem label="Permission Level" value={user.role} />
                                <DetailItem label="Auth Strategy" value="JWT / HS256" />
                                <DetailItem label="System UID" value={`#00${user.id}_SEC`} />
                            </div>
                        </div>
                    </motion.div>

                    {/* Secondary Metrics */}
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
                        <motion.div 
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.1 }}
                            className="premium-card" 
                            style={{ padding: '2rem', background: 'var(--accent-soft)', borderColor: 'var(--accent)' }}
                        >
                            <Shield size={24} color="var(--accent)" style={{ marginBottom: '1rem' }} />
                            <h4 style={{ fontSize: '0.9rem', marginBottom: '0.5rem' }}>JWT Status</h4>
                            <p style={{ color: 'var(--accent)', fontWeight: '700', fontSize: '1.2rem' }}>VERIFIED</p>
                        </motion.div>

                        <motion.div 
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.2 }}
                            className="premium-card" 
                            style={{ padding: '2rem' }}
                        >
                            <Key size={24} color="white" style={{ marginBottom: '1rem' }} />
                            <h4 style={{ fontSize: '0.9rem', marginBottom: '0.5rem' }}>Encryption</h4>
                            <p style={{ color: 'var(--text-secondary)', fontSize: '0.8rem' }}>Active 256-bit secure tunnel established.</p>
                        </motion.div>
                    </div>
                </div>

                {/* System Log */}
                <div style={{ marginTop: '3rem' }}>
                   <p style={{ fontFamily: 'var(--font-accent)', fontSize: '0.75rem', color: 'var(--text-secondary)', marginBottom: '1rem' }}>SYSTEM_LOG_FEED</p>
                   <div style={{ background: '#080808', padding: '1rem', border: '1px solid var(--border)', fontSize: '0.8rem', color: '#555' }}>
                        <p>{`> [${new Date().toLocaleTimeString()}] Secure session initialized for ${user.username}`}</p>
                        <p>{`> [${new Date().toLocaleTimeString()}] JWT token validated by gateway`}</p>
                        <p>{`> [${new Date().toLocaleTimeString()}] Loading encrypted data stream...`}</p>
                   </div>
                </div>
            </div>
        </div>
    );
};

const NavIcon = ({ icon, active }) => (
    <div style={{ 
        color: active ? 'var(--accent)' : 'var(--text-secondary)', 
        cursor: 'pointer',
        padding: '0.5rem',
        borderLeft: active ? '2px solid var(--accent)' : '2px solid transparent',
        transition: 'all 0.3s ease'
    }}>
        {icon}
    </div>
);

const DetailItem = ({ label, value }) => (
    <div style={{ marginBottom: '1.5rem' }}>
        <p style={{ fontSize: '0.7rem', color: 'var(--text-secondary)', textTransform: 'uppercase', marginBottom: '0.25rem', fontFamily: 'var(--font-accent)' }}>{label}</p>
        <p style={{ fontWeight: '600' }}>{value}</p>
    </div>
);

export default Dashboard;
