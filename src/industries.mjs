// The service index and the detailed tables link to the same editions.
export const INDUSTRIES = [
  {
    line: 9,
    slug: 'aviation-documentation',
    name: 'Aviation documentation',
    label: 'Aviation',
    art: 'aviation',
    short: 'We write aircraft maintenance work cards and repair station manuals, with a record of what changed in each revision.',
    references: [
      {
        name: 'EASA Part-145',
        url: 'https://www.easa.europa.eu/en/document-library/easy-access-rules/online-publications/easy-access-rules-continuing-airworthiness?erules-id=ERULES-1963177438-272',
        document: 'Work cards and exposition',
        description: 'For EU maintenance organisations, we trace work cards to the applicable maintenance data under 145.A.45. We also draft procedures for the maintenance organisation exposition (MOE) under 145.A.70.',
      },
      {
        name: 'FAA AC 145-9A',
        url: 'https://www.faa.gov/regulations_policies/advisory_circulars/index.cfm/go/document.current/documentNumber/145-9A',
        document: 'Repair station manuals',
        description: 'For US repair stations, we use the FAA’s advisory circular to organise the repair station manual and quality control manual. We check that both describe the same revision and inspection responsibilities.',
      },
      {
        name: 'S1000D',
        url: 'https://s1000d.org/?page_id=101',
        document: 'Reusable data modules',
        description: 'When your contract specifies S1000D, we write descriptive and procedural XML modules. We use your project’s issue, business rules and applicability data to identify which aircraft each module covers.',
      },
      {
        name: 'ASD-STE100, Issue 9',
        url: 'https://www.asd-ste100.org/assets/files/ASD-STE100_ISSUE9.pdf',
        document: 'Simplified Technical English',
        description: 'We edit instructions against the writing rules and dictionary, keep your approved technical names and flag any sentence where a change of wording could alter the task.',
      },
    ],
  },
  {
    line: 10,
    slug: 'engineering-documentation',
    name: 'Engineering documentation',
    label: 'Engineering',
    art: 'engineering',
    short: 'Can you find the same motor in the wiring diagram, the parts list and the service manual? We write the guides that tie them together.',
    references: [
      {
        name: 'IEC/IEEE 82079-1:2019',
        url: 'https://webstore.iec.ch/en/publication/29075',
        document: 'Installation and operating guides',
        description: 'We separate the information an installer needs from the tasks an operator performs every day. We check the order of the steps, the illustrations and the terms on the controls.',
      },
      {
        name: 'ISO 20607:2019',
        url: 'https://www.iso.org/standard/68519.html',
        document: 'Machinery instruction handbooks',
        description: 'We draft the safety-related parts of the handbook for each stage of the machine’s life, from transport and assembly through maintenance and dismantling.',
      },
      {
        name: 'ISO 12100:2010',
        url: 'https://www.iso.org/standard/12100',
        document: 'Residual risk information',
        description: 'We take the residual risks your engineers identify in their risk assessment and link each one to the relevant task, warning and illustration in the handbook.',
      },
      {
        name: 'IEC 61082-1:2014',
        url: 'https://webstore.iec.ch/en/publication/4469',
        document: 'Electrical drawing references',
        description: 'We check the presentation of diagrams and tables against your drawing set. A reviewer can follow a reference from the service manual to the right sheet and component.',
      },
    ],
  },
  {
    line: 11,
    slug: 'medical-device-documentation',
    name: 'Medical device documentation',
    label: 'Medical devices',
    art: 'medical',
    short: 'A nurse and a patient can use the same device. We write instructions for each and check them against the label.',
    references: [
      {
        name: 'EU MDR 2017/745',
        url: 'https://eur-lex.europa.eu/eli/reg/2017/745/oj/eng',
        document: 'EU technical documentation',
        description: 'We index the evidence your team supplies for Annexes II and III, including post-market surveillance documents. We cross-reference the label and instructions against Annex I, section 23.',
      },
      {
        name: 'ISO 20417:2026',
        url: 'https://www.iso.org/standard/20417',
        document: 'Instructions for use (IFU)',
        description: 'We draft instructions for the intended reader and compare the device name, intended purpose and safety information across the IFU, packaging and label.',
      },
      {
        name: 'ISO 15223-1:2021',
        url: 'https://www.iso.org/standard/77326.html',
        amendment: {name: 'Amendment 1:2025', url: 'https://www.iso.org/standard/86270.html'},
        document: 'Label symbols',
        description: 'We catalogue the symbols your team has selected, where they appear and how you explain them. We flag discrepancies between packaging artwork and the instructions.',
      },
      {
        name: 'ISO 14971:2019',
        url: 'https://www.iso.org/standard/14971',
        document: 'Risk management records',
        description: 'We link the risk controls your team has approved to the corresponding warnings and precautions. The review copy shows which passages a change to the risk file affects.',
      },
      {
        name: 'ISO 13485:2016',
        url: 'https://www.iso.org/standard/13485',
        document: 'Quality procedures',
        description: 'We document how your team drafts, checks, approves and withdraws a document. We include the forms people use to record each decision.',
      },
      {
        name: 'IEC 62304:2006 + AMD1:2015',
        url: 'https://webstore.iec.ch/en/publication/22794',
        document: 'Software life cycle records',
        description: 'For devices with software, we connect requirements, verification records and change history so a reviewer can trace a feature to the release that introduced it.',
      },
    ],
  },
];
