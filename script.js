const daftarDokter = [
  "dr. RIMA ZAKIYAH, Sp. Rad", "dr. UMI SATIYAH, Sp. An", "dr. NIKMATUS SHOLIHAH, Sp. PK",
  "drg. Hj. MUSYRIFAH. M. KES.,CHCEE.,CHMEE", "dr. FIFIN PRADINA DUHITATRISSARI, Sp. THT-KL",
  "dr. H. TRI WAHYU SARWIYATA, M. KES", "dr. H. MUH. HENALSYAH, M. KES", "dr. WAHYUDI KUNCORO, MMRS",
  "dr. KARTIKA VIETA RINI", "dr. RETNO PUDJIASTUTI, Sp. OG", "dr. DIMAS RAMA HERMAWAN, Sp. B",
  "dr. ATIKA HERAWATI", "dr. RATIH OKTAVIANA", "dr. GALIH RADITIYO PRABOWO", "dr. KHODIJATUR ROHIMAH",
  "dr. MARINDRA FIRMANSYAH, M. Med. Ed", "dr. LIA DIA FARIDA", "dr. LILLAH SAVINA", "dr. DEWI FITRI INDRIYANI",
  "dr. FIFIT TRIDELLYA", "dr. ALIF RAMADHAN", "dr. ROSYIDATUN NISA, MPH", "dr. MILLAH SHOFIAH",
  "drg. DELVI FITRIANI, M. Kes", "drg. DIYAH SUKARYANINGRUM", "drg. FAJARIA HIDAYATI AGUSTINA",
  "drg. PIPIEN ANGGRAINI", "drg. RANIA ATTAMIMI", "drg. ARTHIE KUSUMORINI", "drg. AJENG RIZKI DWIHANTARI",
  "drg. GUSTI AYU MEGA AUGUSTIKA", "drg. AMIRA PUTERI ARIANI", "drg. ENDAH DAMARYANTI, Sp. Ort",
  "drg. IRWAN BAGA, Sp. BM", "drg. TITO SULAKSO, Sp. BMM", "drg. FIRMAN FATH RACHMADHAN, M.Si., Sp. BMM",
  "drg. YULIANA RATNA KUMALA, Sp. KG", "drg. AHMAD AFIF DZULFIQAR, Sp. KG", "drg. KARTIKA ANDARI WULAN, Sp. Pros",
  "drg. AMALIYAH NUR IRIANTI, M. DSc, Sp. KGA", "drg. NORA KHARISMA RISSANDHIKA, Sp. KGA",
  "dr. MUHAMMAD S. NIAM, M. Kes, Sp. B, KBD, FINACS", "dr. RIZKI MEIZKRI, Sp. BS, M. Ked. Klin",
  "dr. HUMAIRA RAHMA, Sp. OG", "dr. Hj. R. Ay. SITI LINTANG KAWURJAN P., Sp. A (K)",
  "dr. YENI AMALIA, Sp. A, M. Biomed", "dr. TOMMY NUGROHO WIRAWAN, Sp. A", "dr. SRI FAUZIYAH, Sp. A, BIOMED",
  "dr. TULUS SAMPURNO, Sp. A", "dr. H. GATOET ISMANOE, Sp. PD (K), KPTI, FINASIM",
  "dr. HRM. HARDADI AIRLANGGA, Sp. PD", "dr. DIDI CANDRADIKUSUMA, Sp. PD (K), KPTI",
  "dr. ZORAIDA DWI WAHYUNI, Sp. PD", "dr. ABDURACHMAN OMAR BAABDULLAH, Sp. PD", "dr. EMERALD MUHAMMAD, Sp.An-Ti",
  "dr. IIN NOOR CHOZIN, Sp. P (K)", "dr. SILVY AMALIA FALYANI, M.Biomed., Sp. P",
  "dr. AHMAD THOHIR, Sp. M", "dr. CHOLID TRI TJAHYONO, Sp. JP (K), M. Kes, FIHA (K)",
  "dr. ATHAYA FEBRIANTYO PURNOMO, MSc, Sp. U", "dr. SASI PURWATI, Sp. KK", "dr. UNUNDYA TRIJAYANTI, Sp. KK",
  "dr. DHANTI ERMA WIDIASI, Sp. Rad", "dr. LIANA KARLINASARI, Sp. Rad, Subsp. O.B.K",
  "dr. DIAN SUPRODJO, Sp. T.H.T.B.K.L", "dr. SHINTA KUSUMAWATI, Sp. S", "dr. FATHIA ANNIS PRAMESTI, Sp. S",
  "dr. ANICA HADI, Sp. S", "dr. ARIE ZAINUL FATONI, Sp. An. KIC", "dr. MOKHAMAD DZULFIKAR ZAKI, Sp. An-TI, Med. Klin",
  "dr. ADAM IRSYADDRA, Sp. OT", "dr. ARIS ROSYIDAH, Sp. PA, M. Biomed", "dr. CITRA DESTYA RAMHA PUTRI, Sp. MK",
  "dr. YUDI SISWANTO, MSc. M. Ked. Klin, Sp. BP. RE", "dr. FEBRIA RIKE ERLIANA, Sp. K. J", "dr. RANGGA PRAGASTA SS, Sp. AND"
];

const WEB_APP_URL = "https://script.google.com/macros/s/AKfycbym7KE2HYUOU2yhQ7O4TD5pu5fZixAJNv78vTc_DkBqCb92dcjpR1iTHkAG7YXsVa1R/exec";

let ruanganAktif = "Tulip";
let modeTampilan = "form";
let statistikRuanganTarget = "Tulip";
let tampilkanStatistikDiRiwayat = false;
let dataSupervisi = [];
let namaPerawatAktif = "";
let konteksStatistikTerakhir = {
  dataWindow12: [],
  dataTanggalHari: [],
  listPasienKrs: [],
  dokterPasienMap: new Map()
};

