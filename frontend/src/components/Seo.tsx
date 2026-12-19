import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { getProgramBySlug } from '../data/programs';
import { getBlogPostBySlug } from '../data/blogPosts';

// Keep canonical URLs on the final www host used by the production domain.
const SITE_URL = 'https://www.stemforge.co.ke';
const DEFAULT_TITLE = 'STEMForge Kenya | Coding, AI, Robotics & Technology Education';
const DEFAULT_DESCRIPTION = 'Explore practical coding, AI, robotics and technology education in Kenya. STEMForge partners with schools on hands-on programmes that build future-ready skills.';

const routeMeta: Record<string, { title: string; description: string }> = {
  '/': { title: DEFAULT_TITLE, description: DEFAULT_DESCRIPTION },
  '/about': {
    title: 'About STEMForge | Technology & STEM Education in Kenya',
    description: 'Discover STEMForge’s approach to practical technology education, coding, artificial intelligence, robotics and innovation for schools in Kenya.'
  },
  '/age': {
    title: 'Technology Learning Pathways for Students | STEMForge Kenya',
    description: 'Explore age-aware learning pathways in coding, AI, robotics and technology, designed to help students build practical skills and confidence.'
  },
  '/programs': {
    title: 'Coding, AI & Robotics Programmes for Schools in Kenya | STEMForge',
    description: 'Explore school-based programmes in coding, Python, software development, AI literacy, robotics, physical computing and entrepreneurship across Kenya.'
  },
  '/resources': {
    title: 'Coding, AI & STEM Learning Resources | STEMForge Kenya',
    description: 'Explore practical learning resources on programming, artificial intelligence, robotics, computing, digital skills and technology education.'
  },
  '/journal': {
    title: 'Technology, Coding & AI Education Insights | STEMForge Journal',
    description: 'Read insights on coding education, artificial intelligence, robotics, digital skills, STEM learning and the future of technology in Kenya.'
  },
  '/contact': {
    title: 'Contact STEMForge | School Coding, AI & Robotics Partnerships',
    description: 'Talk to STEMForge about coding classes, AI literacy, robotics programmes, technology training and practical STEM partnerships for your school in Kenya.'
  },
  '/faq': {
    title: 'STEMForge FAQs | Coding, AI & Robotics Programmes in Kenya',
    description: 'Find answers about STEMForge school programmes, coding and AI learning, robotics activities, delivery, student age groups and partnerships.'
  },
  '/press': {
    title: 'STEMForge Press & Media | Kenya Technology Education',
    description: 'Find official STEMForge information and media resources about practical STEM, coding, AI, robotics and technology education in Kenya.'
  },
  '/terms': { title: 'Terms of Use | STEMForge Kenya', description: 'Read the terms governing access to and use of the STEMForge website.' },
  '/privacy': { title: 'Privacy Policy | STEMForge Kenya', description: 'Read how STEMForge handles information submitted through its website and contact forms.' },
  '/cookies': { title: 'Cookie Policy | STEMForge Kenya', description: 'Learn about cookies and similar technologies used on the STEMForge website.' },
  '/report-abuse': { title: 'Report Abuse | STEMForge Kenya', description: 'Report security, abuse or harmful-content concerns relating to the STEMForge website.' },
  '/sitemap': { title: 'Website Sitemap | STEMForge Kenya', description: 'Browse STEMForge pages covering school programmes, coding, AI, robotics, resources and contact information.' }
};

const programMeta: Record<string, { title: string; description: string }> = {
  'ai-literacy': {
    title: 'AI Literacy & Artificial Intelligence for Schools | STEMForge',
    description: 'A practical AI literacy programme for students aged 14–18. Explore generative AI, prompt engineering, data literacy, responsible AI and prototype development.'
  },
  'coding-development': {
    title: 'Coding & Software Development for Students | STEMForge Kenya',
    description: 'Build practical programming skills through Python, web development, full-stack coding, version control and deployable software projects for students.'
  },
  'robotics-physical-computing': {
    title: 'Robotics, Arduino & Physical Computing for Schools | STEMForge',
    description: 'Hands-on robotics education using Arduino, microcontrollers, sensors, automation and prototyping. Students build and test working robotic systems.'
  },
  'innovation-entrepreneurship': {
    title: 'Innovation & Entrepreneurship Programme for Students | STEMForge',
    description: 'Students practise design thinking, business model validation, customer discovery and venture creation through practical entrepreneurship projects.'
  }
};

