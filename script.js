function diagnosa() {
  const checked = [...document.querySelectorAll("input:checked")]
    .map(el => el.value);

  const rules = [
    {
      penyakit: "Newcastle Disease (Tetelo)",
      gejala: ["lesu", "kepala berputar", "sayap lunglai", "diare", "nafsu makan turun"],
      pencegahan: "Vaksin ND, jaga kebersihan kandang, isolasi ayam sakit."
    },
    {
      penyakit: "Flu Burung",
      gejala: ["lesu", "diare", "nafas tersengal", "kepala membengkak", "jengger kebiruan"],
      pencegahan: "Vaksinasi, biosecurity ketat, semprot disinfektan."
    },
    {
      penyakit: "Gumboro",
      gejala: ["lesu", "bulu kusam", "kotoran putih"],
      pencegahan: "Vaksin Gumboro, sanitasi kandang, air minum bersih."
    },
    {
      penyakit: "Cacar Ayam",
      gejala: ["bintik hitam", "luka berkerak", "nafsu makan turun"],
      pencegahan: "Vaksin fowl pox, kendalikan nyamuk."
    },
    {
      penyakit: "Berak Putih",
      gejala: ["kotoran putih", "lesu"],
      pencegahan: "Kebersihan kandang dan antibiotik sesuai dosis."
    },
    {
      penyakit: "Berak Hijau",
      gejala: ["kotoran hijau", "lesu"],
      pencegahan: "Vaksinasi dan kebersihan kandang."
    },
    {
      penyakit: "Cacingan",
      gejala: ["perut buncit", "nafsu makan turun", "pertumbuhan lambat"],
      pencegahan: "Obat cacing berkala dan sanitasi kandang."
    },
    {
      penyakit: "Snot",
      gejala: ["mata berair", "bersin", "hidung berair"],
      pencegahan: "Jaga kelembapan dan isolasi ayam sakit."
    },
    {
      penyakit: "Ngorok (CRD)",
      gejala: ["ngorok", "nafsu makan turun"],
      pencegahan: "Ventilasi baik dan pengobatan antibiotik."
    },
    {
      penyakit: "Konjungtivitis",
      gejala: ["mata berair", "mata bengkak"],
      pencegahan: "Disinfeksi kandang dan tetes mata khusus."
    }
  ];

  const hasil = rules.map(rule => {
    const cocok = rule.gejala.filter(g => checked.includes(g));
    const persen = Math.round((cocok.length / rule.gejala.length) * 100);

    return {
      penyakit: rule.penyakit,
      cocok,
      persen,
      pencegahan: rule.pencegahan
    };
  }).sort((a, b) => b.persen - a.persen);

  const hasilDiv = document.getElementById("hasil");
  hasilDiv.innerHTML = "";

  let ada = false;

  hasil.forEach((item, index) => {
    if (item.cocok.length > 0) {
      ada = true;

      hasilDiv.innerHTML += `
        <div class="result-card">
          <div class="persen">${item.persen}%</div>
          <strong>${index + 1}. ${item.penyakit}</strong>
          <p><b>Kecocokan:</b> ${item.cocok.join(", ")}</p>
          <p><b>Pencegahan:</b> ${item.pencegahan}</p>
        </div>
      `;
    }
  });

  if (!ada) {
    hasilDiv.innerHTML = `
      <p class="placeholder">Tidak ditemukan kecocokan gejala.</p>
    `;
  }
}