function escapeHtml(teks) {
  return String(teks ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function setRequiredGroup(name, isRequired) {
  document.querySelectorAll(`input[name="${name}"]`).forEach(el => {
    el.required = Boolean(isRequired);
  });
}

function tampilkanToast(pesan, isError = false) {
  const container = document.getElementById("toastContainer");
  if (!container) {
    alert(pesan);
    return;
  }
  const el = document.createElement("div");
  el.className = isError ? "toast-item toast-error" : "toast-item";
  el.textContent = pesan;
  container.appendChild(el);
  setTimeout(() => {
    el.style.opacity = "0";
    el.style.transition = "opacity 0.25s";
    setTimeout(() => el.remove(), 260);
  }, 3400);
}

function rapikanNoRm(nilai) {
  return String(nilai || "")
    .trim()
    .replace(/\s+/g, "")
    .replace(/[^a-zA-Z0-9.\-]/g, "")
    .toUpperCase();
}

function rapikanUmur(nilai) {
  const bersih = String(nilai || "").trim().replace(/\s+/g, " ");
  if (!bersih) return "";
  if (/^\d+$/.test(bersih)) {
    return `${bersih} th`;
  }
  return bersih
    .replace(/\b(thn|tahun)\b/gi, "th")
    .replace(/\b(bln|bulan)\b/gi, "bl")
    .replace(/\b(hr|hari)\b/gi, "hr");
}

function tanggalKeMenit(isoDateStr, jamStr = "00", menitStr = "00") {
  if (!isoDateStr || !/^\d{4}-\d{2}-\d{2}$/.test(isoDateStr)) return null;
  const [y, m, d] = isoDateStr.split("-").map(Number);
  const j = jamStr !== "" ? Number(jamStr) : 0;
  const mn = menitStr !== "" ? Number(menitStr) : 0;
  return new Date(y, m - 1, d, j, mn, 0, 0).getTime();
}

function validasiTanggalWaktuForm({ tglSup, isBaru, tglMrs, jamMrs, menitMrs, statusKrs, tglPulang, jamPulang, menitPulang }) {
  const hariIniIso = new Date().toISOString().split("T")[0];
  const msHariIni = tanggalKeMenit(hariIniIso, "23", "59");
  const msSupAkhir = tanggalKeMenit(tglSup, "23", "59");

  if (!tglSup || msSupAkhir === null) {
    alert("Tanggal supervisi wajib diisi.");
    return false;
  }
  if (msSupAkhir > msHariIni) {
    alert("Tanggal supervisi tidak boleh melebihi hari ini.");
    return false;
  }

  let msMrs = null;
  if (isBaru) {
    msMrs = tanggalKeMenit(tglMrs, jamMrs, menitMrs);
    if (msMrs === null) {
      alert("Tanggal dan jam MRS wajib diisi untuk pasien baru.");
      return false;
    }
    if (msMrs > msHariIni) {
      alert("Tanggal/jam MRS tidak boleh melebihi waktu saat ini.");
      return false;
    }
    if (msMrs > msSupAkhir) {
      alert("Tanggal/jam MRS tidak boleh melebihi tanggal supervisi.");
      return false;
    }
  }

  if (statusKrs === "Sudah Pulang") {
    const msPulang = tanggalKeMenit(tglPulang, jamPulang, menitPulang);
    if (msPulang === null) {
      alert("Tanggal dan jam pulang wajib diisi untuk status Sudah Pulang.");
      return false;
    }
    if (msPulang > msHariIni) {
      alert("Tanggal/jam pulang tidak boleh melebihi waktu saat ini.");
      return false;
    }
    if (msPulang > msSupAkhir) {
      alert("Tanggal/jam pulang tidak boleh melebihi tanggal supervisi.");
      return false;
    }
    if (msMrs !== null && msPulang < msMrs) {
      alert("Waktu pulang tidak boleh lebih awal dari waktu MRS.");
      return false;
    }
  }

  return true;
}

function cekDuplikatPasienDanKamar({ noRm, kamar, ruangan, tglSupervisiFormatted, editIdx }) {
  const rmTarget = rapikanNoRm(noRm);
  const kamarTarget = String(kamar || "").trim().toLowerCase();
  const ruangTarget = normalisasiRuanganSheet(ruangan);
  const tglTarget = String(tglSupervisiFormatted || "").trim();

  for (let i = 0; i < dataSupervisi.length; i++) {
    if (editIdx >= 0 && i === editIdx) continue;

    const item = dataSupervisi[i];
    const ruangItem = normalisasiRuanganSheet(item.ruangan);
    const tglItem = normalisasiTanggalSheet(item.tglSupervisi);

    if (ruangItem !== ruangTarget || tglItem !== tglTarget) continue;

    const rmItem = rapikanNoRm(item.noRm);
    if (rmTarget && rmItem && rmItem === rmTarget) {
      return {
        ok: false,
        pesan: `Pasien dengan No. RM ${rmTarget} sudah tercatat di Ruang ${ruangTarget} pada tanggal ${tglTarget}. Gunakan tombol Edit jika ingin memperbarui datanya.`
      };
    }

    const kamarItem = String(item.kamar || "").trim().toLowerCase();
    if (kamarTarget && kamarItem && kamarItem === kamarTarget && isBelumKrs(item.krs)) {
      return {
        ok: false,
        pesan: `Kamar ${item.kamar} di Ruang ${ruangTarget} pada tanggal ${tglTarget} sudah terisi pasien aktif (${item.namaPasien || "-"} | No. RM: ${item.noRm || "-"}) yang belum KRS.`
      };
    }
  }

  return { ok: true };
}

function formatBadgeChecklist(nilai) {
  const bersih = normalisasiChecklistItem(nilai);
  if (bersih === "-") return `<span style="color:#94a3b8;">-</span>`;
  return `<span class="check-ok">${escapeHtml(bersih)}</span>`;
}

function formatBadgeKetergantungan(val) {
  const teks = String(val || "Minimal").trim();
  if (teks === "Total") return `<span class="badge badge-tot">Total</span>`;
  if (teks === "Parsial") return `<span class="badge badge-par">Parsial</span>`;
  return `<span class="badge badge-min">Minimal</span>`;
}

function formatBadgeKrs(val) {
  const teks = String(val || "Belum").trim();
  if (teks.startsWith("Sudah Pulang")) {
    return `<span class="badge badge-krs-pulang">${escapeHtml(teks)}</span>`;
  }
  if (teks.startsWith("Rencana KRS")) {
    return `<span class="badge badge-krs-rencana">${escapeHtml(teks)}</span>`;
  }
  return `<span class="badge badge-krs-belum">${escapeHtml(teks)}</span>`;
}

function kirimKeServer(payloadObj) {
  return fetch(WEB_APP_URL, {
    method: "POST",
    headers: { "Content-Type": "text/plain;charset=utf-8" },
    body: JSON.stringify(payloadObj)
  }).then(response => {
    if (!response.ok) {
      throw new Error(`HTTP ${response.status}`);
    }
    return response.json();
  });
}

function switchAuthMode(mode) {
  document.getElementById('loginForm').style.display = mode === 'login' ? 'block' : 'none';
  document.getElementById('daftarForm').style.display = mode === 'daftar' ? 'block' : 'none';
  document.getElementById('gantiPasswordForm').style.display = mode === 'ganti' ? 'block' : 'none';

  document.getElementById('tabLoginBtn').style.backgroundColor = mode === 'login' ? '#0d9488' : '#64748b';
  document.getElementById('tabDaftarBtn').style.backgroundColor = mode === 'daftar' ? '#0d9488' : '#64748b';
  document.getElementById('tabGantiBtn').style.backgroundColor = mode === 'ganti' ? '#0d9488' : '#64748b';
}

function ekstrakDalamKurung(teks) {
  if (!teks || teks === "-") return "";
  const match = teks.match(/\(([^)]+)\)/);
  return match ? match[1].trim() : "";
}

function ekstrakDetailTransfusi(teksTransfusi) {
  const dalamKurung = ekstrakDalamKurung(teksTransfusi);
  if (!dalamKurung) {
    return { jenis: "", sebelum: "", sesudah: "" };
  }
  const bagian = dalamKurung.split("|").map(s => s.trim());
  let jenis = "";
  let sebelum = "";
  let sesudah = "";

  bagian.forEach(b => {
    if (/^jenis\s*:/i.test(b)) {
      jenis = b.replace(/^jenis\s*:/i, "").trim();
    } else if (/^sebelum\s*:/i.test(b)) {
      sebelum = b.replace(/^sebelum\s*:/i, "").trim();
    } else if (/^sesudah\s*:/i.test(b)) {
      sesudah = b.replace(/^sesudah\s*:/i, "").trim();
    }
  });

  if (!jenis && !sebelum && !sesudah && bagian.length > 0) {
    jenis = bagian[0] || "";
    sebelum = bagian[1] || "";
    sesudah = bagian[2] || "";
  }

  return {
    jenis: jenis === "-" ? "" : jenis,
    sebelum: sebelum === "-" ? "" : sebelum,
    sesudah: sesudah === "-" ? "" : sesudah
  };
}

function uraiDaftarDokterRawatBersama(rawatBersamaData) {
  const teks = Array.isArray(rawatBersamaData)
    ? rawatBersamaData.join('; ')
    : String(rawatBersamaData || '').trim();

  if (!teks || teks === '-') return [];

  let sisaTeks = teks;
  const hasilDokter = [];

  const dokterUrut = [...daftarDokter].sort((a, b) => b.length - a.length);

  dokterUrut.forEach(namaDokter => {
    const pola = new RegExp(
      `(^|,\\s*)${namaDokter.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}(?=,\\s*|$)`,
      'gi'
    );
    if (pola.test(sisaTeks)) {
      hasilDokter.push(namaDokter);
      sisaTeks = sisaTeks.replace(pola, (match, awalan) => (awalan && awalan.startsWith(',') ? '' : ''));
    }
  });

  const sisaBersih = sisaTeks
    .replace(/^,\s*|\s*,\s*$/g, '')
    .replace(/,\s*,/g, ',')
    .trim();

  if (sisaBersih) {
    if (sisaBersih.includes(';')) {
      sisaBersih.split(';').forEach(bagian => {
        const nama = bagian.trim();
        if (nama) hasilDokter.push(nama);
      });
    } else {
      hasilDokter.push(sisaBersih);
    }
  }

  return hasilDokter;
}

function normalisasiChecklistItem(item) {
  if (!item) return "-";
  const t = String(item).trim();
  if (!t || t === "-") return "-";
  return t;
}

function isTercentang(val) {
  if (!val) return false;
  const s = String(val).trim();
  return s === "✓" || s.startsWith("✓");
}

function normalisasiTanggalSheet(nilaiTgl) {
  if (!nilaiTgl) return "";
  const str = String(nilaiTgl).trim();
  if (!str || str === "-") return "";

  if (/^\d{2}\/\d{2}\/\d{4}$/.test(str)) {
    return str;
  }

  if (str.includes("T")) {
    const dObj = new Date(str);
    if (!isNaN(dObj.getTime())) {
      const dd = String(dObj.getDate()).padStart(2, "0");
      const mm = String(dObj.getMonth() + 1).padStart(2, "0");
      const yyyy = dObj.getFullYear();
      return `${dd}/${mm}/${yyyy}`;
    }
  }

  if (/^\d{4}-\d{2}-\d{2}/.test(str)) {
    return formatTanggalDDMMYYYY(str.slice(0, 10));
  }

  const parts = str.split("/");
  if (parts.length === 3) {
    return `${parts[0].padStart(2, "0")}/${parts[1].padStart(2, "0")}/${parts[2]}`;
  }

  return str;
}

function normalisasiRuanganSheet(nilaiRuang) {
  const str = String(nilaiRuang || "").trim();
  if (!str) return "Tulip";
  if (/teratai/i.test(str)) return "Teratai";
  if (/tulip/i.test(str)) return "Tulip";
  return str;
}

function normalisasiRecordSupervisi(raw) {
  const tglSupRaw = raw.tglSupervisi || raw.tgl_supervisi || raw["Tgl Supervisi"] || raw.tglRaw || "";
  const tglFormatted = normalisasiTanggalSheet(tglSupRaw);
  const tglIso = parseTanggalKeISO(tglFormatted) || (raw.tglRaw && /^\d{4}-\d{2}-\d{2}/.test(String(raw.tglRaw)) ? String(raw.tglRaw).slice(0, 10) : "");

  return {
    ...raw,
    idData: String(raw.idData || raw.id_data || raw["ID Data"] || "").trim(),
    ruangan: normalisasiRuanganSheet(raw.ruangan || raw.Ruangan),
    tglRaw: tglIso,
    tglSupervisi: tglFormatted,
    noRm: rapikanNoRm(raw.noRm || raw.no_rm || raw["No. RM"] || ""),
    namaPasien: String(raw.namaPasien || raw.nama_pasien || raw["Nama Pasien"] || "").trim(),
    umur: String(raw.umur || raw.Umur || "").trim(),
    diagnosa: String(raw.diagnosa || raw.Diagnosa || "").trim(),
    penjamin: String(raw.penjamin || raw.Penjamin || "BPJS").trim(),
    kamar: String(raw.kamar || raw.Kamar || raw.ruang || "").trim(),
    dpjpUtama: String(raw.dpjpUtama || raw.dpjp_utama || raw["DPJP Utama"] || "").trim(),
    rawatBersama: raw.rawatBersama || raw.rawat_bersama || raw["Rawat Bersama"] || "-",
    mrs: String(raw.mrs || raw.MRS || raw["Status Pasien / MRS"] || "Pasien Lama").trim(),
    krs: String(raw.krs || raw.KRS || raw["Status KRS"] || "Belum").trim(),
    ketergantungan: String(raw.ketergantungan || raw.Ketergantungan || "Minimal").trim(),
    terpasangInfus: String(raw.terpasangInfus || raw.terpasang_infus || raw["Terpasang Infus"] || "-").trim(),
    antibiotik: String(raw.antibiotik || raw.Antibiotik || "-").trim(),
    c_jatuh_awal: normalisasiChecklistItem(raw.c_jatuh_awal || raw["Jatuh: Asesmen awal"]),
    c_jatuh_ulang: normalisasiChecklistItem(raw.c_jatuh_ulang || raw["Jatuh: Asesmen ulang"]),
    c_jatuh_kie: normalisasiChecklistItem(raw.c_jatuh_kie || raw["Jatuh: KIE"]),
    c_jatuh_tidak_resiko: normalisasiChecklistItem(raw.c_jatuh_tidak_resiko || raw["Jatuh: Tidak Resiko"]),
    c_jatuh_gelang: normalisasiChecklistItem(raw.c_jatuh_gelang || raw["Jatuh: Gelang kuning"]),
    c_nyeri_awal: normalisasiChecklistItem(raw.c_nyeri_awal || raw["Nyeri: Asesmen awal"]),
    c_nyeri_ulang: normalisasiChecklistItem(raw.c_nyeri_ulang || raw["Nyeri: Asesmen ulang"]),
    c_nyeri_kie: normalisasiChecklistItem(raw.c_nyeri_kie || raw["Nyeri: KIE"]),
    c_id_injeksi: normalisasiChecklistItem(raw.c_id_injeksi || raw["Id: Injeksi"]),
    c_id_nutrisi: normalisasiChecklistItem(raw.c_id_nutrisi || raw["Id: Nutrisi Parenteral"]),
    c_id_transfusi: normalisasiChecklistItem(raw.c_id_transfusi || raw["Id: Transfusi"]),
    c_id_sampling: normalisasiChecklistItem(raw.c_id_sampling || raw["Id: Sampling"]),
    c_id_diagnostik: normalisasiChecklistItem(raw.c_id_diagnostik || raw["Id: Tindakan Diagnostik"]),
    c_askep_pengkajian: normalisasiChecklistItem(raw.c_askep_pengkajian || raw["Askep: Pengkajian"]),
    c_askep_diagnosa: normalisasiChecklistItem(raw.c_askep_diagnosa || raw["Askep: Diagnosa"]),
    c_askep_intervensi: normalisasiChecklistItem(raw.c_askep_intervensi || raw["Askep: Intervensi"]),
    c_askep_implementasi: normalisasiChecklistItem(raw.c_askep_implementasi || raw["Askep: Implementasi"]),
    c_askep_evaluasi: normalisasiChecklistItem(raw.c_askep_evaluasi || raw["Askep: Evaluasi"]),
    c_discharge: normalisasiChecklistItem(raw.c_discharge || raw["Discharge Planning"]),
    c_dc: normalisasiChecklistItem(raw.c_dc || raw["DC"]),
    c_ekg: normalisasiChecklistItem(raw.c_ekg || raw["EKG"]),
    c_cemas: normalisasiChecklistItem(raw.c_cemas || raw["Cemas dan Pengetahuan"]),
    c_operasi: normalisasiChecklistItem(raw.c_operasi || raw.operasi || raw["Operasi"]),
    c_pathway: normalisasiChecklistItem(raw.c_pathway || raw["Clinical Pathway"]),
    c_ews: normalisasiChecklistItem(raw.c_ews || raw["EWS"]),
    c_isk: normalisasiChecklistItem(raw.c_isk || raw["ISK"]),
    c_plebitis: normalisasiChecklistItem(raw.c_plebitis || raw["Plebitis"]),
    c_restrain: normalisasiChecklistItem(raw.c_restrain || raw["Restrain"]),
    c_tirah_baring: normalisasiChecklistItem(raw.c_tirah_baring || raw["Tirah baring"]),
    c_kprs: normalisasiChecklistItem(raw.c_kprs || raw["KPRS"]),
    keterangan: String(raw.keterangan || raw.Keterangan || "-").trim(),
    namaPerawat: String(raw.namaPerawat || raw.nama_perawat || raw["Petugas Input"] || "-").trim()
  };
}

function muatDataAwal() {
  if (!namaPerawatAktif) return Promise.resolve();
  const urlDenganCacheBuster = `${WEB_APP_URL}?semua=1&t=${Date.now()}`;
  return fetch(urlDenganCacheBuster)
    .then(res => {
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      return res.json();
    })
    .then(data => {
      if (data && data.status === "error") {
        console.error("Server error saat memuat data:", data.message);
        tampilkanToast(data.message || "Gagal memuat data dari server.", true);
        return;
      }
      const listMentah = Array.isArray(data)
        ? data
        : (data && Array.isArray(data.supervisi) ? data.supervisi : null);

      if (listMentah) {
        dataSupervisi = listMentah
          .map(normalisasiRecordSupervisi)
          .filter(item => item.namaPasien !== "" || item.noRm !== "");
        perbaruiSaranNoRmBelumKrs();
        updatePilihanKamar();
        TampilkanTabelRekap();
        if (modeTampilan === "riwayat" && tampilkanStatistikDiRiwayat) {
          hitungStatistikRuangan(statistikRuanganTarget);
        }
      }
    })
    .catch(err => {
      console.error("Gagal memuat data dari Google Sheets:", err);
      tampilkanToast("Gagal memuat data dari Google Sheets.", true);
    });
}

function isBelumKrs(statusKrs) {
  if (!statusKrs) return true;
  const s = String(statusKrs).toLowerCase();
  return !s.includes("sudah pulang");
}

function perbaruiSaranNoRmBelumKrs() {
  const datalistRm = document.getElementById('datalistNoRm');
  if (!datalistRm) return;

  const petaBelumKrs = new Map();
  dataSupervisi.forEach(item => {
    const rm = String(item.noRm || "").trim();
    if (!rm) return;
    if (isBelumKrs(item.krs)) {
      petaBelumKrs.set(rm.toLowerCase(), item);
    } else {
      petaBelumKrs.delete(rm.toLowerCase());
    }
  });

  datalistRm.innerHTML = "";
  petaBelumKrs.forEach(item => {
    const opt = document.createElement('option');
    opt.value = item.noRm;
    opt.label = `${item.namaPasien} (${item.kamar || item.ruangan} - ${item.krs})`;
    datalistRm.appendChild(opt);
  });
}

function isiOtomatisDariNoRm(noRmInput) {
  if (document.getElementById('editIndex').value !== "") return;

  const rmBersih = rapikanNoRm(noRmInput).toLowerCase();
  if (!rmBersih) return;

  let kandidat = null;
  for (let i = dataSupervisi.length - 1; i >= 0; i--) {
    const item = dataSupervisi[i];
    if (rapikanNoRm(item.noRm).toLowerCase() === rmBersih) {
      if (!isBelumKrs(item.krs)) {
        return;
      }
      kandidat = item;
      break;
    }
  }

  if (!kandidat) return;

  if (kandidat.ruangan && kandidat.ruangan !== ruanganAktif && modeTampilan === "form") {
    ruanganAktif = kandidat.ruangan;
    perbaruiWarnaHeader(ruanganAktif);
    document.getElementById("headerTitle").textContent = `Ruang ${ruanganAktif}`;
    document.getElementById("labelRuanganAktif").textContent = `Ruang ${ruanganAktif}`;
    document.getElementById("titleTabelRekap").textContent = `Rekap Hasil Supervisi - Ruang ${ruanganAktif}`;
    updatePilihanKamar();
  }

  document.getElementById('namaPasien').value = kandidat.namaPasien || '';
  document.getElementById('umur').value = kandidat.umur || '';
  document.getElementById('diagnosa').value = kandidat.diagnosa || '';
  if (kandidat.penjamin) {
    document.getElementById('penjamin').value = kandidat.penjamin;
  }
  if (kandidat.kamar) {
    document.getElementById('ruang').value = kandidat.kamar;
  }
  document.getElementById('dpjp').value = kandidat.dpjpUtama || '';
  document.getElementById('keterangan').value = (kandidat.keterangan && kandidat.keterangan !== '-') ? kandidat.keterangan : '';

  document.getElementById('checkPasienBaru').checked = false;
  toggleMrsInput();

  document.getElementById('krs').value = 'Belum';
  toggleKrsInput();

  if (kandidat.ketergantungan) {
    document.querySelectorAll('input[name="ketergantungan"]').forEach(r => {
      r.checked = (r.value === kandidat.ketergantungan);
    });
  }

  const listDokter = uraiDaftarDokterRawatBersama(kandidat.rawatBersama);
  if (listDokter.length > 0) {
    document.getElementById('checkRawatBersama').checked = true;
    document.getElementById('rawatBersamaBox').style.display = 'block';
    const container = document.getElementById('listDokterTambahan');
    container.innerHTML = '';
    listDokter.forEach(namaDr => {
      tambahDokterTambahan();
      const inputs = container.querySelectorAll('.doctor-tambahan-input');
      inputs[inputs.length - 1].value = namaDr;
    });
  } else {
    document.getElementById('checkRawatBersama').checked = false;
    toggleRawatBersama();
  }

  const infusTeks = kandidat.terpasangInfus || '-';
  if (infusTeks && infusTeks !== '-') {
    document.getElementById('checkTerpasangInfus').checked = true;
    toggleInfusInput();
    document.getElementById('namaCairanInfus').value = ekstrakDalamKurung(infusTeks);
  } else {
    document.getElementById('checkTerpasangInfus').checked = false;
    toggleInfusInput();
  }

  const abTeks = kandidat.antibiotik || '-';
  if (abTeks && abTeks !== '-') {
    document.getElementById('checkAntibiotik').checked = true;
    toggleAntibiotikInput();
    document.getElementById('namaAntibiotik').value = ekstrakDalamKurung(abTeks);
  } else {
    document.getElementById('checkAntibiotik').checked = false;
    toggleAntibiotikInput();
  }

  const trfTeks = kandidat.c_id_transfusi || '-';
  if (isTercentang(trfTeks)) {
    setCheckboxByValue('identifikasi', 'Transfusi', true);
    toggleTransfusiInput();
    const detailTrf = ekstrakDetailTransfusi(trfTeks);
    document.getElementById('jenisTransfusi').value = detailTrf.jenis;
    document.getElementById('hasilSebelumTransfusi').value = detailTrf.sebelum;
    document.getElementById('hasilSesudahTransfusi').value = detailTrf.sesudah;
  } else {
    setCheckboxByValue('identifikasi', 'Transfusi', false);
    toggleTransfusiInput();
  }

  const dcTeks = kandidat.c_dc || '-';
  if (isTercentang(dcTeks)) {
    document.getElementById('checkDc').checked = true;
    toggleDcInput();
    document.getElementById('petugasDc').value = ekstrakDalamKurung(dcTeks);
  } else {
    document.getElementById('checkDc').checked = false;
    toggleDcInput();
  }

  const ekgTeks = kandidat.c_ekg || '-';
  if (isTercentang(ekgTeks)) {
    document.getElementById('checkEkg').checked = true;
    toggleEkgInput();
    document.getElementById('petugasEkg').value = ekstrakDalamKurung(ekgTeks);
  } else {
    document.getElementById('checkEkg').checked = false;
    toggleEkgInput();
  }

  const opTeks = kandidat.c_operasi || '-';
  if (isTercentang(opTeks)) {
    setCheckboxByValue('lainnya', 'Operasi', true);
    toggleOperasiInput();
    document.getElementById('tindakanOperasi').value = ekstrakDalamKurung(opTeks);
  } else {
    setCheckboxByValue('lainnya', 'Operasi', false);
    toggleOperasiInput();
  }

  const tbTeks = kandidat.c_tirah_baring || '-';
  if (isTercentang(tbTeks)) {
    setCheckboxByValue('lainnya', 'Tirah baring', true);
    toggleTirahBaringInput();
    const matchDekub = ekstrakDalamKurung(tbTeks).match(/Dekubitus\s*:\s*(.+)/i);
    if (matchDekub && matchDekub[1]) {
      setCheckboxByValue('dekubitusTirahBaring', matchDekub[1].trim(), true);
    }
  } else {
    setCheckboxByValue('lainnya', 'Tirah baring', false);
    toggleTirahBaringInput();
  }

  const isBaruSebelumnya = String(kandidat.mrs || '').startsWith('Baru');
  if (isBaruSebelumnya) {
    document.getElementById('checkDischargePlanning').checked = isTercentang(kandidat.c_discharge);
    setCheckboxByValue('jatuh', 'Asesmen awal', isTercentang(kandidat.c_jatuh_awal));
    setCheckboxByValue('nyeri', 'Asesmen awal', isTercentang(kandidat.c_nyeri_awal));
  } else {
    document.getElementById('checkDischargePlanning').checked = false;
    setCheckboxByValue('jatuh', 'Asesmen awal', false);
    setCheckboxByValue('nyeri', 'Asesmen awal', false);
  }

  setCheckboxByValue('jatuh', 'Asesmen ulang', isTercentang(kandidat.c_jatuh_ulang));
  setCheckboxByValue('jatuh', 'KIE', isTercentang(kandidat.c_jatuh_kie));
  setCheckboxByValue('jatuh', 'Tidak Resiko', isTercentang(kandidat.c_jatuh_tidak_resiko));

  if (isTercentang(kandidat.c_jatuh_gelang)) {
    setCheckboxByValue('jatuh', 'Gelang kuning', true);
    toggleGelangKuning();
    const tingkatRisiko = ekstrakDalamKurung(kandidat.c_jatuh_gelang);
    if (tingkatRisiko) {
      setCheckboxByValue('risikoJatuh', tingkatRisiko, true);
    }
  } else {
    setCheckboxByValue('jatuh', 'Gelang kuning', false);
    toggleGelangKuning();
  }

  setCheckboxByValue('nyeri', 'Asesmen ulang', isTercentang(kandidat.c_nyeri_ulang));
  setCheckboxByValue('nyeri', 'KIE', isTercentang(kandidat.c_nyeri_kie));

  setCheckboxByValue('identifikasi', 'Injeksi', isTercentang(kandidat.c_id_injeksi));
  setCheckboxByValue('identifikasi', 'Nutrisi Parenteral', isTercentang(kandidat.c_id_nutrisi));
  setCheckboxByValue('identifikasi', 'Sampling', isTercentang(kandidat.c_id_sampling));
  setCheckboxByValue('identifikasi', 'Tindakan Diagnostik', isTercentang(kandidat.c_id_diagnostik));

  setCheckboxByValue('askep', 'Pengkajian', isTercentang(kandidat.c_askep_pengkajian));
  setCheckboxByValue('askep', 'Diagnosa', isTercentang(kandidat.c_askep_diagnosa));
  setCheckboxByValue('askep', 'Intervensi', isTercentang(kandidat.c_askep_intervensi));
  setCheckboxByValue('askep', 'Implementasi', isTercentang(kandidat.c_askep_implementasi));
  setCheckboxByValue('askep', 'Evaluasi', isTercentang(kandidat.c_askep_evaluasi));

  setCheckboxByValue('lainnya', 'Cemas dan Pengetahuan', isTercentang(kandidat.c_cemas));
  setCheckboxByValue('lainnya', 'Clinical Pathway', isTercentang(kandidat.c_pathway));
  setCheckboxByValue('lainnya', 'EWS', isTercentang(kandidat.c_ews));
  setCheckboxByValue('lainnya', 'ISK', isTercentang(kandidat.c_isk));
  setCheckboxByValue('lainnya', 'Plebitis', isTercentang(kandidat.c_plebitis));
  setCheckboxByValue('lainnya', 'Restrain', isTercentang(kandidat.c_restrain));
  setCheckboxByValue('lainnya', 'KPRS', isTercentang(kandidat.c_kprs));

  tampilkanToast(`Data aktif No. RM ${kandidat.noRm} dimuat otomatis.`);
  TampilkanTabelRekap();
}

document.getElementById('loginForm').addEventListener('submit', function(e) {
  e.preventDefault();
  const idInput = document.getElementById('inputIdLogin').value.trim();
  const passwordInput = document.getElementById('inputPasswordLogin').value.trim();
  const btnSubmit = this.querySelector('button[type="submit"]');

  btnSubmit.disabled = true;
  btnSubmit.textContent = "Memeriksa...";

  kirimKeServer({
    aksi: "login",
    id: idInput,
    password: passwordInput
  }).then(res => {
    if (res && res.status === "success") {
      namaPerawatAktif = res.nama || idInput;
      document.getElementById('infoPetugas').textContent = `Petugas: ${namaPerawatAktif}`;
      document.getElementById('loginModal').style.display = 'none';
      this.reset();
      tampilkanToast(`Selamat datang, ${namaPerawatAktif}.`);
      muatDataAwal();
    } else {
      alert((res && res.message) || "ID atau Password salah. Jika belum punya akun, klik tab Buat Akun.");
    }
  }).catch(() => {
    alert("Gagal terhubung ke server. Periksa koneksi internet dan izin deployment Apps Script.");
  }).finally(() => {
    btnSubmit.disabled = false;
    btnSubmit.textContent = "Masuk Aplikasi";
  });
});

document.getElementById('daftarForm').addEventListener('submit', function(e) {
  e.preventDefault();
  const nama = document.getElementById('daftarNama').value.trim();
  const idBaru = document.getElementById('daftarId').value.trim();
  const password = document.getElementById('daftarPassword').value.trim();
  const btnSubmit = this.querySelector('button[type="submit"]');

  if (!nama || !idBaru || !password) return;

  btnSubmit.disabled = true;
  btnSubmit.textContent = "Menyimpan...";

  kirimKeServer({
    aksi: "daftar_akun",
    nama: nama,
    id: idBaru,
    password: password
  }).then(res => {
    if (res && res.status === "success") {
      alert(res.message || "Akun berhasil dibuat. Silakan masuk menggunakan ID dan Password Anda.");
      document.getElementById('daftarForm').reset();
      switchAuthMode('login');
    } else {
      alert((res && res.message) || "Gagal membuat akun.");
    }
  }).catch(() => {
    alert("Terjadi kendala jaringan saat membuat akun.");
  }).finally(() => {
    btnSubmit.disabled = false;
    btnSubmit.textContent = "Daftar Akun";
  });
});

document.getElementById('gantiPasswordForm').addEventListener('submit', function(e) {
  e.preventDefault();
  const idInput = document.getElementById('gantiId').value.trim();
  const passwordLama = document.getElementById('passwordLama').value.trim();
  const passwordBaru = document.getElementById('passwordBaru').value.trim();
  const btnSubmit = this.querySelector('button[type="submit"]');

  btnSubmit.disabled = true;
  btnSubmit.textContent = "Memperbarui...";

  kirimKeServer({
    aksi: "ganti_password",
    id: idInput,
    passwordLama: passwordLama,
    passwordBaru: passwordBaru
  }).then(res => {
    if (res && res.status === "success") {
      alert(res.message || "Password berhasil diperbarui.");
      document.getElementById('gantiPasswordForm').reset();
      switchAuthMode('login');
    } else {
      alert((res && res.message) || "ID atau password lama tidak cocok.");
    }
  }).catch(() => {
    alert("Terjadi kendala jaringan saat mengganti password.");
  }).finally(() => {
    btnSubmit.disabled = false;
    btnSubmit.textContent = "Simpan Password Baru";
  });
});

function logoutPerawat() {
  if (confirm("Keluar dari akun petugas?")) {
    namaPerawatAktif = "";
    dataSupervisi = [];
    document.querySelector('#tabelRekap tbody').innerHTML = '';
    document.getElementById('infoPetugas').textContent = "Petugas: -";
    document.getElementById('loginForm').reset();
    switchAuthMode('login');
    document.getElementById('loginModal').style.display = 'flex';
  }
}

function perbaruiWarnaHeader(namaRuang) {
  const headerEl = document.getElementById("topHeaderBar");
  if (!headerEl) return;
  headerEl.classList.remove("bar-tulip", "bar-teratai");
  if (namaRuang === "Teratai") {
    headerEl.classList.add("bar-teratai");
  } else {
    headerEl.classList.add("bar-tulip");
  }
}

function refreshHalamanRuangan() {
  const btnRefresh = document.querySelector(".refresh-btn");
  const tglAktif = document.getElementById('tglSupervisi').value || new Date().toISOString().split('T')[0];

  if (modeTampilan === "form") {
    resetSemuaInputForm(tglAktif);
    const secStat = document.getElementById("sectionStatistik");
    if (secStat) secStat.style.display = "none";
  }

  if (btnRefresh) {
    btnRefresh.disabled = true;
    btnRefresh.textContent = "↻ Memuat...";
  }

  muatDataAwal().then(() => {
    tampilkanToast("Data berhasil diperbarui.");
  }).finally(() => {
    if (btnRefresh) {
      btnRefresh.disabled = false;
      btnRefresh.innerHTML = "&#8635; Refresh";
    }
  });
}

function openNav() {
  document.getElementById("mySidebar").style.width = "260px";
}

function closeNav() {
  document.getElementById("mySidebar").style.width = "0";
}

function gantiRuangan(namaRuang) {
  ruanganAktif = namaRuang;
  modeTampilan = "form";
  tampilkanStatistikDiRiwayat = false;
  perbaruiWarnaHeader(namaRuang);

  const tglAktif = document.getElementById('tglSupervisi').value || new Date().toISOString().split('T')[0];
  resetSemuaInputForm(tglAktif);

  document.getElementById("headerTitle").textContent = `Ruang ${namaRuang}`;
  document.getElementById("labelRuanganAktif").textContent = `Ruang ${namaRuang}`;
  document.getElementById("titleTabelRekap").textContent = `Rekap Hasil Supervisi - Ruang ${namaRuang}`;

  document.getElementById("sectionForm").style.display = "block";
  document.getElementById("sectionStatistik").style.display = "none";
  document.getElementById("filterRiwayatBox").style.display = "none";
  tutupDetailStatistik();

  TampilkanTabelRekap();
  closeNav();
}

function bukaRiwayat() {
  modeTampilan = "riwayat";
  tampilkanStatistikDiRiwayat = false;
  perbaruiWarnaHeader(ruanganAktif);

  document.getElementById("headerTitle").textContent = "Statistik, Riwayat & Edit";
  document.getElementById("labelRuanganAktif").textContent = "Pilih Ruangan & Tanggal untuk Statistik, Riwayat, atau Edit Data";
  document.getElementById("titleTabelRekap").textContent = "Daftar Riwayat Data Supervisi";

  document.getElementById("sectionForm").style.display = "none";
  document.getElementById("sectionStatistik").style.display = "none";
  tutupDetailStatistik();

  const filterBox = document.getElementById("filterRiwayatBox");
  filterBox.style.display = "flex";

  const today = document.getElementById('tglSupervisi').value;
  document.getElementById('filterTanggal').value = today;
  document.getElementById('filterRuangan').value = "Semua";

  TampilkanTabelRekap();
  closeNav();
}

function resetFilterRiwayat() {
  document.getElementById('filterRuangan').value = "Semua";
  document.getElementById('filterTanggal').value = "";
  tutupDetailStatistik();

  if (tampilkanStatistikDiRiwayat) {
    perbaruiStatistikDariFilterRiwayat();
  }
  TampilkanTabelRekap();
}

function toggleStatistikDiRiwayat() {
  if (modeTampilan !== "riwayat") return;
  tampilkanStatistikDiRiwayat = !tampilkanStatistikDiRiwayat;
  const sectionStat = document.getElementById("sectionStatistik");

  if (tampilkanStatistikDiRiwayat) {
    sectionStat.style.display = "block";
    perbaruiStatistikDariFilterRiwayat();
  } else {
    sectionStat.style.display = "none";
    tutupDetailStatistik();
  }
}

function perbaruiStatistikDariFilterRiwayat() {
  if (modeTampilan !== "riwayat") return;
  const ruangDipilih = document.getElementById('filterRuangan') ? document.getElementById('filterRuangan').value : "Semua";
  statistikRuanganTarget = ruangDipilih;
  perbaruiWarnaHeader(ruangDipilih === "Teratai" ? "Teratai" : "Tulip");

  const labelRuang = ruangDipilih === "Semua" ? "Semua Ruangan" : `Ruang ${ruangDipilih}`;
  document.getElementById("titleStatistikRuang").textContent = `Statistik Supervisi - ${labelRuang}`;

  hitungStatistikRuangan(ruangDipilih);
}

function resetStatFilterTanggal() {
  if (modeTampilan === "riwayat" && document.getElementById('filterTanggal')) {
    document.getElementById('filterTanggal').value = "";
    TampilkanTabelRekap();
  }
  tutupDetailStatistik();
  hitungStatistikRuangan(statistikRuanganTarget);
}

function updatePilihanKamar() {
  const selectRuang = document.getElementById('ruang');
  if (!selectRuang) return;

  const nilaiSebelumnya = selectRuang.value;
  const editIdxRaw = document.getElementById('editIndex') ? document.getElementById('editIndex').value : "";
  const editIdx = editIdxRaw !== "" ? Number(editIdxRaw) : -1;

  const tglSupVal = document.getElementById('tglSupervisi') ? document.getElementById('tglSupervisi').value : "";
  const tglSupFormatted = tglSupVal ? formatTanggalDDMMYYYY(tglSupVal) : "";

  const petaKamarTerisi = new Map();
  dataSupervisi.forEach((item, idx) => {
    if (editIdx >= 0 && idx === editIdx) return;
    if (normalisasiRuanganSheet(item.ruangan) !== ruanganAktif) return;
    if (tglSupFormatted && normalisasiTanggalSheet(item.tglSupervisi) !== tglSupFormatted) return;
    if (!isBelumKrs(item.krs)) return;

    const k = String(item.kamar || "").trim();
    if (k) {
      petaKamarTerisi.set(k.toLowerCase(), item.namaPasien || "Pasien aktif");
    }
  });

  const daftarKamar = ruanganAktif === "Teratai"
    ? [
        "Teratai 1.1", "Teratai 1.2",
        "Teratai 2.1", "Teratai 2.2",
        "Teratai 3.1", "Teratai 3.2",
        "Teratai 4.1", "Teratai 4.2",
        "Teratai 5.1", "Teratai 5.2",
        "Teratai 6.1", "Teratai 6.2",
        "Teratai 7.1", "Teratai 7.2"
      ]
    : Array.from({ length: 13 }, (_, idx) => `${ruanganAktif} ${idx + 1}`);

  selectRuang.innerHTML = `<option value="">-- Pilih Kamar ${escapeHtml(ruanganAktif)} --</option>`;
  daftarKamar.forEach(kamar => {
    const infoTerisi = petaKamarTerisi.get(kamar.toLowerCase());
    const labelTampil = infoTerisi ? `${kamar} (Terisi: ${infoTerisi})` : kamar;
    const opt = document.createElement("option");
    opt.value = kamar;
    opt.textContent = labelTampil;
    selectRuang.appendChild(opt);
  });

  if (nilaiSebelumnya) {
    selectRuang.value = nilaiSebelumnya;
  }
}

function formatTanggalDDMMYYYY(dateStr) {
  if (!dateStr) return "-";
  const parts = dateStr.split("-");
  if (parts.length !== 3) return dateStr;
  return `${parts[2]}/${parts[1]}/${parts[0]}`;
}

function parseTanggalKeISO(tglStr) {
  if (!tglStr || tglStr === "-") return "";
  const s = String(tglStr).trim();
  if (/^\d{4}-\d{2}-\d{2}$/.test(s)) return s;

  const isoPrefix = s.match(/^(\d{4}-\d{2}-\d{2})/);
  if (isoPrefix) return isoPrefix[1];

  const parts = s.split("/");
  if (parts.length === 3) {
    const p0 = parts[0].trim();
    const p1 = parts[1].trim();
    const p2 = parts[2].trim();
    if (p2.length === 4) {
      return `${p2}-${p1.padStart(2, "0")}-${p0.padStart(2, "0")}`;
    }
  }
  return "";
}

function gabungTanggalDanJam(dateStr, jamStr, menitStr) {
  if (!dateStr) return "-";
  const tglFormatted = formatTanggalDDMMYYYY(dateStr);
  if (!jamStr || !menitStr) return tglFormatted;
  return `${tglFormatted} pukul ${jamStr}.${menitStr}`;
}

function isiOpsiWaktu() {
  const jamElements = [document.getElementById('jamMrs'), document.getElementById('jamPulang')];
  const menitElements = [document.getElementById('menitMrs'), document.getElementById('menitPulang')];

  jamElements.forEach(el => {
    el.innerHTML = '<option value="">Jam</option>';
    for (let i = 0; i < 24; i++) {
      let jStr = String(i).padStart(2, '0');
      el.innerHTML += `<option value="${jStr}">${jStr}</option>`;
    }
  });

  menitElements.forEach(el => {
    el.innerHTML = '<option value="">Menit</option>';
    for (let i = 0; i < 60; i++) {
      let mStr = String(i).padStart(2, '0');
      el.innerHTML += `<option value="${mStr}">${mStr}</option>`;
    }
  });
}

document.addEventListener('DOMContentLoaded', () => {
  const today = new Date().toISOString().split('T')[0];
  const tglSupervisiEl = document.getElementById('tglSupervisi');
  tglSupervisiEl.value = today;

  perbaruiWarnaHeader(ruanganAktif);

  tglSupervisiEl.addEventListener('change', () => {
    updatePilihanKamar();
    TampilkanTabelRekap();
  });

  const noRmEl = document.getElementById('noRm');
  noRmEl.addEventListener('input', () => {
    isiOtomatisDariNoRm(noRmEl.value);
  });
  noRmEl.addEventListener('change', () => {
    noRmEl.value = rapikanNoRm(noRmEl.value);
    isiOtomatisDariNoRm(noRmEl.value);
  });
  noRmEl.addEventListener('blur', () => {
    noRmEl.value = rapikanNoRm(noRmEl.value);
  });

  const umurEl = document.getElementById('umur');
  if (umurEl) {
    umurEl.addEventListener('blur', () => {
      umurEl.value = rapikanUmur(umurEl.value);
    });
  }

  updatePilihanKamar();
  isiOpsiWaktu();

  const datalist = document.getElementById('datalistDokter');
  daftarDokter.forEach(nama => {
    const opt = document.createElement('option');
    opt.value = nama;
    datalist.appendChild(opt);
  });
});

function toggleAsalRuanganLainnya() {
  const isBaru = document.getElementById('checkPasienBaru').checked;
  const dipilih = document.querySelector('input[name="asalRuangan"]:checked');
  const boxLain = document.getElementById('asalRuanganLainnyaBox');
  const inputLain = document.getElementById('inputAsalRuanganLain');

  if (isBaru && dipilih && dipilih.value === "Pindahan dari ruangan lain") {
    boxLain.style.display = 'block';
    inputLain.required = true;
  } else {
    boxLain.style.display = 'none';
    inputLain.required = false;
    inputLain.value = '';
  }
}

function toggleMrsInput() {
  const isBaru = document.getElementById('checkPasienBaru').checked;
  const mrsBox = document.getElementById('mrsBox');
  const tglMrs = document.getElementById('tglMrs');
  const jamMrs = document.getElementById('jamMrs');
  const menitMrs = document.getElementById('menitMrs');

  if (isBaru) {
    mrsBox.style.display = 'block';
    tglMrs.required = true;
    jamMrs.required = true;
    menitMrs.required = true;
    setRequiredGroup('asalRuangan', true);

    if (!tglMrs.value) {
      const now = new Date();
      tglMrs.value = now.toISOString().split('T')[0];
      jamMrs.value = String(now.getHours()).padStart(2, '0');
      menitMrs.value = String(now.getMinutes()).padStart(2, '0');
    }
    toggleAsalRuanganLainnya();
  } else {
    mrsBox.style.display = 'none';
    tglMrs.required = false;
    jamMrs.required = false;
    menitMrs.required = false;
    setRequiredGroup('asalRuangan', false);
    tglMrs.value = '';
    jamMrs.value = '';
    menitMrs.value = '';
    document.querySelectorAll('input[name="asalRuangan"]').forEach(r => r.checked = false);
    document.getElementById('checkDischargePlanning').checked = false;
    setCheckboxByValue('jatuh', 'Asesmen awal', false);
    setCheckboxByValue('nyeri', 'Asesmen awal', false);
    toggleAsalRuanganLainnya();
  }
}

function toggleRawatBersama() {
  const isChecked = document.getElementById('checkRawatBersama').checked;
  const box = document.getElementById('rawatBersamaBox');
  if (isChecked) {
    box.style.display = 'block';
    if (document.getElementById('listDokterTambahan').children.length === 0) {
      tambahDokterTambahan();
    }
  } else {
    box.style.display = 'none';
    document.getElementById('listDokterTambahan').innerHTML = '';
  }
}

function tambahDokterTambahan() {
  const container = document.getElementById('listDokterTambahan');
  const row = document.createElement('div');
  row.className = 'doctor-row';

  const input = document.createElement('input');
  input.type = 'text';
  input.className = 'doctor-tambahan-input';
  input.setAttribute('list', 'datalistDokter');
  input.setAttribute('autocomplete', 'off');
  input.required = true;

  const btnHapus = document.createElement('button');
  btnHapus.type = 'button';
  btnHapus.className = 'btn-danger-sm';
  btnHapus.textContent = 'Hapus';
  btnHapus.onclick = function() {
    container.removeChild(row);
  };

  row.appendChild(input);
  row.appendChild(btnHapus);
  container.appendChild(row);
}

function toggleKrsRuanganLainnya() {
  const statusKrs = document.getElementById('krs').value;
  const dipilih = document.querySelector('input[name="keteranganKrs"]:checked');
  const boxLain = document.getElementById('krsRuanganLainnyaBox');
  const inputLain = document.getElementById('inputKrsRuanganLain');

  if (statusKrs === 'Sudah Pulang' && dipilih && dipilih.value === "Pindah ke ruangan lain") {
    boxLain.style.display = 'block';
    inputLain.required = true;
  } else {
    boxLain.style.display = 'none';
    inputLain.required = false;
    inputLain.value = '';
  }
}

function toggleKrsInput() {
  const statusKrs = document.getElementById('krs').value;
  const krsPulangBox = document.getElementById('krsPulangBox');
  const tglPulang = document.getElementById('tglPulang');
  const jamPulang = document.getElementById('jamPulang');
  const menitPulang = document.getElementById('menitPulang');

  if (statusKrs === 'Sudah Pulang') {
    krsPulangBox.style.display = 'block';
    tglPulang.required = true;
    jamPulang.required = true;
    menitPulang.required = true;
    setRequiredGroup('keteranganKrs', true);
    toggleKrsRuanganLainnya();
  } else {
    krsPulangBox.style.display = 'none';
    tglPulang.required = false;
    jamPulang.required = false;
    menitPulang.required = false;
    setRequiredGroup('keteranganKrs', false);
    tglPulang.value = '';
    jamPulang.value = '';
    menitPulang.value = '';
    document.querySelectorAll('input[name="keteranganKrs"]').forEach(r => r.checked = false);
    toggleKrsRuanganLainnya();
  }
}

function toggleGelangKuning() {
  const isChecked = document.getElementById('checkGelangKuning').checked;
  const gelangKuningBox = document.getElementById('gelangKuningBox');
  if (isChecked) {
    gelangKuningBox.style.display = 'block';
  } else {
    gelangKuningBox.style.display = 'none';
    document.querySelectorAll('input[name="risikoJatuh"]').forEach(radio => radio.checked = false);
  }
}

function toggleInfusInput() {
  const isChecked = document.getElementById('checkTerpasangInfus').checked;
  const infusBox = document.getElementById('infusBox');
  const inputInfus = document.getElementById('namaCairanInfus');
  if (isChecked) {
    infusBox.style.display = 'block';
    inputInfus.required = true;
  } else {
    infusBox.style.display = 'none';
    inputInfus.required = false;
    inputInfus.value = '';
  }
}

function toggleAntibiotikInput() {
  const isChecked = document.getElementById('checkAntibiotik').checked;
  const antibiotikBox = document.getElementById('antibiotikBox');
  const inputAntibiotik = document.getElementById('namaAntibiotik');
  if (isChecked) {
    antibiotikBox.style.display = 'block';
    inputAntibiotik.required = true;
  } else {
    antibiotikBox.style.display = 'none';
    inputAntibiotik.required = false;
    inputAntibiotik.value = '';
  }
}

function toggleTransfusiInput() {
  const isChecked = cekTerpilih('identifikasi', 'Transfusi');
  const box = document.getElementById('transfusiBox');
  const iJenis = document.getElementById('jenisTransfusi');
  const iSblm = document.getElementById('hasilSebelumTransfusi');
  const iSsdh = document.getElementById('hasilSesudahTransfusi');

  if (box) {
    box.style.display = isChecked ? 'block' : 'none';
  }
  if (iJenis && iSblm && iSsdh) {
    iJenis.required = isChecked;
    iSblm.required = isChecked;
    iSsdh.required = isChecked;
    if (!isChecked) {
      iJenis.value = '';
      iSblm.value = '';
      iSsdh.value = '';
    }
  }
}

function toggleDcInput() {
  const isChecked = document.getElementById('checkDc').checked;
  const dcBox = document.getElementById('dcBox');
  const inputDc = document.getElementById('petugasDc');
  if (isChecked) {
    dcBox.style.display = 'block';
    inputDc.required = true;
  } else {
    dcBox.style.display = 'none';
    inputDc.required = false;
    inputDc.value = '';
  }
}

function toggleEkgInput() {
  const isChecked = document.getElementById('checkEkg').checked;
  const ekgBox = document.getElementById('ekgBox');
  const inputEkg = document.getElementById('petugasEkg');
  if (isChecked) {
    ekgBox.style.display = 'block';
    inputEkg.required = true;
  } else {
    ekgBox.style.display = 'none';
    inputEkg.required = false;
    inputEkg.value = '';
  }
}

function toggleOperasiInput() {
  const isChecked = document.getElementById('checkOperasi')
    ? document.getElementById('checkOperasi').checked
    : false;
  const box = document.getElementById('operasiBox');
  const inputOp = document.getElementById('tindakanOperasi');

  if (box) {
    box.style.display = isChecked ? 'block' : 'none';
  }
  if (inputOp) {
    inputOp.required = isChecked;
    if (!isChecked) {
      inputOp.value = '';
    }
  }
}

function toggleTirahBaringInput() {
  const isChecked = document.getElementById('checkTirahBaring')
    ? document.getElementById('checkTirahBaring').checked
    : false;
  const box = document.getElementById('tirahBaringBox');
  if (box) {
    box.style.display = isChecked ? 'block' : 'none';
  }
  setRequiredGroup('dekubitusTirahBaring', isChecked);
  if (!isChecked) {
    document.querySelectorAll('input[name="dekubitusTirahBaring"]').forEach(r => r.checked = false);
  }
}

function cekTerpilih(groupName, valueTarget) {
  const el = document.querySelector(`input[name="${groupName}"][value="${valueTarget}"]`);
  return Boolean(el && el.checked);
}

function setCheckboxByValue(groupName, valueTarget, checked) {
  const el = document.querySelector(`input[name="${groupName}"][value="${valueTarget}"]`);
  if (el) el.checked = Boolean(checked);
}

function resetSemuaInputForm(tglPertahankan) {
  document.getElementById('supervisiForm').reset();
  document.getElementById('editIndex').value = "";
  document.getElementById('btnSimpan').textContent = "Simpan Data Pasien";
  document.getElementById('tglSupervisi').value = tglPertahankan;
  toggleMrsInput();
  toggleKrsInput();
  toggleGelangKuning();
  toggleRawatBersama();
  toggleInfusInput();
  toggleAntibiotikInput();
  toggleTransfusiInput();
  toggleDcInput();
  toggleEkgInput();
  toggleOperasiInput();
  toggleTirahBaringInput();
  updatePilihanKamar();
}

document.getElementById('supervisiForm').addEventListener('submit', function (e) {
  e.preventDefault();

  const tglSupVal = document.getElementById('tglSupervisi').value;
  const isPasienBaru = document.getElementById('checkPasienBaru').checked;
  const tglM = document.getElementById('tglMrs').value;
  const jamM = document.getElementById('jamMrs').value;
  const menitM = document.getElementById('menitMrs').value;
  const krsAwal = document.getElementById('krs').value;
  const tglP = document.getElementById('tglPulang').value;
  const jamP = document.getElementById('jamPulang').value;
  const menitP = document.getElementById('menitPulang').value;

  if (!validasiTanggalWaktuForm({
    tglSup: tglSupVal,
    isBaru: isPasienBaru,
    tglMrs: tglM,
    jamMrs: jamM,
    menitMrs: menitM,
    statusKrs: krsAwal,
    tglPulang: tglP,
    jamPulang: jamP,
    menitPulang: menitP
  })) {
    return;
  }

  const noRmRapih = rapikanNoRm(document.getElementById('noRm').value);
  const umurRapih = rapikanUmur(document.getElementById('umur').value);
  document.getElementById('noRm').value = noRmRapih;
  document.getElementById('umur').value = umurRapih;

  const editIdxRaw = document.getElementById('editIndex').value;
  const editIdx = editIdxRaw !== "" ? Number(editIdxRaw) : -1;
  const isEditing = editIdx >= 0 && Boolean(dataSupervisi[editIdx]);

  const kamarDipilih = document.getElementById('ruang').value;
  const tglSupFormatted = formatTanggalDDMMYYYY(tglSupVal);

  const hasilCek = cekDuplikatPasienDanKamar({
    noRm: noRmRapih,
    kamar: kamarDipilih,
    ruangan: ruanganAktif,
    tglSupervisiFormatted: tglSupFormatted,
    editIdx: editIdx
  });

  if (!hasilCek.ok) {
    alert(hasilCek.pesan);
    return;
  }

  let mrsVal = 'Pasien Lama';
  if (isPasienBaru) {
    const waktuMrs = gabungTanggalDanJam(tglM, jamM, menitM);
    const asalDipilih = document.querySelector('input[name="asalRuangan"]:checked');
    let asalTeks = asalDipilih ? asalDipilih.value : '-';
    if (asalDipilih && asalDipilih.value === "Pindahan dari ruangan lain") {
      const ruangAsal = document.getElementById('inputAsalRuanganLain').value.trim();
      asalTeks = ruangAsal ? `Pindahan dari ruangan lain (${ruangAsal})` : 'Pindahan dari ruangan lain';
    }
    mrsVal = `Baru (${waktuMrs}) - Asal: ${asalTeks}`;
  }

  let statusKrsVal = krsAwal;
  if (statusKrsVal === 'Sudah Pulang') {
    const waktuPulang = gabungTanggalDanJam(tglP, jamP, menitP);
    const ketKrsDipilih = document.querySelector('input[name="keteranganKrs"]:checked');
    let ketKrsTeks = ketKrsDipilih ? ketKrsDipilih.value : '-';
    if (ketKrsDipilih && ketKrsDipilih.value === "Pindah ke ruangan lain") {
      const ruangTujuan = document.getElementById('inputKrsRuanganLain').value.trim();
      ketKrsTeks = ruangTujuan ? `Pindah ke ruangan lain (${ruangTujuan})` : 'Pindah ke ruangan lain';
    }
    statusKrsVal = `Sudah Pulang (${waktuPulang}) - ${ketKrsTeks}`;
  }

  const dpjpUtamaVal = document.getElementById('dpjp').value.trim();
  const rawatBersamaSet = new Set();
  if (document.getElementById('checkRawatBersama').checked) {
    document.querySelectorAll('.doctor-tambahan-input').forEach(inp => {
      const dr = inp.value.trim();
      if (dr && dr.toLowerCase() !== dpjpUtamaVal.toLowerCase()) {
        rawatBersamaSet.add(dr);
      }
    });
  }
  const rawatBersamaArr = Array.from(rawatBersamaSet);

  let terpasangInfusVal = '-';
  if (document.getElementById('checkTerpasangInfus').checked) {
    const cairan = document.getElementById('namaCairanInfus').value.trim();
    terpasangInfusVal = cairan ? `Ya (${cairan})` : 'Ya';
  }

  let antibiotikVal = '-';
  if (document.getElementById('checkAntibiotik').checked) {
    const namaAb = document.getElementById('namaAntibiotik').value.trim();
    antibiotikVal = namaAb ? `Ya (${namaAb})` : 'Ya';
  }

  let transfusiVal = '-';
  if (cekTerpilih('identifikasi', 'Transfusi')) {
    const jenis = document.getElementById('jenisTransfusi').value.trim() || '-';
    const sblm = document.getElementById('hasilSebelumTransfusi').value.trim() || '-';
    const ssdh = document.getElementById('hasilSesudahTransfusi').value.trim() || '-';
    transfusiVal = `✓ (Jenis: ${jenis} | Sebelum: ${sblm} | Sesudah: ${ssdh})`;
  }

  let dcVal = '-';
  if (cekTerpilih('lainnya', 'DC')) {
    const ptgDc = document.getElementById('petugasDc').value.trim();
    dcVal = ptgDc ? `✓ (${ptgDc})` : '✓';
  }

  let ekgVal = '-';
  if (cekTerpilih('lainnya', 'EKG')) {
    const ptgEkg = document.getElementById('petugasEkg').value.trim();
    ekgVal = ptgEkg ? `✓ (${ptgEkg})` : '✓';
  }

  let operasiVal = '-';
  if (cekTerpilih('lainnya', 'Operasi')) {
    const tindakanOp = document.getElementById('tindakanOperasi').value.trim();
    operasiVal = tindakanOp ? `✓ (${tindakanOp})` : '✓';
  }

  const dekubitusDipilih = document.querySelector('input[name="dekubitusTirahBaring"]:checked');
  const tirahBaringVal = cekTerpilih('lainnya', 'Tirah baring')
    ? (dekubitusDipilih ? `✓ (Dekubitus: ${dekubitusDipilih.value})` : '✓')
    : '-';

  const risikoPilih = document.querySelector('input[name="risikoJatuh"]:checked');
  const nilaiGelang = cekTerpilih('jatuh', 'Gelang kuning')
    ? (risikoPilih ? `✓ (${risikoPilih.value})` : '✓')
    : '-';

  const dischargeVal = (isPasienBaru && document.getElementById('checkDischargePlanning').checked)
    ? '✓'
    : '-';

  const jatuhAwalVal = (isPasienBaru && cekTerpilih('jatuh', 'Asesmen awal')) ? '✓' : '-';
  const nyeriAwalVal = (isPasienBaru && cekTerpilih('nyeri', 'Asesmen awal')) ? '✓' : '-';

  const idDataDipakai = isEditing
    ? dataSupervisi[editIdx].idData
    : ("SUP-" + Date.now() + "-" + Math.floor(Math.random() * 1000));

  const dataBaru = {
    aksi: isEditing ? "edit_supervisi" : "simpan_supervisi",
    idData: idDataDipakai,
    ruangan: ruanganAktif,
    tglRaw: tglSupVal,
    tglSupervisi: tglSupFormatted,
    noRm: noRmRapih,
    namaPasien: document.getElementById('namaPasien').value.trim(),
    umur: umurRapih,
    diagnosa: document.getElementById('diagnosa').value.trim(),
    penjamin: document.getElementById('penjamin').value,
    kamar: kamarDipilih,
    dpjpUtama: dpjpUtamaVal,
    rawatBersama: rawatBersamaArr.join('; ') || '-',
    mrs: mrsVal,
    krs: statusKrsVal,
    ketergantungan: document.querySelector('input[name="ketergantungan"]:checked').value,
    terpasangInfus: terpasangInfusVal,
    antibiotik: antibiotikVal,
    c_jatuh_awal: jatuhAwalVal,
    c_jatuh_ulang: cekTerpilih('jatuh', 'Asesmen ulang') ? '✓' : '-',
    c_jatuh_kie: cekTerpilih('jatuh', 'KIE') ? '✓' : '-',
    c_jatuh_tidak_resiko: cekTerpilih('jatuh', 'Tidak Resiko') ? '✓' : '-',
    c_jatuh_gelang: nilaiGelang,
    c_nyeri_awal: nyeriAwalVal,
    c_nyeri_ulang: cekTerpilih('nyeri', 'Asesmen ulang') ? '✓' : '-',
    c_nyeri_kie: cekTerpilih('nyeri', 'KIE') ? '✓' : '-',
    c_id_injeksi: cekTerpilih('identifikasi', 'Injeksi') ? '✓' : '-',
    c_id_nutrisi: cekTerpilih('identifikasi', 'Nutrisi Parenteral') ? '✓' : '-',
    c_id_transfusi: transfusiVal,
    c_id_sampling: cekTerpilih('identifikasi', 'Sampling') ? '✓' : '-',
    c_id_diagnostik: cekTerpilih('identifikasi', 'Tindakan Diagnostik') ? '✓' : '-',
    c_askep_pengkajian: cekTerpilih('askep', 'Pengkajian') ? '✓' : '-',
    c_askep_diagnosa: cekTerpilih('askep', 'Diagnosa') ? '✓' : '-',
    c_askep_intervensi: cekTerpilih('askep', 'Intervensi') ? '✓' : '-',
    c_askep_implementasi: cekTerpilih('askep', 'Implementasi') ? '✓' : '-',
    c_askep_evaluasi: cekTerpilih('askep', 'Evaluasi') ? '✓' : '-',
    c_discharge: dischargeVal,
    c_dc: dcVal,
    c_ekg: ekgVal,
    c_cemas: cekTerpilih('lainnya', 'Cemas dan Pengetahuan') ? '✓' : '-',
    c_operasi: operasiVal,
    c_pathway: cekTerpilih('lainnya', 'Clinical Pathway') ? '✓' : '-',
    c_ews: cekTerpilih('lainnya', 'EWS') ? '✓' : '-',
    c_isk: cekTerpilih('lainnya', 'ISK') ? '✓' : '-',
    c_plebitis: cekTerpilih('lainnya', 'Plebitis') ? '✓' : '-',
    c_restrain: cekTerpilih('lainnya', 'Restrain') ? '✓' : '-',
    c_tirah_baring: tirahBaringVal,
    c_kprs: cekTerpilih('lainnya', 'KPRS') ? '✓' : '-',
    keterangan: document.getElementById('keterangan').value || '-',
    namaPerawat: namaPerawatAktif
  };

  const tglPertahankan = tglSupVal;
  const btnSimpan = document.getElementById('btnSimpan');
  btnSimpan.disabled = true;

  kirimKeServer(dataBaru).then(res => {
    if (!res || res.status !== "success") {
      alert((res && res.message) || "Server gagal menyimpan data supervisi.");
      return;
    }

    if (!isEditing) {
      dataSupervisi.push(dataBaru);
      tampilkanToast("Data pasien berhasil disimpan.");
    } else {
      dataSupervisi[editIdx] = dataBaru;
      tampilkanToast("Data pasien berhasil diperbarui.");
    }

    perbaruiSaranNoRmBelumKrs();
    resetSemuaInputForm(tglPertahankan);
    TampilkanTabelRekap();
    if (modeTampilan === "riwayat" && tampilkanStatistikDiRiwayat) {
      perbaruiStatistikDariFilterRiwayat();
    }
  }).catch(() => {
    alert("Gagal menyimpan ke Google Sheets. Periksa koneksi internet dan izin deployment Apps Script.");
  }).finally(() => {
    btnSimpan.disabled = false;
  });
});

function TampilkanTabelRekap() {
  const tbody = document.querySelector('#tabelRekap tbody');
  tbody.innerHTML = '';

  const formTglVal = document.getElementById('tglSupervisi') ? document.getElementById('tglSupervisi').value : "";
  const formTglFormatted = formTglVal ? formatTanggalDDMMYYYY(formTglVal) : "";

  let filterRuangVal = document.getElementById('filterRuangan') ? document.getElementById('filterRuangan').value : "Semua";
  let filterTglVal = document.getElementById('filterTanggal') ? document.getElementById('filterTanggal').value : "";
  let filterTglFormatted = filterTglVal ? formatTanggalDDMMYYYY(filterTglVal) : "";

  let no = 1;
  dataSupervisi.forEach((item, index) => {
    let tampilkan = false;

    if (modeTampilan === "form" && item.ruangan === ruanganAktif) {
      if (!formTglFormatted || item.tglSupervisi === formTglFormatted) {
        tampilkan = true;
      }
    } else if (modeTampilan === "riwayat") {
      let cocokRuangan = (filterRuangVal === "Semua" || item.ruangan === filterRuangVal);
      let cocokTanggal = (!filterTglFormatted || item.tglSupervisi === filterTglFormatted);

      if (cocokRuangan && cocokTanggal) {
        tampilkan = true;
      }
    }

    if (tampilkan) {
      const rawatBersamaTeks = Array.isArray(item.rawatBersama)
        ? (item.rawatBersama.join('; ') || '-')
        : (item.rawatBersama || '-');

      const badgeRuang = normalisasiRuanganSheet(item.ruangan) === "Teratai"
        ? `<span class="badge badge-teratai">${escapeHtml(item.ruangan)}</span>`
        : `<span class="badge badge-tulip">${escapeHtml(item.ruangan)}</span>`;

      const tombolKrsHtml = isBelumKrs(item.krs)
        ? `<button type="button" class="btn-krs" onclick="bukaModalKrs(${index})">KRS</button>`
        : `<button type="button" class="btn-krs" style="background-color:#64748b;" onclick="bukaModalKrs(${index})" title="Pasien sudah KRS, klik untuk ubah">Ubah KRS</button>`;

      const row = tbody.insertRow();
      row.innerHTML = `
        <td>${no++}</td>
        <td>${badgeRuang}</td>
        <td>${escapeHtml(item.tglSupervisi)}</td>
        <td><strong>${escapeHtml(item.noRm)}</strong></td>
        <td><strong>${escapeHtml(item.namaPasien)}</strong></td>
        <td>${escapeHtml(item.umur)}</td>
        <td>${escapeHtml(item.diagnosa)}</td>
        <td>${escapeHtml(item.penjamin)}</td>
        <td>${escapeHtml(item.kamar)}</td>
        <td>${escapeHtml(item.dpjpUtama)}</td>
        <td>${escapeHtml(rawatBersamaTeks)}</td>
        <td>${escapeHtml(item.mrs)}</td>
        <td>${formatBadgeKrs(item.krs)}</td>
        <td>${formatBadgeKetergantungan(item.ketergantungan)}</td>
        <td>${escapeHtml(item.terpasangInfus || '-')}</td>
        <td>${escapeHtml(item.antibiotik || '-')}</td>
        <td>${formatBadgeChecklist(item.c_jatuh_awal)}</td>
        <td>${formatBadgeChecklist(item.c_jatuh_ulang)}</td>
        <td>${formatBadgeChecklist(item.c_jatuh_kie)}</td>
        <td>${formatBadgeChecklist(item.c_jatuh_tidak_resiko)}</td>
        <td>${formatBadgeChecklist(item.c_jatuh_gelang)}</td>
        <td>${formatBadgeChecklist(item.c_nyeri_awal)}</td>
        <td>${formatBadgeChecklist(item.c_nyeri_ulang)}</td>
        <td>${formatBadgeChecklist(item.c_nyeri_kie)}</td>
        <td>${formatBadgeChecklist(item.c_id_injeksi)}</td>
        <td>${formatBadgeChecklist(item.c_id_nutrisi)}</td>
        <td>${formatBadgeChecklist(item.c_id_transfusi)}</td>
        <td>${formatBadgeChecklist(item.c_id_sampling)}</td>
        <td>${formatBadgeChecklist(item.c_id_diagnostik)}</td>
        <td>${formatBadgeChecklist(item.c_askep_pengkajian)}</td>
        <td>${formatBadgeChecklist(item.c_askep_diagnosa)}</td>
        <td>${formatBadgeChecklist(item.c_askep_intervensi)}</td>
        <td>${formatBadgeChecklist(item.c_askep_implementasi)}</td>
        <td>${formatBadgeChecklist(item.c_askep_evaluasi)}</td>
        <td>${formatBadgeChecklist(item.c_discharge)}</td>
        <td>${formatBadgeChecklist(item.c_dc)}</td>
        <td>${formatBadgeChecklist(item.c_ekg)}</td>
        <td>${formatBadgeChecklist(item.c_cemas)}</td>
        <td>${formatBadgeChecklist(item.c_operasi)}</td>
        <td>${formatBadgeChecklist(item.c_pathway)}</td>
        <td>${formatBadgeChecklist(item.c_ews)}</td>
        <td>${formatBadgeChecklist(item.c_isk)}</td>
        <td>${formatBadgeChecklist(item.c_plebitis)}</td>
        <td>${formatBadgeChecklist(item.c_restrain)}</td>
        <td>${formatBadgeChecklist(item.c_tirah_baring)}</td>
        <td>${formatBadgeChecklist(item.c_kprs)}</td>
        <td>${escapeHtml(item.keterangan)}</td>
        <td>${escapeHtml(item.namaPerawat || '-')}</td>
        <td>
          ${tombolKrsHtml}
          <button type="button" class="btn-sm" style="background-color:#ffc107; color:#000; margin-bottom:4px;" onclick="editData(${index})">Edit</button>
          <button type="button" class="btn-danger" onclick="hapusData(${index})">Hapus</button>
        </td>
      `;
    }
  });
}

function bukaModalKrs(index) {
  const item = dataSupervisi[index];
  if (!item) return;

  document.getElementById('krsTargetIndex').value = index;
  document.getElementById('infoPasienModalKrs').textContent =
    `Pasien: ${item.namaPasien || '-'} | No. RM: ${item.noRm || '-'} | Kamar: ${item.kamar || item.ruangan}`;

  const jamEl = document.getElementById('modalJamPulang');
  const mntEl = document.getElementById('modalMenitPulang');
  jamEl.innerHTML = '<option value="">Jam</option>';
  mntEl.innerHTML = '<option value="">Menit</option>';
  for (let i = 0; i < 24; i++) {
    const j = String(i).padStart(2, '0');
    jamEl.innerHTML += `<option value="${j}">${j}</option>`;
  }
  for (let i = 0; i < 60; i++) {
    const m = String(i).padStart(2, '0');
    mntEl.innerHTML += `<option value="${m}">${m}</option>`;
  }

  const now = new Date();
  let tglVal = now.toISOString().split('T')[0];
  let jamVal = String(now.getHours()).padStart(2, '0');
  let mntVal = String(now.getMinutes()).padStart(2, '0');

  const krsStr = String(item.krs || '');
  const waktuPulangMatch = krsStr.match(/Sudah Pulang \(([^)]+)\)/);
  if (waktuPulangMatch) {
    const bagianPulang = waktuPulangMatch[1].trim();
    const tglPMatch = bagianPulang.match(/^(\d{2}\/\d{2}\/\d{4})/);
    if (tglPMatch) {
      tglVal = parseTanggalKeISO(tglPMatch[1]) || tglVal;
    }
    const jamPBM = bagianPulang.match(/pukul (\d{2})\.(\d{2})/);
    if (jamPBM) {
      jamVal = jamPBM[1];
      mntVal = jamPBM[2];
    }
  }

  document.getElementById('modalTglPulang').value = tglVal;
  jamEl.value = jamVal;
  mntEl.value = mntVal;

  document.querySelectorAll('input[name="modalKetKrs"]').forEach(r => r.checked = false);
  document.getElementById('modalInputKrsLain').value = '';
  document.getElementById('modalKrsLainnyaBox').style.display = 'none';

  const opsiKrs = ['KRS Sembuh', 'Rujuk Ke Faskes Lain', 'Atas Permintaan Sendiri', 'Meninggal', 'Pindah ke ruangan lain'];
  const ketCocok = opsiKrs.find(op => krsStr.includes(op));
  if (ketCocok) {
    setCheckboxByValue('modalKetKrs', ketCocok, true);
    if (ketCocok === 'Pindah ke ruangan lain') {
      toggleModalKrsLainnya();
      const setelahKrs = krsStr.split('Pindah ke ruangan lain')[1] || '';
      document.getElementById('modalInputKrsLain').value = ekstrakDalamKurung(setelahKrs);
    }
  }

  document.getElementById('modalKrs').style.display = 'flex';
}

