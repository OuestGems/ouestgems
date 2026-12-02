const productData = {
  "pendentif-main": { name: "Éléonore", category: "Pendentif · Pièce manifeste", price: "330 €", stripe: "https://buy.stripe.com/5kQdR9a6ZekOcB29F008g00", page: "bijoux/eleonore-pendentif-main.html", image: "assets/produits/main-1.png", gallery: ["assets/produits/main-1.png", "assets/produits/main-2.png", "assets/produits/main-3.png", "assets/produits/main-4.png", "assets/produits/main-5.png"], description: "Un pendentif talismanique en argent, façonné autour d’une émeraude verte rectangulaire. La main sculptée et l’œil gravé lui donnent une présence singulière, entre symbole protecteur et pièce de caractère." },
  "collier-cage": { name: "Alma", category: "Collier", price: "320 €", stripe: "https://buy.stripe.com/eVq14na6ZgsWeJa5oK08g01", image: "assets/produits/cage.jpg", page: "bijoux/collier-cage-emeraude.html", gallery: ["assets/produits/cage.jpg", "assets/produits/collier-detail.jpg", "assets/produits/collier-studio.jpg", "assets/produits/collier-porte-lumiere.jpg"], description: "Une spirale d’argent enlace l’émeraude et en révèle les nuances profondes." },
  "pendentif-file": { name: "Diane", category: "Pendentif", price: "360 €", stripe: "https://buy.stripe.com/dRm00j7YRa4yeJa04q08g02", page: "bijoux/diane-emeraude-filee.html", image: "assets/produits/goutte-1.png", gallery: ["assets/produits/goutte-1.png", "assets/produits/goutte-2.png", "assets/produits/goutte-3.png", "assets/produits/goutte-4.png"], description: "Un pendentif lumineux où une émeraude verte est délicatement enveloppée par un fil d’or. Monté sur un cordon noir, il se porte facilement au quotidien et révèle la pierre avec élégance." },
  "bague-branche": { name: "Apolline", category: "Bague", price: "290 €", stripe: "https://buy.stripe.com/eVqfZhenfa4ycB204q08g03", image: "assets/produits/branche.jpg", page: "bijoux/bague-branche-emeraude.html", gallery: ["assets/produits/branche.jpg", "assets/produits/bague-detail.jpg", "assets/produits/bague-portee-main.jpg", "assets/produits/bague-studio-verticale.jpg", "assets/produits/collection-emeraude-hero.jpg"], description: "Une monture en argent aux lignes végétales encadre une émeraude rectangulaire." },
  "bague-griffes": { name: "Cassandre", category: "Pendentif · Pièce manifeste", price: "330 €", stripe: "https://buy.stripe.com/28EdR9djbekOeJa04q08g04", page: "bijoux/cassandre-main-doree.html", image: "assets/produits/griffes-1.png", gallery: ["assets/produits/griffes-1.png", "assets/produits/griffes-2.png", "assets/produits/griffes-3.png", "assets/produits/griffes-4.png"], description: "Un pendentif en or sculpté en forme de main, rehaussé d’une émeraude verte. Une pièce symbolique et lumineuse, pensée pour se porter comme un talisman du quotidien." },
  "pendentif-capsule": { name: "Iris", category: "Pendentif", price: "185 €", stripe: "https://buy.stripe.com/eVq00jgvn6SmeJa4kG08g05", page: "bijoux/iris-emeraude-capsule.html", image: "assets/produits/capsule-1.png", gallery: ["assets/produits/capsule-1.png", "assets/produits/capsule-2.png", "assets/produits/capsule-3.png", "assets/produits/capsule-4.png"], description: "Un pendentif minimaliste en argent, imaginé pour mettre en lumière une émeraude naturelle brute dans un écrin sobre et contemporain." },
  "creation-sur-mesure": { name: "Création sur mesure", category: "Pièce singulière", price: "Sur demande", image: "assets/img/jewelry-hand-emerald-hero.png", description: "Une création imaginée autour de votre émeraude et de votre histoire, accompagnée par la Maison." }
};

