'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Home, CreditCard, Camera, Wallet, User, Languages } from 'lucide-react';
import HomeScreenVariantA from '@/components/HomeScreenVariantA';
import HomeScreenVariantB from '@/components/HomeScreenVariantB';
import HomeScreenVariantC from '@/components/HomeScreenVariantC';

type HomeVariant = 'A' | 'B' | 'C';
type Lang = 'hi' | 'en';

const meta: Record<HomeVariant, { hi: string; en: string }> = {
    A: { hi: 'दुकान', en: 'Dukaan' },
    B: { hi: 'बचत', en: 'Bachat' },
    C: { hi: 'खाता', en: 'Khata' },
};

const variants: HomeVariant[] = ['A', 'B', 'C'];

export default function HomePage() {
    const [v, setV] = useState<HomeVariant>('A');
    const [lang, setLang] = useState<Lang>('hi');

    const navItems = [
        { icon: Home, label: lang === 'hi' ? 'होम' : 'Home', active: true },
        { icon: CreditCard, label: lang === 'hi' ? 'भुगतान' : 'Pay' },
        { icon: Camera, label: lang === 'hi' ? 'स्कैन' : 'Scan', isScan: true },
        { icon: Wallet, label: lang === 'hi' ? 'वॉलेट' : 'Wallet' },
        { icon: User, label: lang === 'hi' ? 'मेरा खाता' : 'Profile' },
    ];

    return (
        <div className="app-container">
            {/* ── TOP BAR ── */}
            <div style={{
                position: 'absolute', top: 0, left: 0, right: 0, zIndex: 60,
                background: '#3D2233', padding: '6px 8px',
                display: 'flex', alignItems: 'center', gap: 6,
                borderBottom: '1px solid rgba(255,255,255,0.06)',
            }}>
                <div style={{ flex: 1, display: 'flex', gap: 5 }}>
                    {variants.map((vr) => (
                        <button key={vr} onClick={() => setV(vr)}
                            style={{
                                flex: 1, padding: '8px 4px', borderRadius: 10, border: 'none', cursor: 'pointer',
                                background: v === vr ? 'linear-gradient(135deg, #C48B9F, #A06878)' : 'rgba(255,255,255,0.04)',
                                color: v === vr ? 'white' : 'rgba(255,255,255,0.4)',
                                fontSize: 11, fontWeight: v === vr ? 700 : 500,
                                display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 1,
                                transition: 'all 0.2s ease',
                            }}
                        >
                            <span style={{ fontSize: 13, fontWeight: 800 }}>{vr}</span>
                            <span style={{ fontSize: 8, opacity: 0.85 }}>{lang === 'hi' ? meta[vr].hi : meta[vr].en}</span>
                        </button>
                    ))}
                </div>

                <button onClick={() => setLang(lang === 'hi' ? 'en' : 'hi')}
                    style={{
                        display: 'flex', alignItems: 'center', gap: 4,
                        background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.08)',
                        borderRadius: 10, padding: '8px 10px', cursor: 'pointer',
                    }}
                >
                    <Languages size={14} color="#9CA3AF" />
                    <span style={{ fontSize: 10, fontWeight: 700, color: '#9CA3AF' }}>{lang === 'hi' ? 'EN' : 'HI'}</span>
                </button>
            </div>

            {/* ── CONTENT ── */}
            <AnimatePresence mode="wait">
                <motion.div key={`${v}-${lang}`} className="screen"
                    initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
                    transition={{ duration: 0.15 }}
                    style={{ paddingTop: 54, paddingBottom: 72 }}
                >
                    {v === 'A' && <HomeScreenVariantA lang={lang} />}
                    {v === 'B' && <HomeScreenVariantB lang={lang} />}
                    {v === 'C' && <HomeScreenVariantC lang={lang} />}
                </motion.div>
            </AnimatePresence>

            {/* ── BOTTOM NAV ── */}
            <div style={{
                position: 'absolute', bottom: 0, left: 0, right: 0, zIndex: 50,
                background: 'rgba(255,255,255,0.97)', backdropFilter: 'blur(20px)',
                borderTop: '1px solid #E5E7EB',
                display: 'flex', justifyContent: 'space-around', alignItems: 'center',
                paddingTop: 8, paddingBottom: 20,
            }}>
                {navItems.map((tab, i) => {
                    const Icon = tab.icon;
                    return (
                        <button key={i}
                            style={{
                                display: 'flex', flexDirection: 'column', alignItems: 'center',
                                gap: tab.isScan ? 0 : 3, background: 'none', border: 'none', cursor: 'pointer',
                                padding: tab.isScan ? 0 : '2px 12px', position: 'relative',
                            }}
                        >
                            {tab.isScan ? (
                                <div style={{
                                    width: 50, height: 50, borderRadius: 16,
                                    background: 'linear-gradient(135deg, #C48B9F, #A06878)',
                                    display: 'flex', alignItems: 'center', justifyContent: 'center', marginTop: -18,
                                    boxShadow: '0 4px 16px rgba(196, 139, 159, 0.45)',
                                }}>
                                    <Icon size={22} color="white" strokeWidth={2} />
                                </div>
                            ) : (
                                <>
                                    {tab.active && (
                                        <div style={{
                                            position: 'absolute', top: -8, width: 24, height: 3,
                                            borderRadius: 100, background: 'linear-gradient(90deg, #C48B9F, #D4A0B0)',
                                        }} />
                                    )}
                                    <Icon size={20} color={tab.active ? '#C48B9F' : '#9CA3AF'} strokeWidth={tab.active ? 2.2 : 1.6} />
                                </>
                            )}
                            <span style={{
                                fontSize: lang === 'hi' ? 9 : 9, fontWeight: tab.active ? 700 : 500,
                                color: tab.active || tab.isScan ? '#C48B9F' : '#9CA3AF',
                                marginTop: tab.isScan ? 3 : 0,
                            }}>{tab.label}</span>
                        </button>
                    );
                })}
            </div>
        </div>
    );
}