function toggleModalKrsLainnya() {
  const dipilih = document.querySelector('input[name="modalKetKrs"]:checked');
  const boxLain = document.getElementById('modalKrsLainnyaBox');
  const inpLain = document.getElementById('modalInputKrsLain');
  if (dipilih && dipilih.value === "Pindah ke ruangan lain") {
    boxLain.style.display = 'block';
    inpLain.required = true;
  } else {
    boxLain.style.display = 'none';
    inpLain.required = false;
    inpLain.value = '';
  }
}

function tutupModalKrs() {
  document.getElementById('modalKrs').style.display = 'none';
}

document.getElementById('formKrsPopUp').addEventListener('submit', function(e) {
  e.preventDefault();
  const idx = Number(document.getElementById('krsTargetIndex').value);
  const item = dataSupervisi[idx];
  if (!item) return;

  const ketDipilih = document.querySelector('input[name="modalKetKrs"]:checked');
  if (!ketDipilih) {
    alert("Silakan pilih Keterangan KRS terlebih dahulu.");
    return;
  }

  const tglP = document.getElementById('modalTglPulang').value;
  const jamP = document.getElementById('modalJamPulang').value;
  const menitP = document.getElementById('modalMenitPulang').value;
  const tglSupItem = item.tglRaw || parseTanggalKeISO(item.tglSupervisi) || new Date().toISOString().split("T")[0];

  if (!validasiTanggalWaktuForm({
    tglSup: tglSupItem,
    isBaru: false,
    statusKrs: "Sudah Pulang",
    tglPulang: tglP,
    jamPulang: jamP,
    menitPulang: menitP
  })) {
    return;
  }

  let ketTeks = ketDipilih.value;
  if (ketDipilih.value === "Pindah ke ruangan lain") {
    const ruangTujuan = document.getElementById('modalInputKrsLain').value.trim();
    ketTeks = ruangTujuan ? `Pindah ke ruangan lain (${ruangTujuan})` : 'Pindah ke ruangan lain';
  }

  const dataUpdate = {
    ...item,
    aksi: "edit_supervisi",
    krs: `Sudah Pulang (${gabungTanggalDanJam(tglP, jamP, menitP)}) - ${ketTeks}`
  };

  kirimKeServer(dataUpdate).then(res => {
    if (!res || res.status !== "success") {
      alert((res && res.message) || "Gagal memperbarui status KRS di Google Sheets.");
      return;
    }
    dataSupervisi[idx] = dataUpdate;
    tutupModalKrs();
    perbaruiSaranNoRmBelumKrs();
    updatePilihanKamar();
    TampilkanTabelRekap();
    tampilkanToast("Status KRS berhasil diperbarui.");
    if (modeTampilan === "riwayat" && tampilkanStatistikDiRiwayat) {
      perbaruiStatistikDariFilterRiwayat();
    }
  }).catch(() => {
    alert("Gagal terhubung ke server saat menyimpan status KRS.");
  });
});

