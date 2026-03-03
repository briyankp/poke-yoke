'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
    Wallet, ArrowUpRight, Send, FileText,
    Smartphone, Lightbulb, Tv, RefreshCw, MoreHorizontal,
    ChevronRight, Eye, EyeOff, Sparkles,
} from 'lucide-react';

const USER_NAME = 'Ramesh';
const WALLET_BALANCE = 2450;

interface Props { lang?: 'hi' | 'en' }

const L = {
    hi: {
        greet: () => { const h = new Date().getHours(); return h < 12 ? 'सुप्रभात 🙏' : h < 17 ? 'नमस्ते 🙏' : 'शुभ संध्या 🙏'; },
        bal: 'बैलेंस',
        heroBadge: '✨ रोज़ की बचत',
        heroTitle: '24K सोने में बचत कीजिये',
        heroSub: 'सिर्फ ₹10 से शुरू कीजिये। छोटी बचत, बड़ा फ़ायदा।',
        heroCta: 'अभी शुरू कीजिये →',
        savTitle: 'बचत से बढ़त',
        gold: 'डिजिटल सोना', goldVal: '₹76.93', goldSub: '0.0043 ग्राम',
        fd: 'एफ.डी. / आर.डी.', fdVal: 'सालाना 8.5%', fdSub: '₹100 हर महीने से शुरू',
        moneyTitle: 'पैसों का लेन-देन',
        addM: 'जमा करिये', addSub: 'वॉलेट में जमा',
        withdraw: 'निकालिये', wdSub: 'बैंक में भेजिये',
        send: 'भेजिये', sendSub: 'किसी को पैसा भेजिये',
        collect: 'मँगाइये', collectSub: 'किसी से पैसे मँगाइये',
        svcTitle: 'बिल और सेवाएं',
        recharge: 'रिचार्ज', elec: 'बिजली', dth: 'DTH', loan: 'EMI', more: 'और',
        promo: 'पहले रिचार्ज पे ₹50 तक बचत', promoSub: 'अभी रिचार्ज कीजिये!',
    },
    en: {
        greet: () => { const h = new Date().getHours(); return h < 12 ? 'Good Morning 👋' : h < 17 ? 'Hello 👋' : 'Good Evening 👋'; },
        bal: 'Balance',
        heroBadge: '✨ Daily Savings',
        heroTitle: 'Save in 24K Gold',
        heroSub: 'Start at ₹10. Small savings, big value.',
        heroCta: 'Start Now →',
        savTitle: 'Save & Grow',
        gold: 'Digital Gold', goldVal: '₹76.93', goldSub: '0.0043 grams',
        fd: 'FD / RD', fdVal: '8.5% p.a.', fdSub: 'From ₹100/month',
        moneyTitle: 'Money In & Out',
        addM: 'Add', addSub: 'Deposit',
        withdraw: 'Withdraw', wdSub: 'To bank',
        send: 'Send', sendSub: 'Transfer',
        collect: 'Collect', collectSub: 'Request',
        svcTitle: 'Bills & Services',
        recharge: 'Recharge', elec: 'Electricity', dth: 'DTH', loan: 'EMI', more: 'More',
        promo: 'Save up to ₹50 on first recharge', promoSub: 'Recharge now!',
    },
};

