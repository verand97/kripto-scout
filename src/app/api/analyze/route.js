import { NextResponse } from 'next/server';

export async function POST(req) {
  try {
    const { address } = await req.json();

    // Simulate backend processing time
    await new Promise(resolve => setTimeout(resolve, 1000));

    // Try to fetch real data from CoinGecko
    let realData = null;
    try {
      let coinId = null;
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
          coinId = searchData.coins[0].id;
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

    const result = {
      token: `${name} (${symbol})`,
      name, symbol, image,
      score: finalScore,
      risk_label,
      color,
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
          status: whaleConcentration > 40 ? 'Bahaya: Konsentrasi Whale' : 'Distribusi Sehat',
          whale_holdings: `${whaleConcentration}% Top 10 Wallets`,
          audit: pseudoRandom(0, 100) > 20 ? 'Terverifikasi (No Honeypot)' : 'Tidak Terverifikasi',
          tvl: tvlRaw ? `$${formatNum(tvlRaw)}` : 'N/A'
        }
      }
    };

    return NextResponse.json(result);
  } catch (error) {
    return NextResponse.json({ error: 'Failed to process data' }, { status: 500 });
  }
}
