'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
    Send, Download, Wallet, FileText,
    Building2, Store, QrCode, Smartphone,
    Lightbulb, Tv, RefreshCw, MoreHorizontal,
    Handshake, ChevronRight, Eye, EyeOff,
} from 'lucide-react';

const USER_NAME = 'Ramesh';
const WALLET_BALANCE = 2450;

interface Props { lang?: 'hi' | 'en' }

/* ── Concise, minimal labels ── */
const L = {
    hi: {
        greet: () => { const h = new Date().getHours(); return h < 12 ? 'सुप्रभात 🙏' : h < 17 ? 'नमस्ते 🙏' : 'शुभ संध्या 🙏'; },
        bal: 'बैलेंस',
        // Hero tiles
        send: 'पैसा भेजिये', sendSub: 'UPI या बैंक में भेजिये',
        recv: 'पैसा प्राप्त करिये', recvSub: 'QR दिखाइये या लिंक भेजिये',
        add: 'पैसा जमा करिये', addSub: '4 आसान तरीकों से जमा करें',
        collect: 'पैसे मँगाइये', collectSub: 'किसी से पैसे मँगाइये',
        // Add money
        addTitle: 'पैसे जमा करने के 4 तरीके',
        adhikari: 'नज़दीकी अधिकारी से जमा करिये', adhSub: 'बिल्कुल फ्री · नकद जमा',
        bank: 'बैंक से भेजिये', bankSub: 'बिल्कुल फ्री',
        qr: 'QR से पेमेंट लीजिये', qrSub: 'अपना QR दिखाइये',
        req: 'पैसे मँगाइये', reqSub: 'लिंक भेजकर पैसे मँगाइये',
        // Savings
        savTitle: 'बचत और बढ़त', savAll: 'सब देखिये →',
        gold: 'डिजिटल सोना', goldSub: '₹7,245/ग्राम',
        fd: 'एफ.डी. (फिक्स्ड डिपॉजिट)', fdSub: 'सालाना 8.5% ब्याज',
        rd: 'आर.डी. (बचत योजना)', rdSub: '₹100 हर महीने से शुरू',
        // Services
        svcTitle: 'बिल और सेवाएं',
        recharge: 'रिचार्ज', elec: 'बिजली', dth: 'DTH', loan: 'EMI', more: 'और',
        // Banner
        banner: 'नज़दीकी अधिकारी से मिलिये', bannerSub: 'मुफ्त जमा · पहचान पत्र · मदद',
    },
    en: {
        greet: () => { const h = new Date().getHours(); return h < 12 ? 'Good Morning 👋' : h < 17 ? 'Hello 👋' : 'Good Evening 👋'; },
        bal: 'Balance',
        send: 'Send', sendSub: 'UPI · Bank Transfer',
        recv: 'Receive', recvSub: 'QR · Payment Link',
        add: 'Add Money', addSub: '4 easy ways',
        collect: 'Collect', collectSub: 'Request payment',
        addTitle: '4 Ways to Add Money',
        adhikari: 'Via Adhikari', adhSub: 'FREE · cash deposit',
        bank: 'Bank Transfer', bankSub: 'Zero charges',
        qr: 'QR Payment', qrSub: 'Share your QR',
        req: 'Collect Request', reqSub: 'Request easily',
        savTitle: 'Save & Grow', savAll: 'View all →',
        gold: 'Digital Gold', goldSub: '₹7,245/g',
        fd: 'Fixed Deposit', fdSub: '8.5% p.a.',
        rd: 'RD', rdSub: '₹100/month',
        svcTitle: 'Bills & Services',
        recharge: 'Recharge', elec: 'Electricity', dth: 'DTH', loan: 'EMI', more: 'More',
        banner: 'Meet nearby Adhikari', bannerSub: 'Free deposit · KYC · Help',
    },
};

