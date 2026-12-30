
const text = "Explore Nearby Places";
let index = 0;
let stop = false;

function typeEffect() {
  if (index < text.length && !stop) {
    document.getElementById("typingText").innerHTML += text.charAt(index);
    index++;
    setTimeout(typeEffect, 100);
  }
}


window.onload = typeEffect;

function searchHotels() {
  navigator.geolocation.getCurrentPosition(position => {
    let lat = position.coords.latitude;
    let lon = position.coords.longitude;

    let url = `https://www.google.com/maps/search/hotels/@${lat},${lon},15z`;
    window.open(url, "_blank");
  },
  error => {
    alert("Location access denied or unavailable");
  }
);
}


function searchTourist() {
  navigator.geolocation.getCurrentPosition(position => {
    let lat = position.coords.latitude;
    let lon = position.coords.longitude;

    let url = `https://www.google.com/maps/search/tourist+places/@${lat},${lon},15z`;
    window.open(url, "_blank");
  },
  error => {
    alert("Location access denied or unavailable");
  }
);
}

function searchByType() {
  let location = document.getElementById("locationInput").value.trim();
  let type = document.getElementById("searchType").value;

  if (location === "") {
    alert("Please enter a location");
    return;
  }

  let query = "";

  if (type === "hotels") {
    query = `hotels in ${location}`;
  } else if (type === "tourist") {
    query = `tourist places in ${location}`;
  }

  let url = `https://www.google.com/maps/search/${query}`;
  window.open(url, "_blank");
}
document.getElementById("locationInput")
.addEventListener("keypress", function(e) {
  if (e.key === "Enter") {
    searchByType();
  }
});