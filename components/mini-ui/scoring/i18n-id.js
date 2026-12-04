/* ==========================================================================
   AYO — Scoring (GameTime) Mini UI: Indonesian strings (scoring-id.html)
   The Scoring cards in mini-ui.js are written in English. On a page with
   <html lang="id"> that loads this file, every text of those cards (and the
   texts the flows write while they play) is looked up here: `words` by exact
   text, then `rules` in order. Anything not found stays as it is.
   Wording follows the Indonesian app screens (Buat GameTime, Penentuan
   Urutan di Klasemen) and the Open Play Skor Live cards. Product and format
   names stay in English as in the app: GameTime, Americano, Mexicano,
   Custom, Singles, Doubles, Head-to-Head, Advanced League System.
   Load before mini-ui.js.
   ========================================================================== */
window.AyoScoringID = {
  words: {
    // Create GameTime
    'Create GameTime':'Buat GameTime', 'Sport Categories':'Cabang Olahraga',
    'Competitive':'Kompetitif', 'Casual':'Santai',
    'This is for your intense matches':'Ini untuk pertandingan serius', 'Scores affect your skill rating.':'Skor memengaruhi rating skill kamu.',
    'Just for fun':'Hanya untuk seru-seruan', "Scores won't affect your skill rating.":'Skor tidak memengaruhi rating skill kamu.',
    'Rotating Partner':'Pasangan Bergilir', 'Partners rotate every match.':'Pasangan berganti setiap match.',
    'Fixed Partner':'Pasangan Tetap', 'Same partner in every match.':'Pasangan sama di setiap match.',
    'Mixed Partner':'Pasangan Campuran', 'Mixed pairs from two groups.':'Pasangan campuran dari dua grup.',
    'Individuals compete 1 vs 1.':'Perorangan bertanding 1 vs 1.',
    'Standings Ranking Criteria':'Penentuan Urutan di Klasemen',
    'Number of Courts':'Jumlah Lapangan', 'Continue':'Selanjutnya',
    'Edit Court Name':'Ubah Nama Lapangan', 'Court Name':'Nama Lapangan', 'Blue Court':'Lapangan Biru', 'Done':'Selesai',
    'Table Tennis':'Tenis Meja',
    // Participants
    'Set Participants':'Atur Peserta', 'Americano · Rotating Partner':'Americano · Pasangan Bergilir', 'Participants ·':'Peserta ·',
    'A minimum of 4 players is required to create a match.':'Minimal 4 pemain untuk membuat pertandingan.',
    'Add':'Tambah', 'Add (':'Tambah (', 'Add Participants':'Tambah Peserta', 'Participant name':'Nama peserta', 'RECENT PLAYERS':'PEMAIN TERAKHIR',
    // Activity · GameTime tab
    'Padel · 8 players · 10 Aug 2026':'Padel · 8 pemain · 10 Agu 2026', '· Rotating Partner':'· Pasangan Bergilir',
    'Matches':'Pertandingan', 'Standings':'Klasemen', 'Re-Shuffle':'Acak Ulang',
    'Bench':'Cadangan', 'Edit':'Ubah', '+ Score':'+ Skor', 'End Session':'Akhiri Sesi', '+ More Rounds':'+ Tambah Ronde',
    'WINNER · AMERICANO':'PEMENANG · AMERICANO', 'PLAYERS':'PEMAIN', 'G':'Mn', 'W-T-L':'M-S-K', 'Diff':'Sel',
    'Competitive · Padel · Jakarta':'Kompetitif · Padel · Jakarta', 'Details':'Detail', 'Discussion':'Diskusi',
    // Input score
    'Save':'Simpan', 'Match Photos':'Foto Pertandingan', 'Score ·':'Skor ·',
    // More rounds
    'Add More Rounds?':'Tambah Ronde?', 'Add a new round with the same number of matches as the previous one.':'Ronde baru ditambahkan dengan jumlah pertandingan yang sama seperti ronde sebelumnya.',
    'Back':'Kembali', 'Confirm':'Konfirmasi',
    // Ranking criteria
    'Total Points':'Jumlah Poin', 'Number of Wins':'Jumlah Kemenangan', 'Point Difference':'Selisih Poin', 'Set Difference':'Selisih Set',
    'Points earned during the match.':'Total poin selama pertandingan.', 'Games won.':'Pertandingan yang dimenangkan.',
    'Points scored minus conceded.':'Poin dicetak dikurangi kemasukan.', 'Sets won minus lost.':'Set menang dikurangi set kalah.',
    'Direct result between the two.':'Hasil pertemuan langsung keduanya.', 'Points from win / draw / loss.':'Poin dari hasil menang / seri / kalah.',
    'Win Points':'Poin Menang', 'Draw Points':'Poin Seri', 'Loss Points':'Poin Kalah',
    'Hold &amp; drag to change order.':'Tahan &amp; geser untuk mengubah urutan.',
    // Share and PDF
    'Share Activity':'Bagikan Aktivitas', 'Share Standings':'Bagikan Klasemen', 'or':'atau', 'Copy Link':'Salin Link',
    'Download Standings (PDF)':'Unduh Klasemen (PDF)', 'Downloading…':'Mengunduh…', 'Downloaded':'Terunduh',
    'Standings_FunPadel.pdf':'Klasemen_FunPadel.pdf', 'Saved to Downloads':'Tersimpan di Unduhan'
  },
  rules: [
    [/^ROUND (\d+)$/, 'RONDE $1'],
    [/^Round (\d+) · Court (\w+)$/, 'Ronde $1 · Lapangan $2'],
    [/^Court (\w+)$/, 'Lapangan $1']
  ]
};
