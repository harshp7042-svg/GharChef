const CACHE_NAME = 'gharchef-v10.0.0';
const ASSETS_TO_CACHE = [
  "./",
  "./index.html",
  "./styles.css",
  "./recipes.js",
  "./app.js",
  "./manifest.json",
  "./icons/icon.svg",
  "./icons/icon-192.png",
  "./icons/icon-512.png",
  "./images/adrak-elaichi-masala-chai.jpg",
  "./images/aloo-gobhi.jpg",
  "./images/aloo-paratha.jpg",
  "./images/arrabbiata-penne-pasta.jpg",
  "./images/balanced-moong-dal-khichdi.jpg",
  "./images/boiled-egg-sprouts-salad.jpg",
  "./images/bombay-grilled-cheese-sandwich.jpg",
  "./images/bun-maska-cutting-chai.jpg",
  "./images/cafe-style-cold-coffee.jpg",
  "./images/classic-veg-cheese-burger.jpg",
  "./images/creamy-corn-spinach-sandwich.jpg",
  "./images/creamy-white-sauce-pasta.jpg",
  "./images/crispy-chicken-burger.jpg",
  "./images/crispy-chilli-potato.jpg",
  "./images/crispy-paneer-burger.jpg",
  "./images/crispy-peri-peri-fries.jpg",
  "./images/desi-aloo-tikki-burger.jpg",
  "./images/df-crispy-tawa-bread-pizza.jpg",
  "./images/df-hot-cafe-coffee.jpg",
  "./images/df-kurkure-fried-momos.jpg",
  "./images/df-loaded-kulhad-pizza.jpg",
  "./images/df-no-bake-cheese-cupcake-jar.jpg",
  "./images/df-no-bake-tiramisu-cup.jpg",
  "./images/df-paneer-egg-kathi-roll.jpg",
  "./images/df-steamed-momos-chutney.jpg",
  "./images/df-street-egg-bread-omelette.jpg",
  "./images/dhaba-style-dal-tadka.jpg",
  "./images/grilled-tikka-protein-wrap.jpg",
  "./images/high-protein-besan-chilla.jpg",
  "./images/home-style-butter-chicken.jpg",
  "./images/home-style-chicken-curry.jpg",
  "./images/indori-kanda-poha.jpg",
  "./images/instant-rava-idli.jpg",
  "./images/jeera-rice.jpg",
  "./images/kadhai-paneer.jpg",
  "./images/mango-banana-shake.jpg",
  "./images/masala-dosa-aloo.jpg",
  "./images/masala-omelette-toast.jpg",
  "./images/oats-peanut-butter-smoothie.jpg",
  "./images/one-pot-egg-biryani.jpg",
  "./images/paneer-bhurji.jpg",
  "./images/paneer-butter-masala.jpg",
  "./images/quick-chole-bhature.jpg",
  "./images/quick-home-sambhar.jpg",
  "./images/quick-suji-halwa.jpg",
  "./images/rajma-masala.jpg",
  "./images/south-indian-lemon-rice.jpg",
  "./images/street-style-egg-burger.jpg",
  "./images/street-style-masala-maggi.jpg",
  "./images/veg-cheese-grilled-sandwich.jpg",
  "./images/veg-fried-rice.jpg",
  "./images/vegetable-rava-upma.jpg",
  "./images/actions/assemble-burger.jpg",
  "./images/actions/blend.jpg",
  "./images/actions/boil-simmer.jpg",
  "./images/actions/cheese-melt.jpg",
  "./images/actions/chill-fridge.jpg",
  "./images/actions/chopping.jpg",
  "./images/actions/flip-crispy.jpg",
  "./images/actions/marinate.jpg",
  "./images/actions/mixing-bowl.jpg",
  "./images/actions/packing.jpg",
  "./images/actions/pan-fry.jpg",
  "./images/actions/plating.jpg",
  "./images/actions/shaping-patty.jpg",
  "./images/actions/steam.jpg",
  "./images/actions/tadka.jpg",
  "./images/actions/toasting-bread.jpg"
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(ASSETS_TO_CACHE))
  );
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(
        keys
          .filter((key) => key !== CACHE_NAME)
          .map((key) => caches.delete(key))
      )
    )
  );
  self.clients.claim();
});

self.addEventListener('fetch', (event) => {
  if (event.request.method !== 'GET') return;

  event.respondWith(
    caches.match(event.request).then((cachedResponse) => {
      if (cachedResponse) {
        return cachedResponse;
      }
      return fetch(event.request)
        .then((networkResponse) => {
          if (
            networkResponse &&
            networkResponse.status === 200 &&
            networkResponse.type === 'basic'
          ) {
            const responseClone = networkResponse.clone();
            caches.open(CACHE_NAME).then((cache) => {
              cache.put(event.request, responseClone);
            });
          }
          return networkResponse;
        })
        .catch(() => {
          if (event.request.mode === 'navigate') {
            return caches.match('./index.html');
          }
        });
    })
  );
});