function setMeta(name: string, content: string) {
  let element = document.head.querySelector<HTMLMetaElement>('meta[name="' + name + '"]');
  if (!element) { element = document.createElement('meta'); element.name = name; document.head.appendChild(element); }
  element.content = content;
}

function setProperty(property: string, content: string) {
  let element = document.head.querySelector<HTMLMetaElement>('meta[property="' + property + '"]');
  if (!element) { element = document.createElement('meta'); element.setAttribute('property', property); document.head.appendChild(element); }
  element.content = content;
}

function setCanonical(url: string) {
  let element = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
  if (!element) { element = document.createElement('link'); element.rel = 'canonical'; document.head.appendChild(element); }
  element.href = url;
}

function setJsonLd(data: unknown) {
  let element = document.head.querySelector<HTMLScriptElement>('script[data-stemforge-jsonld]');
  if (!element) { element = document.createElement('script'); element.type = 'application/ld+json'; element.dataset.stemforgeJsonld = 'true'; document.head.appendChild(element); }
  element.textContent = JSON.stringify(data);
}

export function Seo() {
  const { pathname } = useLocation();

  useEffect(() => {
    const path = pathname === '/' ? '/' : pathname.replace(/\/$/, '');
    const programMatch = path.match(/^\/programs\/([^/]+)$/);
    const journalMatch = path.match(/^\/journal\/([^/]+)$/);
    const program = programMatch ? getProgramBySlug(programMatch[1]) : undefined;
    const post = journalMatch ? getBlogPostBySlug(journalMatch[1]) : undefined;
    const isNotFound = !program && !post && !routeMeta[path];

    const meta = program
      ? programMeta[program.slug] || { title: program.title + ' | STEMForge Kenya', description: program.summary }
      : post
        ? { title: post.title + ' | STEMForge Journal', description: post.excerpt }
        : routeMeta[path] || { title: 'Page Not Found | STEMForge', description: 'The requested STEMForge page could not be found.' };

    const url = SITE_URL + (path === '/' ? '' : path);
    document.title = meta.title;
    setMeta('description', meta.description);
    setMeta('robots', isNotFound || path === '/report-abuse' ? 'noindex,follow' : 'index,follow');
    setProperty('og:title', meta.title);
    setProperty('og:description', meta.description);
    setProperty('og:type', post ? 'article' : 'website');
    setProperty('og:url', url);
    setProperty('og:site_name', 'STEMForge');
    setProperty('og:image', SITE_URL + '/ceo.png');
    setMeta('twitter:card', 'summary_large_image');
    setMeta('twitter:title', meta.title);
    setMeta('twitter:description', meta.description);
    setMeta('twitter:image', SITE_URL + '/ceo.png');
    if (!isNotFound) setCanonical(url);

    const organization = {
      '@type': 'Organization',
      '@id': SITE_URL + '/#organization',
      name: 'STEMForge',
      url: SITE_URL,
      logo: SITE_URL + '/stemforge.svg',
      areaServed: { '@type': 'Country', name: 'Kenya' },
      knowsAbout: [
        'STEM education',
        'Computer programming',
        'Python programming',
        'Software development',
        'Artificial intelligence',
        'AI literacy',
        'Responsible artificial intelligence',
        'Robotics',
        'Arduino',
        'Physical computing',
        'Automation',
        'Entrepreneurship education',
        'Digital skills'
      ]
    };

    const graph: Record<string, unknown>[] = [
      organization,
      {
        '@type': 'WebSite',
        '@id': SITE_URL + '/#website',
        name: 'STEMForge',
        url: SITE_URL,
        inLanguage: 'en-KE',
        publisher: { '@id': SITE_URL + '/#organization' }
      }
    ];

    if (program) {
      graph.push({
        '@type': 'Course',
        name: program.title,
        description: programMeta[program.slug]?.description || program.summary,
        url,
        provider: { '@id': SITE_URL + '/#organization' },
        educationalLevel: program.age_range,
        inLanguage: 'en'
      });
    }

    if (post) {
      graph.push({
        '@type': 'Article',
        headline: post.title,
        description: post.excerpt,
        datePublished: post.published_at,
        dateModified: post.published_at,
        mainEntityOfPage: url,
        publisher: { '@id': SITE_URL + '/#organization' }
      });
    }

    setJsonLd({ '@context': 'https://schema.org', '@graph': graph });
  }, [pathname]);

  return null;
}
