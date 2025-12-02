import React from 'react';
import clsx from 'clsx';
import Heading from '@theme/Heading';
import styles from './styles.module.css';

const FeatureList = [
  {
    title: 'Gestão Segura de Recursos',
    description: (
      <>
        Controle o acesso a ferramentas, armários e ambientes de forma segura.
        A <strong>Loksafe</strong> garante rastreabilidade e organização total.
      </>
    ),
  },
  {
    title: 'Controle de Solicitações',
    description: (
      <>
        Gerencie solicitações de empréstimo e devolução com aprovação
        automatizada e notificações em tempo real.
      </>
    ),
  },
  {
    title: 'Relatórios e Monitoramento',
    description: (
      <>
        Gere relatórios de uso, status de itens e métricas de desempenho com
        apenas um clique. Tenha visão completa do seu sistema.
      </>
    ),
  },
];

function Feature({ title, description }) {
  return (
    <div className={clsx('col col--4')}>
      <div className="text--center padding-horiz--md">
        <Heading as="h3" className={styles.featureTitle}>
          {title}
        </Heading>
        <p className={styles.featureText}>{description}</p>
      </div>
    </div>
  );
}

export default function HomepageFeatures() {
  return (
    <section className={styles.features}>
      <div className="container">
        <div className="row">
          {FeatureList.map((props, idx) => (
            <Feature key={idx} {...props} />
          ))}
        </div>
      </div>
    </section>
  );
}
