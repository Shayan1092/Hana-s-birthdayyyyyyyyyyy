const suhanaPhotos = ["hana-01.jpg", "hana-02.jpg", "hana-03.jpg", "hana-04.jpg", "hana-05.webp", "hana-06.jpg", "hana-07.jpg", "hana-08.jpg", "hana-09.jpg", "hana-10.jpg", "hana-11.jpeg", "hana-12.jpeg", "hana-13.jpeg", "hana-14.jpeg", "hana-15.jpeg", "hana-16.jpeg",  "hana-17.jpeg", "hana-18.jpeg", "hana-19.jpeg", "hana-20.jpeg", "hana-21.jpeg", "hana-22.jpeg", "hana-23.jpeg"];
const couplePhotos = ["us-01.jpeg", "us-02.jpeg", "us-03.jpeg", "us-04.jpeg", "us-05.jpeg", "us-06.jpeg", "us-07.jpeg", "us-08.jpeg", "us-09.jpeg", "us-10.jpeg", "us-11.jpeg", "us-12.jpeg", "us-13.jpeg", "us-14.jpeg", "us-15.jpeg"];

const photoSets = {
  suhana: { element: document.getElementById('suhanaGallery'), folder: 'suhana', files: suhanaPhotos },
  couple: { element: document.getElementById('coupleGallery'), folder: 'us', files: couplePhotos.filter((_, index) => ![2, 3, 4].includes(index)) },
  cosplay: { element: document.getElementById('cosplayGallery'), folder: 'us', files: [couplePhotos[2], couplePhotos[3], couplePhotos[4], couplePhotos[0]] }
};

let activePhotos = [];
let activePhotoIndex = 0;

function addGallery(set, label) {
  if (!set.element) return;
  set.files.forEach((file, index) => {
    const figure = document.createElement('figure');
    figure.className = 'photo-card reveal';
    figure.tabIndex = 0;
    figure.setAttribute('role', 'button');
    figure.setAttribute('aria-label', `Open photograph ${index + 1} in ${label}`);

    const image = document.createElement('img');
    image.src = `assets/${set.folder}/${encodeURIComponent(file).replaceAll('%2F', '/')}`;
    image.alt = `${label}, photograph ${index + 1}`;
    image.loading = 'lazy';
    image.decoding = 'async';

    const caption = document.createElement('figcaption');
    caption.textContent = label === 'Hana' ? 'A little moment of you' : label === 'A day together' ? 'A day together' : 'From our cosplay day';
    figure.append(image, caption);
    figure.addEventListener('click', () => openLightbox(set.files.map(name => `assets/${set.folder}/${encodeURIComponent(name)}`), index));
    figure.addEventListener('keydown', event => {
      if (event.key === 'Enter' || event.key === ' ') {
        event.preventDefault();
        figure.click();
      }
    });
    set.element.appendChild(figure);
  });
}

addGallery(photoSets.suhana, 'Hana');
addGallery(photoSets.couple, 'A day together');
addGallery(photoSets.cosplay, 'Our cosplay day');

const menuToggle = document.getElementById('menuToggle');
const chapterNav = document.getElementById('chapterNav');
if (menuToggle && chapterNav) {
  menuToggle.addEventListener('click', () => {
    const isOpen = chapterNav.classList.toggle('open');
    menuToggle.setAttribute('aria-expanded', String(isOpen));
    menuToggle.setAttribute('aria-label', isOpen ? 'Close chapter menu' : 'Open chapter menu');
  });
  chapterNav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
    chapterNav.classList.remove('open');
    menuToggle.setAttribute('aria-expanded', 'false');
    menuToggle.setAttribute('aria-label', 'Open chapter menu');
  }));
}

const intro = document.getElementById('introScreen');
const envelope = document.getElementById('envelope');
const firstLetter = document.getElementById('firstLetter');
const openLetter = document.getElementById('openLetter');
const enterSite = document.getElementById('enterSite');
let letterOpened = false;

function openEnvelope() {
  if (letterOpened) return;
  letterOpened = true;
  envelope.classList.add('open');
  openLetter.hidden = true;
  document.querySelector('.envelope-instruction').textContent = 'A letter, just for you.';
  window.setTimeout(() => {
    document.querySelector('.envelope-wrap').style.opacity = '0';
    document.querySelector('.envelope-wrap').style.transform = 'translateY(-15px)';
    firstLetter.classList.add('show');
    firstLetter.setAttribute('aria-hidden', 'false');
  }, 850);
}

