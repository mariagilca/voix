import {SourceLink} from '../ServicePage/Sources';
import useBrokenLinks from '@docusaurus/useBrokenLinks';
import styles from '../ServicePage/sourceTable.module.css';

const dora = 'https://eur-lex.europa.eu/eli/reg/2022/2554/oj/eng';
const providers = 'https://www.cssf.lu/en/Document/circular-cssf-25-882/';
const reporting = 'https://www.cssf.lu/en/Document/circular-cssf-25-893/';
const policy = 'https://eur-lex.europa.eu/eli/reg_del/2024/1773/oj/eng';

const weeks = [
  {
    topic: 'EU rules',
    rows: [
      {
        service: 'Source index',
        result: 'We index the Act (Level 1), technical standards (Level 2) and guidelines (Level 3). You can see which text each policy cites and who last checked it.',
        sources: [
          ['EIOPA’s DORA library', 'https://www.eiopa.europa.eu/digital-operational-resilience-act-dora_en'],
          ['EBA’s DORA portal', 'https://eba.europa.eu/activities/direct-supervision-and-oversight/digital-operational-resilience-act'],
        ],
      },
      {
        service: 'Policy review',
        result: 'A table links each article in scope to a paragraph in your manual. A blank cell tells us where to ask a question. Does another team keep that procedure?',
        sources: [['DORA (EU) 2022/2554, Chapters II–VI', dora]],
      },
      {
        service: 'ICT risk policies',
        result: 'We write down how your team tracks assets, manages encryption, fixes vulnerabilities and keeps services running. For a missed patch, who records the exception?',
        sources: [['ICT risk management (EU) 2024/1774', 'https://eur-lex.europa.eu/eli/reg_del/2024/1774/oj/eng']],
      },
    ],
  },
  {
    topic: 'Luxembourg',
    rows: [
      {
        service: 'CSSF reporting guide',
        result: 'A desk guide for your entity lists the circulars your compliance team has identified, the forms you use and the colleague who checks for changes.',
        sources: [
          ['CSSF guide for DORA entities', 'https://www.cssf.lu/en/ict-and-cyber-risk-for-dora-entities/'],
          ['CSSF 26/915 on third-country branches', 'https://www.cssf.lu/en/Document/circular-cssf-26-915/'],
        ],
      },
      {
        service: 'Incident classification and escalation',
        result: 'We turn the classification criteria into questions the duty manager can answer. A decision sheet separates major incident reports from voluntary notifications of significant cyber threats.',
        sources: [
          ['Classification (EU) 2024/1772', 'https://eur-lex.europa.eu/eli/reg_del/2024/1772/oj/eng'],
          ['CSSF 25/893, as amended', reporting],
          ['CSSF eDesk user guide', 'https://www.cssf.lu/en/Document/major-ict-related-incident-notification/'],
        ],
      },
      {
        service: 'Cloud and provider onboarding',
        result: 'Before procurement signs, who checks which functions depend on the service? We write the checklist for data access, cloud oversight and any advance notification your team identifies.',
        sources: [
          ['CSSF 25/882, as amended', providers],
          ['Third-party policy (EU) 2024/1773', policy],
        ],
      },
      {
        service: 'Register of information',
        result: 'We follow one contract from template B_02.01 through the register. Field-by-field instructions show procurement and IT where to find each value and how to correct a failed validation.',
        sources: [
          ['Register templates (EU) 2024/2956', 'https://eur-lex.europa.eu/eli/reg_impl/2024/2956/oj/eng'],
          ['CSSF submission guide', 'https://www.cssf.lu/en/Document/cssf-guide-concerning-the-submission-of-dora-register-of-information/'],
        ],
      },
    ],
  },
  {
    topic: 'Frameworks',
    rows: [
      {
        service: 'ISO policy mapping',
        result: 'Already working with ISO 27001? We match your existing policies and selected Annex A controls to the DORA work so you can keep a single procedure where it covers both.',
        sources: [['ISO/IEC 27001:2022 overview', 'https://www.iso.org/standard/27001']],
      },
      {
        service: 'Cybersecurity procedures',
        result: 'We use the six NIST functions to organise your procedures. Under Recover, for example, we ask who checks that customers can use the service again.',
        sources: [['NIST Cybersecurity Framework 2.0', 'https://www.nist.gov/publications/nist-cybersecurity-framework-csf-20']],
      },
      {
        service: 'Roles and approvals',
        result: 'A responsibility matrix (RACI) names who does the work, who answers for it, who gives advice and who gets an update. We distinguish management’s duties from internal audit’s independent review.',
        sources: [['The IIA’s Three Lines Model (PDF)', 'https://www.theiia.org/globalassets/site/about-us/advocacy/three-lines-model-updated.pdf']],
      },
    ],
  },
  {
    topic: 'In practice',
    rows: [
      {
        id: 'exit-plan',
        service: 'ICT third-party exit strategy',
        result: 'A two- to three-page board policy, a table of regulatory references and a testable exit plan for a provider supporting a critical or important function. We include what happens if a subcontractor changes.',
        sources: [
          ['DORA, Article 28(8)', dora],
          ['Exit plans (EU) 2024/1773, Article 10', policy],
          ['Subcontracting (EU) 2025/532', 'https://eur-lex.europa.eu/eli/reg_del/2025/532/oj/eng'],
          ['CSSF 25/882', providers],
        ],
      },
      {
        id: 'incident-response',
        service: 'Major ICT incident response',
        result: 'A standard operating procedure (SOP) for the initial notification, intermediate report and final report. We name the sender and backup, record the deadlines and leave open questions for your specialists.',
        sources: [
          ['CSSF 25/893', reporting],
          ['Reporting deadlines (EU) 2025/301', 'https://eur-lex.europa.eu/eli/reg_del/2025/301/oj/eng'],
          ['Reporting forms (EU) 2025/302', 'https://eur-lex.europa.eu/eli/reg_impl/2025/302/oj/eng'],
          ['EBA Single Rulebook Q&A', 'https://www.eba.europa.eu/single-rulebook-qa'],
        ],
      },
    ],
  },
];

export default function DoraServices() {
  const {collectAnchor} = useBrokenLinks();
  weeks.forEach(({rows}) => rows.forEach(({id}) => id && collectAnchor(id)));

  return (
    <table className={styles.table} aria-label="DORA documentation services and official sources by week">
      <thead>
        <tr>
          <th scope="col">Week</th>
          <th scope="col">Service</th>
          <th scope="col">What you receive</th>
          <th scope="col">Official sources</th>
        </tr>
      </thead>
      {weeks.map(({topic, rows}, index) => (
        <tbody key={topic}>
          {rows.map(({id, service, result, sources}, i) => (
            <tr key={service} id={id}>
              {i === 0 && (
                <th scope="rowgroup" rowSpan={rows.length} className={styles.week}>
                  <span className={styles.hidden}>Week </span>
                  <span className="letterpress">{index + 1}</span> {topic}
                </th>
              )}
              <th scope="row">{service}</th>
              <td>{result}</td>
              <td>
                {sources.map(([label, url]) => (
                  <SourceLink key={url} url={url} name={label} />
                ))}
              </td>
            </tr>
          ))}
        </tbody>
      ))}
    </table>
  );
}
