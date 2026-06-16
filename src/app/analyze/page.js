"use client";

import { useState, useEffect } from 'react';
import Head from 'next/head';
import Link from 'next/link';

export default function AnalyzePage() {
  const [address, setAddress] = useState('');
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [analysisResult, setAnalysisResult] = useState(null);
  const [score, setScore] = useState(88);

  useEffect(() => {
    // Floating score animation
    const interval = setInterval(() => {
      setScore((prev) => {
        const change = Math.floor(Math.random() * 3) - 1;
        let newScore = prev + change;
        if (newScore > 95) newScore = 95;
        if (newScore < 80) newScore = 80;
        return newScore;
      });
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  const handleAnalyze = async (e) => {
    e.preventDefault();
    if (!address) return;
    
    setIsAnalyzing(true);
    setAnalysisResult(null);

    try {
      const res = await fetch('/api/analyze', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ address })
      });
      const data = await res.json();
      
      if (res.ok && !data.error) {
        setAnalysisResult(data);
      } else {
        alert(data.error || 'Terjadi kesalahan saat mengambil data dari API.');
      }
    } catch (err) {
      console.error(err);
      alert('Koneksi ke backend gagal.');
    } finally {
      setIsAnalyzing(false);
    }
  };

  return (
    <main style={{minHeight: '100vh', display: 'flex', flexDirection: 'column', background: 'var(--charcoal)', position: 'relative'}}>
      <Head>
        <title>KriptoScout | Analisis Dasbor</title>
      </Head>

      <header>
        <Link href="/" className="logo" style={{textDecoration: 'none'}}>
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="var(--lime-green)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <polygon points="12 2 2 7 12 12 22 7 12 2"></polygon>
            <polyline points="2 17 12 22 22 17"></polyline>
            <polyline points="2 12 12 17 22 12"></polyline>
          </svg>
          Kripto<span>Scout</span>
        </Link>
        <nav>
          <ul>
            <li><Link href="/" style={{color: 'white', textDecoration: 'none', fontWeight: 'bold'}}>Beranda</Link></li>
          </ul>
        </nav>
      </header>

      <section className="hero" style={{paddingTop: '8rem', paddingBottom: '4rem', display: 'flex', flexDirection: 'column', alignItems: 'center', minHeight: 'calc(100vh - 80px)'}}>
        <h1 style={{fontSize: '2.5rem', marginBottom: '1rem', textAlign: 'center'}}>Pusat <span className="text-gradient">Analitik Web3</span></h1>
        
        <div className="hero-cta" style={{marginBottom: '3rem', width: '100%', display: 'flex', justifyContent: 'center', marginTop: '1rem'}}>
          <form onSubmit={handleAnalyze} style={{ display: 'flex', gap: '1rem', width: '100%', maxWidth: '600px' }}>
            <input 
              type="text" 
              placeholder="Masukkan Alamat Smart Contract / Ticker" 
              className="search-input"
              value={address}
              onChange={(e) => setAddress(e.target.value)}
              required
            />
            <button type="submit" className="btn-primary" style={{whiteSpace: 'nowrap'}} disabled={isAnalyzing}>
              {isAnalyzing ? 'Menganalisis...' : 'Analisis Token'}
            </button>
          </form>
        </div>

        <div className="hero-dashboard-mockup" style={{margin: '0 auto'}}>
          <div className="mockup-header">
            <div className="mockup-dot dot-r"></div>
            <div className="mockup-dot dot-y"></div>
            <div className="mockup-dot dot-g"></div>
          </div>
          <div className="mockup-body">
            <div className="mockup-sidebar">
              {analysisResult ? (
                <>
                  <div style={{color: 'var(--lime-green)', fontWeight: 'bold', fontSize: '1.2rem'}}>Hasil Analitik</div>
                  <div style={{color: 'white', wordBreak: 'break-all', fontSize: '0.9rem'}}>Token: {analysisResult.token}</div>
                  <div style={{color: 'var(--text-muted)', fontSize: '0.9rem', marginTop: '0.5rem'}}>Status Dokumen:<br/> <span style={{color:'white', fontSize:'0.8rem'}}>{analysisResult.details.nlp.status}</span></div>
                  <div style={{color: 'var(--text-muted)', fontSize: '0.9rem', marginTop: '0.5rem'}}>Peringatan On-Chain:<br/> <span style={{color:'white', fontSize:'0.8rem'}}>{analysisResult.details.onchain.status}</span></div>
                  <div style={{color: 'var(--text-muted)', fontSize: '0.9rem', marginTop: 'auto'}}>Kafka Node: <span style={{color:'var(--lime-green)'}}>● Aktif</span></div>
                </>
              ) : (
                <>
                  <div className="skeleton-box" style={{height: '40px', width: '100%'}}></div>
                  <div className="skeleton-box" style={{height: '20px', width: '80%'}}></div>
                  <div className="skeleton-box" style={{height: '20px', width: '60%'}}></div>
                  <div className="skeleton-box" style={{height: '20px', width: '70%'}}></div>
                  <div className="skeleton-box" style={{height: '100px', width: '100%', marginTop: 'auto'}}></div>
                </>
              )}
            </div>
            <div className="mockup-main" style={{overflowY: 'auto', paddingRight: '10px'}}>
              {analysisResult ? (
                <>
                  <div style={{display: 'flex', alignItems: 'center', gap: '1rem', marginTop: '0.5rem'}}>
                    {analysisResult.image ? (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img src={analysisResult.image} alt="Logo" style={{width: '40px', height: '40px', borderRadius: '50%'}} />
                    ) : (
                      <div style={{width: '40px', height: '40px', borderRadius: '50%', background: 'var(--neon-purple)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 'bold'}}>{analysisResult.symbol.substring(0,2)}</div>
                    )}
                    <h2 style={{margin: 0, color: 'white', display: 'flex', alignItems: 'center', gap: '0.5rem', fontFamily: 'var(--font-heading)'}}>
                      {analysisResult.name} <span style={{background: 'rgba(255,255,255,0.1)', padding: '2px 8px', borderRadius: '12px', fontSize: '0.9rem', color: 'var(--text-muted)'}}>{analysisResult.symbol}</span>
                    </h2>
                  </div>
                  
                  <div style={{display: 'flex', alignItems: 'baseline', gap: '1rem', margin: '1rem 0'}}>
                    <h1 style={{margin: 0, color: 'white', fontSize: '3rem', fontFamily: 'var(--font-heading)'}}>{analysisResult.market.price}</h1>
                    <span style={{color: analysisResult.market.priceChange >= 0 ? 'var(--lime-green)' : '#ff5f56', fontWeight: 'bold', fontSize: '1rem'}}>
                      {analysisResult.market.priceChange >= 0 ? '▲' : '▼'} {Math.abs(analysisResult.market.priceChange).toFixed(2)}% (24h)
                    </span>
                  </div>

                  <div style={{display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1rem'}}>
                    {[
                      {label: 'Market cap', value: analysisResult.market.marketCap},
                      {label: 'Volume (24h)', value: analysisResult.market.volume},
                      {label: 'FDV', value: analysisResult.market.fdv},
                      {label: 'TVL', value: analysisResult.market.tvl},
                      {label: 'Total supply', value: analysisResult.market.totalSupply},
                      {label: 'Circulating supply', value: analysisResult.market.circulatingSupply}
                    ].map((item, idx) => (
                      <div key={idx} style={{background: 'var(--charcoal-light)', border: '1px solid var(--glass-border)', borderRadius: '10px', padding: '1rem'}}>
                        <div style={{color: 'var(--text-muted)', fontSize: '0.85rem', marginBottom: '0.3rem'}}>{item.label}</div>
                        <div style={{color: 'white', fontWeight: 'bold', fontSize: '1.1rem'}}>{item.value}</div>
                      </div>
                    ))}
                  </div>

                  <div className="mockup-score" style={{marginTop: '1rem'}}>
                    <div>
                      <h3 style={{fontFamily: 'var(--font-heading)', color: 'white'}}>KriptoScout Score</h3>
                      <p style={{color: analysisResult.color, fontSize: '0.9rem'}}>
                        {analysisResult.risk_label}
                      </p>
                    </div>
                    <div className="score-circle" style={{borderColor: analysisResult.color, color: analysisResult.color}}>
                      {analysisResult.score}
                    </div>
                  </div>

                  <div style={{display: 'flex', gap: '1rem', minHeight: '130px', marginTop: '1rem'}}>
                    <div style={{flex: 1, background: 'rgba(127, 86, 255, 0.1)', border: '1px solid var(--glass-border)', borderRadius: '10px', padding: '1rem', display: 'flex', flexDirection: 'column', justifyContent: 'center'}}>
                      <div style={{color: 'var(--neon-purple)', fontSize: '0.85rem', fontWeight: 'bold', marginBottom: '0.5rem'}}>NLP & DOKUMEN</div>
                      <div style={{color: 'white', fontSize: '0.85rem', marginBottom: '4px'}}>{analysisResult.details.nlp.status}</div>
                      <div style={{color: 'var(--text-muted)', fontSize: '0.75rem'}}>Score NER: <span style={{color:'white'}}>{analysisResult.details.nlp.score}</span></div>
                      <div style={{color: 'var(--text-muted)', fontSize: '0.75rem'}}>Alokasi: <span style={{color:'white'}}>{analysisResult.details.nlp.team_allocation}</span></div>
                    </div>
                    <div style={{flex: 1, background: 'rgba(128, 255, 86, 0.1)', border: '1px solid var(--glass-border)', borderRadius: '10px', padding: '1rem', display: 'flex', flexDirection: 'column', justifyContent: 'center'}}>
                      <div style={{color: 'var(--lime-green)', fontSize: '0.85rem', fontWeight: 'bold', marginBottom: '0.5rem'}}>ON-CHAIN METRICS</div>
                      <div style={{color: 'white', fontSize: '0.85rem', marginBottom: '4px'}}>{analysisResult.details.onchain.status}</div>
                      <div style={{color: 'var(--text-muted)', fontSize: '0.75rem'}}>Konsentrasi Whale: <span style={{color:'white'}}>{analysisResult.details.onchain.whale_holdings}</span></div>
                      <div style={{color: 'var(--text-muted)', fontSize: '0.75rem'}}>TVL / Liq: <span style={{color:'white'}}>{analysisResult.details.onchain.tvl}</span></div>
                    </div>
                    <div style={{flex: 1, background: 'rgba(255, 255, 255, 0.05)', border: '1px solid var(--glass-border)', borderRadius: '10px', padding: '1rem', display: 'flex', flexDirection: 'column', justifyContent: 'center'}}>
                      <div style={{color: '#ffbd2e', fontSize: '0.85rem', fontWeight: 'bold', marginBottom: '0.5rem'}}>SENTIMEN SOSIAL</div>
                      <div style={{color: 'white', fontSize: '0.85rem', marginBottom: '4px'}}>{analysisResult.details.sentiment.status}</div>
                      <div style={{color: 'var(--text-muted)', fontSize: '0.75rem'}}>Agregasi Positif: <span style={{color:'white'}}>{analysisResult.details.sentiment.score}</span></div>
                      <div style={{color: 'var(--text-muted)', fontSize: '0.75rem'}}>Sybil Bot: <span style={{color:'white'}}>{analysisResult.details.sentiment.bot_activity}</span></div>
                    </div>
                  </div>
                  
                  {/* AI Analysis Section */}
                  <div style={{
                    background: 'linear-gradient(135deg, rgba(127, 86, 255, 0.12), rgba(128, 255, 86, 0.04))',
                    border: '1px solid var(--glass-border)',
                    borderRadius: '15px',
                    padding: '1.5rem',
                    marginTop: '1rem',
                    boxShadow: '0 8px 32px 0 rgba(127, 86, 255, 0.05)'
                  }}>
                    <div style={{display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1rem', borderBottom: '1px solid rgba(255,255,255,0.08)', paddingBottom: '0.6rem', flexWrap: 'wrap', gap: '0.5rem'}}>
                      <div style={{display: 'flex', alignItems: 'center', gap: '0.5rem'}}>
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="var(--lime-green)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                          <polygon points="12 2 2 7 12 12 22 7 12 2"></polygon>
                          <polyline points="2 17 12 22 22 17"></polyline>
                          <polyline points="2 12 12 17 22 12"></polyline>
                        </svg>
                        <h3 style={{margin: 0, color: 'white', fontFamily: 'var(--font-heading)', fontSize: '1.1rem'}}>AI Fundamental & On-Chain Analysis</h3>
                      </div>
                      <span style={{
                        background: 'var(--neon-purple)',
                        color: 'white',
                        fontSize: '0.7rem',
                        fontWeight: '800',
                        padding: '3px 10px',
                        borderRadius: '20px',
                        letterSpacing: '0.05em',
                        boxShadow: '0 0 10px rgba(127,86,255,0.4)'
                      }}>
                        MODEL: NEX-N2-PRO
                      </span>
                    </div>
                    
                    <div style={{
                      color: 'var(--text-main)',
                      fontSize: '0.9rem',
                      lineHeight: '1.6',
                      whiteSpace: 'pre-wrap',
                      textAlign: 'left'
                    }}>
                      {analysisResult.ai_analysis}
                    </div>
                  </div>

                  <div style={{flex: 1, background: 'rgba(255,255,255,0.02)', border: '1px solid var(--glass-border)', borderRadius: '10px', padding: '1rem', display: 'flex', alignItems: 'center', justifyContent: 'center', marginTop: '1rem'}}>
                     <p style={{color: 'var(--text-muted)', fontSize: '0.85rem'}}>
                       ✓ Analisis Komposit Selesai. Laporan <span style={{color: 'white', fontWeight: 'bold'}}>{analysisResult.token}</span> divisualisasikan menggunakan data dari AI Model dan eksekusi Apache Kafka Pipeline. 
                       {analysisResult.details.onchain.audit.includes('Terverifikasi') ? ' Smart contract telah lulus audit.' : ' PERINGATAN: Smart contract belum diaudit.'}
                     </p>
                  </div>
                </>
              ) : (
                <>
                  <div className="mockup-score">
                    <div>
                      <h3 style={{fontFamily: 'var(--font-heading)', color: 'white'}}>KriptoScout Score</h3>
                      <p style={{color: 'var(--lime-green)', fontSize: '0.9rem'}}>Menunggu Input...</p>
                    </div>
                    <div className="score-circle">
                      {score}
                    </div>
                  </div>
                  <div style={{display: 'flex', gap: '1rem', minHeight: '130px'}}>
                    <div className="skeleton-box" style={{flex: 1, height: '100%'}}></div>
                    <div className="skeleton-box" style={{flex: 1, height: '100%'}}></div>
                    <div className="skeleton-box" style={{flex: 1, height: '100%'}}></div>
                  </div>
                  <div className="skeleton-box" style={{height: '100%', width: '100%', minHeight: '80px'}}></div>
                </>
              )}
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
