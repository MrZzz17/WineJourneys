/* global window */
(function () {
  'use strict';

  var CFG = window.SEO_CONFIG;
  if (!CFG) return;

  function absUrl(path) {
    if (!path) return CFG.siteUrl;
    if (/^https?:\/\//i.test(path)) return path;
    return CFG.siteUrl + String(path).replace(/^\//, '');
  }

  function pageUrl(lang) {
    var url = new URL(CFG.siteUrl);
    if (lang && lang !== CFG.defaultLang) {
      url.searchParams.set('lang', lang);
    }
    return url.toString();
  }

  function canonicalUrl() {
    return CFG.siteUrl.replace(/\/?$/, '/');
  }

  function getMetaBlock(lang) {
    var tr = window.TRANSLATIONS;
    if (!tr) return {};
    return (tr[lang] && tr[lang].meta) || (tr[CFG.defaultLang] && tr[CFG.defaultLang].meta) || {};
  }

  function setMetaContent(selector, value) {
    if (value == null || value === '') return;
    document.querySelectorAll(selector).forEach(function (el) {
      el.setAttribute('content', value);
    });
  }

  function setMetaProperty(property, value) {
    if (value == null || value === '') return;
    var el = document.querySelector('meta[property="' + property + '"]');
    if (el) el.setAttribute('content', value);
  }

  function setLinkHref(id, href) {
    var el = document.getElementById(id);
    if (el && href) el.setAttribute('href', href);
  }

  function updateMetaTags(lang) {
    var meta = getMetaBlock(lang);
    var title = meta.title || CFG.siteName;
    var description = meta.description || '';
    var ogTitle = meta.ogTitle != null ? meta.ogTitle : title;
    var ogDescription = meta.ogDescription != null ? meta.ogDescription : description;
    var ogLocale = meta.ogLocale || (lang === 'en' ? 'en_AU' : 'ru_RU');
    var ogImage = absUrl(CFG.images.og);
    var page = pageUrl(lang);
    var canonical = canonicalUrl();

    document.title = title;

    setMetaContent('meta[name="description"]', description);
    if (meta.keywords) setMetaContent('meta[name="keywords"]', meta.keywords);

    setMetaProperty('og:title', ogTitle);
    setMetaProperty('og:description', ogDescription);
    setMetaProperty('og:url', page);
    setMetaProperty('og:image', ogImage);
    setMetaProperty('og:locale', ogLocale);
    setMetaProperty('og:site_name', CFG.siteName);

    setMetaContent('meta[name="twitter:title"]', meta.twitterTitle || ogTitle);
    setMetaContent('meta[name="twitter:description"]', meta.twitterDescription || ogDescription);
    setMetaContent('meta[name="twitter:image"]', ogImage);

    var tr = window.TRANSLATIONS && window.TRANSLATIONS[lang];
    var imageAlt =
      (tr && tr.hero && tr.hero.imgAlt) ||
      (tr && tr.meta && tr.meta.imageAlt) ||
      '';
    if (imageAlt) {
      setMetaProperty('og:image:alt', imageAlt);
      setMetaContent('meta[name="twitter:image:alt"]', imageAlt);
    }

    setLinkHref('canonicalLink', canonical);
    setLinkHref('hreflangRu', pageUrl('ru'));
    setLinkHref('hreflangEn', pageUrl('en'));
    setLinkHref('hreflangDefault', canonical);
  }

  function tourOffers(lang) {
    var tours = [
      {
        id: 'yarra',
        names: {
          ru: 'Частный винный тур — Yarra Valley',
          en: 'Yarra Valley Private Winery Tour'
        },
        regions: ['Yarra Valley', 'Victoria']
      },
      {
        id: 'mornington',
        names: {
          ru: 'Частный винный тур — Mornington Peninsula',
          en: 'Mornington Peninsula Private Winery Tour'
        },
        regions: ['Mornington Peninsula', 'Victoria']
      }
    ];

    return tours.map(function (tour) {
      return {
        '@type': 'TouristTrip',
        '@id': CFG.siteUrl + '#tour-' + tour.id,
        name: tour.names[lang] || tour.names.en,
        description: getMetaBlock(lang).description,
        touristType: lang === 'ru' ? 'Частные гости' : 'Private guests',
        itinerary: {
          '@type': 'ItemList',
          itemListElement: tour.regions.map(function (region, i) {
            return {
              '@type': 'ListItem',
              position: i + 1,
              name: region
            };
          })
        },
        provider: { '@id': CFG.siteUrl + '#organization' },
        offers: {
          '@type': 'Offer',
          priceCurrency: CFG.currency,
          availability: 'https://schema.org/InStock',
          url: CFG.siteUrl + '#tours'
        }
      };
    });
  }

  function buildJsonLd(lang) {
    var meta = getMetaBlock(lang);
    var orgName = lang === 'ru' ? 'A & J Wine Journeys' : 'A & J Wine Journeys';
    var orgDesc = meta.description || '';

    return {
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': ['TravelAgency', 'LocalBusiness'],
          '@id': CFG.siteUrl + '#organization',
          name: CFG.siteName,
          alternateName: CFG.alternateName,
          description: orgDesc,
          url: CFG.siteUrl,
          image: absUrl(CFG.images.hero),
          logo: absUrl(CFG.images.logo),
          email: CFG.email,
          telephone: CFG.phone,
          sameAs: [CFG.instagram, CFG.whatsapp],
          priceRange: CFG.priceRange,
          knowsLanguage: ['Russian', 'English'],
          areaServed: CFG.areasServed.map(function (name) {
            return { '@type': 'AdministrativeArea', name: name };
          }),
          address: {
            '@type': 'PostalAddress',
            addressLocality: CFG.address.locality,
            addressRegion: CFG.address.region,
            addressCountry: CFG.address.country
          }
        },
        {
          '@type': 'WebSite',
          '@id': CFG.siteUrl + '#website',
          url: CFG.siteUrl,
          name: CFG.siteName,
          description: orgDesc,
          inLanguage: ['ru-RU', 'en-AU'],
          publisher: { '@id': CFG.siteUrl + '#organization' }
        },
        {
          '@type': 'WebPage',
          '@id': pageUrl(lang) + '#webpage',
          url: pageUrl(lang),
          name: meta.title || CFG.siteName,
          description: orgDesc,
          isPartOf: { '@id': CFG.siteUrl + '#website' },
          about: { '@id': CFG.siteUrl + '#organization' },
          inLanguage: lang === 'en' ? 'en-AU' : 'ru-RU'
        },
        {
          '@type': 'BreadcrumbList',
          '@id': CFG.siteUrl + '#breadcrumbs',
          itemListElement: [
            {
              '@type': 'ListItem',
              position: 1,
              name: lang === 'ru' ? 'Главная' : 'Home',
              item: CFG.siteUrl
            },
            {
              '@type': 'ListItem',
              position: 2,
              name: lang === 'ru' ? 'Винные туры' : 'Wine tours',
              item: CFG.siteUrl + '#tours'
            }
          ]
        }
      ].concat(tourOffers(lang))
    };
  }

  function updateJsonLd(lang) {
    var el = document.getElementById('jsonLd');
    if (!el) return;
    el.textContent = JSON.stringify(buildJsonLd(lang));
  }

  function syncUrlLangParam(lang) {
    try {
      var url = new URL(window.location.href);
      if (lang === CFG.defaultLang) {
        url.searchParams.delete('lang');
      } else {
        url.searchParams.set('lang', lang);
      }
      var next = url.pathname + url.search + url.hash;
      var current = window.location.pathname + window.location.search + window.location.hash;
      if (next !== current) {
        window.history.replaceState({ lang: lang }, '', next);
      }
    } catch (e) {}
  }

  function updatePageSEO(lang) {
    lang = lang || (window.I18n && window.I18n.getLang()) || CFG.defaultLang;
    updateMetaTags(lang);
    updateJsonLd(lang);
    syncUrlLangParam(lang);
  }

  document.addEventListener('languagechange', function (e) {
    var lang = (e.detail && e.detail.lang) || (window.I18n && window.I18n.getLang());
    updatePageSEO(lang);
  });

  window.SEO = {
    update: updatePageSEO,
    absUrl: absUrl,
    pageUrl: pageUrl,
    canonicalUrl: canonicalUrl
  };
})();