function formatHariTanggalIndonesia(isoDateStr) {
  if (!isoDateStr) return "Semua Tanggal";
  const parts = isoDateStr.split("-");
  if (parts.length !== 3) return isoDateStr;
  const dateObj = new Date(Number(parts[0]), Number(parts[1]) - 1, Number(parts[2]));
  const namaHari = ["Minggu", "Senin", "Selasa", "Rabu", "Kamis", "Jum'at", "Sabtu"];
  const namaBulan = [
    "Januari", "Februari", "Maret", "April", "Mei", "Juni",
    "Juli", "Agustus", "September", "Oktober", "November", "Desember"
  ];
  return `${namaHari[dateObj.getDay()]}, ${dateObj.getDate()} ${namaBulan[dateObj.getMonth()]} ${dateObj.getFullYear()}`;
}

function gabungChecklistTercentang(daftarPasangan) {
  const aktif = [];
  daftarPasangan.forEach(([label, nilai]) => {
    if (isTercentang(nilai)) {
      const detail = ekstrakDalamKurung(nilai);
      aktif.push(detail ? `✓ ${label} (${detail})` : `✓ ${label}`);
    }
  });
  return aktif.length > 0 ? aktif.join("\n") : "-";
}

function unduhPdf() {
  const filterRuangVal = document.getElementById('filterRuangan').value;
  const filterTglVal = document.getElementById('filterTanggal').value;
  const filterTglFormatted = filterTglVal ? formatTanggalDDMMYYYY(filterTglVal) : "";

  const dataFilter = dataSupervisi.filter(item => {
    const cocokRuangan = (filterRuangVal === "Semua" || item.ruangan === filterRuangVal);
    const cocokTanggal = (!filterTglFormatted || item.tglSupervisi === filterTglFormatted);
    return cocokRuangan && cocokTanggal;
  });

  if (dataFilter.length === 0) {
    alert("Tidak ada data pasien untuk ruangan dan tanggal tersebut yang dapat diunduh.");
    return;
  }

  const { jsPDF } = window.jspdf;
  const doc = new jsPDF({
    orientation: "landscape",
    unit: "mm",
    format: "a4"
  });

  const pageWidth = doc.internal.pageSize.getWidth();
  const labelRuangHeader = filterRuangVal === "Semua" ? "Semua Ruangan" : `Ruang ${filterRuangVal}`;
  const labelTanggalHeader = filterTglVal
    ? formatHariTanggalIndonesia(filterTglVal)
    : `Semua Tanggal (${dataFilter[0].tglSupervisi || '-'})`;

  doc.setFont("helvetica", "bold");
  doc.setFontSize(12);
  doc.text("Supervisi Rawat Inap", pageWidth / 2, 13, { align: "center" });
  doc.setFontSize(11);
  doc.text(labelRuangHeader, pageWidth / 2, 18.5, { align: "center" });

  doc.setFont("helvetica", "normal");
  doc.setFontSize(10);
  doc.text(labelTanggalHeader, 14, 26);

  const head = [[
    "No",
    "Nama, RM, Usia,\nDiagnosa",
    "DPJP",
    "Status MRS / KRS &\nKetergantungan",
    "Infus &\nAntibiotik",
    "Pencegahan Jatuh &\nManajemen Nyeri",
    "Identifikasi &\nAskep",
    "Indikator & Tindakan\nLainnya",
    "Keterangan &\nPetugas"
  ]];

  const body = dataFilter.map((item, idx) => {
    const infoPasien = [
      item.namaPasien || "-",
      `${item.umur || "-"} / ${item.noRm || "-"}`,
      item.diagnosa || "-",
      `${item.penjamin || "-"} (${item.kamar || item.ruangan || "-"})`
    ].join("\n");

    const rawatBersamaList = uraiDaftarDokterRawatBersama(item.rawatBersama);
    const infoDpjp = [
      item.dpjpUtama || "-",
      rawatBersamaList.length > 0 ? `RB: ${rawatBersamaList.join(", ")}` : ""
    ].filter(Boolean).join("\n");

    const infoStatus = [
      `MRS: ${item.mrs || "-"}`,
      `KRS: ${item.krs || "-"}`,
      `Ketergantungan: ${item.ketergantungan || "-"}`
    ].join("\n");

    const infoTerapi = [
      `Infus: ${item.terpasangInfus || "-"}`,
      `AB: ${item.antibiotik || "-"}`
    ].join("\n");

    const infoJatuhNyeri = gabungChecklistTercentang([
      ["Jatuh: As. awal", item.c_jatuh_awal],
      ["Jatuh: As. ulang", item.c_jatuh_ulang],
      ["Jatuh: KIE", item.c_jatuh_kie],
      ["Jatuh: Tidak Resiko", item.c_jatuh_tidak_resiko],
      ["Gelang kuning", item.c_jatuh_gelang],
      ["Nyeri: As. awal", item.c_nyeri_awal],
      ["Nyeri: As. ulang", item.c_nyeri_ulang],
      ["Nyeri: KIE", item.c_nyeri_kie]
    ]);

    const infoIdAskep = gabungChecklistTercentang([
      ["Injeksi", item.c_id_injeksi],
      ["Nutrisi Parenteral", item.c_id_nutrisi],
      ["Transfusi", item.c_id_transfusi],
      ["Sampling", item.c_id_sampling],
      ["Tindakan Diagnostik", item.c_id_diagnostik],
      ["Pengkajian", item.c_askep_pengkajian],
      ["Diagnosa", item.c_askep_diagnosa],
      ["Intervensi", item.c_askep_intervensi],
      ["Implementasi", item.c_askep_implementasi],
      ["Evaluasi", item.c_askep_evaluasi]
    ]);

    const infoLainnya = gabungChecklistTercentang([
      ["Discharge Planning", item.c_discharge],
      ["DC", item.c_dc],
      ["EKG", item.c_ekg],
      ["Cemas & Pengetahuan", item.c_cemas],
      ["Operasi", item.c_operasi],
      ["Clinical Pathway", item.c_pathway],
      ["EWS", item.c_ews],
      ["ISK", item.c_isk],
      ["Plebitis", item.c_plebitis],
      ["Restrain", item.c_restrain],
      ["Tirah baring", item.c_tirah_baring],
      ["KPRS", item.c_kprs]
    ]);

    const infoKet = [
      item.keterangan && item.keterangan !== "-" ? item.keterangan : "",
      `Petugas: ${item.namaPerawat || "-"}`
    ].filter(Boolean).join("\n");

    return [
      idx + 1,
      infoPasien,
      infoDpjp,
      infoStatus,
      infoTerapi,
      infoJatuhNyeri,
      infoIdAskep,
      infoLainnya,
      infoKet
    ];
  });

  doc.autoTable({
    startY: 29,
    head: head,
    body: body,
    theme: "grid",
    styles: {
      font: "helvetica",
      fontSize: 7.5,
      cellPadding: 2,
      textColor: [20, 20, 20],
      lineColor: [60, 60, 60],
      lineWidth: 0.25,
      valign: "top",
      overflow: "linebreak"
    },
    headStyles: {
      fillColor: [241, 245, 249],
      textColor: [15, 23, 42],
      fontStyle: "bold",
      halign: "left",
      valign: "middle"
    },
    columnStyles: {
      0: { cellWidth: 8, halign: "center" },
      1: { cellWidth: 40 },
      2: { cellWidth: 34 },
      3: { cellWidth: 36 },
      4: { cellWidth: 26 },
      5: { cellWidth: 32 },
      6: { cellWidth: 32 },
      7: { cellWidth: 36 },
      8: { cellWidth: 25 }
    },
    margin: { left: 14, right: 14 }
  });

  const namaFileTgl = filterTglFormatted ? filterTglFormatted.replace(/\//g, "-") : "Semua_Tanggal";
  doc.save(`Supervisi_${filterRuangVal}_${namaFileTgl}.pdf`);
  tampilkanToast("File PDF berhasil diunduh.");
}

function hapusData(index) {
  if (!confirm("Yakin ingin menghapus data supervisi ini?")) return;
  const itemDihapus = dataSupervisi[index];
  if (!itemDihapus) return;

  if (itemDihapus.idData) {
    kirimKeServer({
      aksi: "hapus_supervisi",
      idData: itemDihapus.idData
    }).then(res => {
      if (!res || res.status !== "success") {
        alert((res && res.message) || "Gagal menghapus data di Google Sheets.");
        return;
      }
      dataSupervisi.splice(index, 1);
      perbaruiSaranNoRmBelumKrs();
      updatePilihanKamar();
      TampilkanTabelRekap();
      tampilkanToast("Data supervisi berhasil dihapus.");
      if (modeTampilan === "riwayat" && tampilkanStatistikDiRiwayat) {
        perbaruiStatistikDariFilterRiwayat();
      }
    }).catch(() => {
      alert("Gagal menghapus di Google Sheets. Periksa koneksi internet.");
    });
  } else {
    dataSupervisi.splice(index, 1);
    perbaruiSaranNoRmBelumKrs();
    updatePilihanKamar();
    TampilkanTabelRekap();
    tampilkanToast("Data supervisi berhasil dihapus.");
    if (modeTampilan === "riwayat" && tampilkanStatistikDiRiwayat) {
      perbaruiStatistikDariFilterRiwayat();
    }
  }
}

function editData(index) {
  const item = dataSupervisi[index];
  if (!item) return;

  ruanganAktif = item.ruangan || "Tulip";
  modeTampilan = "form";
  tampilkanStatistikDiRiwayat = false;
  perbaruiWarnaHeader(ruanganAktif);

  document.getElementById("headerTitle").textContent = `Ruang ${ruanganAktif} (Edit)`;
  document.getElementById("labelRuanganAktif").textContent = `Edit Data - Ruang ${ruanganAktif}`;
  document.getElementById("sectionForm").style.display = "block";
  document.getElementById("sectionStatistik").style.display = "none";
  document.getElementById("filterRiwayatBox").style.display = "none";
  document.getElementById("titleTabelRekap").textContent = `Rekap Hasil Supervisi - Ruang ${ruanganAktif}`;

  document.getElementById('supervisiForm').reset();
  document.getElementById('editIndex').value = index;
  updatePilihanKamar();

  document.getElementById('tglSupervisi').value = item.tglRaw || parseTanggalKeISO(item.tglSupervisi) || '';
  document.getElementById('noRm').value = item.noRm || '';
  document.getElementById('namaPasien').value = item.namaPasien || '';
  document.getElementById('umur').value = item.umur || '';
  document.getElementById('diagnosa').value = item.diagnosa || '';
  document.getElementById('penjamin').value = item.penjamin || 'BPJS';
  document.getElementById('ruang').value = item.kamar || '';
  document.getElementById('dpjp').value = item.dpjpUtama || '';
  document.getElementById('keterangan').value = (item.keterangan && item.keterangan !== '-') ? item.keterangan : '';

  document.querySelectorAll('input[name="ketergantungan"]').forEach(r => {
    r.checked = (r.value === item.ketergantungan);
  });

  const listDokter = uraiDaftarDokterRawatBersama(item.rawatBersama);
  if (listDokter.length > 0) {
    document.getElementById('checkRawatBersama').checked = true;
    document.getElementById('rawatBersamaBox').style.display = 'block';
    const container = document.getElementById('listDokterTambahan');
    container.innerHTML = '';
    listDokter.forEach(namaDr => {
      tambahDokterTambahan();
      const inputs = container.querySelectorAll('.doctor-tambahan-input');
      inputs[inputs.length - 1].value = namaDr;
    });
  } else {
    document.getElementById('checkRawatBersama').checked = false;
    toggleRawatBersama();
  }

  const mrsStr = String(item.mrs || '');
  if (mrsStr.startsWith('Baru')) {
    document.getElementById('checkPasienBaru').checked = true;
    toggleMrsInput();

    const waktuMatch = mrsStr.match(/Baru \(([^)]+)\)/);
    if (waktuMatch) {
      const bagianWaktu = waktuMatch[1].trim();
      const tglMatch = bagianWaktu.match(/^(\d{2}\/\d{2}\/\d{4})/);
      if (tglMatch) {
        document.getElementById('tglMrs').value = parseTanggalKeISO(tglMatch[1]);
      }
      const jamMatch = bagianWaktu.match(/pukul (\d{2})\.(\d{2})/);
      if (jamMatch) {
        document.getElementById('jamMrs').value = jamMatch[1];
        document.getElementById('menitMrs').value = jamMatch[2];
      }
    }

    if (mrsStr.includes('Pindahan dari ruangan lain')) {
      setCheckboxByValue('asalRuangan', 'Pindahan dari ruangan lain', true);
      toggleAsalRuanganLainnya();
      document.getElementById('inputAsalRuanganLain').value = ekstrakDalamKurung(mrsStr);
    } else if (mrsStr.includes('Asal: IGD')) {
      setCheckboxByValue('asalRuangan', 'IGD', true);
    } else if (mrsStr.includes('Asal: POLI')) {
      setCheckboxByValue('asalRuangan', 'POLI', true);
    }

    document.getElementById('checkDischargePlanning').checked = isTercentang(item.c_discharge);
    setCheckboxByValue('jatuh', 'Asesmen awal', isTercentang(item.c_jatuh_awal));
    setCheckboxByValue('nyeri', 'Asesmen awal', isTercentang(item.c_nyeri_awal));
  } else {
    document.getElementById('checkPasienBaru').checked = false;
    toggleMrsInput();
  }

  const krsStr = String(item.krs || 'Belum');
  if (krsStr.startsWith('Sudah Pulang')) {
    document.getElementById('krs').value = 'Sudah Pulang';
    toggleKrsInput();

    const waktuPulangMatch = krsStr.match(/Sudah Pulang \(([^)]+)\)/);
    if (waktuPulangMatch) {
      const bagianPulang = waktuPulangMatch[1].trim();
      const tglPMatch = bagianPulang.match(/^(\d{2}\/\d{2}\/\d{4})/);
      if (tglPMatch) {
        document.getElementById('tglPulang').value = parseTanggalKeISO(tglPMatch[1]);
      }
      const jamPBM = bagianPulang.match(/pukul (\d{2})\.(\d{2})/);
      if (jamPBM) {
        document.getElementById('jamPulang').value = jamPBM[1];
        document.getElementById('menitPulang').value = jamPBM[2];
      }
    }

    const opsiKrs = ['KRS Sembuh', 'Rujuk Ke Faskes Lain', 'Atas Permintaan Sendiri', 'Meninggal', 'Pindah ke ruangan lain'];
    const ketCocok = opsiKrs.find(op => krsStr.includes(op));
    if (ketCocok) {
      setCheckboxByValue('keteranganKrs', ketCocok, true);
      if (ketCocok === 'Pindah ke ruangan lain') {
        toggleKrsRuanganLainnya();
        const setelahKrs = krsStr.split('Pindah ke ruangan lain')[1] || '';
        document.getElementById('inputKrsRuanganLain').value = ekstrakDalamKurung(setelahKrs);
      }
    }
  } else if (krsStr.startsWith('Rencana KRS')) {
    document.getElementById('krs').value = 'Rencana KRS';
    toggleKrsInput();
  } else {
    document.getElementById('krs').value = 'Belum';
    toggleKrsInput();
  }

  setCheckboxByValue('jatuh', 'Asesmen ulang', isTercentang(item.c_jatuh_ulang));
  setCheckboxByValue('jatuh', 'KIE', isTercentang(item.c_jatuh_kie));
  setCheckboxByValue('jatuh', 'Tidak Resiko', isTercentang(item.c_jatuh_tidak_resiko));

  if (isTercentang(item.c_jatuh_gelang)) {
    setCheckboxByValue('jatuh', 'Gelang kuning', true);
    toggleGelangKuning();
    const tingkatRisiko = ekstrakDalamKurung(item.c_jatuh_gelang);
    if (tingkatRisiko) {
      setCheckboxByValue('risikoJatuh', tingkatRisiko, true);
    }
  } else {
    setCheckboxByValue('jatuh', 'Gelang kuning', false);
    toggleGelangKuning();
  }

  setCheckboxByValue('nyeri', 'Asesmen ulang', isTercentang(item.c_nyeri_ulang));
  setCheckboxByValue('nyeri', 'KIE', isTercentang(item.c_nyeri_kie));

  const infusTeks = item.terpasangInfus || '-';
  if (infusTeks && infusTeks !== '-') {
    document.getElementById('checkTerpasangInfus').checked = true;
    toggleInfusInput();
    document.getElementById('namaCairanInfus').value = ekstrakDalamKurung(infusTeks);
  } else {
    document.getElementById('checkTerpasangInfus').checked = false;
    toggleInfusInput();
  }

  const abTeks = item.antibiotik || '-';
  if (abTeks && abTeks !== '-') {
    document.getElementById('checkAntibiotik').checked = true;
    toggleAntibiotikInput();
    document.getElementById('namaAntibiotik').value = ekstrakDalamKurung(abTeks);
  } else {
    document.getElementById('checkAntibiotik').checked = false;
    toggleAntibiotikInput();
  }

  const trfTeks = item.c_id_transfusi || '-';
  if (isTercentang(trfTeks)) {
    setCheckboxByValue('identifikasi', 'Transfusi', true);
    toggleTransfusiInput();
    const detailTrf = ekstrakDetailTransfusi(trfTeks);
    document.getElementById('jenisTransfusi').value = detailTrf.jenis;
    document.getElementById('hasilSebelumTransfusi').value = detailTrf.sebelum;
    document.getElementById('hasilSesudahTransfusi').value = detailTrf.sesudah;
  } else {
    setCheckboxByValue('identifikasi', 'Transfusi', false);
    toggleTransfusiInput();
  }

  const dcTeks = item.c_dc || '-';
  if (isTercentang(dcTeks)) {
    document.getElementById('checkDc').checked = true;
    toggleDcInput();
    document.getElementById('petugasDc').value = ekstrakDalamKurung(dcTeks);
  } else {
    document.getElementById('checkDc').checked = false;
    toggleDcInput();
  }

  const ekgTeks = item.c_ekg || '-';
  if (isTercentang(ekgTeks)) {
    document.getElementById('checkEkg').checked = true;
    toggleEkgInput();
    document.getElementById('petugasEkg').value = ekstrakDalamKurung(ekgTeks);
  } else {
    document.getElementById('checkEkg').checked = false;
    toggleEkgInput();
  }

  const opTeks = item.c_operasi || '-';
  if (isTercentang(opTeks)) {
    setCheckboxByValue('lainnya', 'Operasi', true);
    toggleOperasiInput();
    document.getElementById('tindakanOperasi').value = ekstrakDalamKurung(opTeks);
  } else {
    setCheckboxByValue('lainnya', 'Operasi', false);
    toggleOperasiInput();
  }

  const tbTeks = item.c_tirah_baring || '-';
  if (isTercentang(tbTeks)) {
    setCheckboxByValue('lainnya', 'Tirah baring', true);
    toggleTirahBaringInput();
    const matchDekub = ekstrakDalamKurung(tbTeks).match(/Dekubitus\s*:\s*(.+)/i);
    if (matchDekub && matchDekub[1]) {
      setCheckboxByValue('dekubitusTirahBaring', matchDekub[1].trim(), true);
    }
  } else {
    setCheckboxByValue('lainnya', 'Tirah baring', false);
    toggleTirahBaringInput();
  }

  setCheckboxByValue('identifikasi', 'Injeksi', isTercentang(item.c_id_injeksi));
  setCheckboxByValue('identifikasi', 'Nutrisi Parenteral', isTercentang(item.c_id_nutrisi));
  setCheckboxByValue('identifikasi', 'Sampling', isTercentang(item.c_id_sampling));
  setCheckboxByValue('identifikasi', 'Tindakan Diagnostik', isTercentang(item.c_id_diagnostik));

  setCheckboxByValue('askep', 'Pengkajian', isTercentang(item.c_askep_pengkajian));
  setCheckboxByValue('askep', 'Diagnosa', isTercentang(item.c_askep_diagnosa));
  setCheckboxByValue('askep', 'Intervensi', isTercentang(item.c_askep_intervensi));
  setCheckboxByValue('askep', 'Implementasi', isTercentang(item.c_askep_implementasi));
  setCheckboxByValue('askep', 'Evaluasi', isTercentang(item.c_askep_evaluasi));

  setCheckboxByValue('lainnya', 'Cemas dan Pengetahuan', isTercentang(item.c_cemas));
  setCheckboxByValue('lainnya', 'Clinical Pathway', isTercentang(item.c_pathway));
  setCheckboxByValue('lainnya', 'EWS', isTercentang(item.c_ews));
  setCheckboxByValue('lainnya', 'ISK', isTercentang(item.c_isk));
  setCheckboxByValue('lainnya', 'Plebitis', isTercentang(item.c_plebitis));
  setCheckboxByValue('lainnya', 'Restrain', isTercentang(item.c_restrain));
  setCheckboxByValue('lainnya', 'KPRS', isTercentang(item.c_kprs));

  document.getElementById('btnSimpan').textContent = "Perbarui Data Pasien";
  tampilkanToast(`Mode edit aktif untuk ${item.namaPasien || 'pasien'}.`);
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function ekstrakWaktuMrsKeMenit(item) {
  const mrsStr = String(item.mrs || '');
  const mrsMatch = mrsStr.match(/Baru \((\d{2}\/\d{2}\/\d{4})(?:\s+pukul\s+(\d{2})\.(\d{2}))?\)/);
  if (mrsMatch) {
    const iso = parseTanggalKeISO(mrsMatch[1]);
    if (iso) {
      const [y, m, d] = iso.split('-').map(Number);
      const jam = mrsMatch[2] ? Number(mrsMatch[2]) : 7;
      const menit = mrsMatch[3] ? Number(mrsMatch[3]) : 0;
      return new Date(y, m - 1, d, jam, menit, 0, 0).getTime();
    }
  }
  return null;
}

