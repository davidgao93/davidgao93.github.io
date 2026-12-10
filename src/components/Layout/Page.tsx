import Head from 'next/head';
import {FC, memo, PropsWithChildren} from 'react';

import {resume, SITE_URL, socials} from '../../data/site';

const title = `${resume.basics.name} · Education Engineer & Curriculum Developer`;
const description =
  'David Gao builds hands-on technical training on AWS, Kubernetes and data platforms, and the Python tooling that provisions labs, grades certifications automatically and coaches learners with AI.';
const ogImage = `${SITE_URL}/og-image.png`;

/** schema.org Person data, so search engines and AI agents can read the profile directly. */
const personJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  name: 'Yuan (David) Gao',
  alternateName: 'David Gao',
  url: SITE_URL,
  email: `mailto:${resume.basics.email}`,
  jobTitle: resume.experience[0].roles[0].title,
  worksFor: {'@type': 'Organization', name: 'Strategy (formerly MicroStrategy)'},
  address: {'@type': 'PostalAddress', addressLocality: 'Fairfax', addressRegion: 'VA', addressCountry: 'US'},
  alumniOf: {'@type': 'CollegeOrUniversity', name: resume.education[0].school},
  knowsLanguage: ['English', 'French', 'Mandarin Chinese'],
  knowsAbout: [
    'Education engineering',
    'Curriculum development',
    'AWS',
    'Kubernetes',
    'Python',
    'Automated grading',
    'LLMs',
  ],
  sameAs: [socials.linkedin, socials.github],
  description,
};

const Page: FC<PropsWithChildren> = memo(({children}) => (
  <>
    <Head>
      <title>{title}</title>
      <meta content={description} name="description" />
      <meta content="width=device-width, initial-scale=1" name="viewport" />
      <meta content="#050d18" name="theme-color" />
      <link href={SITE_URL} key="canonical" rel="canonical" />

      <link href="/favicon.ico" rel="icon" sizes="any" />
      <link href="/icon-192.png" rel="icon" sizes="192x192" type="image/png" />
      <link href="/icon-192.png" rel="apple-touch-icon" />
      <link href="/site.webmanifest" rel="manifest" />
      <link href="/David_Gao_Resume.md" rel="alternate" title="Resume (Markdown)" type="text/markdown" />
      <link href="/resume.json" rel="alternate" title="Resume (JSON)" type="application/json" />

      <meta content="profile" property="og:type" />
      <meta content={title} property="og:title" />
      <meta content={description} property="og:description" />
      <meta content={SITE_URL} property="og:url" />
      <meta content={ogImage} property="og:image" />
      <meta content="1200" property="og:image:width" />
      <meta content="630" property="og:image:height" />
      <meta content="David Gao — Education Engineer & Senior Curriculum Developer" property="og:image:alt" />

      <meta content="summary_large_image" name="twitter:card" />
      <meta content={title} name="twitter:title" />
      <meta content={description} name="twitter:description" />
      <meta content={ogImage} name="twitter:image" />

      <script
        dangerouslySetInnerHTML={{__html: JSON.stringify(personJsonLd)}}
        key="person-jsonld"
        type="application/ld+json"
      />
    </Head>
    {children}
  </>
));

export default Page;
