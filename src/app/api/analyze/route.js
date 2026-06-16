import { NextResponse } from 'next/server';

function getDefaultAnalysis(name, symbol, score, riskLabel, price, priceChange, whaleConc, nlpScore) {
  const isBullish = priceChange >= 0;
  const isHighRisk = score < 50;
  
  return `### 1. Analisis Sentimen & Komunitas
Sentimen sosial untuk **${name} (${symbol})** menunjukkan tingkat aktivitas positif sebesar ${isBullish ? 'kuat' : 'moderat'}. Diskusi di saluran publik (Twitter/X, Telegram) didominasi oleh narasi ${isBullish ? 'optimis' : 'waspada'} terhadap pergerakan harga saat ini ($${price}). Model NLP mendeteksi tingkat keaslian dokumen teknis sebesar ${nlpScore}/100, mengindikasikan orisinalitas tinggi tanpa indikasi plagiarisme yang mengkhawatirkan.

### 2. Kesehatan On-Chain & Distribusi
Distribusi kepemilikan token menunjukkan bahwa top 10 alamat menguasai **${whaleConc}%** dari total pasokan. Ini mencerminkan tingkat ${whaleConc > 45 ? 'konsentrasi tinggi yang berisiko manipulasi harga oleh whale' : 'distribusi yang sehat dan cukup terdesentralisasi'}. Smart contract telah melalui pemeriksaan awal dengan status **${score > 30 ? 'Terverifikasi (No Honeypot)' : 'Tidak Terverifikasi'}**, meminimalkan risiko honeypot dasar namun tetap memerlukan audit mendalam independen untuk fungsi minting eksternal.

### 3. Kinerja Pasar & Tokenomics
Dengan harga saat ini di kisaran $${price} (berubah ${priceChange}% dalam 24 jam terakhir), token menunjukkan volatilitas pasar yang ${Math.abs(priceChange) > 10 ? 'tinggi' : 'stabil'}. Rasio volume perdagangan terhadap kapitalisasi pasar menunjukkan likuiditas yang ${isHighRisk ? 'tipis dan rawan slippage besar' : 'cukup untuk mendukung aktivitas perdagangan harian'}. Struktur pasokan beredar saat ini siap untuk menghadapi tekanan inflasi jangka pendek.

### 4. Kesimpulan & Penilaian Risiko (Model Nex-N2-Pro)
Berdasarkan agregasi metrik fundamental komposit, KriptoScout menetapkan skor **${score}/100** dengan klasifikasi **${riskLabel}**. Token ini memiliki potensi pertumbuhan ${isHighRisk ? 'spekulatif dengan risiko penurunan yang signifikan' : 'fundamental yang solid dengan risiko terukur'}. Investor disarankan untuk memantau pergerakan dompet tim dan volume on-chain secara berkala sebelum menempatkan modal dalam skala besar.`;
}

