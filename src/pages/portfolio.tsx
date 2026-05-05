import type {ReactNode} from 'react';
import clsx from 'clsx';
import Link from '@docusaurus/Link';
import Layout from '@theme/Layout';
import Heading from '@theme/Heading';
import styles from './company.module.css';

const projects = [
  {
    title: 'Anonymous Chat',
    type: 'Reference full-stack application',
    text: 'A complete production-grade Rush monorepo with NestJS GraphQL, React, Vite, Relay, realtime chat, auth sessions, PostgreSQL, Redis, Dev Containers, and cloud deployment.',
    to: 'https://github.com/BootstrapLaboratory/typescript_monorepo_nestjs_relay_trunk',
  },
  {
    title: 'Rush Delivery',
    type: 'CI and release engine',
    text: 'A Dagger-powered GitHub Action and local workflow for Rush monorepos: validation, build, NPM releases, docs publishing, and deployment orchestration.',
    to: 'https://github.com/BootstrapLaboratory/rush-delivery',
  },
  {
    title: 'Labkit',
    type: 'Reusable TypeScript libraries',
    text: 'A set of packages that extracts reusable NestJS, GraphQL, Relay, auth, realtime, TypeORM, and browser runtime patterns from the reference application.',
    to: 'https://github.com/BootstrapLaboratory/labkit',
  },
  {
    title: 'AWS Lambda With Rust',
    type: 'Tutorial and runtime foundation',
    text: 'A course-style project for building and deploying AWS Lambda functions with Rust, focused on practical production learning.',
    to: 'https://bootstraplaboratory.github.io/aws_lambda_rust_runtime/',
  },
];

export default function Portfolio(): ReactNode {
  return (
    <Layout
      title="Portfolio"
      description="BootstrapLaboratory public projects and reference implementations for modern web systems, monorepos, CI, and reusable TypeScript libraries.">
      <main className={styles.companyPage}>
        <section className={styles.hero}>
          <div className={styles.heroInner}>
            <div>
              <p className={styles.eyebrow}>Portfolio</p>
              <Heading as="h1">Public work that shows the engineering standard</Heading>
              <p className={styles.heroText}>
                Our open-source projects are practical reference points: real
                systems, real constraints, real automation, and documentation
                intended to teach the decisions behind the code.
              </p>
            </div>
            <aside className={styles.heroAside}>
              <strong>Best first look</strong>
              <span>
                Start with Anonymous Chat to see the complete stack, then open
                Rush Delivery and Labkit to inspect the reusable foundations.
              </span>
            </aside>
          </div>
        </section>

        <section className={styles.section}>
          <div className={styles.grid2}>
            {projects.map((project) => (
              <Link className={styles.linkCard} key={project.title} to={project.to}>
                <span>{project.type}</span>
                <Heading as="h2">{project.title}</Heading>
                <p>{project.text}</p>
              </Link>
            ))}
          </div>
        </section>

        <section className={styles.band}>
          <div>
            <p className={styles.eyebrow}>Production example</p>
            <Heading as="h2">Try the deployed reference application</Heading>
            <p>
              The live app is intentionally linked from the company site because
              clients should be able to inspect more than copy. It shows the
              product experience backed by the public source tree.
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
