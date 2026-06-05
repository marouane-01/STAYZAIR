import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

// Update to your production domain before deploying.
const BASE_URL = 'https://www.stayzair.ma';

const ORG_ID  = `${BASE_URL}/#organization`;
const SITE_ID = `${BASE_URL}/#website`;

// ── Per-route SEO configuration ───────────────────────────────────────────────
const ROUTES = {
  '/': {
    title: "STAYZAIR \u2014 Trouvez votre s\u00e9jour id\u00e9al au Maroc",
    description:
      "D\u00e9couvrez des studios, appartements et villas uniques \u00e0 louer \u00e0 Casablanca et partout au Maroc. R\u00e9servez facilement votre prochain s\u00e9jour.",
    jsonLd: {
      '@context': 'https://schema.org',
      '@type': 'WebSite',
      '@id': SITE_ID,
      url: BASE_URL,
      name: 'STAYZAIR',
      description: "Plateforme de location d\u2019h\u00e9bergements au Maroc",
      publisher: { '@id': ORG_ID },
      potentialAction: {
        '@type': 'SearchAction',
        target: {
          '@type': 'EntryPoint',
          urlTemplate: `${BASE_URL}/search?q={search_term_string}`,
        },
        'query-input': 'required name=search_term_string',
      },
    },
  },

  '/properties': {
    title: "Nos Propri\u00e9t\u00e9s \u2014 STAYZAIR",
    description:
      "Explorez notre s\u00e9lection d\u2019appartements, studios et villas \u00e0 louer au Maroc. Filtrez par type, prix et localisation pour trouver votre h\u00e9bergement id\u00e9al.",
    jsonLd: {
      '@context': 'https://schema.org',
      '@type': 'WebPage',
      '@id': `${BASE_URL}/properties`,
      url: `${BASE_URL}/properties`,
      name: "Nos Propri\u00e9t\u00e9s \u2014 STAYZAIR",
      isPartOf: { '@id': SITE_ID },
      breadcrumb: {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Accueil', item: BASE_URL },
          { '@type': 'ListItem', position: 2, name: "Propri\u00e9t\u00e9s", item: `${BASE_URL}/properties` },
        ],
      },
    },
  },

  '/search': {
    title: "Recherche d\u2019h\u00e9bergements \u2014 STAYZAIR",
    description:
      "Recherchez parmi des centaines d\u2019h\u00e9bergements disponibles au Maroc. Trouvez le logement parfait selon vos dates, votre budget et votre destination.",
    jsonLd: {
      '@context': 'https://schema.org',
      '@type': 'WebPage',
      '@id': `${BASE_URL}/search`,
      url: `${BASE_URL}/search`,
      name: "Recherche \u2014 STAYZAIR",
      isPartOf: { '@id': SITE_ID },
      breadcrumb: {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Accueil', item: BASE_URL },
          { '@type': 'ListItem', position: 2, name: 'Recherche', item: `${BASE_URL}/search` },
        ],
      },
    },
  },

  '/about': {
    title: "\u00c0 Propos \u2014 STAYZAIR",
    description:
      "D\u00e9couvrez l\u2019\u00e9quipe derri\u00e8re STAYZAIR et notre mission de rendre la location immobili\u00e8re simple, transparente et accessible partout au Maroc.",
    jsonLd: {
      '@context': 'https://schema.org',
      '@type': 'AboutPage',
      '@id': `${BASE_URL}/about`,
      url: `${BASE_URL}/about`,
      name: "\u00c0 Propos \u2014 STAYZAIR",
      isPartOf: { '@id': SITE_ID },
      publisher: { '@id': ORG_ID },
      breadcrumb: {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Accueil', item: BASE_URL },
          { '@type': 'ListItem', position: 2, name: "\u00c0 Propos", item: `${BASE_URL}/about` },
        ],
      },
    },
  },

  '/contact': {
    title: 'Contact \u2014 STAYZAIR',
    description:
      "Contactez l\u2019\u00e9quipe STAYZAIR pour toute question, demande de r\u00e9servation ou assistance. Nous r\u00e9pondons dans les plus brefs d\u00e9lais.",
    jsonLd: {
      '@context': 'https://schema.org',
      '@type': 'ContactPage',
      '@id': `${BASE_URL}/contact`,
      url: `${BASE_URL}/contact`,
      name: 'Contact \u2014 STAYZAIR',
      isPartOf: { '@id': SITE_ID },
      breadcrumb: {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Accueil', item: BASE_URL },
          { '@type': 'ListItem', position: 2, name: 'Contact', item: `${BASE_URL}/contact` },
        ],
      },
    },
  },

  '/services': {
    title: 'Nos Services \u2014 STAYZAIR',
    description:
      "D\u00e9couvrez l\u2019ensemble des services de location et d\u2019h\u00e9bergement propos\u00e9s par STAYZAIR : gestion de propri\u00e9t\u00e9, conciergerie, assistance 24h/24.",
    jsonLd: {
      '@context': 'https://schema.org',
      '@type': 'WebPage',
      '@id': `${BASE_URL}/services`,
      url: `${BASE_URL}/services`,
      name: 'Nos Services \u2014 STAYZAIR',
      isPartOf: { '@id': SITE_ID },
      breadcrumb: {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Accueil', item: BASE_URL },
          { '@type': 'ListItem', position: 2, name: 'Services', item: `${BASE_URL}/services` },
        ],
      },
    },
  },

  '/blog': {
    title: 'Blog \u2014 STAYZAIR',
    description:
      "Conseils de voyage, astuces de location et actualit\u00e9s immobili\u00e8res au Maroc. Le blog STAYZAIR pour pr\u00e9parer votre prochain s\u00e9jour.",
    jsonLd: {
      '@context': 'https://schema.org',
      '@type': 'Blog',
      '@id': `${BASE_URL}/blog`,
      url: `${BASE_URL}/blog`,
      name: 'Blog \u2014 STAYZAIR',
      isPartOf: { '@id': SITE_ID },
      publisher: { '@id': ORG_ID },
      breadcrumb: {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Accueil', item: BASE_URL },
          { '@type': 'ListItem', position: 2, name: 'Blog', item: `${BASE_URL}/blog` },
        ],
      },
    },
  },

  '/faq': {
    title: 'FAQ \u2014 Questions Fr\u00e9quentes \u2014 STAYZAIR',
    description:
      "R\u00e9ponses \u00e0 toutes vos questions sur la r\u00e9servation, l\u2019annulation, le paiement et le s\u00e9jour avec STAYZAIR.",
    jsonLd: {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      '@id': `${BASE_URL}/faq`,
      url: `${BASE_URL}/faq`,
      name: 'FAQ \u2014 STAYZAIR',
      isPartOf: { '@id': SITE_ID },
      breadcrumb: {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Accueil', item: BASE_URL },
          { '@type': 'ListItem', position: 2, name: 'FAQ', item: `${BASE_URL}/faq` },
        ],
      },
      mainEntity: [
        {
          '@type': 'Question',
          name: 'Comment r\u00e9server une propri\u00e9t\u00e9 sur STAYZAIR ?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: "R\u00e9server une propri\u00e9t\u00e9 sur STAYZAIR est simple. Commencez par rechercher votre destination et vos dates. Parcourez les propri\u00e9t\u00e9s disponibles, s\u00e9lectionnez celle qui vous convient et cliquez sur \u00ab\u00a0R\u00e9server\u00a0\u00bb. Suivez les \u00e9tapes pour finaliser votre r\u00e9servation et votre paiement.",
          },
        },
        {
          '@type': 'Question',
          name: "Quelle est la politique d\u2019annulation ?",
          acceptedAnswer: {
            '@type': 'Answer',
            text: "Notre politique d\u2019annulation varie selon la propri\u00e9t\u00e9 et le moment de votre annulation. En g\u00e9n\u00e9ral, vous pouvez annuler jusqu\u2019\u00e0 24 heures avant l\u2019arriv\u00e9e pour un remboursement complet. Certaines propri\u00e9t\u00e9s peuvent avoir des politiques diff\u00e9rentes, qui seront clairement indiqu\u00e9es lors de la r\u00e9servation.",
          },
        },
        {
          '@type': 'Question',
          name: 'Comment contacter le propri\u00e9taire ?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: "Une fois votre r\u00e9servation confirm\u00e9e, vous aurez acc\u00e8s aux coordonn\u00e9es du propri\u00e9taire via notre syst\u00e8me de messagerie. Vous pouvez l\u2019utiliser pour poser des questions, coordonner votre arriv\u00e9e ou discuter de besoins particuliers.",
          },
        },
        {
          '@type': 'Question',
          name: 'Quels moyens de paiement acceptez-vous ?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Nous acceptons toutes les principales cartes de cr\u00e9dit (Visa, MasterCard, American Express), PayPal et, dans certains cas, les virements bancaires. Les moyens de paiement peuvent varier selon la r\u00e9gion et la propri\u00e9t\u00e9.',
          },
        },
        {
          '@type': 'Question',
          name: "Comment puis-je acc\u00e9der \u00e0 ma propri\u00e9t\u00e9 r\u00e9serv\u00e9e ?",
          acceptedAnswer: {
            '@type': 'Answer',
            text: "Les proc\u00e9dures d\u2019acc\u00e8s varient selon la propri\u00e9t\u00e9. Certaines propri\u00e9t\u00e9s offrent un acc\u00e8s autonome avec des codes d\u2019entr\u00e9e, tandis que d\u2019autres peuvent n\u00e9cessiter une rencontre avec l\u2019h\u00f4te. Les instructions d\u00e9taill\u00e9es vous seront fournies apr\u00e8s la confirmation de votre r\u00e9servation.",
          },
        },
        {
          '@type': 'Question',
          name: 'Que faire en cas de probl\u00e8me pendant mon s\u00e9jour ?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: "Si vous rencontrez des probl\u00e8mes pendant votre s\u00e9jour, veuillez contacter imm\u00e9diatement le propri\u00e9taire via notre syst\u00e8me de messagerie. Pour les urgences, vous pouvez \u00e9galement contacter notre \u00e9quipe de support disponible 24h/24 et 7j/7.",
          },
        },
      ],
    },
  },
};

