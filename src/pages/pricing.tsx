import type {ReactNode} from 'react';
import clsx from 'clsx';
import Link from '@docusaurus/Link';
import Layout from '@theme/Layout';
import Heading from '@theme/Heading';
import styles from './company.module.css';

const models = [
  {
    title: 'Architecture sprint',
    price: 'Fixed scope',
    text: 'A short engagement to turn a product or integration idea into a technical plan, delivery map, repository structure, and risk list.',
    items: [
      'Product and system boundaries',
      'Stack and infrastructure recommendations',
      'Implementation plan suitable for a team or AI-assisted build',
    ],
  },
  {
    title: 'Foundation build',
    price: 'Project quote',
    text: 'A production-ready first version of a web application, GraphQL platform, internal tool, integration system, or reusable package foundation.',
    items: [
      'Working application and repository setup',
      'Tests, CI, documentation, and deployment path',
      'Handoff notes for future developers',
    ],
  },
  {
    title: 'Modernization and extraction',
    price: 'Scoped phases',
    text: 'We help convert an existing project into a more maintainable architecture or extract reusable libraries from repeated project patterns.',
    items: [
      'Package boundaries and dependency cleanup',
      'Shared runtime libraries and conventions',
      'Incremental migration path with validation',
    ],
  },
  {
    title: 'Long-term engineering support',
    price: 'Monthly retainer',
    text: 'Ongoing architecture, feature delivery, code review, automation, and AI-ready maintenance support for systems that need continuity.',
    items: [
      'Feature implementation and technical direction',
      'CI, release, docs, and quality improvements',
      'Agent guidance that keeps future changes consistent',
    ],
  },
];

export default function Pricing(): ReactNode {
  return (
    <Layout
      title="Pricing"
      description="BootstrapLaboratory engagement models for architecture, full-stack foundations, modernization, integrations, and long-term engineering support.">
      <main className={styles.companyPage}>
        <section className={styles.hero}>
          <div className={styles.heroInner}>
            <div>
              <p className={styles.eyebrow}>Pricing</p>
              <Heading as="h1">Engagement models matched to system scope</Heading>
              <p className={styles.heroText}>
                Serious software work is priced by risk, ownership boundaries,
                delivery constraints, and the amount of future maintenance the
                system needs to support. We start by making that scope visible.
              </p>
            </div>
            <aside className={styles.heroAside}>
              <strong>How pricing works</strong>
              <span>
                We prefer a small discovery step before quoting larger work, so
                the proposal reflects the actual architecture instead of a vague
                page count.
              </span>
            </aside>
          </div>
        </section>

        <section className={styles.section}>
          <div className={styles.grid2}>
            {models.map((model) => (
              <article className={styles.priceCard} key={model.title}>
                <span className={styles.price}>{model.price}</span>
                <Heading as="h2">{model.title}</Heading>
                <p>{model.text}</p>
                <ul>
                  {model.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </section>

        <section className={styles.band}>
          <div>
            <p className={styles.eyebrow}>Next step</p>
            <Heading as="h2">Start with the shape of the system</Heading>
            <p>
              Share the product goal, existing codebase state, integrations,
              timeline, and what kind of team will maintain it afterward. The
              proposal can then focus on the real work.
            </p>
          </div>
          <Link className={clsx(styles.button, styles.primary)} to="/contact">
            Contact BootstrapLaboratory
          </Link>
        </section>
      </main>
    </Layout>
  );
}
