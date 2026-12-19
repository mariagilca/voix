import {ArrowUpRight} from '@phosphor-icons/react/dist/ssr/ArrowUpRight';
import styles from './sourceTable.module.css';

export function SourceLink({url, name}) {
  return (
    <a href={url}>
      <span>{name}</span>
      <ArrowUpRight aria-hidden weight="bold" />
    </a>
  );
}

export function StandardsTable({industry}) {
  return (
    <table className={`${styles.table} ${styles.industry}`} aria-label={`${industry.name} and official references`}>
      <thead>
        <tr>
          <th scope="col">Document</th>
          <th scope="col">What we write or review</th>
          <th scope="col">Official reference</th>
        </tr>
      </thead>
      <tbody>
        {industry.references.map(({name, url, document, description, amendment}) => (
          <tr key={name}>
            <th scope="row">{document}</th>
            <td>{description}</td>
            <td>
              <SourceLink name={name} url={url} />
              {amendment && <SourceLink {...amendment} />}
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
