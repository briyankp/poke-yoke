'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
    Send, Download, Wallet, FileText,
    Store, Building2, QrCode,
    Smartphone, Lightbulb, Tv, RefreshCw, MoreHorizontal,
    Handshake, ChevronRight, Eye, EyeOff,
} from 'lucide-react';

const USER_NAME = 'Ramesh';
const WALLET_BALANCE = 2450;

interface Props { lang?: 'hi' | 'en' }

const L = {
    hi: {
        greet: () => { const h = new Date().getHours(); return h < 12 ? 'सुप्रभात 🙏' : h < 17 ? 'नमस्ते 🙏' : 'शुभ संध्या 🙏'; },
        bal: 'आपका बैलेंस', balTag: 'Lite',
        moneyTitle: 'पैसों का लेन-देन',
        send: 'भेजिये', recv: 'प्राप्त करिये', add: 'जमा करिये', collect: 'मँगाइये',
        savTitle: 'बचत और बढ़त',
        gold: 'सोना', goldVal: '₹76.93', goldSub: '0.0043 ग्राम',
        fd: 'एफ.डी.', fdVal: 'सालाना 8.5%', fdSub: 'ब्याज',
        rd: 'आर.डी.', rdVal: '₹100', rdSub: '/महीना',
        addTitle: 'पैसे जमा करने के 4 तरीके',
        adhikari: 'अधिकारी से जमा करिये', adhTag: 'मुफ्त',
        bank: 'बैंक से भेजिये', bankTag: 'फ्री',
        qr: 'QR से पेमेंट लीजिये', qrTag: 'QR',
        req: 'पैसे मँगाइये', reqTag: 'माँग',
        svcTitle: 'बिल और सेवाएं',
        recharge: 'रिचार्ज', elec: 'बिजली', dth: 'DTH', loan: 'EMI', more: 'और',
        banner: 'नज़दीकी अधिकारी से मिलिये', bannerSub: 'मुफ्त जमा · पहचान पत्र · मदद',
    },
    en: {
        greet: () => { const h = new Date().getHours(); return h < 12 ? 'Good Morning 👋' : h < 17 ? 'Hello 👋' : 'Good Evening 👋'; },
        bal: 'Your Balance', balTag: 'Lite',
        moneyTitle: 'Money In & Out',
        send: 'Send', recv: 'Receive', add: 'Add', collect: 'Collect',
        savTitle: 'Save & Grow',
        gold: 'Gold', goldVal: '₹76.93', goldSub: '0.0043g',
        fd: 'FD', fdVal: '8.5%', fdSub: 'p.a.',
        rd: 'RD', rdVal: '₹100', rdSub: '/month',
        addTitle: '4 Ways to Add Money',
        adhikari: 'Via Adhikari', adhTag: 'FREE',
        bank: 'Bank Transfer', bankTag: '₹0',
        qr: 'QR Payment', qrTag: 'QR',
        req: 'Collect', reqTag: 'REQ',
        svcTitle: 'Bills & Services',
        recharge: 'Recharge', elec: 'Electricity', dth: 'DTH', loan: 'EMI', more: 'More',
        banner: 'Meet nearby Adhikari', bannerSub: 'Free deposit · KYC · Help',
    },
};