const state = { cart: [], favorites: new Set() };
const $ = (selector, root = document) => root.querySelector(selector);
const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];

const menu = $("[data-menu]");
const selectionPanel = $("[data-selection-panel]");
const dialog = $("[data-product-dialog]");

function openPanel(panel) {
  [menu, selectionPanel].forEach((item) => { if (item !== panel) item.classList.remove("open"); });
  panel.classList.add("open");
  panel.setAttribute("aria-hidden", "false");
  document.body.classList.add("panel-open");
}

function closePanels() {
  [menu, selectionPanel].forEach((panel) => { panel.classList.remove("open"); panel.setAttribute("aria-hidden", "true"); });
  document.body.classList.remove("panel-open");
  $$('[data-menu-open]').forEach((button) => button.setAttribute("aria-expanded", "false"));
}

$$('[data-menu-open]').forEach((button) => button.addEventListener("click", () => {
  openPanel(menu);
  button.setAttribute("aria-expanded", "true");
}));
$$('[data-panel-close]').forEach((button) => button.addEventListener("click", closePanels));
$$('.menu-panel a').forEach((link) => link.addEventListener("click", closePanels));

function openProduct(id) {
  const product = productData[id];
  dialog.dataset.activeProduct = id;
  const images = product.gallery || [product.image];
  const mainImage = $("[data-dialog-image]");
  const gallery = $("[data-dialog-gallery]");
  mainImage.src = images[0];
  mainImage.alt = `${product.name} — vue 1 sur ${images.length}`;
  gallery.innerHTML = images.map((image, index) => `<button type="button" class="gallery-thumb${index === 0 ? " active" : ""}" data-gallery-image="${image}" data-gallery-index="${index}" aria-label="Afficher la vue ${index + 1} sur ${images.length}"><img src="${image}" alt="" /></button>`).join("");
  $("[data-dialog-category]").textContent = product.category;
  $("[data-dialog-name]").textContent = product.name;
  $("[data-dialog-description]").textContent = product.description;
  $("[data-dialog-price]").textContent = product.price;
  const paymentLink = $("[data-dialog-payment]");
  paymentLink.href = product.stripe || "mailto:ouestgems.export@gmail.com";
  paymentLink.textContent = product.stripe ? "Payer en ligne ↗" : "Demander le dossier complet ↗";
  dialog.showModal();
}

$("[data-dialog-gallery]").addEventListener("click", (event) => {
  const button = event.target.closest("[data-gallery-image]");
  if (!button) return;
  const product = productData[dialog.dataset.activeProduct];
  const images = product.gallery || [product.image];
  const mainImage = $("[data-dialog-image]");
  mainImage.src = button.dataset.galleryImage;
  mainImage.alt = `${product.name} — vue ${Number(button.dataset.galleryIndex) + 1} sur ${images.length}`;
  $$(".gallery-thumb", dialog).forEach((thumb) => thumb.classList.toggle("active", thumb === button));
});

$$('.product-card[data-product]').forEach((card) => {
  const productLink = $('.card-image', card);
  if (productLink.tagName === 'BUTTON') productLink.addEventListener('click', () => openProduct(card.dataset.product));
  $('.favorite', card).addEventListener('click', (event) => {
    const id = card.dataset.product;
    if (state.favorites.has(id)) state.favorites.delete(id); else state.favorites.add(id);
    event.currentTarget.classList.toggle('active', state.favorites.has(id));
    event.currentTarget.textContent = state.favorites.has(id) ? '♥' : '♡';
    $$('[data-favorites-count]').forEach((node) => node.textContent = state.favorites.size);
  });
});

$('.dialog-close').addEventListener('click', () => dialog.close());
dialog.addEventListener('click', (event) => { if (event.target === dialog) dialog.close(); });
function addToCart(id, showSelection = true) {
  if (!productData[id]) return;
  if (!state.cart.includes(id)) state.cart.push(id);
  $$('[data-cart-count]').forEach((node) => node.textContent = state.cart.length);
  if (showSelection) {
    renderSelection('Votre sélection', state.cart);
    openPanel(selectionPanel);
  }
}

