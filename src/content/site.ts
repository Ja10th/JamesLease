/* Editable business information. Do not add credentials, clients or experience unless verified. */
export const site={
 name:'James Oluwaleye',
 email:'jamesoluwaleye@gmail.com',
 descriptor:'Commercial lease abstraction & document organisation',
 shortDescriptor:'Independent lease abstraction',
 bio:'I’m James Oluwaleye. I provide independent, project-based support with commercial lease abstraction and document organisation for property owners and management teams.',
 bioDetail:'My focus is practical: bringing rental terms, important dates and key obligations together in a structured Excel register, with references back to the original agreements.',
 // Add only your own verified background. Leave blank to keep it off the public site.
 experience:'',
 // Add your deployed domain when available. No invented domain or social profiles.
 url:process.env.NEXT_PUBLIC_SITE_URL||'',
};
export const services=[
 {id:'abstraction',number:'01',title:'Lease abstraction',tag:'THE TERMS THAT MATTER',intro:'Important information. Without the information overload.',description:'A structured review of commercial lease agreements, bringing the terms your team needs into an accessible, consistent format.',items:['Tenant, landlord and property particulars','Commencement, expiry and key lease dates','Rent amounts, increases and review provisions','Break rights, renewal options and notice periods','Service charges, insurance and other obligations','Clause and page references for source checking'],deliverable:'A clear lease abstract or Excel register, built around the fields agreed for your project.'},
 {id:'registers',number:'02',title:'Excel lease registers',tag:'ONE CONSISTENT VIEW',intro:'Different agreements. One usable register.',description:'Bring information from individual agreements into a structured lease schedule your team can filter, review and refer back to.',items:['A consistent column structure across leases','Tenant and property records in one place','Key dates and rent information side by side','Plain-language notes on relevant provisions','Source references and clearly flagged queries','A layout agreed before the full batch begins'],deliverable:'An editable Excel lease register, with a field guide and an outstanding-query log where needed.'},
 {id:'organisation',number:'03',title:'Document organisation',tag:'ORDER BEHIND THE DETAIL',intro:'A more considered home for your documents.',description:'Project-based help organising tenancy agreements, amendments and related records, so the document set is easier to navigate.',items:['Document inventories and consistent file naming','Amendments linked to their parent agreements','Missing-document and information query lists','Existing lease schedule reviews and clean-up','Folder structures agreed with your team','Handover notes explaining the organisation'],deliverable:'An organised document index, an agreed folder structure and a clear list of gaps or queries.'},
];
export const workflow=[
 {n:'01',title:'Define the brief.',description:'We agree the documents, fields, output format, handling arrangements and timeline before work starts.'},
 {n:'02',title:'Start small.',description:'An agreed initial batch lets you review the format and level of detail before extending the scope.'},
 {n:'03',title:'Read. Reference. Review.',description:'Terms are organised with source references. Missing documents or unclear provisions are flagged, not guessed.'},
 {n:'04',title:'Make the handover useful.',description:'You receive the agreed register, document index and query notes, with an opportunity to discuss the output.'},
];
export const faqs=[
 {q:'Who is this service for?',a:'Commercial property owners, landlords, estate managers and property management teams that need project-based help organising lease information. The scope can cover an individual agreement, a small batch or a document backlog.'},
 {q:'What does the finished work look like?',a:'Usually an editable Excel lease register or structured abstract with tenant and property details, rental provisions, key dates, relevant obligations and source references. The exact columns and format are agreed before work starts.'},
 {q:'Can we start with a small batch?',a:'Yes. An agreed initial batch is a sensible way to assess the structure and detail of the deliverable before discussing a larger project. Scope and fees are agreed in advance; the initial batch is not automatically a free trial.'},
 {q:'How are amendments and unclear terms handled?',a:'Amendments are recorded alongside the relevant agreement, with references explaining the source of the information. Missing documents, ambiguous wording and provisions that need your input are flagged in a query log rather than silently assumed.'},
 {q:'How should I share confidential documents?',a:'Please do not send lease documents through the initial enquiry. We should first agree access, confidentiality, storage and deletion arrangements, including an NDA if required. The initial website contact only opens an email draft; it does not provide a secure file-upload service.'},
 {q:'Is this legal advice or property management?',a:'No. This is administrative lease abstraction and document organisation support, not legal advice, surveying, valuation, a title opinion or ongoing property management. Questions of legal interpretation should be referred to an appropriately qualified adviser.'},
 {q:'How are projects priced?',a:'Fees depend on document volume, length, complexity, the fields required and the state of the existing records. Send a short description of the project first. Scope, fees and timing should be agreed before documents are processed.'},
];
export type ExampleField={label:string;value:string;reference:string;clause:string;note?:string};
export const exampleGroups:{name:string;fields:ExampleField[]}[]=[
 {name:'Key dates',fields:[
 {label:'Commencement',value:'1 April 2025',reference:'p. 3 · § 2.1',clause:'The term of this Lease shall commence on 1 April 2025 and shall expire on 31 March 2030, unless brought to an end earlier in accordance with its terms.'},
 {label:'Lease expiry',value:'31 March 2030',reference:'p. 3 · § 2.1',clause:'The term of this Lease shall commence on 1 April 2025 and shall expire on 31 March 2030, unless brought to an end earlier in accordance with its terms.'},
 {label:'Tenant break',value:'31 March 2028',reference:'p. 9 · § 8.2',clause:'The Tenant may terminate this Lease on 31 March 2028 by giving not less than six months’ prior written notice to the Landlord, subject to the conditions in clause 8.3.',note:'Conditions apply. Read clause 8.3; the date alone does not establish a right to break.'},
 ]},
 {name:'Rent & reviews',fields:[
 {label:'Annual rent',value:'£24,000',reference:'p. 4 · § 3.1',clause:'The annual rent shall be £24,000, exclusive of VAT and other sums payable under this Lease, paid by four equal quarterly instalments in advance.'},
 {label:'Payment frequency',value:'Quarterly in advance',reference:'p. 4 · § 3.1',clause:'The annual rent shall be £24,000, exclusive of VAT and other sums payable under this Lease, paid by four equal quarterly instalments in advance.'},
 {label:'Rent review',value:'1 April 2028',reference:'p. 5 · § 4.1',clause:'The rent shall be reviewed on 1 April 2028 in accordance with the open market review provisions set out in Schedule 3.',note:'Review basis: open market, subject to Schedule 3. No automatic uplift assumed.'},
 ]},
 {name:'Obligations',fields:[
 {label:'Service charge',value:'Proportionate share',reference:'p. 12 · § 11.1',clause:'The Tenant shall pay a fair and reasonable proportion of the costs of the estate services, subject to the exclusions and reconciliation provisions in Schedule 4.',note:'Apportionment and exclusions require review of Schedule 4.'},
 {label:'Permitted use',value:'Storage & distribution',reference:'p. 7 · § 6.1',clause:'The Premises may be used for storage and distribution only, subject to the restrictions in Schedule 2 and all applicable statutory consents.'},
 {label:'Insurance contribution',value:'Recoverable from tenant',reference:'p. 14 · § 13.2',clause:'The Tenant shall reimburse the Landlord for the attributable proportion of the building insurance premium, as provided in clause 13.2.'},
 ]},
];