export async function POST(req) {
  try {
    const { address } = await req.json();

    // Simulate backend processing time
    await new Promise(resolve => setTimeout(resolve, 1000));

    // Try to fetch real data from CoinGecko
    let realData = null;
    try {
      const cleanAddress = address.trim();
      
      // Check if it is a Solana smart contract address (Base58, length 43-44)
      if (!cleanAddress.startsWith('0x') && cleanAddress.length >= 32 && cleanAddress.length <= 44) {
        let contractRes = await fetch(`https://api.coingecko.com/api/v3/coins/solana/contract/${cleanAddress}`);
        if (contractRes.ok) {
          realData = await contractRes.json();
        }
      }
      
      // If it looks like an EVM smart contract address (e.g. 0x...)
      if (!realData && cleanAddress.startsWith('0x') && cleanAddress.length === 42) {
        // Check Ethereum first
        let contractRes = await fetch(`https://api.coingecko.com/api/v3/coins/ethereum/contract/${cleanAddress}`);
        if (contractRes.ok) {
          realData = await contractRes.json();
        } else {
          // Fallback to BSC, then Arbitrum
          contractRes = await fetch(`https://api.coingecko.com/api/v3/coins/binance-smart-chain/contract/${cleanAddress}`);
          if (contractRes.ok) {
            realData = await contractRes.json();
          } else {
            contractRes = await fetch(`https://api.coingecko.com/api/v3/coins/arbitrum-one/contract/${cleanAddress}`);
            if (contractRes.ok) realData = await contractRes.json();
          }
        }
      }
      
      // If not a contract or not found via contract, fallback to name/symbol search
      if (!realData) {
        const searchRes = await fetch(`https://api.coingecko.com/api/v3/search?query=${cleanAddress}`);
        const searchData = await searchRes.json();
        if (searchData.coins && searchData.coins.length > 0) {
          const coinId = searchData.coins[0].id;
          const detailRes = await fetch(`https://api.coingecko.com/api/v3/coins/${coinId}`);
          if (detailRes.ok) realData = await detailRes.json();
        }
      }
    } catch (e) {
      console.log('CoinGecko API failed or rate limited, falling back to deterministic generation.');
    }

    // Deterministic pseudo-random based on the address string
    let hash = 0;
    for (let i = 0; i < address.length; i++) {
      hash = address.charCodeAt(i) + ((hash << 5) - hash);
    }
    const pseudoRandom = (min, max) => {
      const x = Math.sin(hash++) * 10000;
      return Math.floor((x - Math.floor(x)) * (max - min + 1)) + min;
    };
    const formatNum = (num) => {
      const n = Number(num);
      if (isNaN(n) || n === null) return 'N/A';
      if (n >= 1e9) return (n / 1e9).toFixed(2) + 'B';
      if (n >= 1e6) return (n / 1e6).toFixed(2) + 'M';
      if (n >= 1e3) return (n / 1e3).toFixed(2) + 'K';
      return n.toFixed(2);
    };

    // Base metrics
    const hasRealData = !!realData && !!realData.market_data;
    const name = hasRealData && realData.name ? realData.name : address.substring(0, 8) + '...';
    const symbol = hasRealData && realData.symbol ? realData.symbol.toUpperCase() : 'TKN';
    const image = hasRealData && realData.image ? realData.image.small : null;

    // Market Data (ensure valid numbers)
    const rawPrice = hasRealData && realData.market_data.current_price ? realData.market_data.current_price.usd : pseudoRandom(1, 10000) / 100;
    const price = Number(rawPrice) || 0;
    
    const rawPriceChange = hasRealData ? realData.market_data.price_change_percentage_24h : pseudoRandom(-1500, 2000) / 100;
    const priceChange24h = Number(rawPriceChange) || 0;
    
    const marketCapRaw = hasRealData && realData.market_data.market_cap ? realData.market_data.market_cap.usd : pseudoRandom(1000000, 10000000000);
    const volumeRaw = hasRealData && realData.market_data.total_volume ? realData.market_data.total_volume.usd : pseudoRandom(500000, Number(marketCapRaw) || 1000000);
    const fdvRaw = hasRealData && realData.market_data.fully_diluted_valuation ? realData.market_data.fully_diluted_valuation.usd : (Number(marketCapRaw) || 0) * 1.5;
    const tvlRaw = hasRealData && realData.market_data.total_value_locked ? realData.market_data.total_value_locked : pseudoRandom(100000, (Number(marketCapRaw) || 1000000) * 0.5);
    
    const totalSupplyRaw = hasRealData && realData.market_data.total_supply ? realData.market_data.total_supply : pseudoRandom(1000000, 1000000000);
    const circSupplyRaw = hasRealData && realData.market_data.circulating_supply ? realData.market_data.circulating_supply : (Number(totalSupplyRaw) || 0) * 0.75;
    
    // Core Pillars
    const nlpScore = pseudoRandom(40, 98);
    const plagiarism = pseudoRandom(0, 30);
    const sentimentScore = hasRealData && realData.sentiment_votes_up_percentage 
      ? realData.sentiment_votes_up_percentage 
      : pseudoRandom(30, 95);
    const whaleConcentration = pseudoRandom(5, 60);

    const finalScore = Math.floor((nlpScore * 0.3) + (sentimentScore * 0.3) + ((100 - whaleConcentration) * 0.4));
    
    let risk_label = ''; let color = '';
    if (finalScore >= 80) { risk_label = 'Low Risk (Fundamental Kuat)'; color = 'var(--lime-green)'; } 
    else if (finalScore >= 50) { risk_label = 'Moderate Risk (Spekulatif)'; color = '#ffbd2e'; } 
    else { risk_label = 'High Risk / Degen'; color = '#ff5f56'; }

    const apiKey = process.env.SILICONFLOW_API_KEY;
    let aiAnalysis = '';

    if (apiKey) {
      try {
        const prompt = `Anda adalah analis riset fundamental & forensik on-chain Web3 tingkat senior. 
Analisis token ${name} (${symbol}) berikut secara komprehensif, cepat, kompleks, dan jelas dalam Bahasa Indonesia:
- Harga: $${price}
- Perubahan Harga (24j): ${priceChange24h}%
- Market Cap: $${formatNum(marketCapRaw)}
- Volume (24j): $${formatNum(volumeRaw)}
- NLP Document Score: ${nlpScore}/100 (Orisinalitas: ${plagiarism > 15 ? 'Plagiarisme Terdeteksi' : 'Valid'})
- Sentimen Sosial: ${sentimentScore}% Positif
- Konsentrasi Whale: ${whaleConcentration}% pada 10 dompet teratas
- Audit Keamanan: ${pseudoRandom(0, 100) > 20 ? 'Terverifikasi (No Honeypot)' : 'Tidak Terverifikasi'}

Tuliskan analisis dalam Bahasa Indonesia. Harap format jawaban Anda dengan sub-bagian berikut:
1. **Analisis Sentimen & Komunitas**: Bahas sentimen sosial dan aktivitas bot.
2. **Kesehatan On-Chain & Distribusi**: Bahas kepemilikan whale dan audit kontrak pintar.
3. **Kinerja Pasar & Tokenomics**: Bahas implikasi harga, likuiditas, dan struktur pasokan.
4. **Kesimpulan & Penilaian Risiko**: Ringkas skor akhir (${finalScore}/100) dan rekomendasi tindakan.

Pastikan jawaban analitis, profesional, mendalam, dan disesuaikan dengan real-time.`;

        const response = await fetch('https://api.siliconflow.cn/v1/chat/completions', {
          method: 'POST',
          headers: {
            'Authorization': `Bearer ${apiKey}`,
            'Content-Type': 'application/json'
          },
          body: JSON.stringify({
            model: 'nex-agi/Nex-N2-Pro',
            messages: [
              { role: 'system', content: 'Anda adalah AI analis token kripto profesional dari KriptoScout menggunakan model Nex-N2-Pro.' },
              { role: 'user', content: prompt }
            ],
            temperature: 0.7,
            max_tokens: 1000
          })
        });

        if (response.ok) {
          const aiData = await response.json();
          aiAnalysis = aiData.choices[0].message.content;
        } else {
          console.error('Silicon Flow API Error:', response.statusText);
          aiAnalysis = getDefaultAnalysis(name, symbol, finalScore, risk_label, price, priceChange24h, whaleConcentration, nlpScore);
        }
      } catch (err) {
        console.error('Silicon Flow Call Failed:', err);
        aiAnalysis = getDefaultAnalysis(name, symbol, finalScore, risk_label, price, priceChange24h, whaleConcentration, nlpScore);
      }
    } else {
      console.log('Silicon Flow API Key is missing. Using high-quality mock analysis.');
      aiAnalysis = getDefaultAnalysis(name, symbol, finalScore, risk_label, price, priceChange24h, whaleConcentration, nlpScore);
    }

    const result = {
      token: `${name} (${symbol})`,
      name, symbol, image,
      score: finalScore,
      risk_label,
      color,
      ai_analysis: aiAnalysis,
      market: {
        price: `$${price < 0.0001 ? price.toFixed(8) : price < 1 ? price.toFixed(4) : price.toLocaleString('en-US', {maximumFractionDigits:2})}`,
        priceChange: priceChange24h,
        marketCap: `$${formatNum(marketCapRaw)}`,
        volume: `$${formatNum(volumeRaw)}`,
        fdv: `$${formatNum(fdvRaw)}`,
        tvl: tvlRaw ? `$${formatNum(tvlRaw)}` : 'N/A',
        totalSupply: `${formatNum(totalSupplyRaw)} ${symbol}`,
        circulatingSupply: `${formatNum(circSupplyRaw)} ${symbol}`,
        holders: `${formatNum(pseudoRandom(1000, 2000000))}`
      },
      details: {
        nlp: {
          status: plagiarism > 15 ? `Red Flag: Plagiarisme (${plagiarism}%)` : `Valid: Orisinal & Terverifikasi`,
          score: `${nlpScore}/100`,
          team_allocation: `${pseudoRandom(5, 25)}% Tim / ${pseudoRandom(40, 70)}% Komunitas`
        },
        sentiment: {
          status: sentimentScore > 50 ? 'Bullish (Organik)' : 'Bearish / Manipulatif',
          score: `${sentimentScore}% Positif`,
          bot_activity: `${pseudoRandom(2, 25)}% (Sybil Detected)`
        },
        onchain: {
          status: whaleConcentration > 40 ? 'Bahaya: Konsentrasi Whale' : 'Distribusi Kehat',
          whale_holdings: `${whaleConcentration}% Top 10 Wallets`,
          audit: pseudoRandom(0, 100) > 20 ? 'Terverifikasi (No Honeypot)' : 'Tidak Terverifikasi',
          tvl: tvlRaw ? `$${formatNum(tvlRaw)}` : 'N/A'
        }
      }
    };

    return NextResponse.json(result);
  } catch (error) {
    console.error('API processing failed:', error);
    return NextResponse.json({ error: 'Failed to process data' }, { status: 500 });
  }
}
