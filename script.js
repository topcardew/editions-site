const navButtons = document.querySelectorAll('[data-page]');
const pages = document.querySelectorAll('.page');
const desktopNavButtons = document.querySelectorAll('.desktop-nav button');
const mobileNavButtons = document.querySelectorAll('.mobile-nav button');
const mobileMenuToggle = document.getElementById('mobileMenuToggle');
const mobileNav = document.getElementById('mobileNav');

const artists = {
  "M. Davies": {
    bio: "M. Davies works across image, text and small-format print. Their work often deals with landscape, residue and the slowed-down reading of objects.",
    image: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1200&q=80"
  },
  "R. Morgan": {
    bio: "R. Morgan’s editions sit between graphic reduction and documentary reference, often using restrained colour and matter-of-fact layout structures.",
    image: "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?auto=format&fit=crop&w=1200&q=80"
  },
  "E. Lewis": {
    bio: "E. Lewis works with print, writing and installation. Their practice is attentive to symbolic drift, the afterlife of images and rural-industrial memory.",
    image: "https://images.unsplash.com/photo-1494526585095-c41746248156?auto=format&fit=crop&w=1200&q=80"
  },
  "T. Hughes": {
    bio: "T. Hughes produces quiet photographic editions and printed matter focused on architecture, edges of place and understated forms of documentation.",
    image: "https://images.unsplash.com/photo-1511818966892-d7d671e672a2?auto=format&fit=crop&w=1200&q=80"
  }
};

function setActiveNav(page) {
  [...desktopNavButtons, ...mobileNavButtons].forEach((button) => {
    button.classList.toggle('active', button.dataset.page === page);
  });
}

function showPage(page) {
  pages.forEach((section) => {
    section.classList.toggle('active', section.id === `page-${page}`);
  });
  setActiveNav(page);
  mobileNav.classList.add('hidden');
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

navButtons.forEach((button) => {
  button.addEventListener('click', () => {
    showPage(button.dataset.page);
  });
});

mobileMenuToggle.addEventListener('click', () => {
  mobileNav.classList.toggle('hidden');
});

const artistButtons = document.querySelectorAll('.artist-button');
const artistName = document.getElementById('artistName');
const artistBio = document.getElementById('artistBio');
const artistImage = document.getElementById('artistImage');

artistButtons.forEach((button) => {
  button.addEventListener('click', () => {
    const artist = artists[button.dataset.artist];
    artistName.textContent = button.dataset.artist;
    artistBio.textContent = artist.bio;
    artistImage.src = artist.image;
    artistImage.alt = button.dataset.artist;

    artistButtons.forEach((b) => b.classList.remove('active'));
    button.classList.add('active');
  });
});

showPage('landing');