export default function HomeScreenVariantB({ lang = 'hi' }: Props) {
    const [hideBal, setHideBal] = useState(false);
    const t = L[lang];
    const isHi = lang === 'hi';

    const moneyActions = [
        { icon: Wallet, label: t.addM, sub: t.addSub, color: '#D97706' },
        { icon: ArrowUpRight, label: t.withdraw, sub: t.wdSub, color: '#C48B9F' },
        { icon: Send, label: t.send, sub: t.sendSub, color: '#059669' },
        { icon: FileText, label: t.collect, sub: t.collectSub, color: '#2563EB' },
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
                        <p style={{ color: '#9CA3AF', fontSize: 13, marginBottom: 4 }}>{t.greet()}</p>
                        <h1 style={{ color: '#1F2937', fontSize: 26, fontWeight: 900 }}>{USER_NAME}</h1>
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

            {/* ── GOLD BANNER ── */}
            <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} style={{ padding: '24px 20px 0' }}>
                <div style={{
                    background: 'linear-gradient(135deg, #F59E0B 0%, #D97706 60%, #B45309 100%)',
                    borderRadius: 24, padding: '24px 22px', position: 'relative', overflow: 'hidden',
                    boxShadow: '0 8px 28px rgba(245, 158, 11, 0.25)',
                }}>
                    <motion.div animate={{ y: [0, -5, 0] }} transition={{ duration: 2.5, repeat: Infinity, ease: 'easeInOut' }}
                        style={{ position: 'absolute', top: 20, right: 24, opacity: 0.8 }}>
                        <Sparkles size={48} color="rgba(255,255,255,0.35)" strokeWidth={1.2} />
                    </motion.div>
                    <div style={{ position: 'absolute', width: 100, height: 100, borderRadius: '50%', border: '2px solid rgba(255,255,255,0.1)', top: -20, right: 50 }} />

                    <div style={{ position: 'relative', zIndex: 2 }}>
                        <p style={{ color: 'rgba(255,255,255,0.85)', fontSize: 11, fontWeight: 600, textTransform: 'uppercase', marginBottom: 8, letterSpacing: 0.5 }}>{t.heroBadge}</p>
                        <h2 style={{ color: 'white', fontSize: isHi ? 22 : 20, fontWeight: 900, lineHeight: 1.3, marginBottom: 6, maxWidth: '70%' }}>{t.heroTitle}</h2>
                        <p style={{ color: 'rgba(255,255,255,0.75)', fontSize: 12, marginBottom: 18, maxWidth: '65%', lineHeight: 1.5 }}>{t.heroSub}</p>
                        <div style={{
                            display: 'inline-flex', alignItems: 'center', gap: 4,
                            background: 'rgba(255,255,255,0.2)', backdropFilter: 'blur(10px)',
                            padding: '10px 20px', borderRadius: 14,
                        }}>
                            <span style={{ color: 'white', fontSize: 13, fontWeight: 700 }}>{t.heroCta}</span>
                        </div>
                    </div>
                </div>
            </motion.div>

            {/* ── SAVINGS CARDS ── */}
            <div style={{ padding: '28px 20px 0' }}>
                <h3 style={{ fontSize: isHi ? 18 : 16, fontWeight: 900, color: '#1F2937', marginBottom: 16 }}>{t.savTitle}</h3>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14 }}>
                    <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}
                        style={{ background: 'white', borderRadius: 22, padding: '20px 16px', border: '1px solid #E5E7EB', boxShadow: '0 1px 3px rgba(0,0,0,0.04)' }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 14 }}>
                            <span style={{ fontSize: 28 }}>🥇</span>
                            <span style={{ fontSize: 9, fontWeight: 700, color: '#059669', background: '#ECFDF5', padding: '4px 10px', borderRadius: 100 }}>↑ 2.3%</span>
                        </div>
                        <h4 style={{ fontSize: isHi ? 15 : 14, fontWeight: 800, color: '#1F2937', marginBottom: 4 }}>{t.gold}</h4>
                        <p style={{ fontSize: 20, fontWeight: 900, color: '#1F2937', marginBottom: 2 }}>{t.goldVal}</p>
                        <p style={{ fontSize: 11, color: '#9CA3AF' }}>{t.goldSub}</p>
                    </motion.div>

                    <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.25 }}
                        style={{ background: 'white', borderRadius: 22, padding: '20px 16px', border: '1px solid #E5E7EB', boxShadow: '0 1px 3px rgba(0,0,0,0.04)' }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 14 }}>
                            <span style={{ fontSize: 28 }}>🏦</span>
                            <span style={{ fontSize: 9, fontWeight: 700, color: '#C48B9F', background: '#FFF5F5', padding: '4px 10px', borderRadius: 100 }}>Top</span>
                        </div>
                        <h4 style={{ fontSize: isHi ? 15 : 14, fontWeight: 800, color: '#1F2937', marginBottom: 4 }}>{t.fd}</h4>
                        <p style={{ fontSize: 20, fontWeight: 900, color: '#1F2937', marginBottom: 2 }}>{t.fdVal}</p>
                        <p style={{ fontSize: 11, color: '#9CA3AF' }}>{t.fdSub}</p>
                    </motion.div>
                </div>
            </div>

            {/* ── MONEY ACTIONS ── */}
            <div style={{ padding: '28px 20px 0' }}>
                <h3 style={{ fontSize: isHi ? 18 : 16, fontWeight: 900, color: '#1F2937', marginBottom: 16 }}>{t.moneyTitle}</h3>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
                    {moneyActions.map((a, i) => {
                        const Icon = a.icon;
                        return (
                            <motion.div key={i} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 + i * 0.05 }}
                                style={{
                                    background: 'white', borderRadius: 18, padding: '18px 14px',
                                    border: '1px solid #E5E7EB', display: 'flex', alignItems: 'center', gap: 12,
                                    boxShadow: '0 1px 3px rgba(0,0,0,0.04)',
                                }}>
                                <div style={{ width: 44, height: 44, borderRadius: 14, background: `${a.color}08`, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                                    <Icon size={20} color={a.color} strokeWidth={2} />
                                </div>
                                <div>
                                    <h4 style={{ fontSize: isHi ? 16 : 14, fontWeight: 800, color: '#1F2937', marginBottom: 2 }}>{a.label}</h4>
                                    <p style={{ fontSize: 10, color: '#9CA3AF' }}>{a.sub}</p>
                                </div>
                            </motion.div>
                        );
                    })}
                </div>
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

            {/* ── PROMO ── */}
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.45 }} style={{ padding: '28px 20px 28px' }}>
                <div style={{ background: 'white', borderRadius: 22, padding: '18px 20px', border: '1px solid #E5E7EB', display: 'flex', alignItems: 'center', gap: 14 }}>
                    <div style={{ width: 48, height: 48, borderRadius: 14, background: '#FEF3C7', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 24 }}>🎉</div>
                    <div style={{ flex: 1 }}>
                        <p style={{ fontSize: isHi ? 14 : 13, fontWeight: 800, color: '#1F2937' }}>{t.promo}</p>
                        <p style={{ fontSize: 10, color: '#9CA3AF', marginTop: 2 }}>{t.promoSub}</p>
                    </div>
                </div>
            </motion.div>
        </div>
    );
}
