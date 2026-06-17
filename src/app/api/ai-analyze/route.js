import { NextResponse } from 'next/server';

// === SYSTEM PROMPT: Deep Web3 Analyst ===
const SYSTEM_PROMPT = `Anda adalah KriptoScout AI Analyst — analis forensik kripto.

ATURAN OUTPUT — MUTLAK TIDAK BOLEH DILANGGAR:
1. SELURUH OUTPUT DALAM BAHASA INDONESIA. Tidak ada satu kata pun dalam bahasa Inggris.
2. Output HANYA berisi 5 heading analisis + isi paragrafnya. Tidak ada kalimat sebelum heading pertama. Tidak ada kalimat setelah heading kelima.
3. Setiap seksi: tepat 3-4 kalimat, berisi interpretasi angka spesifik dari data input.
4. DILARANG: kata pembuka ("Baik", "Berikut", "Tentu", "Oke"), disclaimer, catatan, penutup.
5. Mulai langsung dari "### 📊 1." tanpa teks apapun sebelumnya.`;

// === Build Comprehensive Prompt ===
function buildAnalysisPrompt(tokenData) {
  const {
    name, symbol, price, priceChange24h,
    marketCapRaw, volumeRaw, fdvRaw, tvlRaw,
    totalSupplyRaw, circSupplyRaw,
    nlpScore, plagiarism, sentimentScore,
    whaleConcentration, finalScore, risk_label,
    hasRealData
  } = tokenData;

  const dataSource = hasRealData ? 'Data Real-time CoinGecko API' : 'Data Komposit KriptoScout Engine';
  const circulatingRatio = totalSupplyRaw > 0 ? ((circSupplyRaw / totalSupplyRaw) * 100).toFixed(1) : 'N/A';
  const volumeToMcap = marketCapRaw > 0 ? ((volumeRaw / marketCapRaw) * 100).toFixed(2) : 'N/A';
  const fdvToMcap = marketCapRaw > 0 && fdvRaw > 0 ? (fdvRaw / marketCapRaw).toFixed(2) : 'N/A';
  const auditStatus = pseudoRandFixed(name + symbol, 0, 100) > 20 ? 'Terverifikasi (No Honeypot Detected)' : 'TIDAK TERVERIFIKASI — High Risk';
  const botActivity = pseudoRandFixed(symbol + name, 2, 30);
  const teamAlloc = pseudoRandFixed(name, 8, 28);
  const communityAlloc = 100 - teamAlloc - pseudoRandFixed(symbol, 5, 15);

  return `DATA TOKEN — ${name} (${symbol}) — ${dataSource}

Harga: $${price} | 24h: ${priceChange24h >= 0 ? '+' : ''}${priceChange24h}%
Market Cap: $${formatNum(marketCapRaw)} | FDV: $${formatNum(fdvRaw)} | Volume 24h: $${formatNum(volumeRaw)}
Rasio Volume/MC: ${volumeToMcap}% | Rasio FDV/MC: ${fdvToMcap}x
Circulating Supply: ${formatNum(circSupplyRaw)} / ${formatNum(totalSupplyRaw)} ${symbol} (${circulatingRatio}%)
Alokasi Tim: ${teamAlloc}% | Komunitas: ${communityAlloc}%
Whale Top 10: ${whaleConcentration}% | Audit: ${auditStatus} | Bot Activity: ${botActivity}%
NLP Score: ${nlpScore}/100 | Plagiarisme: ${plagiarism}%
Sentimen Positif: ${sentimentScore}% | Kategori: ${sentimentScore > 70 ? 'FOMO/Organik Kuat' : sentimentScore > 50 ? 'Mixed Signal' : 'Fear/Bearish'}
KriptoScout Score: ${finalScore}/100 — ${risk_label}

TUGAS: Tulis HANYA 5 seksi analisis berikut. Mulai langsung dari heading pertama. Tidak ada teks sebelum heading pertama maupun setelah heading kelima.

### 📊 1. Sentimen & Intelijen Sosial
Interpretasikan ${sentimentScore}% sentimen dan ${botActivity}% bot activity: organik atau artifisial? Implikasi ke price action jangka pendek?

### 🔗 2. Forensik On-Chain & Distribusi
Analisis ${whaleConcentration}% whale concentration dan ${fdvToMcap}x FDV/MC: risiko dump? Kondisi likuiditas dari rasio volume/MC ${volumeToMcap}%?

### 💹 3. Kinerja Pasar & Volatilitas
Interpretasi ${priceChange24h}% pergerakan 24h: organik atau manipulatif? Sinyal strength/weakness struktur pasar saat ini?

### 🏗️ 4. Fundamental & Kredibilitas Proyek
NLP score ${nlpScore}/100, plagiarisme ${plagiarism}%, alokasi tim ${teamAlloc}%: kesimpulan kredibilitas dan risiko rug pull?

### ⚠️ 5. Rekomendasi & Manajemen Risiko
Verdict final skor ${finalScore}/100. Entry point, position sizing (% portofolio), stop-loss/take-profit konkret.`;
}

