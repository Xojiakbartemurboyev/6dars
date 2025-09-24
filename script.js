let map;

function getLocation() {
  if (navigator.geolocation) {
    navigator.geolocation.getCurrentPosition(showPosition, showError);
  } else {
    alert("Brauzeringiz geolokatsiyani qo‘llab-quvvatlamaydi.");
  }
}

function showPosition(position) {
  const lat = position.coords.latitude;
  const lon = position.coords.longitude;

  document.getElementById('coords').textContent = `${lat.toFixed(5)}, ${lon.toFixed(5)}`;
  document.getElementById('info').style.display = 'block';
  document.getElementById('map').style.display = 'block';

  if (map) {
    map.setView([lat, lon], 15);
  } else {
    map = L.map('map').setView([lat, lon], 15);
    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      attribution: '&copy; OpenStreetMap contributors'
    }).addTo(map);
  }

  const marker = L.marker([lat, lon]).addTo(map)
    .bindPopup("🚩 Siz shu yerda turibsiz!")
    .openPopup();

  fetch(`https://nominatim.openstreetmap.org/reverse?lat=${lat}&lon=${lon}&format=json`)
    .then(response => response.json())
    .then(data => {
      document.getElementById('address').textContent = data.display_name || "Topilmadi";
    })
    .catch(() => {
      document.getElementById('address').textContent = "Manzilni aniqlab bo‘lmadi";
    });
}

function showError(error) {
  const messages = {
    1: "Foydalanuvchi joylashuvga ruxsat bermadi.",
    2: "Joylashuv ma’lumoti mavjud emas.",
    3: "So‘rov muddati tugadi.",
    0: "Noma’lum xatolik."
  };
  alert(messages[error.code]);
}
