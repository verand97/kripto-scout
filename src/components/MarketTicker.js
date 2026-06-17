"use client";

import { useState, useEffect } from 'react';

function StatItem({ label, value, sub, subColor, badge, badgeColor }) {
  return (
    <div style={{
      display: 'flex', alignItems: 'center', gap: '0.5rem',
      padding: '0 1.1rem', borderRight: '1px solid rgba(255,255,255,0.07)',
      whiteSpace: 'nowrap',
    }}>
      {badge && (
        <span style={{
          width: '8px', height: '8px', borderRadius: '50%',
          background: badgeColor || '#80ff56', flexShrink: 0,
        }} />
      )}
      <span style={{ color: '#6b7280', fontSize: '0.72rem' }}>{label}</span>
      <span style={{ color: 'white', fontWeight: 700, fontSize: '0.78rem' }}>{value}</span>
      {sub && (
        <span style={{ color: subColor || '#80ff56', fontSize: '0.72rem', fontWeight: 600 }}>
          {sub}
        </span>
      )}
    </div>
  );
}

function FearGauge({ value }) {
  const getColor = (v) => {
    if (v <= 25) return '#ff5f56';
    if (v <= 45) return '#ff8c00';
    if (v <= 55) return '#ffbd2e';
    if (v <= 75) return '#80ff56';
    return '#00e5ff';
  };
  const getLabel = (v) => {
    if (v <= 25) return 'Extreme Fear';
    if (v <= 45) return 'Fear';
    if (v <= 55) return 'Netral';
    if (v <= 75) return 'Greed';
    return 'Extreme Greed';
  };
  const color = getColor(value);
  return (
    <div style={{
      display: 'flex', alignItems: 'center', gap: '0.5rem',
      padding: '0 1.1rem', borderRight: '1px solid rgba(255,255,255,0.07)',
      whiteSpace: 'nowrap',
    }}>
      <span style={{ color: '#6b7280', fontSize: '0.72rem' }}>Fear & Greed</span>
      <span style={{ color, fontWeight: 800, fontSize: '0.85rem' }}>{value}</span>
      <span style={{ color, fontSize: '0.7rem' }}>{getLabel(value)}</span>
    </div>
  );
}

export default function MarketTicker() {
  const [data, setData] = useState(null);
  const [fearGreed, setFearGreed] = useState(null);

  useEffect(() => {
    async function fetchData() {
      try {
        const [gcRes, fgRes] = await Promise.all([
          fetch('https://api.coingecko.com/api/v3/global'),
          fetch('https://api.alternative.me/fng/?limit=1'),
        ]);
        if (gcRes.ok) {
          const gc = await gcRes.json();
          setData(gc.data);
        }
        if (fgRes.ok) {
          const fg = await fgRes.json();
          setFearGreed(Number(fg.data?.[0]?.value));
        }
      } catch (e) {
        console.log('Ticker fetch failed:', e.message);
      }
    }
    fetchData();
    const iv = setInterval(fetchData, 5 * 60 * 1000); // refresh 5 menit
    return () => clearInterval(iv);
  }, []);

  const fmt = (n) => {
    if (!n) return '—';
    if (n >= 1e12) return `$${(n / 1e12).toFixed(2)}T`;
    if (n >= 1e9) return `$${(n / 1e9).toFixed(2)}B`;
    return `$${n.toLocaleString()}`;
  };

  const pct = (n) => {
    if (n == null) return null;
    const v = Number(n).toFixed(1);
    return { text: `${v >= 0 ? '+' : ''}${v}%`, color: v >= 0 ? '#80ff56' : '#ff5f56' };
  };

  const mcap = data?.total_market_cap?.usd;
  const mcapChange = pct(data?.market_cap_change_percentage_24h_usd);
  const btcDom = data?.market_cap_percentage?.btc?.toFixed(1);
  const ethDom = data?.market_cap_percentage?.eth?.toFixed(1);
  const activeCrypto = data?.active_cryptocurrencies?.toLocaleString();

  return (
    <div style={{
      position: 'fixed', top: '72px', left: 0, right: 0, zIndex: 90,
      background: 'rgba(15, 16, 18, 0.95)',
      backdropFilter: 'blur(10px)',
      borderBottom: '1px solid rgba(255,255,255,0.06)',
      height: '36px',
      display: 'flex', alignItems: 'center',
      overflowX: 'auto', overflowY: 'hidden',
      scrollbarWidth: 'none',
    }}>
      <style>{`.ticker-scroll::-webkit-scrollbar { display: none; }`}</style>
      <div className="ticker-scroll" style={{ display: 'flex', alignItems: 'center', minWidth: 'max-content' }}>
        <StatItem
          label="Market Cap"
          value={mcap ? fmt(mcap) : '—'}
          sub={mcapChange?.text}
          subColor={mcapChange?.color}
        />
        <StatItem label="BTC Dom." value={btcDom ? `${btcDom}%` : '—'} badge badgeColor="#f7931a" />
        <StatItem label="ETH Dom." value={ethDom ? `${ethDom}%` : '—'} badge badgeColor="#627eea" />
        <StatItem label="Koin Aktif" value={activeCrypto || '—'} />
        {fearGreed != null && <FearGauge value={fearGreed} />}
        {/* Live indicator */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', padding: '0 1rem' }}>
          <span style={{
            width: '6px', height: '6px', borderRadius: '50%', background: '#80ff56',
            boxShadow: '0 0 6px #80ff56', animation: 'tickerPulse 2s ease-in-out infinite',
          }} />
          <span style={{ color: '#4b5563', fontSize: '0.68rem' }}>LIVE</span>
        </div>
      </div>
      <style>{`
        @keyframes tickerPulse {
          0%, 100% { opacity: 1; }
          50% { opacity: 0.3; }
        }
      `}</style>
    </div>
  );
}
