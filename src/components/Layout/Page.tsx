import Head from 'next/head';
import {FC, memo, PropsWithChildren} from 'react';

import {resume, SITE_URL, socials} from '../../data/site';

const title = `${resume.basics.name} · Curriculum Developer & Education Engineer`;
const description =
  'David Gao builds hands-on technical training on AWS, Kubernetes and data platforms, and the Python tooling that provisions labs, grades certifications automatically and coaches learners with AI.';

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
  knowsAbout: ['Curriculum development', 'AWS', 'Kubernetes', 'Python', 'Automated grading', 'LLMs'],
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
      <link href="/site.webmanifest" rel="manifest" />
      <link href="/DG_Resume_2026.md" rel="alternate" title="Resume (Markdown)" type="text/markdown" />
      <link href="/resume.json" rel="alternate" title="Resume (JSON)" type="application/json" />

      <meta content="profile" property="og:type" />
      <meta content={title} property="og:title" />
      <meta content={description} property="og:description" />
      <meta content={SITE_URL} property="og:url" />
      <meta content="summary" name="twitter:card" />
      <meta content={title} name="twitter:title" />
      <meta content={description} name="twitter:description" />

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