function ekstrakWaktuKrsKeMenit(item) {
  const krsStr = String(item.krs || '');
  if (!krsStr.startsWith('Sudah Pulang')) return null;

  const krsMatch = krsStr.match(/Sudah Pulang \((\d{2}\/\d{2}\/\d{4})(?:\s+pukul\s+(\d{2})\.(\d{2}))?\)/);
  if (krsMatch) {
    const iso = parseTanggalKeISO(krsMatch[1]);
    if (iso) {
      const [y, m, d] = iso.split('-').map(Number);
      const jam = krsMatch[2] ? Number(krsMatch[2]) : 12;
      const menit = krsMatch[3] ? Number(krsMatch[3]) : 0;
      return new Date(y, m - 1, d, jam, menit, 0, 0).getTime();
    }
  }

  const isoSup = item.tglRaw || parseTanggalKeISO(item.tglSupervisi);
  if (isoSup) {
    const [y, m, d] = isoSup.split('-').map(Number);
    return new Date(y, m - 1, d, 12, 0, 0, 0).getTime();
  }
  return null;
}

function ekstrakWaktuSupervisiKeMenit(item) {
  const isoSup = item.tglRaw || parseTanggalKeISO(item.tglSupervisi);
  if (!isoSup) return null;
  const [y, m, d] = isoSup.split('-').map(Number);
  return new Date(y, m - 1, d, 8, 0, 0, 0).getTime();
}

