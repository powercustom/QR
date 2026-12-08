// Power Customz - small page helpers

// 1. Footer year
document.getElementById("year").textContent = new Date().getFullYear();

// 2. Greeting in the top bar based on the time of day
var hour = new Date().getHours();
var statusText = "Welcome";
if (hour < 12) {
  statusText = "Good morning";
} else if (hour < 17) {
  statusText = "Good afternoon";
} else {
  statusText = "Good evening";
}
document.getElementById("status-text").textContent = statusText;

// 3. "Save Contact" button: downloads a contact card (vCard) for the phone
document.getElementById("save-contact").addEventListener("click", function () {
  var card =
    "BEGIN:VCARD\n" +
    "VERSION:3.0\n" +
    "FN:Mohammad Noman (Power Customz)\n" +
    "N:Noman;Mohammad;;;\n" +
    "ORG:Power Customz\n" +
    "TITLE:Bike Garage\n" +
    "TEL;TYPE=CELL:+917887693910\n" +
    "URL:https://powercustom.github.io/QR/\n" +
    "X-SOCIALPROFILE;TYPE=instagram:https://instagram.com/powerstuntz\n" +
    "END:VCARD\n";

  var file = new Blob([card], { type: "text/vcard" });
  var link = document.createElement("a");
  link.href = URL.createObjectURL(file);
  link.download = "Power-Customz.vcf";
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
});

// 4. Fade sections in one after another when the page opens
var parts = document.querySelectorAll(".topbar, .brand-side, .contact-card, .footer");
for (var i = 0; i < parts.length; i++) {
  parts[i].classList.add("reveal");
}
for (var j = 0; j < parts.length; j++) {
  (function (part, delay) {
    setTimeout(function () {
      part.classList.add("show");
    }, delay);
  })(parts[j], 120 + j * 140);
}