export default function HomeScreenVariantC({ lang = 'hi' }: Props) {
    const [hideBal, setHideBal] = useState(false);
    const t = L[lang];
    const isHi = lang === 'hi';

    const shortcuts = [
        { icon: Send, label: t.send, color: '#C48B9F' },
        { icon: Download, label: t.recv, color: '#059669' },
        { icon: Wallet, label: t.add, color: '#D97706' },
        { icon: FileText, label: t.collect, color: '#2563EB' },
    ];

    const savingsProgress = [
        { emoji: '🥇', label: t.gold, value: t.goldVal, sub: t.goldSub, color: '#D97706', bg: '#FFFBEB', p: 0.35 },
        { emoji: '🏦', label: t.fd, value: t.fdVal, sub: t.fdSub, color: '#059669', bg: '#ECFDF5', p: 0.7 },
        { emoji: '📈', label: t.rd, value: t.rdVal, sub: t.rdSub, color: '#C48B9F', bg: '#FFF5F5', p: 0.15 },
    ];

    const addWays = [
        { icon: Store, label: t.adhikari, tag: t.adhTag, tc: '#059669' },
        { icon: Building2, label: t.bank, tag: t.bankTag, tc: '#2563EB' },
        { icon: QrCode, label: t.qr, tag: t.qrTag, tc: '#C48B9F' },
        { icon: FileText, label: t.req, tag: t.reqTag, tc: '#D97706' },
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
            {/* ── HEADER + BIG BALANCE ── */}
            <div style={{ background: 'white', padding: '20px 24px 28px', borderRadius: '0 0 32px 32px', position: 'relative', overflow: 'hidden', boxShadow: '0 2px 8px rgba(0,0,0,0.06)', borderBottom: '1px solid #E5E7EB' }}>

                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20, position: 'relative', zIndex: 2 }}>
                    <div>
                        <p style={{ color: '#9CA3AF', fontSize: 13, marginBottom: 4 }}>{t.greet()}</p>
                        <h1 style={{ color: '#1F2937', fontSize: 24, fontWeight: 900 }}>{USER_NAME}</h1>
                    </div>
                    <button onClick={() => setHideBal(!hideBal)} style={{ background: 'none', border: 'none', cursor: 'pointer', padding: 0, display: 'flex' }}>
                        {hideBal ? <EyeOff size={18} color="#9CA3AF" /> : <Eye size={18} color="#9CA3AF" />}
                    </button>
                </div>

                <motion.div initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} style={{
                    background: '#F9FAFB', borderRadius: 22, padding: '20px 24px',
                    border: '1px solid #E5E7EB', position: 'relative', zIndex: 2,
                }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                        <div>
                            <p style={{ color: '#9CA3AF', fontSize: isHi ? 12 : 11, marginBottom: 6 }}>{t.bal}</p>
                            <div style={{ display: 'flex', alignItems: 'baseline', gap: 3 }}>
                                <span style={{ color: '#9CA3AF', fontSize: 26, fontWeight: 700 }}>₹</span>
                                <span style={{ color: '#1F2937', fontSize: 40, fontWeight: 900, letterSpacing: -1 }}>
                                    {hideBal ? '••••' : WALLET_BALANCE.toLocaleString('en-IN')}
                                </span>
                            </div>
                        </div>
                        <div style={{
                            background: '#FFFBEB', padding: '6px 16px',
                            borderRadius: 100, color: '#D97706', fontSize: 11, fontWeight: 700,
                            border: '1px solid #FDE68A',
                        }}>{t.balTag}</div>
                    </div>
                </motion.div>
            </div>

            {/* ── SPLIT HERO ── */}
            <div style={{ padding: '24px 20px 0' }}>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14 }}>
                    {/* LEFT: Money */}
                    <motion.div initial={{ opacity: 0, x: -8 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.1 }}
                        style={{ background: 'white', borderRadius: 22, padding: '20px 14px', border: '1px solid #E5E7EB', boxShadow: '0 1px 3px rgba(0,0,0,0.04)' }}>
                        <h4 style={{ fontSize: isHi ? 16 : 13, fontWeight: 900, color: '#1F2937', marginBottom: 18, textAlign: 'center' }}>{t.moneyTitle}</h4>
                        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
                            {shortcuts.map((s, i) => {
                                const Icon = s.icon;
                                return (
                                    <motion.div key={i} initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.15 + i * 0.05 }}
                                        style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 6, padding: '14px 4px', borderRadius: 16, background: '#efe9e1' }}>
                                        <div style={{ width: 42, height: 42, borderRadius: 13, background: `${s.color}08`, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                                            <Icon size={20} color={s.color} strokeWidth={2} />
                                        </div>
                                        <span style={{ fontSize: isHi ? 13 : 11, fontWeight: 800, color: s.color, textAlign: 'center' }}>{s.label}</span>
                                    </motion.div>
                                );
                            })}
                        </div>
                    </motion.div>

                    {/* RIGHT: Savings */}
                    <motion.div initial={{ opacity: 0, x: 8 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.15 }}
                        style={{ background: 'white', borderRadius: 22, padding: '20px 14px', border: '1px solid #E5E7EB', boxShadow: '0 1px 3px rgba(0,0,0,0.04)' }}>
                        <h4 style={{ fontSize: isHi ? 16 : 13, fontWeight: 900, color: '#1F2937', marginBottom: 14, textAlign: 'center' }}>{t.savTitle}</h4>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                            {savingsProgress.map((s, i) => (
                                <motion.div key={i} initial={{ opacity: 0, y: 4 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 + i * 0.06 }}
                                    style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '10px 12px', borderRadius: 14, background: s.bg }}>
                                    <span style={{ fontSize: 18 }}>{s.emoji}</span>
                                    <div style={{ flex: 1, minWidth: 0 }}>
                                        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 4 }}>
                                            <span style={{ fontSize: isHi ? 12 : 11, fontWeight: 800, color: s.color }}>{s.label}</span>
                                            <span style={{ fontSize: 11, fontWeight: 900, color: '#1F2937' }}>
                                                {s.value}<span style={{ fontSize: 8, color: '#9CA3AF' }}>{s.sub}</span>
                                            </span>
                                        </div>
                                        <div style={{ height: 4, borderRadius: 100, background: `${s.color}15`, overflow: 'hidden' }}>
                                            <motion.div initial={{ width: 0 }} animate={{ width: `${s.p * 100}%` }}
                                                transition={{ delay: 0.4 + i * 0.1, duration: 0.6 }}
                                                style={{ height: '100%', borderRadius: 100, background: s.color }} />
                                        </div>
                                    </div>
                                </motion.div>
                            ))}
                        </div>
                    </motion.div>
                </div>
            </div>

            {/* ── ADD MONEY BANNER ── */}
            <div style={{ padding: '24px 20px 0' }}>
                <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}
                    style={{ background: 'white', borderRadius: 22, padding: '20px', border: '1px solid #E5E7EB', boxShadow: '0 1px 3px rgba(0,0,0,0.04)' }}>
                    <h3 style={{ fontSize: isHi ? 17 : 15, fontWeight: 900, color: '#1F2937', marginBottom: 16 }}>{t.addTitle}</h3>
                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
                        {addWays.map((w, i) => {
                            const Icon = w.icon;
                            return (
                                <motion.div key={i} initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.35 + i * 0.05 }}
                                    style={{ display: 'flex', alignItems: 'center', gap: 10, background: '#efe9e1', borderRadius: 16, padding: '12px' }}>
                                    <div style={{ width: 36, height: 36, borderRadius: 11, background: `${w.tc}08`, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                                        <Icon size={18} color={w.tc} strokeWidth={2} />
                                    </div>
                                    <div style={{ flex: 1, minWidth: 0 }}>
                                        <p style={{ fontSize: isHi ? 12 : 11, fontWeight: 800, color: '#1F2937', lineHeight: 1.3 }}>{w.label}</p>
                                        <span style={{ fontSize: 8, fontWeight: 700, color: w.tc, background: `${w.tc}08`, padding: '2px 6px', borderRadius: 100, marginTop: 3, display: 'inline-block' }}>{w.tag}</span>
                                    </div>
                                </motion.div>
                            );
                        })}
                    </div>
                </motion.div>
            </div>

            {/* ── SERVICES ── */}
            <div style={{ padding: '28px 20px 0' }}>
                <h3 style={{ fontSize: isHi ? 16 : 14, fontWeight: 800, color: '#1F2937', marginBottom: 16 }}>{t.svcTitle}</h3>
                <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                    {svcs.map((s, i) => {
                        const Icon = s.icon;
                        return (
                            <div key={i} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 8 }}>
                                <div style={{ width: 52, height: 52, borderRadius: 16, background: 'white', border: '1px solid #E5E7EB', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                                    <Icon size={22} color="#6B7280" strokeWidth={1.8} />
                                </div>
                                <span style={{ fontSize: isHi ? 11 : 10, fontWeight: 600, color: '#6B7280' }}>{s.label}</span>
                            </div>
                        );
                    })}
                </div>
            </div>

            {/* ── ADHIKARI ── */}
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.5 }} style={{ padding: '28px 20px 28px' }}>
                <div style={{ background: 'white', borderRadius: 22, padding: '18px 20px', border: '1px solid #E5E7EB', display: 'flex', alignItems: 'center', gap: 14 }}>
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
