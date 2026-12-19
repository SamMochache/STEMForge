import React from 'react';
import { renderToString } from 'react-dom/server';
import { App } from './App';
import { getSeoMetadata } from './components/Seo';

export { getSeoMetadata };

export const prerenderRoutes = [
  '/',
  '/about',
  '/age',
  '/programs',
  '/programs/ai-literacy',
  '/programs/coding-development',
  '/programs/robotics-physical-computing',
  '/programs/innovation-entrepreneurship',
  '/resources',
  '/journal',
  '/journal/african-students-ai-literacy',
  '/journal/entrepreneurship-education-builds-founders',
  '/journal/teaching-classical-liberal-ideas',
  '/journal/future-skills-gap-kenya',
  '/journal/measuring-human-flourishing-stem',
  '/journal/ai-in-education-tool-or-teacher',
  '/contact',
  '/faq',
  '/press',
  '/terms',
  '/privacy',
  '/cookies',
  '/report-abuse',
  '/sitemap'
];

export function render(url: string) {
  return renderToString(<App staticLocation={url} />);
}