function rentangWindow12Ke12Ms(statTglIso) {
  const [y, m, d] = statTglIso.split('-').map(Number);
  const akhir = new Date(y, m - 1, d, 12, 0, 0, 0).getTime();
  const awal = new Date(y, m - 1, d - 1, 12, 0, 0, 0).getTime();
  return { awal, akhir };
}

function masukWindow12Ke12(item, statTglIso) {
  if (!statTglIso) return true;
  const { awal, akhir } = rentangWindow12Ke12Ms(statTglIso);

  const waktuMrs = ekstrakWaktuMrsKeMenit(item);
  const waktuKrs = ekstrakWaktuKrsKeMenit(item);
  const waktuSup = ekstrakWaktuSupervisiKeMenit(item);

  const cocokMrs = waktuMrs !== null && waktuMrs > awal && waktuMrs <= akhir;
  const cocokKrs = waktuKrs !== null && waktuKrs > awal && waktuKrs <= akhir;
  const cocokSup = waktuSup !== null && waktuSup > awal && waktuSup <= akhir;

  return cocokMrs || cocokKrs || cocokSup;
}

function kunciUnikPasien(item) {
  const rm = rapikanNoRm(item.noRm).toLowerCase();
  if (rm && rm !== "-") return `rm:${rm}`;
  const nama = String(item.namaPasien || "").trim().toLowerCase();
  const kamar = String(item.kamar || item.ruangan || "").trim().toLowerCase();
  return `nama:${nama}|kamar:${kamar}`;
}

