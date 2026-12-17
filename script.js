const openBtn = document.getElementById("openBtn");
const openingReveal = document.getElementById("openingReveal");
const invitationScroll = document.querySelector(".invitation-scroll");
const detailsSection = document.getElementById("invitation");
const detailsRoll = document.getElementById("detailsRoll");
const whatsappOpen = document.getElementById("whatsappOpen");
const whatsappDialog = document.getElementById("whatsappDialog");
const whatsappClose = document.getElementById("whatsappClose");
const revealElements = document.querySelectorAll(".reveal-on-scroll");
const slideSections = document.querySelectorAll("main > section");

openBtn.addEventListener("click", function () {
  invitationScroll.classList.add("is-open");
  openingReveal.classList.add("is-open");
  openingReveal.setAttribute("aria-hidden", "false");
  openBtn.setAttribute("aria-expanded", "true");
});

function resetOpening() {
  invitationScroll.classList.remove("is-open");
  openingReveal.classList.remove("is-open");
  openingReveal.setAttribute("aria-hidden", "true");
  openBtn.setAttribute("aria-expanded", "false");
}

whatsappOpen.addEventListener("click", function () {
  whatsappDialog.showModal();
  whatsappOpen.setAttribute("aria-expanded", "true");
});

function closeWhatsAppDialog() {
  if (whatsappDialog.open) {
    whatsappDialog.close();
  }

  whatsappOpen.setAttribute("aria-expanded", "false");
}

whatsappClose.addEventListener("click", closeWhatsAppDialog);

whatsappDialog.addEventListener("close", function () {
  whatsappOpen.setAttribute("aria-expanded", "false");
});

whatsappDialog.addEventListener("cancel", function (event) {
  event.preventDefault();
  closeWhatsAppDialog();
});

document.addEventListener("keydown", function (event) {
  if (event.key === "Escape") {
    closeWhatsAppDialog();
  }
});

document.documentElement.classList.add("motion-ready");
if ("IntersectionObserver" in window) {
  const slideObserver = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      entry.target.classList.toggle("is-active", entry.isIntersecting);

      if (entry.target === detailsSection && entry.isIntersecting) {
        resetOpening();
      }
    });
  }, { threshold: 0.2 });

  slideSections.forEach(function (section) {
    slideObserver.observe(section);
  });

  const revealObserver = new IntersectionObserver(function (entries, observer) {
    entries.forEach(function (entry) {
      if (!entry.isIntersecting) {
        return;
      }

      if (entry.target === detailsSection) {
        detailsRoll.classList.add("is-open");
      } else {
        entry.target.classList.add("is-visible");
      }

      observer.unobserve(entry.target);
    });
  }, { threshold: 0.18 });

  revealObserver.observe(detailsSection);
  revealElements.forEach(function (element) {
    revealObserver.observe(element);
  });
} else {
  detailsRoll.classList.add("is-open");
  slideSections.forEach(function (section) {
    section.classList.add("is-active");
  });
  revealElements.forEach(function (element) {
    element.classList.add("is-visible");
  });
}

const weddingDate = new Date("2027-02-28T17:00:00+05:30").getTime();
const daysElement = document.getElementById("days");
const hoursElement = document.getElementById("hours");
const minutesElement = document.getElementById("minutes");
const secondsElement = document.getElementById("seconds");

function updateCountdown() {
  const difference = weddingDate - Date.now();

  if (difference <= 0) {
    daysElement.textContent = "00";
    hoursElement.textContent = "00";
    minutesElement.textContent = "00";
    secondsElement.textContent = "00";
    return;
  }

  const days = Math.floor(difference / (1000 * 60 * 60 * 24));
  const hours = Math.floor((difference / (1000 * 60 * 60)) % 24);
  const minutes = Math.floor((difference / (1000 * 60)) % 60);
  const seconds = Math.floor((difference / 1000) % 60);

  daysElement.textContent = String(days).padStart(2, "0");
  hoursElement.textContent = String(hours).padStart(2, "0");
  minutesElement.textContent = String(minutes).padStart(2, "0");
  secondsElement.textContent = String(seconds).padStart(2, "0");
}

updateCountdown();
setInterval(updateCountdown, 1000);
