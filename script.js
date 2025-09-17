// Scroll ke section
function scrollToSection(id) {
  document.getElementById(id).scrollIntoView({ behavior: "smooth" });
}

// Simpan data form ke localStorage
const form = document.getElementById("contactForm");
if (form) {
  form.addEventListener("submit", function (e) {
    e.preventDefault();

    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const message = document.getElementById("message").value.trim();

    if (!name || !email || !message) {
      alert("Harap isi semua field!");
      return;
    }

    const newEntry = { name, email, message };

    // Ambil data lama + tambah data baru
    const savedData = JSON.parse(localStorage.getItem("formData")) || [];
    savedData.push(newEntry);
    localStorage.setItem("formData", JSON.stringify(savedData));

    form.reset();
    document.getElementById("formResponse").textContent =
      "Pesan berhasil disimpan!";
  });
}