function skorWaktuEntri(item) {
  const isoSup = item.tglRaw || parseTanggalKeISO(item.tglSupervisi);
  if (!isoSup) return 0;
  const [y, m, d] = isoSup.split('-').map(Number);
  return new Date(y, m - 1, d, 0, 0, 0, 0).getTime();
}

function deduplikasiPasienStatistik(daftarData) {
  const petaPasien = new Map();

  daftarData.forEach((item, idx) => {
    const kunci = kunciUnikPasien(item);
    if (!petaPasien.has(kunci)) {
      petaPasien.set(kunci, { item: { ...item }, skor: skorWaktuEntri(item), urutan: idx });
      return;
    }

    const lama = petaPasien.get(kunci);
    const skorBaru = skorWaktuEntri(item);
    const entriTerbaru = (skorBaru > lama.skor || (skorBaru === lama.skor && idx >= lama.urutan))
      ? { ...item }
      : { ...lama.item };

    const entriBaru = [lama.item, item].find(x => String(x.mrs || '').startsWith('Baru'));
    if (entriBaru) {
      entriTerbaru.mrs = entriBaru.mrs;
      if (isTercentang(entriBaru.c_discharge)) {
        entriTerbaru.c_discharge = entriBaru.c_discharge;
      }
    }

    const entriKrs = [item, lama.item].find(x => String(x.krs || '').startsWith('Sudah Pulang'));
    if (entriKrs) {
      entriTerbaru.krs = entriKrs.krs;
    }

    petaPasien.set(kunci, {
      item: entriTerbaru,
      skor: Math.max(lama.skor, skorBaru),
      urutan: Math.max(lama.urutan, idx)
    });
  });

  return Array.from(petaPasien.values()).map(v => v.item);
}

function ekstrakAsalPasienBaru(item) {
  const mrsStr = String(item.mrs || '');
  const idxAsal = mrsStr.indexOf('Asal:');
  if (idxAsal !== -1) {
    return mrsStr.slice(idxAsal + 5).trim() || '-';
  }
  return '-';
}

function ekstrakKeteranganKrs(item) {
  const krsStr = String(item.krs || '');
  const match = krsStr.match(/^Sudah Pulang\s*\([^)]+\)\s*-\s*(.+)$/);
  if (match && match[1]) {
    return match[1].trim();
  }
  return krsStr.replace(/^Sudah Pulang\s*(\([^)]+\))?\s*-?\s*/i, '').trim() || 'Sudah Pulang';
}

function formatRingkasanPeta(petaCount) {
  if (!petaCount || petaCount.size === 0) return "-";
  const arr = [];
  petaCount.forEach((jml, label) => {
    arr.push(`${label}: ${jml}`);
  });
  return arr.join(", ");
}

