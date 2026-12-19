import Link from '@docusaurus/Link';
import {ArrowUpRight} from '@phosphor-icons/react/dist/ssr/ArrowUpRight';
import {INDUSTRIES} from '@site/src/industries.mjs';
import styles from './styles.module.css';

export default function IndustryLinks({listReferences = false}) {
  const details = listReferences ? 'What we write' : 'Documents and standards';
  return (
    <div className={styles.industries}>
      {INDUSTRIES.map(({slug, label, art, short, references}) => (
        <article key={slug}>
          <Link className={styles.cover} to={`/services/${slug}`}>
            <img src={`/img/art/${art}.webp`} alt="" loading="lazy" width="1200" height="900" />
            <h3>{label} <ArrowUpRight aria-hidden weight="bold" /></h3>
          </Link>
          {listReferences ? (
            <ul aria-label={`${label} references`}>
              {references.map(({name, url, amendment}) => (
                <li key={url}>
                  <a href={url}>{name}</a>
                  {amendment && <> (<a href={amendment.url}>{amendment.name}</a>)</>}
                </li>
              ))}
            </ul>
          ) : <p>{short}</p>}
          <Link
            className={styles.details}
            to={`/services/${slug}#standards`}
            aria-label={`${details} for ${label.toLowerCase()}`}>
            {details}
            <ArrowUpRight aria-hidden />
          </Link>
        </article>
      ))}
    </div>
  );
}
