"use client";

import Head from 'next/head';
import Link from 'next/link';

export default function Home() {
  return (
    <main style={{background: 'var(--charcoal)', position: 'relative', overflowX: 'hidden'}}>
      <Head>
        <title>KriptoScout | AI-Driven Crypto Analyzer</title>
        <meta name="description" content="Platform intelijen pasar dan analitik prediktif berbasis kecerdasan buatan" />
      </Head>

      {/* Header Navigation */}
      <header>
        <div className="logo">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="var(--lime-green)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <polygon points="12 2 2 7 12 12 22 7 12 2"></polygon>
            <polyline points="2 17 12 22 22 17"></polyline>
            <polyline points="2 12 12 17 22 12"></polyline>
          </svg>
          Kripto<span>Scout</span>
        </div>
        <nav>
          <ul>
            <li><a href="#fitur">Modul & Fitur</a></li>
            <li><a href="#workflow">Alur Kerja</a></li>
            <li><a href="#skoring">Skoring</a></li>
          </ul>
        </nav>
        <Link href="/analyze" className="btn-primary" style={{textDecoration: 'none'}}>Mulai Analisis</Link>
      </header>

      {/* Hero Section */}
      <section className="hero" style={{minHeight: '100vh', justifyContent: 'center', paddingTop: '10rem'}}>
        <div className="hero-pill">✨ Platform Intelijen Institusional Web3</div>
        <h1 style={{fontSize: '4rem', maxWidth: '1000px', margin: '0 auto 1.5rem', lineHeight: '1.2'}}>
          Due Diligence Kripto dengan Kekuatan <span className="text-gradient">Kecerdasan Buatan</span>
        </h1>
        <p style={{fontSize: '1.25rem', maxWidth: '700px', margin: '0 auto 2.5rem', color: 'var(--text-muted)'}}>
          Analisis fundamental mendalam, pemrosesan bahasa alami untuk whitepaper, sentimen waktu nyata, dan pelacakan metrik on-chain dalam satu dasbor komprehensif.
        </p>
        
        <div className="hero-cta" style={{marginTop: '1rem', display: 'flex', justifyContent: 'center'}}>
          <Link href="/analyze" className="btn-primary" style={{textDecoration: 'none', padding: '1.2rem 3rem', fontSize: '1.2rem', display: 'inline-block', boxShadow: '0 10px 30px rgba(127, 86, 255, 0.4)'}}>
            Buka Dasbor Analitik
          </Link>
        </div>
      </section>

      {/* Features Section */}
      <section className="features" id="fitur">
        <div className="section-header">
          <h2 className="text-gradient">4 Pilar Evaluasi Utama</h2>
          <p>Arsitektur microservices kami menggabungkan NLP, data on-chain, dan analisis sentimen untuk analisis 360 derajat.</p>
        </div>

        <div className="feature-grid">
          {/* Feature 1 */}
          <div className="feature-card">
            <div className="feature-icon">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path>
                <polyline points="14 2 14 8 20 8"></polyline>
                <line x1="16" y1="13" x2="8" y2="13"></line>
                <line x1="16" y1="17" x2="8" y2="17"></line>
                <polyline points="10 9 9 9 8 9"></polyline>
              </svg>
            </div>
            <h3>Dokumen Teknis & Tokenomics</h3>
            <p>Ekstraksi dan vektorisasi teks menggunakan NLP khusus kripto untuk mendeteksi variabel kritis.</p>
            <ul className="feature-list">
              <li>Named Entity Recognition (NER)</li>
              <li>Sistem Deteksi Red Flag</li>
              <li>Pendeteksi Plagiarisme Whitepaper</li>
            </ul>
          </div>

          {/* Feature 2 */}
          <div className="feature-card">
            <div className="feature-icon">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"></path>
              </svg>
            </div>
            <h3>Intelijen Sentimen Real-Time</h3>
            <p>Agregasi data dari Twitter, Telegram, Discord, dan Reddit untuk menangkap opini publik sejati.</p>
            <ul className="feature-list">
              <li>Analisis Sentimen Kontekstual</li>
              <li>Sybil Detection (Filter Bot)</li>
              <li>Korelasi Sentimen-Harga</li>
            </ul>
          </div>

          {/* Feature 3 */}
          <div className="feature-card">
            <div className="feature-icon">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <polygon points="12 2 2 7 12 12 22 7 12 2"></polygon>
                <polyline points="2 17 12 22 22 17"></polyline>
                <polyline points="2 12 12 17 22 12"></polyline>
              </svg>
            </div>
            <h3>Analitik On-Chain Forensik</h3>
            <p>Ekstraksi data mentah via RPC Nodes privat tanpa latensi dari agregator pihak ketiga.</p>
            <ul className="feature-list">
              <li>Whale & Developer Tracking</li>
              <li>Kesehatan & Adopsi Jaringan (TVL, DAU)</li>
              <li>Inspeksi Keamanan Smart Contract</li>
            </ul>
          </div>

          {/* Feature 4 */}
          <div className="feature-card">
            <div className="feature-icon">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path>
                <polyline points="22 4 12 14.01 9 11.01"></polyline>
              </svg>
            </div>
            <h3>Sistem Peringatan Dini</h3>
            <p>Konfigurasi webhook/email otomatis yang dipicu oleh aktivitas mencurigakan dari proyek.</p>
            <ul className="feature-list">
              <li>Notifikasi Pergerakan Dana Dev</li>
              <li>Visualisasi Grafik Radar</li>
              <li>Candlestick + Indikator Sentimen</li>
            </ul>
          </div>
        </div>
      </section>

      {/* Workflow Section */}
      <section className="workflow" id="workflow">
        <div className="section-header">
          <h2>Alur Kerja Sistem <span className="text-gradient">(Pipeline Data)</span></h2>
          <p>Arsitektur terdistribusi kami memproses data secara real-time dengan latensi rendah.</p>
        </div>

        <div className="workflow-container">
          <div className="workflow-step left">
            <div className="workflow-content">
              <h3>1. Input Pencarian</h3>
              <p>Pengguna memasukkan alamat smart contract atau ticker token melalui antarmuka web Laravel/Next.js.</p>
            </div>
          </div>
          <div className="workflow-step right">
            <div className="workflow-content">
              <h3>2. Message Broker (Kafka)</h3>
              <p>Mencatat permintaan dan menempatkan pesan antrean pekerjaan (job queue) ke dalam Apache Kafka.</p>
            </div>
          </div>
          <div className="workflow-step left">
            <div className="workflow-content">
              <h3>3. Paralelisasi Worker (Python)</h3>
              <p>Node worker Python memicu 3 thread: penarikan on-chain (RPC), data pasar eksternal, dan web scraping sentimen.</p>
            </div>
          </div>
          <div className="workflow-step right">
            <div className="workflow-content">
              <h3>4. Pipeline Machine Learning</h3>
              <p>Model mengekstraksi fitur, membandingkan dengan baseline, dan menghitung KriptoScout Score komposit.</p>
            </div>
          </div>
          <div className="workflow-step left">
            <div className="workflow-content">
              <h3>5. Penyampaian Laporan</h3>
              <p>Hasil analitik JSON dikirim kembali, memperbarui UI secara real-time dengan laporan due diligence.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Analytics Preview */}
      <section className="analytics" id="skoring">
        <div className="section-header">
          <h2>Skoring Komposit <span className="text-gradient">Algoritmik</span></h2>
          <p>Pembobotan matriks dinamis yang menggabungkan Soliditas Dokumen (30%), Sentimen (30%), dan Data On-Chain (40%).</p>
        </div>

        <div className="score-display">
          <div className="score-card primary">
            <h3 style={{color: 'var(--lime-green)'}}>High-Quality Asset</h3>
            <div className="score-value">85+</div>
            <p style={{color: 'var(--text-muted)'}}>Fundamental solid, sentimen organik, on-chain sehat.</p>
            <div className="risk-badge">Low Risk</div>
          </div>
          <div className="score-card" style={{borderColor: '#ffbd2e', boxShadow: '0 0 30px rgba(255, 189, 46, 0.05)'}}>
            <h3 style={{color: '#ffbd2e'}}>Spekulatif</h3>
            <div className="score-value" style={{background: 'linear-gradient(to bottom, #fff, #ffbd2e)', WebkitBackgroundClip: 'text'}}>50-84</div>
            <p style={{color: 'var(--text-muted)'}}>Memerlukan pemantauan metrik lebih lanjut secara aktif.</p>
            <div className="risk-badge" style={{color: '#ffbd2e', background: 'rgba(255, 189, 46, 0.1)'}}>Moderate Risk</div>
          </div>
          <div className="score-card" style={{borderColor: '#ff5f56', boxShadow: '0 0 30px rgba(255, 95, 86, 0.05)'}}>
            <h3 style={{color: '#ff5f56'}}>Potensi Bahaya</h3>
            <div className="score-value" style={{background: 'linear-gradient(to bottom, #fff, #ff5f56)', WebkitBackgroundClip: 'text'}}>&lt;50</div>
            <p style={{color: 'var(--text-muted)'}}>Indikasi plagiarisme, bot sentimen, atau risiko rug pull.</p>
            <div className="risk-badge" style={{color: '#ff5f56', background: 'rgba(255, 95, 86, 0.1)'}}>High Risk / Degen</div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer>
        <div className="footer-content">
          <div className="footer-col" style={{flex: 2, minWidth: '250px'}}>
            <div className="logo" style={{marginBottom: '1rem'}}>
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="var(--lime-green)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <polygon points="12 2 2 7 12 12 22 7 12 2"></polygon>
                <polyline points="2 17 12 22 22 17"></polyline>
                <polyline points="2 12 12 17 22 12"></polyline>
              </svg>
              Kripto<span>Scout</span>
            </div>
            <p>Platform riset virtual tingkat institusional. Memberdayakan keputusan Web3 Anda dengan intelijen mesin.</p>
          </div>
          <div className="footer-col" style={{flex: 1, minWidth: '150px'}}>
            <h4>Teknologi</h4>
            <ul>
              <li><a href="#">Next.js (Fullstack)</a></li>
              <li><a href="#">Python (FastAPI)</a></li>
              <li><a href="#">Apache Kafka</a></li>
              <li><a href="#">RPC Nodes</a></li>
            </ul>
          </div>
          <div className="footer-col" style={{flex: 1, minWidth: '150px'}}>
            <h4>Perusahaan</h4>
            <ul>
              <li><a href="#">Tentang Kami</a></li>
              <li><a href="#">Hubungi Tim API</a></li>
              <li><a href="#">Kebijakan Privasi</a></li>
              <li><a href="#">Syarat & Ketentuan</a></li>
            </ul>
          </div>
        </div>
        <div className="footer-bottom">
          &copy; 2026 KriptoScout AI Analytics. All rights reserved.
        </div>
      </footer>
    </main>
  );
}