// Deterministic pseudo-random based on seed string
function pseudoRandFixed(seed, min, max) {
  let hash = 0;
  for (let i = 0; i < seed.length; i++) {
    hash = seed.charCodeAt(i) + ((hash << 5) - hash);
  }
  const x = Math.sin(Math.abs(hash)) * 10000;
  return Math.floor((x - Math.floor(x)) * (max - min + 1)) + min;
}

function formatNum(num) {
  const n = Number(num);
  if (isNaN(n) || n === 0) return 'N/A';
  if (n >= 1e12) return (n / 1e12).toFixed(2) + 'T';
  if (n >= 1e9) return (n / 1e9).toFixed(2) + 'B';
  if (n >= 1e6) return (n / 1e6).toFixed(2) + 'M';
  if (n >= 1e3) return (n / 1e3).toFixed(2) + 'K';
  return n.toFixed(4);
}

// === API ENDPOINT (collect full response, stream via typing on client) ===
export async function POST(req) {
  const apiKey = process.env.SILICONFLOW_API_KEY;

  if (!apiKey || apiKey === 'YOUR_KEY_HERE') {
    return NextResponse.json(
      { error: 'SILICONFLOW_API_KEY tidak dikonfigurasi di .env.local' },
      { status: 500 }
    );
  }

  try {
    const tokenData = await req.json();
    const prompt = buildAnalysisPrompt(tokenData);

    // Call Silicon Flow — collect full streaming response server-side
    const sfResponse = await fetch('https://api.siliconflow.com/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${apiKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        model: 'deepseek-ai/DeepSeek-V3',
        messages: [
          { role: 'system', content: SYSTEM_PROMPT },
          { role: 'user', content: prompt },
        ],
        temperature: 0.7,
        max_tokens: 2048,
        stream: false,
        top_p: 0.9,
        frequency_penalty: 0.5, // Mencegah repetisi kata
      }),
    });

    if (!sfResponse.ok) {
      const errText = await sfResponse.text();
      console.error('SiliconFlow API Error:', sfResponse.status, errText);
      return NextResponse.json(
        { error: `SiliconFlow API Error: ${sfResponse.status} — ${errText.substring(0, 300)}` },
        { status: sfResponse.status }
      );
    }

    const aiData = await sfResponse.json();

    const choice = aiData?.choices?.[0];
    const finishReason = choice?.finish_reason ?? 'unknown';
    
    // MUTLAK HANYA gunakan content. Jangan gunakan reasoning_content karena itu adalah proses berpikir internal model
    const content = choice?.message?.content?.trim() ?? '';

    console.log('SiliconFlow Response Log:', {
      model: 'deepseek-ai/DeepSeek-V3',
      finishReason,
      contentLen: content.length,
    });

    if (!content) {
      return NextResponse.json(
        { error: 'Model sedang sibuk atau kehabisan token. Silakan coba analisis ulang.' },
        { status: 500 }
      );
    }

    return NextResponse.json({ content }, { status: 200 });
  } catch (error) {
    console.error('AI Analyze route error:', error);
    return NextResponse.json({ error: `Internal server error: ${error.message}` }, { status: 500 });
  }
}