function hitungStatistikRuangan(namaRuang) {
  const secStat = document.getElementById("sectionStatistik");
  if (modeTampilan !== "riwayat") {
    if (secStat) secStat.style.display = "none";
    return;
  }

  const statTglVal = document.getElementById('filterTanggal')
    ? document.getElementById('filterTanggal').value
    : "";

  const statTglFormatted = statTglVal ? formatTanggalDDMMYYYY(statTglVal) : "";
  const infoRentangEl = document.getElementById('infoRentangStatistik');

  if (infoRentangEl) {
    const labelRuangInfo = namaRuang === "Semua" ? "Semua Ruangan" : `Ruang ${namaRuang}`;
    if (statTglVal) {
      const [y, m, d] = statTglVal.split('-').map(Number);
      const tglKemarin = new Date(y, m - 1, d - 1);
      const tglKemarinStr = `${String(tglKemarin.getDate()).padStart(2, '0')}/${String(tglKemarin.getMonth() + 1).padStart(2, '0')}/${tglKemarin.getFullYear()}`;
      infoRentangEl.textContent = `${labelRuangInfo} | Statistik 12.00: ${tglKemarinStr} jam 12.00 s/d ${statTglFormatted} jam 12.00 | Poin 7 (Dokter): tanggal ${statTglFormatted}`;
    } else {
      infoRentangEl.textContent = `${labelRuangInfo} | Menampilkan semua tanggal (filter tanggal dikosongkan)`;
    }
  }

  const dataRuang = namaRuang === "Semua"
    ? dataSupervisi
    : dataSupervisi.filter(i => i.ruangan === namaRuang);
  const dataWindow12 = deduplikasiPasienStatistik(
    dataRuang.filter(i => masukWindow12Ke12(i, statTglVal))
  );
  const dataTanggalHari = deduplikasiPasienStatistik(
    dataRuang.filter(i => !statTglFormatted || i.tglSupervisi === statTglFormatted)
  );

  const totalPasien = dataWindow12.length;
  const totalMinimal = dataWindow12.filter(i => i.ketergantungan === 'Minimal').length;
  const totalParsial = dataWindow12.filter(i => i.ketergantungan === 'Parsial').length;
  const totalTotal = dataWindow12.filter(i => i.ketergantungan === 'Total').length;

  const listPasienBaru = dataWindow12.filter(i => String(i.mrs || '').startsWith('Baru'));
  const petaAsalBaru = new Map();
  listPasienBaru.forEach(i => {
    const asal = ekstrakAsalPasienBaru(i);
    petaAsalBaru.set(asal, (petaAsalBaru.get(asal) || 0) + 1);
  });

  const semuaKrsRuang = deduplikasiPasienStatistik(
    dataRuang.filter(i => String(i.krs || '').startsWith('Sudah Pulang'))
  );
  const listPasienKrs = !statTglVal
    ? semuaKrsRuang
    : semuaKrsRuang.filter(i => {
        const wKrs = ekstrakWaktuKrsKeMenit(i);
        if (wKrs === null) return false;
        const { awal, akhir } = rentangWindow12Ke12Ms(statTglVal);
        return wKrs > awal && wKrs <= akhir;
      });
  const petaKetKrs = new Map();
  listPasienKrs.forEach(i => {
    const ket = ekstrakKeteranganKrs(i);
    petaKetKrs.set(ket, (petaKetKrs.get(ket) || 0) + 1);
  });

  const listGelangKuning = dataWindow12.filter(i => isTercentang(i.c_jatuh_gelang));
  const listKrsGelangKuning = listPasienKrs.filter(i => isTercentang(i.c_jatuh_gelang));

  const listDc = dataWindow12.filter(i => isTercentang(i.c_dc));
  const petaPetugasDc = new Map();
  listDc.forEach(i => {
    const ptg = ekstrakDalamKurung(i.c_dc) || 'Tidak diisi';
    petaPetugasDc.set(ptg, (petaPetugasDc.get(ptg) || 0) + 1);
  });

  const listEkg = dataWindow12.filter(i => isTercentang(i.c_ekg));
  const petaPetugasEkg = new Map();
  listEkg.forEach(i => {
    const ptg = ekstrakDalamKurung(i.c_ekg) || 'Tidak diisi';
    petaPetugasEkg.set(ptg, (petaPetugasEkg.get(ptg) || 0) + 1);
  });

  const listBaruDischarge = listPasienBaru.filter(i => isTercentang(i.c_discharge));
  const listJatuhAwal = dataWindow12.filter(i => isTercentang(i.c_jatuh_awal));

  const listAntibiotik = dataWindow12.filter(i => i.antibiotik && i.antibiotik !== '-');
  const petaAntibiotik = new Map();
  listAntibiotik.forEach(i => {
    const namaAb = ekstrakDalamKurung(i.antibiotik) || 'Tidak diisi';
    petaAntibiotik.set(namaAb, (petaAntibiotik.get(namaAb) || 0) + 1);
  });

  const listTransfusi = dataWindow12.filter(i => isTercentang(i.c_id_transfusi));
  const petaTransfusi = new Map();
  listTransfusi.forEach(i => {
    const dTrf = ekstrakDetailTransfusi(i.c_id_transfusi);
    const labelTrf = dTrf.jenis || 'Transfusi';
    petaTransfusi.set(labelTrf, (petaTransfusi.get(labelTrf) || 0) + 1);
  });

  const listKrsMeninggal = listPasienKrs.filter(i =>
    ekstrakKeteranganKrs(i).toLowerCase().includes('meninggal')
  );

  const listNyeriAwal = dataWindow12.filter(i => isTercentang(i.c_nyeri_awal));
  const listNyeriUlang = dataWindow12.filter(i => isTercentang(i.c_nyeri_ulang));

  const listOperasi = dataWindow12.filter(i => isTercentang(i.c_operasi));
  const petaTindakanOperasi = new Map();
  listOperasi.forEach(i => {
    const tindakan = ekstrakDalamKurung(i.c_operasi) || 'Tidak diisi';
    petaTindakanOperasi.set(tindakan, (petaTindakanOperasi.get(tindakan) || 0) + 1);
  });

  const listRestrain = dataWindow12.filter(i => isTercentang(i.c_restrain));
  const listTirahBaring = dataWindow12.filter(i => isTercentang(i.c_tirah_baring));
  const petaDekubitus = new Map();
  listTirahBaring.forEach(i => {
    const matchD = ekstrakDalamKurung(i.c_tirah_baring).match(/Dekubitus\s*:\s*(.+)/i);
    const labelD = matchD && matchD[1] ? `Dekubitus ${matchD[1].trim()}` : 'Tidak diisi';
    petaDekubitus.set(labelD, (petaDekubitus.get(labelD) || 0) + 1);
  });

  const dokterPasienMap = new Map();
  dataTanggalHari.forEach(item => {
    const kumpDokter = new Set();
    if (item.dpjpUtama && item.dpjpUtama.trim() && item.dpjpUtama.trim() !== '-') {
      kumpDokter.add(item.dpjpUtama.trim());
    }
    uraiDaftarDokterRawatBersama(item.rawatBersama).forEach(dr => {
      if (dr) kumpDokter.add(dr);
    });

    kumpDokter.forEach(namaDr => {
      if (!dokterPasienMap.has(namaDr)) {
        dokterPasienMap.set(namaDr, []);
      }
      dokterPasienMap.get(namaDr).push(item);
    });
  });

  document.getElementById('statTotalPasien').textContent = totalPasien;
  document.getElementById('statTotalMinimal').textContent = totalMinimal;
  document.getElementById('statTotalParsial').textContent = totalParsial;
  document.getElementById('statTotalTotal').textContent = totalTotal;

  document.getElementById('statPasienBaru').textContent = listPasienBaru.length;
  document.getElementById('subPasienBaru').textContent = `Asal: ${formatRingkasanPeta(petaAsalBaru)}`;

  document.getElementById('statPasienKrs').textContent = listPasienKrs.length;
  document.getElementById('subPasienKrs').textContent = `Keterangan: ${formatRingkasanPeta(petaKetKrs)}`;

  document.getElementById('statGelangKuning').textContent = listGelangKuning.length;
  document.getElementById('statKrsGelangKuning').textContent = listKrsGelangKuning.length;

  document.getElementById('statTindakanDc').textContent = listDc.length;
  document.getElementById('subTindakanDc').textContent = `Petugas: ${formatRingkasanPeta(petaPetugasDc)}`;

  document.getElementById('statTindakanEkg').textContent = listEkg.length;
  document.getElementById('subTindakanEkg').textContent = `Petugas: ${formatRingkasanPeta(petaPetugasEkg)}`;

  document.getElementById('statBaruDischarge').textContent = listBaruDischarge.length;

  const statJatuhAwalEl = document.getElementById('statJatuhAwal');
  if (statJatuhAwalEl) statJatuhAwalEl.textContent = listJatuhAwal.length;

  document.getElementById('statAntibiotik').textContent = listAntibiotik.length;
  document.getElementById('subAntibiotik').textContent = `Antibiotik: ${formatRingkasanPeta(petaAntibiotik)}`;

  document.getElementById('statTransfusi').textContent = listTransfusi.length;
  document.getElementById('subTransfusi').textContent = `Jenis: ${formatRingkasanPeta(petaTransfusi)}`;

  document.getElementById('statKrsMeninggal').textContent = listKrsMeninggal.length;
  document.getElementById('statNyeriAwal').textContent = listNyeriAwal.length;
  document.getElementById('statNyeriUlang').textContent = listNyeriUlang.length;

  const statOperasiEl = document.getElementById('statOperasi');
  const subOperasiEl = document.getElementById('subOperasi');
  if (statOperasiEl) statOperasiEl.textContent = listOperasi.length;
  if (subOperasiEl) subOperasiEl.textContent = `Tindakan: ${formatRingkasanPeta(petaTindakanOperasi)}`;

  document.getElementById('statRestrain').textContent = listRestrain.length;
  document.getElementById('statTirahBaring').textContent = listTirahBaring.length;
  document.getElementById('subTirahBaring').textContent = formatRingkasanPeta(petaDekubitus);

  konteksStatistikTerakhir = {
    dataWindow12,
    dataTanggalHari,
    listPasienKrs,
    dokterPasienMap
  };

  renderDaftarDokterMerawat(dokterPasienMap);
}

function renderDaftarDokterMerawat(dokterPasienMap) {
  const container = document.getElementById('daftarDokterMerawat');
  if (!container) return;

  container.innerHTML = "";
  if (!dokterPasienMap || dokterPasienMap.size === 0) {
    container.innerHTML = `<div style="font-size: 13px; color: #64748b;">Tidak ada dokter yang tercatat merawat pasien pada tanggal ini.</div>`;
    return;
  }

  const daftarTerurut = Array.from(dokterPasienMap.entries()).sort((a, b) => a[0].localeCompare(b[0], 'id'));
  daftarTerurut.forEach(([namaDr, daftarPasien]) => {
    const card = document.createElement('div');
    card.className = 'dokter-card';
    card.onclick = () => tampilkanPasienDokter(namaDr);
    card.innerHTML = `
      <div class="dokter-card-nama">${escapeHtml(namaDr)}</div>
      <div class="dokter-card-jumlah">Total Pasien: ${daftarPasien.length} (Klik untuk detail)</div>
    `;
    container.appendChild(card);
  });
}

function tampilkanPasienDokter(namaDokter) {
  const daftar = konteksStatistikTerakhir.dokterPasienMap.get(namaDokter) || [];
  tampilkanDaftarPasienDiPanel(`Dokter: ${namaDokter} (${daftar.length} Pasien)`, daftar);
}

function tampilkanDetailStatistik(kategori) {
  const sumber = konteksStatistikTerakhir.dataWindow12 || [];
  const sumberKrs = konteksStatistikTerakhir.listPasienKrs || sumber.filter(i => String(i.krs || '').startsWith('Sudah Pulang'));
  let judul = "Rincian Pasien";
  let list = [];
  let formatterExtra = null;

  switch (kategori) {
    case 'total_pasien':
      judul = "Total Pasien";
      list = sumber;
      break;
    case 'minimal':
      judul = "Ketergantungan Minimal";
      list = sumber.filter(i => i.ketergantungan === 'Minimal');
      break;
    case 'parsial':
      judul = "Ketergantungan Parsial";
      list = sumber.filter(i => i.ketergantungan === 'Parsial');
      break;
    case 'total':
      judul = "Ketergantungan Total";
      list = sumber.filter(i => i.ketergantungan === 'Total');
      break;
    case 'pasien_baru':
      judul = "Total Pasien Baru";
      list = sumber.filter(i => String(i.mrs || '').startsWith('Baru'));
      formatterExtra = item => `Asal: ${ekstrakAsalPasienBaru(item)}`;
      break;
    case 'pasien_krs':
      judul = "Total Pasien KRS";
      list = sumberKrs;
      formatterExtra = item => `Keterangan: ${ekstrakKeteranganKrs(item)}`;
      break;
    case 'gelang_kuning':
      judul = "Pasien Terpasang Gelang Kuning";
      list = sumber.filter(i => isTercentang(i.c_jatuh_gelang));
      break;
    case 'krs_gelang_kuning':
      judul = "Pasien KRS Masih Terpasang Gelang Kuning";
      list = sumberKrs.filter(i => isTercentang(i.c_jatuh_gelang));
      break;
    case 'tindakan_dc':
      judul = "Pasien Pemasangan DC";
      list = sumber.filter(i => isTercentang(i.c_dc));
      formatterExtra = item => `Petugas DC: ${ekstrakDalamKurung(item.c_dc) || '-'}`;
      break;
    case 'tindakan_ekg':
      judul = "Pasien Tindakan EKG";
      list = sumber.filter(i => isTercentang(i.c_ekg));
      formatterExtra = item => `Petugas EKG: ${ekstrakDalamKurung(item.c_ekg) || '-'}`;
      break;
    case 'baru_discharge':
      judul = "Pasien Baru yang Discharge";
      list = sumber.filter(i => String(i.mrs || '').startsWith('Baru') && isTercentang(i.c_discharge));
      formatterExtra = item => `Asal: ${ekstrakAsalPasienBaru(item)}`;
      break;
    case 'jatuh_awal':
      judul = "Asesmen Awal Jatuh";
      list = sumber.filter(i => isTercentang(i.c_jatuh_awal));
      break;
    case 'antibiotik':
      judul = "Pasien Mendapatkan Antibiotik";
      list = sumber.filter(i => i.antibiotik && i.antibiotik !== '-');
      formatterExtra = item => `Antibiotik: ${ekstrakDalamKurung(item.antibiotik) || item.antibiotik}`;
      break;
    case 'transfusi':
      judul = "Pasien Transfusi";
      list = sumber.filter(i => isTercentang(i.c_id_transfusi));
      formatterExtra = item => {
        const dTrf = ekstrakDetailTransfusi(item.c_id_transfusi);
        return `Jenis: ${dTrf.jenis || '-'} | Sebelum: ${dTrf.sebelum || '-'} | Sesudah: ${dTrf.sesudah || '-'}`;
      };
      break;
    case 'krs_meninggal':
      judul = "Pasien KRS Meninggal";
      list = sumberKrs.filter(i => ekstrakKeteranganKrs(i).toLowerCase().includes('meninggal'));
      formatterExtra = item => `Keterangan: ${ekstrakKeteranganKrs(item)}`;
      break;
    case 'nyeri_awal':
      judul = "Asesmen Awal Nyeri";
      list = sumber.filter(i => isTercentang(i.c_nyeri_awal));
      break;
    case 'nyeri_ulang':
      judul = "Asesmen Ulang Nyeri";
      list = sumber.filter(i => isTercentang(i.c_nyeri_ulang));
      break;
    case 'operasi':
      judul = "Operasi";
      list = sumber.filter(i => isTercentang(i.c_operasi));
      formatterExtra = item => {
        const tindakanOp = ekstrakDalamKurung(item.c_operasi) || '-';
        const diagnosaPasien = item.diagnosa || '-';
        const kumpDokter = [];
        if (item.dpjpUtama && item.dpjpUtama.trim() && item.dpjpUtama.trim() !== '-') {
          kumpDokter.push(item.dpjpUtama.trim());
        }
        uraiDaftarDokterRawatBersama(item.rawatBersama).forEach(dr => {
          if (dr && !kumpDokter.includes(dr)) {
            kumpDokter.push(dr);
          }
        });
        const dokterMerawat = kumpDokter.length > 0 ? kumpDokter.join(', ') : '-';

        return `
          <div style="margin-top: 4px; font-style: normal; color: #334155;">
            <div><strong>Diagnosa:</strong> ${escapeHtml(diagnosaPasien)}</div>
            <div><strong>Tindakan Operasi:</strong> ${escapeHtml(tindakanOp)}</div>
            <div><strong>Dokter yang Merawat:</strong> ${escapeHtml(dokterMerawat)}</div>
          </div>
        `;
      };
      break;
    case 'restrain':
      judul = "Restrain";
      list = sumber.filter(i => isTercentang(i.c_restrain));
      break;
    case 'tirah_baring':
      judul = "Tirah Baring";
      list = sumber.filter(i => isTercentang(i.c_tirah_baring));
      formatterExtra = item => {
        const matchD = ekstrakDalamKurung(item.c_tirah_baring).match(/Dekubitus\s*:\s*(.+)/i);
        return `Dekubitus: ${matchD && matchD[1] ? matchD[1].trim() : '-'}`;
      };
      break;
  }

  tampilkanDaftarPasienDiPanel(`${judul} (${list.length})`, list, formatterExtra);
}

function tampilkanDaftarPasienDiPanel(judul, listPasien, formatterExtra = null) {
  const modal = document.getElementById('modalDetailStatistik');
  const judulEl = document.getElementById('judulDetailStatistik');
  const ulEl = document.getElementById('daftarDetailStatistik');

  if (!modal || !judulEl || !ulEl) return;

  judulEl.textContent = judul;
  ulEl.innerHTML = "";

  if (!listPasien || listPasien.length === 0) {
    ulEl.innerHTML = `<li>Tidak ada data pasien pada kategori ini.</li>`;
  } else {
    listPasien.forEach(p => {
      const li = document.createElement('li');
      li.style.marginBottom = "8px";
      const extraRaw = formatterExtra ? formatterExtra(p) : "";
      const isHtmlBlock = typeof extraRaw === "string" && extraRaw.trim().startsWith("<div");
      const extraHtml = extraRaw
        ? (isHtmlBlock ? extraRaw : ` — <em>${escapeHtml(extraRaw)}</em>`)
        : "";
      li.innerHTML = `<strong>${escapeHtml(p.namaPasien || '-')}</strong> | Usia: ${escapeHtml(p.umur || '-')} | No. RM: ${escapeHtml(p.noRm || '-')}${extraHtml}`;
      ulEl.appendChild(li);
    });
  }

  modal.style.display = 'flex';
}

function tutupDetailStatistik() {
  const modal = document.getElementById('modalDetailStatistik');
  if (modal) modal.style.display = 'none';
}
