/* global window */
(function () {
  'use strict';

  var ORIGIN = 'https://www.rinawine.com.au';
  var BASE_PATH = '/';
  var SITE_URL = ORIGIN + BASE_PATH;

  window.SEO_CONFIG = {
    origin: ORIGIN,
    basePath: BASE_PATH,
    siteUrl: SITE_URL,
    siteName: 'A & J Wine Journeys',
    alternateName: 'Alex Trips Wine Tours',
    defaultLang: 'ru',
    supportedLangs: ['ru', 'en'],
    email: 'AlexTrips@hotmail.com',
    phone: '+61421047915',
    phoneDisplay: '0421 047 915',
    instagram: 'https://www.instagram.com/alextrips_wine/',
    whatsapp: 'https://wa.me/61421047915',
    address: {
      locality: 'Melbourne',
      region: 'VIC',
      country: 'AU'
    },
    areasServed: [
      'Yarra Valley',
      'Mornington Peninsula',
      'Macedon Ranges',
      'Geelong',
      'Bellarine Peninsula',
      'Victoria, Australia'
    ],
    images: {
      og: 'img/hero-bg.webp?v=2',
      ogFallback: 'img/hero-bg.png?v=2',
      logo: 'img/logo-nav.png?v=3',
      hero: 'img/hero-bg.webp?v=2'
    },
    ogImageWidth: 1200,
    ogImageHeight: 630,
    priceRange: '$$$',
    currency: 'AUD'
  };
})();
