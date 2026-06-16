## **Detail Proyek Rinci: KriptoScout (AI-Driven Crypto Fundamental & On-Chain Analyzer)** 

## **Deskripsi Sistem KriptoScout** 

KriptoScout adalah platform intelijen pasar dan analitik prediktif berbasis kecerdasan buatan yang dirancang untuk melakukan due diligence secara otomatis, mendalam, dan komprehensif pada proyek aset kripto baru maupun yang sudah ada. KriptoScout berfungsi sebagai analis riset virtual tingkat institusi yang mengintegrasikan tiga pilar evaluasi utama: pemrosesan bahasa alami (NLP) tingkat lanjut untuk bedah dokumen teknis, analisis sentimen dan narasi waktu nyata dari agregasi media global, serta pelacakan metrik on-chain secara langsung dari lapisan dasar blockchain. Output sistem ini adalah dashboard interaktif yang menyajikan metrik fundamental komposit, deteksi anomali, dan peringatan risiko dini, memungkinkan investor ritel maupun institusional untuk mengambil keputusan berbasis data yang solid di pasar Web3 yang memiliki volatilitas tinggi. 

## **Arsitektur Teknologi dan Infrastruktur** 

Sistem dirancang dengan arsitektur microservices terdistribusi untuk memastikan skalabilitas tinggi, memisahkan beban kerja antarmuka web dari komputasi machine learning yang intensif. 

- **Backend Web & API Gateway:** Menggunakan PHP dengan framework Laravel. Komponen ini bertanggung jawab untuk manajemen autentikasi pengguna (OAuth), sistem langganan (tiering pengguna), manajemen sesi, pembatasan laju permintaan (rate limiting), dan penyajian RESTful API untuk komunikasi dengan frontend. 

- **Layanan Komputasi AI & Pengolahan Data:** Menggunakan Python (FastAPI). Bertindak sebagai mesin inti (core engine) yang menjalankan model Machine Learning, algoritma ekstraksi teks, klasifikasi sentimen, dan kalkulasi skoring matematika. 

- **Database Relasional (RDBMS):** Menggunakan MySQL dengan skema yang dinormalisasi untuk menyimpan profil pengguna, data historis pencarian proyek, komposisi portofolio, dan log transaksi sistem. 

- **Message Broker & Event Streaming:** Menggunakan Apache Kafka atau RabbitMQ. Komponen ini krusial untuk menangani aliran data asinkron dalam volume masif (seperti streaming harga per detik, feed berita, dan pembaruan blok on-chain) dan mendistribusikan beban kerja ke berbagai node worker Python. 

- **Infrastruktur Blockchain (Data Layer):** Menggunakan RPC Nodes privat atau layanan seperti Chainstack dan The Graph (Subgraphs) untuk mengekstraksi data transaksi mentah langsung dari blockchain (misalnya Ethereum, Binance Smart Chain) tanpa latensi dari agregator pihak ketiga. 

- **Integrasi Penyedia Data Eksternal:** Mengonsumsi API dari CoinGecko/CoinMarketCap untuk data pasar historis (OHLCV), serta Twitter/X API dan Reddit API untuk scraping opini publik. 

## **Modul dan Fitur Fungsional Utama** 

**1. Modul Evaluasi Dokumen Teknis (Whitepaper & Tokenomics)** 

- **Ekstraksi dan Vektorisasi Teks:** Sistem mengunduh dokumen (PDF/HTML) dan menggunakan Optical Character Recognition (OCR) serta parser PDF untuk mengekstrak teks. Data teks kemudian diubah menjadi representasi vektor. 

- **Named Entity Recognition (NER) Khusus Kripto:** Model NLP kustom mendeteksi dan mengekstraksi variabel kritis seperti total pasokan (total supply), algoritma konsensus, utilitas token, rincian jadwal vesting, dan rasio distribusi alokasi tim versus komunitas. 

- **Sistem Deteksi Red Flag & Plagiarisme:** KriptoScout membandingkan dokumen yang diunggah dengan repositori whitepaper dari ribuan proyek penipuan (scam) historis. Sistem ini mendeteksi penyalinan teks langsung atau penggunaan kata kunci (buzzwords) yang berlebihan dan tidak masuk akal secara teknis. 

## **2. Modul Intelijen Sentimen Waktu Nyata** 