$('[data-add-cart]').addEventListener('click', () => {
  const id = dialog.dataset.activeProduct;
  dialog.close();
  addToCart(id);
});

$$('[data-orbit-add]').forEach((button) => {
  button.addEventListener('click', () => {
    const product = productData[button.dataset.product];
    if (product.page) window.location.href = product.page; else addToCart(button.dataset.product);
  });
});

function renderSelection(title, ids) {
  $('[data-selection-title]').textContent = title;
  const content = $('[data-selection-content]');
  if (!ids.length) {
    content.innerHTML = `<p class="selection-empty">Votre sélection est encore vide.</p>`;
    return;
  }
  content.innerHTML = ids.map((id) => {
    const product = productData[id];
    return `<article class="selection-item"><img src="${product.image}" alt=""><div><h3>${product.name}</h3><p>${product.price}</p></div><span>↗</span></article>`;
  }).join('');
}

$('[data-cart-open]')?.addEventListener('click', () => { renderSelection('Votre sélection', state.cart); openPanel(selectionPanel); });
$('[data-favorites-open]')?.addEventListener('click', () => { renderSelection('Vos favoris', [...state.favorites]); openPanel(selectionPanel); });

const story = $('.collection-story');
const heading = $('[data-story-heading]');
const envelope = $('[data-envelope]');
const flap = $('.envelope-flap');
const cards = $$('.product-card');
const progressBar = $('[data-story-progress]');

const collectionJump = $('[data-collection-jump]');
collectionJump?.addEventListener('change', (event) => {
  if (event.target.value) window.location.href = event.target.value;
});

function clamp(value, min = 0, max = 1) { return Math.max(min, Math.min(max, value)); }
function rangeProgress(value, start, end) { return clamp((value - start) / (end - start)); }

function updateStory() {
  const rect = story.getBoundingClientRect();
  const total = story.offsetHeight - innerHeight;
  const progress = clamp(-rect.top / total);
  progressBar.style.height = `${progress * 100}%`;

  if (innerWidth > 900) {
    const headingFade = rangeProgress(progress, .16, .31);
    heading.style.opacity = 1 - headingFade * .82;
    heading.style.filter = `blur(${headingFade * 7}px)`;
    heading.style.transform = `translateY(${-headingFade * 40}px)`;

    const envelopeOpen = rangeProgress(progress, .17, .38);
    flap.style.transform = `rotateX(${-180 * envelopeOpen}deg)`;
    envelope.style.transform = `translateY(${12 - envelopeOpen * 8}%) scale(${.92 + envelopeOpen * .08})`;
    envelope.style.opacity = 1 - rangeProgress(progress, .5, .65);

    const fan = rangeProgress(progress, .35, .63);
    const spread = rangeProgress(progress, .62, .87);
    cards.forEach((card, index) => {
      const i = index - (cards.length - 1) / 2;
      const fanX = i * 58 * fan;
      const fanY = (190 - Math.abs(i) * 18) * (1 - fan);
      const finalX = i * Math.min(250, innerWidth * .19) * spread;
      const x = fanX * (1 - spread) + finalX;
      const rotation = i * 7 * (1 - spread);
      const scale = .72 + fan * .18 + spread * .08;
      card.style.opacity = clamp(fan * 1.8);
      card.style.transform = `translate(${x}px, ${fanY}px) rotate(${rotation}deg) scale(${scale})`;
    });
  } else {
    heading.style.removeProperty('opacity');
    heading.style.removeProperty('filter');
    heading.style.removeProperty('transform');
    flap.style.removeProperty('transform');
    envelope.style.removeProperty('transform');
    envelope.style.removeProperty('opacity');
    cards.forEach((card) => {
      card.style.removeProperty('opacity');
      card.style.removeProperty('transform');
    });
  }
}

let ticking = false;
addEventListener('scroll', () => {
  if (ticking) return;
  ticking = true;
  requestAnimationFrame(() => { updateStory(); ticking = false; });
}, { passive: true });
addEventListener('resize', updateStory);
updateStory();

document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape') closePanels();
});
