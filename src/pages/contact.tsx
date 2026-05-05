import type {ReactNode} from 'react';
import clsx from 'clsx';
import Link from '@docusaurus/Link';
import Layout from '@theme/Layout';
import Heading from '@theme/Heading';
import styles from './company.module.css';

export default function Contact(): ReactNode {
  return (
    <Layout
      title="Contact"
      description="Contact BootstrapLaboratory about modern web applications, GraphQL systems, integrations, CI, and long-term maintainable software foundations.">
      <main className={styles.companyPage}>
        <section className={styles.hero}>
          <div className={styles.heroInner}>
            <div>
              <p className={styles.eyebrow}>Contact</p>
              <Heading as="h1">Tell us what you want to build or improve</Heading>
              <p className={styles.heroText}>
                The most useful first message describes the business goal, the
                current technical state, the expected users, the main
                integrations, and who should own the system after delivery.
              </p>
              <div className={styles.actions}>
                <Link className={clsx(styles.button, styles.primary)} to="https://github.com/BootstrapLaboratory">
                  Open GitHub Organization
                </Link>
                <Link className={clsx(styles.button, styles.secondary)} to="/portfolio">
                  Review Portfolio
                </Link>
              </div>
            </div>
            <aside className={styles.heroAside}>
              <strong>Project fit</strong>
              <span>
                BootstrapLaboratory is strongest when the work needs careful
                architecture, testability, maintainability, and future handoff.
              </span>
            </aside>
          </div>
        </section>

        <section className={styles.section}>
          <div className={styles.grid2}>
            <article className={styles.card}>
              <Heading as="h2">What to include</Heading>
              <ul>
                <li>The product, workflow, or integration you want to create.</li>
                <li>The current codebase, if one already exists.</li>
                <li>Important systems such as auth, payments, data, or external APIs.</li>
                <li>Timeline, budget expectations, and maintenance expectations.</li>
              </ul>
            </article>
            <article className={styles.card}>
              <Heading as="h2">Where to start</Heading>
              <ul className={styles.contactList}>
                <li>
                  <Link to="https://github.com/BootstrapLaboratory">
                    BootstrapLaboratory on GitHub
                  </Link>
                </li>
                <li>
                  <Link to="https://github.com/BootstrapLaboratory/BootstrapLaboratory.github.io">
                    Website source repository
                  </Link>
                </li>
                <li>
                  <Link to="https://github.com/BootstrapLaboratory/typescript_monorepo_nestjs_relay_trunk">
                    Reference application source
                  </Link>
                </li>
              </ul>
            </article>
          </div>
        </section>

        <section className={styles.band}>
          <div>
            <p className={styles.eyebrow}>Good first conversation</p>
            <Heading as="h2">Bring the real constraints early</Heading>
            <p>
              Architecture becomes cheaper when constraints are visible:
              existing teams, hiring plans, compliance, deployment targets,
              release cadence, and whether AI agents should help maintain the
              project later.
            </p>
          </div>
          <Link className={clsx(styles.button, styles.secondary)} to="/services">
            View Services
          </Link>
        </section>
      </main>
    </Layout>
  );
}