export default function HomeScreenVariantA({ lang = 'hi' }: Props) {
    const [showAdd, setShowAdd] = useState(false);
    const [hideBal, setHideBal] = useState(false);
    const t = L[lang];
    const isHi = lang === 'hi';

    const tiles = [
        { icon: Send, label: t.send, sub: t.sendSub, color: '#C48B9F', bg: '#FFF5F5' },
        { icon: Download, label: t.recv, sub: t.recvSub, color: '#059669', bg: '#ECFDF5' },
        { icon: Wallet, label: t.add, sub: t.addSub, color: '#D97706', bg: '#FFFBEB', tap: () => setShowAdd(!showAdd) },
        { icon: FileText, label: t.collect, sub: t.collectSub, color: '#2563EB', bg: '#EFF6FF' },
    ];

    const addWays = [
        { icon: Store, label: t.adhikari, sub: t.adhSub, tag: 'FREE', tc: '#059669' },
        { icon: Building2, label: t.bank, sub: t.bankSub, tag: '₹0', tc: '#2563EB' },
        { icon: QrCode, label: t.qr, sub: t.qrSub, tag: 'QR', tc: '#C48B9F' },
        { icon: FileText, label: t.req, sub: t.reqSub, tag: 'REQ', tc: '#D97706' },
    ];

    const savings = [
        { emoji: '🥇', title: t.gold, sub: t.goldSub, badge: '↑ 2.3%', bc: '#059669', bg: '#FFFBEB' },
        { emoji: '🏦', title: t.fd, sub: t.fdSub, badge: 'Top', bc: '#C48B9F', bg: '#FFF5F5' },
        { emoji: '📈', title: t.rd, sub: t.rdSub, badge: 'New', bc: '#2563EB', bg: '#EFF6FF' },
    ];

    const svcs = [
        { icon: Smartphone, label: t.recharge },
        { icon: Lightbulb, label: t.elec },
        { icon: Tv, label: t.dth },
        { icon: RefreshCw, label: t.loan },
        { icon: MoreHorizontal, label: t.more },
    ];

    return (
        <div style={{ background: '#efe9e1', minHeight: '100%' }}>
            {/* ── HEADER ── */}
            <div style={{ background: 'white', padding: '20px 24px 28px', borderRadius: '0 0 28px 28px', position: 'relative', overflow: 'hidden', boxShadow: '0 2px 8px rgba(0,0,0,0.06)', borderBottom: '1px solid #E5E7EB' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', position: 'relative', zIndex: 2 }}>
                    <div>
                        <p style={{ color: '#9CA3AF', fontSize: 13, fontWeight: 500, marginBottom: 4 }}>{t.greet()}</p>
                        <h1 style={{ color: '#1F2937', fontSize: 26, fontWeight: 900, letterSpacing: -0.5 }}>{USER_NAME}</h1>
                    </div>
                    <div style={{
                        background: '#F9FAFB', borderRadius: 16, padding: '10px 16px',
                        display: 'flex', alignItems: 'center', gap: 8,
                        border: '1px solid #E5E7EB',
                    }}>
                        <span style={{ color: '#9CA3AF', fontSize: 11 }}>{t.bal}</span>
                        <span style={{ color: '#1F2937', fontSize: 22, fontWeight: 900 }}>
                            {hideBal ? '••••' : `₹${WALLET_BALANCE.toLocaleString('en-IN')}`}
                        </span>
                        <button onClick={() => setHideBal(!hideBal)} style={{ background: 'none', border: 'none', cursor: 'pointer', padding: 0, display: 'flex' }}>
                            {hideBal ? <EyeOff size={14} color="#9CA3AF" /> : <Eye size={14} color="#9CA3AF" />}
                        </button>
                    </div>
                </div>
            </div>

            {/* ── 2×2 HERO TILES ── */}
            <div style={{ padding: '24px 20px 0' }}>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14 }}>
                    {tiles.map((tile, i) => {
                        const Icon = tile.icon;
                        return (
                            <motion.button key={i}
                                initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: i * 0.06 }} whileTap={{ scale: 0.97 }}
                                onClick={tile.tap}
                                style={{
                                    background: 'white', borderRadius: 22,
                                    padding: isHi ? '22px 16px' : '20px 16px',
                                    border: '1px solid #E5E7EB', cursor: 'pointer',
                                    textAlign: 'left', display: 'flex', flexDirection: 'column',
                                    justifyContent: 'space-between', position: 'relative',
                                    minHeight: isHi ? 120 : 100,
                                    boxShadow: '0 1px 3px rgba(0,0,0,0.04)',
                                }}
                            >
                                <div style={{
                                    width: 46, height: 46, borderRadius: 14, background: tile.bg,
                                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                                    marginBottom: isHi ? 14 : 12,
                                }}>
                                    <Icon size={22} color={tile.color} strokeWidth={2} />
                                </div>
                                <div>
                                    <h3 style={{
                                        fontSize: isHi ? 20 : 15,
                                        fontWeight: 900, color: '#1F2937',
                                        lineHeight: 1.2, marginBottom: 4,
                                        letterSpacing: isHi ? 0 : -0.3,
                                    }}>
                                        {tile.label}
                                    </h3>
                                    <p style={{ fontSize: 11, color: '#9CA3AF', fontWeight: 500 }}>{tile.sub}</p>
                                </div>
                                <ChevronRight size={16} style={{ position: 'absolute', top: 18, right: 14 }} color="#D1D5DB" />
                            </motion.button>
                        );
                    })}
                </div>
            </div>

            {/* ── ADD MONEY EXPANDABLE ── */}
            <AnimatePresence>
                {showAdd && (
                    <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.25 }} style={{ overflow: 'hidden', padding: '0 20px' }}>
                        <div style={{ background: 'white', borderRadius: 22, padding: '18px', marginTop: 14, border: '1px solid #E5E7EB', boxShadow: '0 2px 8px rgba(0,0,0,0.04)' }}>
                            <p style={{ fontSize: isHi ? 16 : 13, fontWeight: 800, color: '#1F2937', marginBottom: 14 }}>{t.addTitle}</p>
                            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                                {addWays.map((opt, i) => {
                                    const Icon = opt.icon;
                                    return (
                                        <motion.div key={i} initial={{ opacity: 0, x: -8 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.05 }}
                                            style={{ display: 'flex', alignItems: 'center', gap: 14, background: '#efe9e1', borderRadius: 16, padding: '14px 16px' }}>
                                            <div style={{ width: 42, height: 42, borderRadius: 12, background: `${opt.tc}08`, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                                                <Icon size={20} color={opt.tc} strokeWidth={2} />
                                            </div>
                                            <div style={{ flex: 1 }}>
                                                <p style={{ fontSize: isHi ? 14 : 13, fontWeight: 700, color: '#1F2937' }}>{opt.label}</p>
                                                <p style={{ fontSize: 10, color: '#9CA3AF', marginTop: 2 }}>{opt.sub}</p>
                                            </div>
                                            <span style={{ fontSize: 9, fontWeight: 700, color: opt.tc, background: `${opt.tc}10`, padding: '3px 8px', borderRadius: 100 }}>{opt.tag}</span>
                                        </motion.div>
                                    );
                                })}
                            </div>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>

            {/* ── SAVINGS ── */}
            <div style={{ padding: '28px 20px 0' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
                    <h3 style={{ fontSize: isHi ? 18 : 16, fontWeight: 900, color: '#1F2937' }}>{t.savTitle}</h3>
                    <span style={{ fontSize: 12, color: '#C48B9F', fontWeight: 600, cursor: 'pointer' }}>{t.savAll}</span>
                </div>
                <div style={{ display: 'flex', gap: 12, overflowX: 'auto', paddingBottom: 4 }}>
                    {savings.map((s, i) => (
                        <motion.div key={i} initial={{ opacity: 0, x: 16 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.2 + i * 0.07 }}
                            style={{
                                minWidth: 140, background: 'white', borderRadius: 20,
                                padding: '18px 14px', flexShrink: 0,
                                border: '1px solid #E5E7EB', boxShadow: '0 1px 3px rgba(0,0,0,0.04)',
                            }}>
                            <span style={{ fontSize: 28, display: 'block', marginBottom: 10 }}>{s.emoji}</span>
                            <h4 style={{ fontSize: isHi ? 14 : 13, fontWeight: 800, color: '#1F2937', marginBottom: 3 }}>{s.title}</h4>
                            <p style={{ fontSize: 12, color: '#6B7280', marginBottom: 8 }}>{s.sub}</p>
                            <span style={{ fontSize: 9, fontWeight: 700, color: 'white', background: s.bc, padding: '3px 10px', borderRadius: 100 }}>{s.badge}</span>
                        </motion.div>
                    ))}
                </div>
            </div>

            {/* ── SERVICES ── */}
            <div style={{ padding: '28px 20px 0' }}>
                <h3 style={{ fontSize: isHi ? 16 : 14, fontWeight: 800, color: '#1F2937', marginBottom: 16 }}>{t.svcTitle}</h3>
                <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                    {svcs.map((svc, i) => {
                        const Icon = svc.icon;
                        return (
                            <div key={i} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 8 }}>
                                <div style={{ width: 52, height: 52, borderRadius: 16, background: 'white', border: '1px solid #E5E7EB', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                                    <Icon size={22} color="#6B7280" strokeWidth={1.8} />
                                </div>
                                <span style={{ fontSize: isHi ? 11 : 10, fontWeight: 600, color: '#6B7280' }}>{svc.label}</span>
                            </div>
                        );
                    })}
                </div>
            </div>

            {/* ── ADHIKARI BANNER ── */}
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.4 }} style={{ padding: '28px 20px 28px' }}>
                <div style={{ background: 'white', borderRadius: 22, padding: '18px 20px', border: '1px solid #E5E7EB', display: 'flex', alignItems: 'center', gap: 14, boxShadow: '0 1px 3px rgba(0,0,0,0.04)' }}>
                    <div style={{ width: 48, height: 48, borderRadius: 14, background: '#ECFDF5', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                        <Handshake size={22} color="#059669" strokeWidth={2} />
                    </div>
                    <div style={{ flex: 1 }}>
                        <h4 style={{ fontSize: isHi ? 15 : 14, fontWeight: 800, color: '#1F2937', marginBottom: 3 }}>{t.banner}</h4>
                        <p style={{ fontSize: 11, color: '#9CA3AF' }}>{t.bannerSub}</p>
                    </div>
                    <ChevronRight size={18} color="#9CA3AF" />
                </div>
            </motion.div>
        </div>
    );
}