- **Agregasi Multi-Saluran:** Bot scraper Python secara terus-menerus menarik data diskusi dari Twitter, Telegram, Discord, Reddit, dan portal berita kripto utama. 

- **Analisis Sentimen Kontekstual & Sybil Detection:** Algoritma NLP mengklasifikasikan sentimen menjadi spektrum positif, netral, atau negatif. Lebih jauh, modul ini memiliki filter deteksi bot (Sybil attack) untuk membedakan antara antusiasme komunitas organik dan kampanye pemasaran buatan yang dimanipulasi. 

- **Korelasi Sentimen-Harga:** Sistem menerapkan pemodelan statistik untuk mengukur bagaimana lonjakan sentimen sosial historis berdampak pada volatilitas harga atau volume perdagangan aset tersebut. 

## **3. Modul Analitik On-Chain Forensik** 

- **Pemantauan Entitas Kunci (Whale & Developer Tracking):** Melacak jejak dompet (wallet clustering) yang terhubung dengan pengembang proyek dan investor awal. Sistem mendeteksi pergerakan dana berskala besar yang mengindikasikan potensi aksi jual paksa (rug pull atau dumping). 

- **Kesehatan dan Adopsi Jaringan:** Menganalisis metrik pertumbuhan alamat aktif harian (Daily Active Users), metrik Total Value Locked (TVL) untuk protokol DeFi, dan volume konsumsi gas untuk mengukur adopsi utilitas secara nyata, bukan sekadar volume perdagangan di bursa. 

- **Inspeksi Keamanan Smart Contract:** Modul ini melakukan panggilan API ke layanan audit eksternal dan menjalankan skrip analisis statis dasar untuk memverifikasi apakah kode sumber telah dipublikasikan (verified) dan mendeteksi kerentanan tingkat dasar (seperti fungsi minting tanpa batas atau honeypot). 

## **4. Sistem Skoring Komposit Algoritmik (KriptoScout Score)** 

- **Pembobotan Matriks Dinamis:** Sistem mengeksekusi algoritma pembobotan yang menggabungkan tiga pilar: Soliditas Dokumen Teknis (30%), Kekuatan dan Organik Sentimen (30%), serta Validitas Data On-Chain (40%). Hasilnya adalah KriptoScout Score berskala 1 hingga 100. 

- **Klasifikasi Profil Risiko:** Berdasarkan deviasi standar dari data yang dikumpulkan, sistem melabeli proyek ke dalam kuadran risiko: Low Risk (Fundamental Kuat), Moderate Risk (Spekulatif), atau High Risk (Potensi Bahaya/Degen). 

## **5. Dasbor Analitik & Manajemen Peringatan** 

- **Visualisasi Data Tingkat Lanjut:** Antarmuka web menyediakan grafik radar (spider charts) untuk membandingkan metrik proyek terhadap standar industri, serta grafik interaktif (candlestick yang dilapisi dengan indikator sentimen). 

- **Sistem Peringatan Dini (Early Warning System):** Pengguna dapat mengonfigurasi webhook atau notifikasi email otomatis yang dipicu oleh kondisi spesifik, misalnya peringatan instan ketika dompet pengembang memindahkan lebih dari 5% total pasokan token. 

## **Alur Kerja Sistem (Pipeline Pemrosesan Data)** 

1. Pengguna melakukan pencarian dengan memasukkan alamat smart contract atau ticker token melalui antarmuka web Laravel. 

2. Laravel mencatat permintaan ke database MySQL dan menempatkan pesan antrean pekerjaan (job queue) ke dalam Apache Kafka. 

3. Node worker Python mengambil pekerjaan dari Kafka dan segera memicu proses paralelisasi: satu thread menarik data on-chain melalui RPC Node, thread kedua mengambil data pasar eksternal, dan thread ketiga melakukan web scraping untuk sentimen dan whitepaper. 

4. Data mentah (raw data) dikumpulkan dan dimasukkan ke dalam pipeline Machine Learning Python. Model mengekstraksi fitur, membandingkan data dengan baseline, dan menghitung KriptoScout Score. 

5. Setelah komputasi selesai, microservice Python memformat hasil analitik ke dalam struktur JSON dan mengirimkannya kembali ke backend Laravel melalui REST API atau message broker. 

6. Laravel menyimpan payload analitik akhir ke MySQL, memperbarui status pekerjaan, dan mengirimkan pembaruan real-time ke antarmuka pengguna, menampilkan laporan due diligence yang komprehensif. 

