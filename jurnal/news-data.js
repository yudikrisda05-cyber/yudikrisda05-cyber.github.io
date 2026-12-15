/* Jurnal NEWS SND M1 — digawe saka ~/workspace/jurnal-metode/jurnal-news-snd.json
   DARA njaga ledger, LARAS zona, SEKAR audit. R mung nek entry terpicu. */
window.JOURNAL_NEWS_SND = {
  "updated": "15 Des 2026 22:43 JST",
  "stats": {
    "keputusan": 1,
    "terpicu": 0,
    "berhasil": 1,
    "gagal": 0,
    "ora_terpicu": 1,
    "asil_ora_terpicu": 0,
    "terbuka": 0,
    "terpicu_tertutup": 0,
    "wr_persen": null,
    "total_r": 0
  },
  "entries": [
    {
      "id": "NEWS-SND-20261215-2230-PPI-AS",
      "tanggal_jam_event_jst": "2026-12-15T22:30:00+09:00",
      "event": "PPI AS",
      "sisi": "SELL",
      "zona": {
        "jenis": "Supply",
        "lo": 3709.6,
        "hi": 3711.6
      },
      "entry": {
        "lo": 3710.0,
        "hi": 3711.0,
        "teks": "3710–3711"
      },
      "sl": 3713.2,
      "tp1": 3705.2,
      "tp2": 3702.0,
      "invalidasi": "M1 close > 3711.6",
      "terpicu": false,
      "asil": "BERHASIL",
      "r": null,
      "cathetan": "Skenario dikirim 22:26 JST. Verifikasi candle M1 MT5: high paling dhuwur sawise skenario 3709.85 jam 22:29 JST — zona Supply kesenggol tipis, nanging entry 3710 ORA kena. Candle news 22:30 JST low 3697.73, dadi TP1 3705.2 lan TP2 3702.0 kena, SL 3713.2 ora kena. Asil BERHASIL manut PAKPOH (arah/TP potensial kena), nanging entry ora terpicu dadi R ora dibukukake (null), ora diitung ndek WR/total R.",
      "sekar_audit": "— (entri pisanan, sadurunge jurnal NEWS SND digawe; durung diaudit SEKAR)",
      "evaluasi": {
        "sumber": "candle M1 XAUUSD MT5 (verifikasi parent)",
        "skenario_dikirim_jst": "2026-12-15T22:26:00+09:00",
        "high_sawise_skenario": 3709.85,
        "high_jam_jst": "2026-12-15T22:29:00+09:00",
        "candle_news_low": 3697.73,
        "candle_news_jam_jst": "2026-12-15T22:30:00+09:00",
        "tp1_kena": true,
        "tp2_kena": true,
        "sl_kena": false,
        "entry_kena": false
      }
    }
  ]
};
