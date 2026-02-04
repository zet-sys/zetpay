// settings.js

module.exports = {
  Bot: {
    token: "8501838942:AAEEeBFsPmzDzsyGvc2jft-4gr4-XWovETc",
    name: "Zetzy Auto Order Bot",
  },

  Owner: {
    ids: [8483832365],        // ID Telegram owner (bisa array beberapa ID)
    username: "@Zetzygg",   // username owner (buat ditampilkan ke user)
  },

  Atlantic: {
    ApiKey: "Ye8bIZ68ie3IJC7ffQEf1tsZZkqbhVQvSfmd8h6pKYFaDbdEb52V5tzuMCa35jspfKX10EmJ9eTik34p6hGfASbJ86YnoD2rLsSy", // api_key dari atlantich2h.com
    wd_balance: {
    bank_code: "DANA", // atau bank lain: BCA, BRI, BNI, etc
    destination_number: "0895321308269", // nomor rekening/tujuan
    destination_name: "Iwan Sugiharto" // nama pemilik rekening
  }
  },

  Panel: {
    domain: "https://panel.domainkamu.com", // tanpa slash di belakang
    appKey: "ISI_PTERO_APPLICATION_API_KEY",
    clientKey: "ISI_PTERO_CLIENT_API_KEY",
    nestId: 5,
    eggId: 15,
    location: 1,
  },

  Links: {
    ResellerPanel: "https://t.me/resellerpanelzetzy",
    Pt: "https://t.me/allpartnerzetzy", // Udah Di Ubah Jadi Userbot
  },

  Notification: {
  channel_username: "@AboutZetzy", // Ganti dengan username channel Anda (contoh: "@mybotnotifications")
  enabled: true
  },

  AriePulsa: {
  apiKey: "JwMwiTsCKB0E6blbK7ODCzocXrQzq1X4",
  apiUrl: "https://ariepulsa.com/api/produk-otp"
  },

};

