import type {ReactNode} from 'react';
import clsx from 'clsx';
import Link from '@docusaurus/Link';
import Layout from '@theme/Layout';
import Heading from '@theme/Heading';
import styles from './index.module.css';

type ProofPoint = {
  value: string;
  label: string;
};

type Capability = {
  title: string;
  text: string;
};

type Project = {
  title: string;
  type: string;
  text: string;
  to: string;
};

const proofPoints: readonly ProofPoint[] = [
  {value: 'Full-stack', label: 'systems from product idea to production path'},
  {value: 'Monorepo', label: 'CI, validation, package release, and deployment'},
  {value: 'AI-ready', label: 'conventions that keep future work consistent'},
];

const capabilities: readonly Capability[] = [
  {
    title: 'Web applications from scratch',
    text: 'Architecture, backend, frontend, data, auth, realtime, deployment, and developer experience planned as one system.',
  },
  {
    title: 'GraphQL server/client systems',
    text: 'NestJS, Relay, typed contracts, websocket subscriptions, auth sessions, and database ownership boundaries.',
  },
  {
    title: 'Release and integration foundations',
    text: 'Rush monorepos, CI/CD, package publishing, cloud deployments, service integrations, and long-term validation paths.',
  },
];

const projects: readonly Project[] = [
  {
    title: 'Rush Delivery',
    type: 'CI and release engine',
    text: 'A Dagger-powered GitHub Action for Rush monorepos: validation, build, package release, deployment, and local CI debugging.',
    to: 'https://github.com/BootstrapLaboratory/rush-delivery',
  },
  {
    title: 'Labkit',
    type: 'Reusable runtime packages',
    text: 'TypeScript packages for Nest GraphQL, Relay, auth sessions, realtime connections, TypeORM manifests, and browser runtime adapters.',
    to: 'https://github.com/BootstrapLaboratory/labkit',
  },
  {
    title: 'Anonymous Chat',
    type: 'Production reference app',
    text: 'A complete Rush monorepo with NestJS GraphQL, React/Vite/Relay, realtime chat, auth, PostgreSQL, Redis, and cloud deployment.',
    to: 'https://github.com/BootstrapLaboratory/typescript_monorepo_nestjs_relay_trunk',
  },
];

function HeroSystemVisual() {
  return (
    <div className={styles.heroVisual} aria-hidden="true">
      <div className={styles.visualHeader}>
        <span>Architecture</span>
        <span>Validation</span>
        <span>Release</span>
      </div>
      <div className={styles.visualFlow}>
        <span>Product model</span>
        <strong />
        <span>Server runtime</span>
        <strong />
        <span>Webapp runtime</span>
        <strong />
        <span>CI and docs</span>
      </div>
      <div className={styles.visualTerminal}>
        <span>npm run build</span>
        <span>npm run test</span>
        <span>deploy with confidence</span>
      </div>
    </div>
  );
}

export default function Home(): ReactNode {
  return (
    <Layout
      title="Modern web systems built for long-term ownership"
      description="BootstrapLaboratory builds professional full-stack web applications, integrations, and maintainable engineering foundations.">
      <main className={styles.page}>
        <section className={styles.hero}>
          <div className={styles.heroInner}>
            <div className={styles.heroCopy}>
              <p className={styles.eyebrow}>BootstrapLaboratory</p>
              <Heading as="h1" className={styles.heroTitle}>
                Modern web systems built for long-term ownership
              </Heading>
              <p className={styles.heroText}>
                We design and build full-stack applications, integrations, and
                engineering foundations that stay understandable, testable, and
                maintainable as teams and AI-assisted workflows continue the work.
              </p>
              <div className={styles.actions}>
                <Link className={clsx(styles.button, styles.primary)} to="/contact">
                  Start A Project
                </Link>
                <Link className={clsx(styles.button, styles.secondary)} to="/portfolio">
                  View Portfolio
                </Link>
              </div>
            </div>
            <HeroSystemVisual />
          </div>
        </section>

        <section className={styles.proofStrip} aria-label="Proof points">
          {proofPoints.map((point) => (
            <div key={point.value}>
              <strong>{point.value}</strong>
              <span>{point.label}</span>
            </div>
          ))}
        </section>

        <section className={styles.section}>
          <div className={styles.sectionHeader}>
            <p className={styles.eyebrow}>What we build</p>
            <Heading as="h2">Production foundations, not disposable prototypes</Heading>
            <p>
              BootstrapLaboratory creates systems that clients can keep growing:
              clear package boundaries, tests, documentation, CI, release
              automation, and common technology choices that future developers
              can understand quickly.
            </p>
          </div>
          <div className={styles.capabilityGrid}>
            {capabilities.map((capability) => (
              <article className={styles.capability} key={capability.title}>
                <Heading as="h3">{capability.title}</Heading>
                <p>{capability.text}</p>
              </article>
            ))}
          </div>
        </section>

        <section className={styles.referenceBand}>
          <div className={styles.referenceCopy}>
            <p className={styles.eyebrow}>Reference implementation</p>
            <Heading as="h2">See the full stack working</Heading>
            <p>
              Anonymous Chat is a complete production-grade example using Rush
              Delivery and Labkit concepts together: NestJS GraphQL, React,
              Relay, realtime subscriptions, auth sessions, PostgreSQL, Redis,
              Dev Containers, and cloud deployment.
            </p>
          </div>
          <div className={styles.referenceActions}>
            <Link
              className={clsx(styles.button, styles.referencePrimary)}
              to="https://bootlab-example-rush-delivery.pages.dev/">
              Open Live App
            </Link>
            <Link
              className={clsx(styles.button, styles.referenceSecondary)}
              to="https://github.com/BootstrapLaboratory/typescript_monorepo_nestjs_relay_trunk">
              View Source
            </Link>
          </div>
        </section>

        <section className={styles.section}>
          <div className={styles.sectionHeader}>
            <p className={styles.eyebrow}>Open-source proof</p>
            <Heading as="h2">Our public projects show the working standard</Heading>
          </div>
          <div className={styles.projectGrid}>
            {projects.map((project) => (
              <Link className={styles.projectCard} key={project.title} to={project.to}>
                <span>{project.type}</span>
                <Heading as="h3">{project.title}</Heading>
                <p>{project.text}</p>
              </Link>
            ))}
          </div>
        </section>

        <section className={styles.methodBand}>
          <div>
            <p className={styles.eyebrow}>Method</p>
            <Heading as="h2">Built so humans and AI can continue safely</Heading>
          </div>
          <ol>
            <li>Define ownership boundaries before implementation.</li>
            <li>Choose common stacks that clients can hire for later.</li>
            <li>Add tests, docs, CI, and release flow as core architecture.</li>
            <li>Keep conventions explicit so future agents follow the system.</li>
          </ol>
        </section>
      </main>
    </Layout>
  );
}