envelope.addEventListener('click', openEnvelope);
envelope.addEventListener('keydown', event => {
  if (event.key === 'Enter' || event.key === ' ') {
    event.preventDefault();
    openEnvelope();
  }
});
openLetter.addEventListener('click', openEnvelope);
enterSite.addEventListener('click', () => {
  // The visitor's tap is the best available chance to start Spotify playback.
  // Browsers may still require a tap inside Spotify's own player for audible sound.
  if (spotifyFrame && musicToggle) {
    spotifyFrame.hidden = false;
    musicToggle.setAttribute('aria-expanded', 'true');
    musicToggle.setAttribute('aria-label', 'Hide music player');
  }
  intro.classList.add('leaving');
  document.body.classList.remove('locked');
  window.setTimeout(() => {
    intro.style.display = 'none';
    document.getElementById('siteHeader').classList.add('ready');
    document.querySelectorAll('.reveal').forEach(el => observer.observe(el));
  }, 1000);
});

const revealObserver = 'IntersectionObserver' in window;
const observer = revealObserver ? new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 }) : null;
if (!revealObserver) document.querySelectorAll('.reveal').forEach(el => el.classList.add('visible'));

const lightbox = document.getElementById('lightbox');
const lightboxImage = document.getElementById('lightboxImage');
const lightboxCount = document.getElementById('lightboxCount');
function showLightboxImage() {
  lightboxImage.src = activePhotos[activePhotoIndex];
  lightboxCount.textContent = `${activePhotoIndex + 1} / ${activePhotos.length}`;
}
function openLightbox(photos, index) {
  activePhotos = photos;
  activePhotoIndex = index;
  showLightboxImage();
  lightbox.classList.add('open');
  lightbox.setAttribute('aria-hidden', 'false');
  document.body.style.overflow = 'hidden';
  document.getElementById('lightboxClose').focus();
}
function closeLightbox() {
  lightbox.classList.remove('open');
  lightbox.setAttribute('aria-hidden', 'true');
  lightboxImage.src = '';
  document.body.style.overflow = '';
}
function moveLightbox(direction) {
  activePhotoIndex = (activePhotoIndex + direction + activePhotos.length) % activePhotos.length;
  showLightboxImage();
}
document.getElementById('lightboxClose').addEventListener('click', closeLightbox);
document.getElementById('lightboxPrev').addEventListener('click', () => moveLightbox(-1));
document.getElementById('lightboxNext').addEventListener('click', () => moveLightbox(1));
lightbox.addEventListener('click', event => { if (event.target === lightbox) closeLightbox(); });

const noteModal = document.getElementById('noteModal');
const noteTitle = document.getElementById('noteTitle');
const noteText = document.getElementById('noteText');
document.querySelectorAll('.little-card').forEach(card => {
  card.addEventListener('click', () => {
    noteTitle.textContent = card.querySelector('.little-title').textContent;
    noteText.textContent = card.dataset.note;
    noteModal.classList.add('open');
    noteModal.setAttribute('aria-hidden', 'false');
    document.getElementById('noteClose').focus();
  });
});
function closeNote() {
  noteModal.classList.remove('open');
  noteModal.setAttribute('aria-hidden', 'true');
}
document.getElementById('noteClose').addEventListener('click', closeNote);
noteModal.addEventListener('click', event => { if (event.target === noteModal) closeNote(); });

const musicToggle = document.getElementById('musicToggle');
const spotifyFrame = document.getElementById('spotifyFrame');
musicToggle.addEventListener('click', () => {
  const willOpen = spotifyFrame.hidden;
  spotifyFrame.hidden = !willOpen;
  musicToggle.setAttribute('aria-expanded', String(willOpen));
  musicToggle.setAttribute('aria-label', willOpen ? 'Hide music player' : 'Show music player');
});

document.addEventListener('keydown', event => {
  if (event.key === 'Escape') {
    if (lightbox.classList.contains('open')) closeLightbox();
    if (noteModal.classList.contains('open')) closeNote();
  }
  if (lightbox.classList.contains('open')) {
    if (event.key === 'ArrowLeft') moveLightbox(-1);
    if (event.key === 'ArrowRight') moveLightbox(1);
  }
});

// Spotify playback is requested after the visitor taps Come in; browser autoplay rules may still require Play inside the embed.
