"use client";

import { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import MarketTicker from '@/components/MarketTicker';

// Simple markdown renderer (bold, headers, inline code)
function renderMarkdown(text) {
  if (!text) return [];
  const lines = text.split('\n');
  return lines.map((line, i) => {
    // H3
    if (line.startsWith('### ')) {
      return <h3 key={i} style={{ color: 'var(--lime-green)', fontFamily: 'var(--font-heading)', fontSize: '1rem', margin: '1.2rem 0 0.4rem', borderBottom: '1px solid rgba(128,255,86,0.15)', paddingBottom: '0.3rem' }}>{line.slice(4)}</h3>;
    }
    // H2
    if (line.startsWith('## ')) {
      return <h2 key={i} style={{ color: 'white', fontFamily: 'var(--font-heading)', fontSize: '1.1rem', margin: '1.4rem 0 0.5rem' }}>{line.slice(3)}</h2>;
    }
    // Empty line
    if (line.trim() === '') return <br key={i} />;

    // Inline: bold + code
    const parts = line.split(/(\*\*[^*]+\*\*|`[^`]+`)/g);
    const rendered = parts.map((part, j) => {
      if (part.startsWith('**') && part.endsWith('**')) {
        return <strong key={j} style={{ color: 'white', fontWeight: 700 }}>{part.slice(2, -2)}</strong>;
      }
      if (part.startsWith('`') && part.endsWith('`')) {
        return <code key={j} style={{ background: 'rgba(127,86,255,0.25)', padding: '1px 6px', borderRadius: '4px', fontSize: '0.85em', color: '#c4b5fd' }}>{part.slice(1, -1)}</code>;
      }
      return part;
    });

    const isListItem = line.startsWith('- ') || line.startsWith('• ');
    if (isListItem) {
      return <div key={i} style={{ display: 'flex', gap: '0.5rem', marginBottom: '0.2rem', color: 'var(--text-main)', fontSize: '0.88rem', lineHeight: '1.6' }}><span style={{ color: 'var(--lime-green)', flexShrink: 0 }}>▸</span><span>{rendered.slice(1)}</span></div>;
    }

    return <p key={i} style={{ margin: '0.25rem 0', color: 'var(--text-main)', fontSize: '0.88rem', lineHeight: '1.65' }}>{rendered}</p>;
  });
}

function PriceChange({ val, label }) {
  const v = Number(val) || 0;
  const positive = v >= 0;
  return (
    <div style={{ textAlign: 'center' }}>
      <div style={{ color: 'var(--text-muted)', fontSize: '0.7rem', marginBottom: '2px' }}>{label}</div>
      <div style={{ color: positive ? '#80ff56' : '#ff5f56', fontWeight: 700, fontSize: '0.9rem' }}>
        {positive ? '▲' : '▼'} {Math.abs(v).toFixed(2)}%
      </div>
    </div>
  );
}

function MetricCard({ label, value, highlight }) {
  return (
    <div style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid var(--glass-border)', borderRadius: '10px', padding: '0.85rem 1rem' }}>
      <div style={{ color: 'var(--text-muted)', fontSize: '0.72rem', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '0.3rem' }}>{label}</div>
      <div style={{ color: highlight || 'white', fontWeight: 700, fontSize: '1rem', wordBreak: 'break-all' }}>{value}</div>
    </div>
  );
}

function PillarCard({ title, color, items }) {
  return (
    <div style={{ flex: 1, background: `rgba(${color}, 0.07)`, border: '1px solid var(--glass-border)', borderRadius: '12px', padding: '1rem', minWidth: '160px' }}>
      <div style={{ color: `rgb(${color})`, fontSize: '0.78rem', fontWeight: 800, letterSpacing: '0.06em', marginBottom: '0.6rem' }}>{title}</div>
      {items.map((item, i) => (
        <div key={i} style={{ marginBottom: '0.3rem' }}>
          <span style={{ color: 'var(--text-muted)', fontSize: '0.75rem' }}>{item.label}: </span>
          <span style={{ color: 'white', fontSize: '0.8rem', fontWeight: 600 }}>{item.value}</span>
        </div>
      ))}
    </div>
  );
}

export default function AnalyzePage() {
  const [address, setAddress] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [aiText, setAiText] = useState('');
  const [aiStreaming, setAiStreaming] = useState(false);
  const [aiDone, setAiDone] = useState(false);
  const [aiError, setAiError] = useState('');
  const [floatScore, setFloatScore] = useState(88);
  const aiRef = useRef(null);

  useEffect(() => {
    const iv = setInterval(() => {
      setFloatScore(p => {
        const n = p + Math.floor(Math.random() * 3) - 1;
        return n > 95 ? 95 : n < 80 ? 80 : n;
      });
    }, 3000);
    return () => clearInterval(iv);
  }, []);

  // Auto-scroll AI panel
  useEffect(() => {
    if (aiRef.current) aiRef.current.scrollTop = aiRef.current.scrollHeight;
  }, [aiText]);

  const handleAnalyze = async (e) => {
    e.preventDefault();
    if (!address.trim()) return;
    setIsLoading(true);
    setResult(null);
    setAiText('');
    setAiDone(false);
    setAiError('');
    setAiStreaming(false);

    try {
      // Step 1: Fetch market data
      const res = await fetch('/api/analyze', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ address }),
      });
      const data = await res.json();
      if (!res.ok || data.error) {
        alert(data.error || 'Gagal mengambil data token.');
        return;
      }
      setResult(data);
      setIsLoading(false);

      // Step 2: Fetch AI analysis then animate typing
      setAiStreaming(true);
      const aiRes = await fetch('/api/ai-analyze', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data.ai_payload),
      });

      const aiData = await aiRes.json();

      if (!aiRes.ok || aiData.error) {
        setAiError(aiData.error || `API Error ${aiRes.status}`);
        setAiStreaming(false);
        return;
      }

      // Typing animation — reveal text char by char at speed
      const fullText = aiData.content || '';
      const CHUNK = 6; // chars per tick
      const DELAY = 18; // ms per tick
      let i = 0;
      await new Promise(resolve => {
        const tick = setInterval(() => {
          i += CHUNK;
          setAiText(fullText.slice(0, i));
          if (i >= fullText.length) {
            clearInterval(tick);
            setAiText(fullText);
            resolve();
          }
        }, DELAY);
      });
      setAiDone(true);
    } catch (err) {
      console.error(err);
      setAiError('Koneksi ke server gagal. Periksa dev server.');
    } finally {
      setIsLoading(false);
      setAiStreaming(false);
    }
  };

  const scoreColor = result
    ? result.score >= 78 ? '#80ff56' : result.score >= 55 ? '#ffbd2e' : result.score >= 35 ? '#ff8c00' : '#ff5f56'
    : 'var(--lime-green)';

  return (
    <main style={{ minHeight: '100vh', background: 'var(--charcoal)', display: 'flex', flexDirection: 'column' }}>
      {/* Header */}
      <header>
        <Link href="/" className="logo" style={{ textDecoration: 'none' }}>
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="var(--lime-green)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <polygon points="12 2 2 7 12 12 22 7 12 2" /><polyline points="2 17 12 22 22 17" /><polyline points="2 12 12 17 22 12" />
          </svg>
          Kripto<span>Scout</span>
        </Link>
        <nav><ul><li><Link href="/" style={{ color: 'white', textDecoration: 'none', fontWeight: 'bold' }}>Beranda</Link></li></ul></nav>
      </header>
      <MarketTicker />

      <section style={{ paddingTop: '6.5rem', paddingBottom: '4rem', display: 'flex', flexDirection: 'column' }}>
        {/* Top bar: title + search */}
        <div style={{ padding: '2rem 2.5rem 1.5rem', borderBottom: '1px solid var(--glass-border)', display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '1.5rem', justifyContent: 'space-between' }}>
          <div>
            <h1 style={{ fontSize: '1.6rem', marginBottom: '0.2rem' }}>
              Pusat <span className="text-gradient">Analitik Web3</span>
            </h1>
            <p style={{ color: 'var(--text-muted)', fontSize: '0.85rem', margin: 0 }}>
              Ditenagai oleh <strong style={{ color: 'var(--neon-purple)' }}>Nex-N2-Pro</strong> via Silicon Flow — Real-time
            </p>
          </div>
          <form onSubmit={handleAnalyze} style={{ display: 'flex', gap: '0.65rem', flex: '1', maxWidth: '560px', minWidth: '260px' }}>
            <input
              type="text"
              placeholder="Contract address / ticker (mis: BTC, SOL, 0x...)"
              className="search-input"
              value={address}
              onChange={e => setAddress(e.target.value)}
              required
            />
            <button type="submit" className="btn-primary" style={{ whiteSpace: 'nowrap' }} disabled={isLoading}>
              {isLoading ? '⏳ Memuat...' : '🔍 Analisis'}
            </button>
          </form>
        </div>

        {/* Full-width dashboard body */}
        <div style={{ display: 'flex', flex: 1, minHeight: '80vh' }}>
            {/* Sidebar */}
            <div style={{ width: '220px', flexShrink: 0, borderRight: '1px solid var(--glass-border)', padding: '1.5rem 1.2rem', display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              {result ? (
                <>
                  <div style={{ color: 'var(--lime-green)', fontWeight: 800, fontSize: '0.95rem' }}>📊 Hasil Analitik</div>
                  <div style={{ color: 'white', wordBreak: 'break-all', fontSize: '0.82rem' }}>{result.token}</div>
                  {result.hasRealData && <div style={{ background: 'rgba(128,255,86,0.12)', border: '1px solid rgba(128,255,86,0.3)', borderRadius: '6px', padding: '4px 8px', fontSize: '0.7rem', color: '#80ff56' }}>✅ Data Real-time</div>}
                  <div style={{ borderTop: '1px solid var(--glass-border)', paddingTop: '0.8rem' }}>
                    <div style={{ color: 'var(--text-muted)', fontSize: '0.72rem', marginBottom: '0.2rem' }}>NLP Dokumen</div>
                    <div style={{ color: 'white', fontSize: '0.8rem' }}>{result.details.nlp.status}</div>
                  </div>
                  <div>
                    <div style={{ color: 'var(--text-muted)', fontSize: '0.72rem', marginBottom: '0.2rem' }}>On-Chain</div>
                    <div style={{ color: 'white', fontSize: '0.8rem' }}>{result.details.onchain.status}</div>
                  </div>
                  <div>
                    <div style={{ color: 'var(--text-muted)', fontSize: '0.72rem', marginBottom: '0.2rem' }}>Sentimen</div>
                    <div style={{ color: 'white', fontSize: '0.8rem' }}>{result.details.sentiment.status}</div>
                  </div>
                  <div style={{ marginTop: 'auto', paddingTop: '1rem', borderTop: '1px solid var(--glass-border)', color: 'var(--text-muted)', fontSize: '0.7rem' }}>
                    AI Engine: <span style={{ color: aiDone ? '#80ff56' : aiStreaming ? '#ffbd2e' : 'var(--text-muted)' }}>
                      {aiDone ? '● Selesai' : aiStreaming ? '● Generating...' : '○ Standby'}
                    </span>
                  </div>
                </>
              ) : (
                <>
                  <div className="skeleton-box" style={{ height: '28px', width: '100%' }} />
                  <div className="skeleton-box" style={{ height: '14px', width: '80%' }} />
                  <div className="skeleton-box" style={{ height: '14px', width: '60%' }} />
                  <div className="skeleton-box" style={{ height: '14px', width: '70%' }} />
                </>
              )}
            </div>

            {/* Main Content */}
            <div style={{ flex: 1, overflowY: 'auto', padding: '1.75rem 2rem', display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
              {result ? (
                <>
                  {/* Token Header */}
                  <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '0.75rem' }}>
                    {result.image
                      ? <img src={result.image} alt="logo" style={{ width: '42px', height: '42px', borderRadius: '50%', border: '2px solid var(--glass-border)' }} />
                      : <div style={{ width: '42px', height: '42px', borderRadius: '50%', background: 'var(--neon-purple)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 800, fontSize: '0.9rem' }}>{result.symbol.substring(0, 2)}</div>
                    }
                    <div>
                      <h2 style={{ margin: 0, color: 'white', fontFamily: 'var(--font-heading)', fontSize: '1.3rem' }}>
                        {result.name} <span style={{ background: 'rgba(255,255,255,0.1)', padding: '2px 8px', borderRadius: '12px', fontSize: '0.8rem', color: 'var(--text-muted)' }}>{result.symbol}</span>
                      </h2>
                      <div style={{ color: 'var(--text-muted)', fontSize: '0.78rem', marginTop: '2px' }}>
                        ATH: <strong style={{ color: 'white' }}>{result.market.ath}</strong> <span style={{ color: '#ff5f56' }}>({result.market.athChange})</span>
                      </div>
                    </div>
                  </div>

                  {/* Price Row */}
                  <div style={{ display: 'flex', alignItems: 'baseline', gap: '1.5rem', marginBottom: '1rem', flexWrap: 'wrap' }}>
                    <div style={{ color: 'white', fontSize: '2.5rem', fontWeight: 800, fontFamily: 'var(--font-heading)' }}>${result.market.price}</div>
                    <PriceChange val={result.market.priceChange} label="24h" />
                    <PriceChange val={result.market.priceChange7d} label="7d" />
                    <PriceChange val={result.market.priceChange30d} label="30d" />
                  </div>

                  {/* Metrics Grid */}
                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(170px, 1fr))', gap: '0.65rem', marginBottom: '1rem' }}>
                    <MetricCard label="Market Cap" value={result.market.marketCap} />
                    <MetricCard label="Volume 24h" value={result.market.volume} />
                    <MetricCard label="FDV" value={result.market.fdv} />
                    <MetricCard label="TVL" value={result.market.tvl} />
                    <MetricCard label="Total Supply" value={result.market.totalSupply} />
                    <MetricCard label="Circulating" value={result.market.circulatingSupply} />
                    <MetricCard label="Vol/MarketCap" value={result.market.volumeToMcap} highlight="#a78bfa" />
                  </div>

                  {/* Score */}
                  <div className="mockup-score" style={{ marginBottom: '1rem' }}>
                    <div>
                      <h3 style={{ fontFamily: 'var(--font-heading)', color: 'white', marginBottom: '0.3rem' }}>KriptoScout Score</h3>
                      <p style={{ color: scoreColor, fontSize: '0.88rem', margin: 0 }}>{result.risk_label}</p>
                    </div>
                    <div className="score-circle" style={{ borderColor: scoreColor, color: scoreColor }}>{result.score}</div>
                  </div>

                  {/* Pillars */}
                  <div style={{ display: 'flex', gap: '0.75rem', marginBottom: '1rem', flexWrap: 'wrap' }}>
                    <PillarCard title="NLP & DOKUMEN" color="127,86,255" items={[
                      { label: 'Status', value: result.details.nlp.status },
                      { label: 'Skor', value: result.details.nlp.score },
                      { label: 'Alokasi', value: result.details.nlp.team_allocation },
                    ]} />
                    <PillarCard title="ON-CHAIN" color="128,255,86" items={[
                      { label: 'Status', value: result.details.onchain.status },
                      { label: 'Whale', value: result.details.onchain.whale_holdings },
                      { label: 'Audit', value: result.details.onchain.audit },
                    ]} />
                    <PillarCard title="SENTIMEN SOSIAL" color="255,189,46" items={[
                      { label: 'Status', value: result.details.sentiment.status },
                      { label: 'Positif', value: result.details.sentiment.score },
                      { label: 'Bot', value: result.details.sentiment.bot_activity },
                    ]} />
                  </div>

                  {/* AI Analysis Streaming Panel */}
                  <div style={{ background: 'linear-gradient(135deg, rgba(127,86,255,0.1), rgba(128,255,86,0.04))', border: '1px solid rgba(127,86,255,0.3)', borderRadius: '14px', padding: '1.25rem', marginBottom: '1rem' }}>
                    {/* Panel Header */}
                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1rem', paddingBottom: '0.6rem', borderBottom: '1px solid rgba(255,255,255,0.07)', flexWrap: 'wrap', gap: '0.5rem' }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
                        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="var(--lime-green)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                          <polygon points="12 2 2 7 12 12 22 7 12 2" /><polyline points="2 17 12 22 22 17" /><polyline points="2 12 12 17 22 12" />
                        </svg>
                        <span style={{ color: 'white', fontWeight: 700, fontFamily: 'var(--font-heading)', fontSize: '1rem' }}>AI Fundamental & On-Chain Analysis</span>
                      </div>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                        {aiStreaming && (
                          <span style={{ display: 'inline-flex', gap: '3px', alignItems: 'center' }}>
                            {[0, 1, 2].map(i => (
                              <span key={i} style={{ width: '5px', height: '5px', borderRadius: '50%', background: '#80ff56', animation: `pulse 1.2s ease-in-out ${i * 0.2}s infinite` }} />
                            ))}
                          </span>
                        )}
                        <span style={{ background: 'var(--neon-purple)', color: 'white', fontSize: '0.68rem', fontWeight: 800, padding: '3px 10px', borderRadius: '20px', letterSpacing: '0.05em', boxShadow: '0 0 10px rgba(127,86,255,0.4)' }}>
                          {aiDone ? '✓ DEEPSEEK-V3' : aiStreaming ? '⚡ GENERATING...' : 'DEEPSEEK-V3'}
                        </span>
                      </div>
                    </div>

                    {/* AI Content */}
                    <div ref={aiRef} style={{ paddingRight: '4px' }}>
                      {aiError ? (
                        <div style={{ color: '#ff5f56', fontSize: '0.85rem', padding: '1rem', background: 'rgba(255,95,86,0.08)', borderRadius: '8px', border: '1px solid rgba(255,95,86,0.2)' }}>
                          ⚠️ {aiError}
                        </div>
                      ) : aiText ? (
                        <div>{renderMarkdown(aiText)}</div>
                      ) : (
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
                          <div className="skeleton-box" style={{ height: '14px', width: '100%' }} />
                          <div className="skeleton-box" style={{ height: '14px', width: '90%' }} />
                          <div className="skeleton-box" style={{ height: '14px', width: '95%' }} />
                          <div className="skeleton-box" style={{ height: '14px', width: '75%' }} />
                        </div>
                      )}
                      {aiStreaming && aiText && (
                        <span style={{ display: 'inline-block', width: '8px', height: '16px', background: 'var(--lime-green)', marginLeft: '2px', animation: 'pulse 0.8s ease-in-out infinite', verticalAlign: 'text-bottom', borderRadius: '2px' }} />
                      )}
                    </div>
                  </div>

                  {/* Footer note */}
                  <div style={{ background: 'rgba(255,255,255,0.02)', border: '1px solid var(--glass-border)', borderRadius: '10px', padding: '0.85rem 1rem' }}>
                    <p style={{ color: 'var(--text-muted)', fontSize: '0.8rem', margin: 0 }}>
                      ✓ Analisis komposit selesai untuk <strong style={{ color: 'white' }}>{result.token}</strong>.
                      {result.hasRealData ? ' Data diambil secara real-time dari CoinGecko.' : ' Data dihasilkan secara deterministik dari KriptoScout Engine.'}
                      {' '}AI Analysis ditenagai oleh <strong style={{ color: '#c4b5fd' }}>Nex-N2-Pro via Silicon Flow</strong>.
                    </p>
                  </div>
                </>
              ) : (
                <>
                  <div className="mockup-score">
                    <div>
                      <h3 style={{ fontFamily: 'var(--font-heading)', color: 'white' }}>KriptoScout Score</h3>
                      <p style={{ color: 'var(--lime-green)', fontSize: '0.9rem' }}>Menunggu Input...</p>
                    </div>
                    <div className="score-circle">{floatScore}</div>
                  </div>
                  <div style={{ display: 'flex', gap: '1rem', minHeight: '120px', marginTop: '1rem' }}>
                    <div className="skeleton-box" style={{ flex: 1, height: '100%' }} />
                    <div className="skeleton-box" style={{ flex: 1, height: '100%' }} />
                    <div className="skeleton-box" style={{ flex: 1, height: '100%' }} />
                  </div>
                  <div className="skeleton-box" style={{ height: '200px', width: '100%', marginTop: '1rem' }} />
                </>
              )}
            </div>
          </div>
        </section>

      <style>{`
        @keyframes pulse {
          0%, 100% { opacity: 1; transform: scale(1); }
          50% { opacity: 0.4; transform: scale(0.8); }
        }
      `}</style>
    </main>
  );
}