// ── DOM helpers ───────────────────────────────────────────────────────────────
function ensureMeta(property, isProperty = false) {
  const attr = isProperty ? 'property' : 'name';
  let el = document.querySelector(`meta[${attr}="${property}"]`);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attr, property);
    document.head.appendChild(el);
  }
  return el;
}

function ensureLink(rel) {
  let el = document.querySelector(`link[rel="${rel}"]`);
  if (!el) {
    el = document.createElement('link');
    el.setAttribute('rel', rel);
    document.head.appendChild(el);
  }
  return el;
}

// ── SEO Component ─────────────────────────────────────────────────────────────
export default function SEO() {
  const { pathname } = useLocation();

  useEffect(() => {
    const config = ROUTES[pathname] ?? ROUTES['/'];
    const canonical = `${BASE_URL}${pathname === '/' ? '' : pathname}`;

    // Title
    document.title = config.title;

    // Meta description
    ensureMeta('description').setAttribute('content', config.description);

    // Canonical link
    ensureLink('canonical').setAttribute('href', canonical);

    // Open Graph
    ensureMeta('og:url',         true).setAttribute('content', canonical);
    ensureMeta('og:title',       true).setAttribute('content', config.title);
    ensureMeta('og:description', true).setAttribute('content', config.description);

    // Twitter Card
    ensureMeta('twitter:title').setAttribute('content', config.title);
    ensureMeta('twitter:description').setAttribute('content', config.description);

    // Per-page JSON-LD — replace on every navigation
    const existing = document.getElementById('page-jsonld');
    if (existing) existing.remove();

    if (config.jsonLd) {
      const script = document.createElement('script');
      script.type = 'application/ld+json';
      script.id   = 'page-jsonld';
      script.textContent = JSON.stringify(config.jsonLd);
      document.head.appendChild(script);
    }
  }, [pathname]);

  return null;
}
