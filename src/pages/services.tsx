import type {ReactNode} from 'react';
import clsx from 'clsx';
import Link from '@docusaurus/Link';
import Layout from '@theme/Layout';
import Heading from '@theme/Heading';
import styles from './company.module.css';

const services = [
  {
    title: 'Full-stack product foundations',
    text: 'We turn a product idea into a working web system with clear server, client, database, realtime, auth, and deployment boundaries.',
    items: [
      'React, Vite, Relay, and TypeScript web applications',
      'NestJS GraphQL APIs with typed contracts and subscriptions',
      'PostgreSQL, Redis, queues, object storage, and integration points',
    ],
  },
  {
    title: 'Architecture for long-term ownership',
    text: 'We build projects that future developers can understand, test, and extend without needing tribal knowledge.',
    items: [
      'Package boundaries, dependency rules, and conventions',
      'Documentation that explains decisions and operating procedures',
      'Validation paths that make architectural drift visible early',
    ],
  },
  {
    title: 'Monorepo, CI, and release systems',
    text: 'We set up the engineering machine around the product, not as an afterthought.',
    items: [
      'Rush monorepos for applications and reusable packages',
      'GitHub Actions and Dagger-based validation flows',
      'NPM package publishing, docs publishing, and versioned docs',
    ],
  },
  {
    title: 'AI-ready maintenance workflows',
    text: 'We make rules, architecture notes, and task files explicit so human teams and AI agents can continue work consistently.',
    items: [
      'Repository guidance for coding agents',
      'Task planning conventions for larger changes',
      'Readable structure that keeps automation grounded in reality',
    ],
  },
];

export default function Services(): ReactNode {
  return (
    <Layout
      title="Services"
      description="BootstrapLaboratory services for professional web applications, GraphQL systems, integrations, monorepos, CI, and AI-ready maintenance.">
      <main className={styles.companyPage}>
        <section className={styles.hero}>
          <div className={styles.heroInner}>
            <div>
              <p className={styles.eyebrow}>Services</p>
              <Heading as="h1">Modern web applications and systems from scratch</Heading>
              <p className={styles.heroText}>
                BootstrapLaboratory builds professional, testable, maintainable
                software foundations for clients who need a real system, not a
                fragile prototype.
              </p>
              <div className={styles.actions}>
                <Link className={clsx(styles.button, styles.primary)} to="/contact">
                  Discuss A Project
                </Link>
                <Link className={clsx(styles.button, styles.secondary)} to="/portfolio">
                  See Examples
                </Link>
              </div>
            </div>
            <aside className={styles.heroAside}>
              <strong>Typical outcome</strong>
              <span>
                A production-ready codebase with clear ownership boundaries,
                CI, tests, documentation, and enough structure for another team
                to continue the work confidently.
              </span>
            </aside>
          </div>
        </section>

        <section className={styles.section}>
          <div className={styles.grid2}>
            {services.map((service) => (
              <article className={styles.card} key={service.title}>
                <Heading as="h2">{service.title}</Heading>
                <p>{service.text}</p>
                <ul>
                  {service.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </section>

        <section className={styles.band}>
          <div>
            <p className={styles.eyebrow}>Working standard</p>
            <Heading as="h2">The reference app shows the level we aim for</Heading>
            <p>
              Anonymous Chat is a complete example of the stack in motion:
              NestJS GraphQL, React, Relay, auth sessions, realtime
              subscriptions, PostgreSQL, Redis, Rush, CI, and cloud deployment.
            </p>
          </div>
          <div className={styles.actions}>
            <Link className={clsx(styles.button, styles.primary)} to="https://bootlab-example-rush-delivery.pages.dev/">
              Open Live App
            </Link>
            <Link className={clsx(styles.button, styles.secondary)} to="https://github.com/BootstrapLaboratory/typescript_monorepo_nestjs_relay_trunk">
              View Source
            </Link>
          </div>
        </section>
      </main>
    </Layout>
  );
}
