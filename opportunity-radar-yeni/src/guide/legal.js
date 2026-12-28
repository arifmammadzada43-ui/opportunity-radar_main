// Legal facts for Azerbaijan and Germany. General information, not legal advice.
// Every "confirmed" fact names the source it was read in. Nothing here is generated at run time.
// To update: re-read the source, change the fact, then change that source's `checked` date.
const CHECKED = '2026-12-28';

const s = (country, title, url, more = {}) => ({ country, title, url, official: true, checked: CHECKED, ...more });
const law = (title, path) => s('DE', title, `https://www.gesetze-im-internet.de/${path}`);
const tax = (title, path) => s('AZ', `State Tax Service: ${title}`, `https://www.taxes.gov.az/${path}`);
const COPY = 'Official text read in a copy kept by the UN food agency (FAO). Later amendments are possible.';

export const SOURCES = {
  // Azerbaijan
  azFaq: tax('questions and answers on the 2026 tax changes', 'uploads/2026/faq/FAQ2026.pdf'),
  azSimplified: tax('simplified tax booklet 2026', 'uploads/2026/buklet/1_4.pdf'),
  azTurnover: tax('simplified tax turnover leaflet 2026', 'uploads/2026/flayer/1_16.pdf'),
  azSocial: tax('social insurance for entrepreneurs, leaflet 2026', 'uploads/2026/flayer/1_17.pdf'),
  azFixed: tax('fixed monthly payment occupations, leaflet 2026', 'uploads/2026/flayer/1_15.pdf'),
  azPayroll: tax('payroll rates for private employers, leaflet 2026', 'uploads/2026/flayer/1_12.pdf'),
  azUnemployment: tax('payroll and unemployment insurance booklet 2026', 'uploads/2026/buklet/1_9.pdf'),
  azProfit: tax('profit tax booklet 2026', 'uploads/2026/buklet/1_1.pdf'),
  azApply: tax('registration applications, leaflet 2026', 'uploads/2026/flayer/1_5.pdf'),
  azStart: tax('how to start a business', 'en/page/biznese-nece-baslamali'),
  azFees: tax('registration fees and costs', 'az/page/rusumlarvexercler'),
  azLaw297: s('AZ', 'Law No. 297-VIIQD of 9 December 2025 (tax and social insurance changes)', 'https://meclis.gov.az//documents/297-VIIQD.pdf'),
  azWage: s('AZ', 'Presidential order of 23 December 2026 (minimum wage)', 'https://president.az/az/articles/view/75364'),
  azResidence: s('AZ', 'State Migration Service: temporary residence permits', 'https://migration.gov.az/en/page/73'),
  azWorkPermit: s('AZ', 'State Migration Service: questions and answers', 'https://migration.gov.az/en/questions'),
  azMigTurnover: s('AZ', 'State Migration Service: turnover requirement for entrepreneurs (17 January 2024)', 'https://migration.gov.az/en/news_detail/16188'),
  azLicences: s('AZ', 'Law No. 176-VQ on licences and permits, with annexes 1 to 3', 'https://faolex.fao.org/docs/pdf/aze159022.pdf', { note: `${COPY} The copy includes changes up to 2023.` }),
  azConsumer: s('AZ', 'Consumer protection law No. 1113', 'https://faolex.fao.org/docs/pdf/aze68014.pdf', { note: `${COPY} Official register entry: e-qanun.az/framework/9479.` }),
  azData: s('AZ', 'Personal data law No. 998-IIIQ', 'https://afsa.gov.az/storage/pages/10690/ferdi-melumatlar-haqqinda-azerbaycan-respublikasinin-qanunu.pdf', { note: 'Copy published by the Food Safety Agency.' }),
  azFood: s('AZ', 'Food Safety Agency (AQTA): registering and approving food businesses', 'https://afsa.gov.az/az/agentlik/e-xidmetler/asan-pencere/qida-zenciri-obyektinin-qeydiyyata-alinmasina-ve-ya-tesdiq-olunmasina-habele-qida-mehsullari-ile-temasda-olan-material-ve-memulatlarin-istehsali-ve-emalini-heyata-keciren-obyektlerin-qeydiyyata-alinmasina-dair-reyestrden-cixaris-verilmesi'),
  // Germany
  deWork: law('§ 4a AufenthG: right to work with a residence title', 'aufenthg_2004/__4a.html'),
  deSelf: law('§ 21 AufenthG: self-employment', 'aufenthg_2004/__21.html'),
  deStudent: law('§ 16b AufenthG: students', 'aufenthg_2004/__16b.html'),
  deTrade: law('§ 14 GewO: trade notification', 'gewo/__14.html'),
  deTravelling: law('§ 55 GewO: travelling trade', 'gewo/__55.html'),
  deUsed: law('§ 38 GewO: monitored trades', 'gewo/__38.html'),
  deProperty: law('§ 34c GewO: property agents and managers', 'gewo/__34c.html'),
  deFreelance: law('§ 18 EStG: freelance professions', 'estg/__18.html'),
  deIncome: law('§ 32a EStG: income tax rates', 'estg/__32a.html'),
  deTaxNotice: law('§ 138 AO: notifying the tax office', 'ao_1977/__138.html'),
  deTradeTax: law('§ 11 GewStG: trade tax', 'gewstg/__11.html'),
  deCorporate: law('§ 23 KStG: corporation tax', 'kstg_1977/__23.html'),
  deVat: law('§ 12 UStG: VAT rates', 'ustg_1980/__12.html'),
  deSmall: law('§ 19 UStG: small-business VAT rule', 'ustg_1980/__19.html'),
  deGmbh: law('§ 5 GmbHG: GmbH share capital', 'gmbhg/__5.html'),
  deUg: s('DE', 'IHK München: founding a UG (limited liability)', 'https://www.ihk-muenchen.de/ratgeber/recht/gesellschaftsrecht/ug-gruenden/', { note: 'Chamber guidance that quotes § 5a GmbHG. The statute page itself could not be opened.' }),
  deHealth: law('§ 240 SGB V: contributions of voluntary members', 'sgb_5/__240.html'),
  dePension: law('§ 2 SGB VI: self-employed people with compulsory pension insurance', 'sgb_6/__2.html'),
  deAccident: law('§ 192 SGB VII: notifying the accident insurer', 'sgb_7/__192.html'),
  deIhk: law('§ 3 IHKG: chamber fees', 'ihkg/__3.html'),
  deCraft: law('§ 1 HwO: crafts that need entry in the crafts register', 'hwo/__1.html'),
  deCraftA: law('HwO Annex A: licensed crafts', 'hwo/anlage_a.html'),
  deCraftB: law('HwO Annex B: crafts without a licence', 'hwo/anlage_b.html'),
  deCraftNotice: law('§ 18 HwO: notifying the crafts chamber', 'hwo/__18.html'),
  deContract: law('§ 2 NachwG: written employment terms', 'nachwg/__2.html'),
  deWage: s('DE', 'Federal Government: minimum wage 2027', 'https://www.bundesregierung.de/breg-de/aktuelles/mindestlohn-2391010'),
  deWithdraw: law('§ 312g BGB: right of withdrawal', 'bgb/__312g.html'),
  deWithdrawTime: law('§ 355 BGB: 14-day withdrawal period', 'bgb/__355.html'),
  deImprint: law('§ 5 DDG: website provider details', 'ddg/__5.html'),
  deAds: law('§ 7 UWG: unwanted advertising', 'uwg_2004/__7.html'),
  deGdpr: s('DE', 'GDPR, Regulation (EU) 2016/679', 'https://eur-lex.europa.eu/legal-content/EN/TXT/HTML/?uri=CELEX:32016R0679', { jurisdiction: 'European Union, applies in Germany' }),
  deDpo: law('§ 38 BDSG: data protection officer', 'bdsg_2018/__38.html'),
  deFoodReg: s('DE', 'Regulation (EC) 852/2004 on food hygiene, Article 6', 'https://eur-lex.europa.eu/legal-content/EN/TXT/HTML/?uri=CELEX:32004R0852', { jurisdiction: 'European Union, applies in Germany' }),
  deFoodHealth: law('§ 43 IfSG: health instruction for food workers', 'ifsg/__43.html'),
  deAnimals: law('§ 11 TierSchG: permits for commercial animal activities', 'tierschg/__11.html'),
  deHealing: law('§ 1 HeilprG: practising medicine without a medical licence', 'heilprg/__1.html'),
  deLegalAdvice: law('§ 3 RDG: legal services', 'rdg/__3.html'),
  deTaxAdvice: law('§ 5 StBerG: tax advice', 'stberg/__5.html'),
  deStaffing: law('§ 1 AÜG: hiring out workers', 'a_g/__1.html'),
  dePlacement: law('§ 296 SGB III: job placement contracts', 'sgb_3/__296.html'),
  dePackaging: law('§ 6 VerpackDG: packaging register', 'verpackdg/__6.html'),
};

const fact = (status) => (text, ...sources) => ({ status, text, sources });
const ok = fact('confirmed');       // read in the linked source
const tip = fact('recommendation'); // our advice, not a legal duty
const ask = fact('check');          // likely relevant, but confirm with the named office or adviser
const open = fact('unclear');       // no clear answer found

const AUTHORITY = (name, role, url) => ({ name, role, url });

export const COUNTRIES = {
  AZ: {
    name: 'Azerbaijan', flag: '🇦🇿', jurisdiction: 'Republic of Azerbaijan',
    sections: [
      { title: 'Are you allowed to run a business there?', facts: [
        ok('Foreigners can get a temporary residence permit on the ground that they do business in Azerbaijan.', 'azResidence'),
        ok('People engaged in entrepreneurship are listed among those who do not need a work permit. That concerns the work permit only, not the right to stay.', 'azWorkPermit'),
        ok('A foreign sole entrepreneur who renews this residence permit after a year must show turnover of 50,000 AZN for the last year. Some groups are exempt.', 'azMigTurnover'),
        ask('If you hold a permit for another purpose, such as study or a job, ask the State Migration Service before you start. This guide found no text that settles it.', 'azResidence'),
      ] },
      { title: 'Registration', facts: [
        ok('Get a taxpayer number (VÖEN) before you start. From 1 January 2026 the penalty for not applying is 200 AZN.', 'azFaq'),
        ok('Apply online or in person on paper. Post is not accepted. The tax service says these services are free.', 'azApply'),
        ok('Citizens attach a copy of their ID card. Foreigners attach the card issued by the State Migration Service. You choose your tax method in the application.', 'azStart', 'azSimplified'),
        ok('Register your shop, workshop or other business location too. Install a cash register if you take cash.', 'azStart'),
      ] },
      { title: 'Individual entrepreneur or LLC (MMC)', facts: [
        ok('Online registration of an LLC has no state fee. On paper it costs 15 AZN plus 3 AZN per notarised signature.', 'azFees'),
        tip('For a small first test, individual registration is simpler. Consider an LLC when partners, large contracts or liability risks appear.'),
        ask('Ask a lawyer how far an LLC would protect your private assets, and which charter and capital you need.'),
      ] },
      { title: 'Taxes', facts: [
        ok('Simplified tax is 2% of turnover, not profit. It is open to those not registered for VAT with turnover of up to 200,000 AZN in any consecutive 12 months.', 'azSimplified'),
        ok('Services to registered taxpayers, such as companies, do not normally qualify. If you also serve the public, the invoiced business part may be at most 30% of quarterly service turnover.', 'azSimplified'),
        ok('Wholesale, renting out property, most licensed activities, and gold, diamond or fur sales are also excluded.', 'azSimplified'),
        ok('Card payments by POS terminal from the public count at only half when you check the 200,000 AZN limit.', 'azTurnover'),
        ok('Quarterly simplified tax returns and payment are due by the 20th of the following month.', 'azSimplified'),
        ok('VAT is 18%.', 'azFaq'),
        ok('Companies outside simplified tax pay 20% profit tax.', 'azProfit'),
        ask('The income tax rate and reliefs for an individual outside simplified tax were not confirmed. Call the tax service on 195-1 or ask a tax adviser.'),
        ask('Some reliefs were granted for three years from 1 January 2024 and may end now. Ask whether they still apply in 2027.', 'azSimplified'),
      ] },
      { title: 'Social and medical insurance', facts: [
        ok('Entrepreneurs outside oil and gas pay 2% of gross income each month, at least 15% and at most 100% of the monthly minimum wage.', 'azLaw297', 'azSocial'),
        ok('The minimum wage rises from 400 to 500 AZN on 1 January 2027.', 'azWage'),
        ok('Our calculation from those two rules: at least 75 AZN and at most 500 AZN a month from January 2027 (60 to 400 AZN in 2026).', 'azLaw297', 'azWage'),
        ok('Medical insurance is 4% of the minimum wage a month. By our calculation that is 20 AZN from January 2027 (16 AZN in 2026).', 'azSimplified', 'azWage'),
        ok('Both are due by the 15th of the following month, by non-cash payment.', 'azSimplified'),
        ask('The tax service has not yet published 2027 leaflets with the new amounts. Confirm them before your first payment.'),
      ] },
      { title: 'Employees', facts: [
        ok('Every employee needs a written contract, and the notice must be entered in the state electronic system to be legally valid.', 'azStart'),
        ok('Private employers outside oil and gas pay 22% social insurance on the first 200 AZN of monthly pay and 15% above that, with lower rates from 8,000 AZN. Medical insurance adds 2% up to 2,500 AZN.', 'azPayroll'),
        ok('Employer and employee each add 0.5% unemployment insurance.', 'azUnemployment'),
      ] },
      { title: 'Consumer protection', facts: [
        ok('Buyers may exchange suitable unused non-food goods within 14 days, not counting the day of purchase. If no suitable replacement is in stock, they can ask for a refund. Some goods are excluded.', 'azConsumer'),
        ok('Contract terms that cut consumers’ statutory rights are invalid. You must give a receipt or other written proof.', 'azConsumer'),
        open('No clear separate cooling-off rule for online sales was found. Ask the consumer market authority before you write your return terms.'),
      ] },
      { title: 'Personal data', facts: [
        ok('Confidential personal data may be passed to third parties only with the person’s consent, except where a law allows it.', 'azData'),
        ok('Information systems that hold personal data must be registered with the state before use. Employee data and some small systems are exempt.', 'azData'),
        open('The number of people below which a small customer list is exempt was not found. Ask the Ministry of Digital Development and Transport.', 'azData'),
      ] },
    ],
    authorities: [
      AUTHORITY('State Tax Service', 'Registration, taxes, social and medical insurance payments. Phone 195-1.', 'https://www.taxes.gov.az/'),
      AUTHORITY('State Migration Service', 'Residence and work permits for foreigners', 'https://migration.gov.az/'),
      AUTHORITY('Food Safety Agency (AQTA)', 'Food businesses', 'https://afsa.gov.az/'),
      AUTHORITY('Ministry of Labour and Social Protection', 'Employment contracts', 'https://sosial.gov.az/'),
      AUTHORITY('Licence portal', 'Which activities need a licence', 'https://lisenziya.gov.az/'),
    ],
  },

  DE: {
    name: 'Germany', flag: '🇩🇪', jurisdiction: 'Federal Republic of Germany',
    sections: [
      { title: 'Are you allowed to be self-employed there? Check this first', facts: [
        ok('Permission to be employed and permission to be self-employed are different things. Your residence title must state whether you may work and any limits.', 'deWork'),
        ok('A title issued for one specific job does not allow any other work, including self-employment, until the authority permits it.', 'deWork'),
        ok('A student residence permit covers only employment, up to 140 working days a year, plus student side jobs. It does not by itself allow you to run a business.', 'deStudent'),
        ok('With a permit for another purpose, such as study, the immigration office can allow self-employment on request. It is the office’s decision, not an automatic right.', 'deSelf'),
        ok('A separate self-employment permit can be granted if there is economic interest or regional need, good expected effects and secured financing. It lasts three years at most at first.', 'deSelf'),
        ok('Graduates of German universities should normally get one if the business relates to their studies. People over 45 need adequate pension provision.', 'deSelf'),
        tip('Non-EU citizens: read the wording on your permit and its extra sheet, then get written approval from the Ausländerbehörde before registering or invoicing. A trade registration does not replace it.'),
      ] },
      { title: 'Registration: trade or freelance', facts: [
        ok('A trade (Gewerbe) must be notified to the local authority when you start. This is the Gewerbeanmeldung.', 'deTrade'),
        ok('Freelance work (freier Beruf) covers independent scientific, artistic, writing, teaching and educational work, and listed or similar professions. It is notified to the Finanzamt.', 'deFreelance', 'deTaxNotice'),
        ok('Tax details must be sent electronically to the Finanzamt within one month of starting, for both trade and freelance work.', 'deTaxNotice'),
        ok('Tell the statutory accident insurer (Berufsgenossenschaft) within one week of starting.', 'deAccident'),
        ok('Selling or offering services without a prior order, away from your business premises, generally needs a travelling trade card. There are exceptions.', 'deTravelling'),
        ask('The fee for a Gewerbeanmeldung is set locally. Ask your Gewerbeamt.'),
      ] },
      { title: 'Business form: Einzelunternehmen, UG or GmbH', facts: [
        ok('A GmbH needs at least €25,000 share capital.', 'deGmbh'),
        ok('A UG can start with €1 in theory, needs a notary and commercial register entry, and must keep 25% of yearly profit in reserve until it reaches €25,000.', 'deUg'),
        tip('A sole business (Einzelunternehmen) is usually the simplest form for a small test, but you are liable with your private assets. Ask a lawyer if your work can cause serious damage.'),
      ] },
      { title: 'Taxes', facts: [
        ok('Income tax starts above a yearly taxable income of €12,348 (2026).', 'deIncome'),
        ask('The 2027 income tax allowance was not confirmed. Check with the Finanzamt.'),
        ok('Trade tax applies to trades, not freelancers. Sole traders have a yearly allowance of €24,500. Above it, the 3.5% base rate is multiplied by a local rate.', 'deTradeTax'),
        ok('VAT is 19%, or 7% for listed items.', 'deVat'),
        ok('Small-business rule: no VAT if last year’s turnover was at most €25,000 and this year’s is at most €100,000. You can opt out, but that binds you for five years.', 'deSmall'),
        ok('UG and GmbH pay 15% corporation tax for years up to 2027.', 'deCorporate'),
      ] },
      { title: 'Health, pension and chamber costs', facts: [
        ok('Voluntary members of statutory health insurance pay on a minimum assumed income of one third of the official monthly reference amount, even if they earn less.', 'deHealth'),
        ask('Ask your health insurer for the 2027 contribution, and whether your work counts as main or side activity. This is often the largest fixed cost.'),
        ok('Some self-employed people must pay into the state pension: for example teachers without employees, and anyone who works essentially for one client.', 'dePension'),
        ok('Unregistered small businesses with yearly profit up to €5,200 pay no IHK fee. New founders can get further relief in the first years.', 'deIhk'),
      ] },
      { title: 'Employees', facts: [
        ok('The minimum wage is €14.60 an hour from 1 January 2027.', 'deWage'),
        ok('Employers must give employees the main contract terms in writing. Text form is allowed under conditions.', 'deContract'),
        ask('Before hiring, ask a tax adviser about payroll registration, social insurance and mini-job rules.'),
      ] },
      { title: 'Consumers, websites and advertising', facts: [
        ok('Consumers can usually withdraw within 14 days from contracts made online, by phone or outside business premises. Exceptions include custom-made and perishable goods.', 'deWithdraw', 'deWithdrawTime'),
        ok('A business website needs an easy-to-find page with your name, address and contact details (Impressum).', 'deImprint'),
        ok('Advertising by e-mail needs prior express consent, also to companies. Cold calls to consumers need it too. For calls to businesses, presumed consent can be enough.', 'deAds'),
      ] },
      { title: 'Personal data (GDPR)', facts: [
        ok('You need a legal basis for every use of personal data, and you must tell people what you do with it (Articles 6 and 13).', 'deGdpr'),
        ok('If a service provider handles personal data for you, or you do so for a client, a data processing contract is required (Article 28).', 'deGdpr'),
        ok('A data protection officer is required if normally at least 20 people constantly work with automated personal data. Some risky activities need one earlier.', 'deDpo'),
      ] },
    ],
    authorities: [
      AUTHORITY('Ausländerbehörde', 'Local immigration office: written permission for self-employment. Find it on your town’s website.'),
      AUTHORITY('Gewerbeamt', 'Trade registration in your town', 'https://www.existenzgruendungsportal.de/'),
      AUTHORITY('Finanzamt', 'Tax registration, trade or freelance classification', 'https://www.elster.de/'),
      AUTHORITY('IHK or Handwerkskammer', 'First advice, chamber membership, craft rules', 'https://www.ihk.de/'),
      AUTHORITY('Federal start-up portal', 'Government guidance for founders', 'https://www.existenzgruendungsportal.de/'),
    ],
  },
};

// Business-specific rules. level: 0 nothing special found, 1 registration or limits to respect,
// 2 permit, qualification or strict legal limit possible, null not clear.
const NO_LICENCE_AZ = (what) => ok(`${what} is not in the list of licensed activities we read. The list may have changed since.`, 'azLicences');
const topic = (label, AZ, DE) => ({ label, AZ: { level: AZ[0], facts: AZ.slice(1) }, DE: { level: DE[0], facts: DE.slice(1) } });
const licensedCraft = (text) => ok(`${text} Independent work in a licensed craft requires entry in the crafts register. Activities that can be learned within three months are among those not treated as essential to a craft.`, 'deCraftA', 'deCraft');
const FIXED_AZ = (what) => ok(`${what}, done alone without employees, is on the list for a fixed monthly payment. The social insurance part is 5% of the minimum wage, with a factor of 2.0 in Baku, 1.5 in Absheron, Sumgait and Ganja, and 1.0 elsewhere.`, 'azFixed');
const FIXED_ASK = ask('Ask the tax service for the full fixed amount and whether your exact service fits.');

export const TOPICS = {
  homeRepair: topic('Repair work',
    [0, FIXED_AZ('Repairing household appliances'), NO_LICENCE_AZ('Household repair'), FIXED_ASK],
    [2, licensedCraft('Electrical work, two-wheeler mechanics and joinery are licensed crafts.'), ask('Ask the Handwerkskammer in writing which simple repairs you may offer without a master qualification.')]),
  bikeRepair: topic('Two-wheeler repair',
    [0, NO_LICENCE_AZ('Bike or scooter repair'), ask('Bike repair is not named in the fixed-payment list. Ask the tax service which method fits.', 'azFixed')],
    [2, licensedCraft('Two-wheeler mechanics is a licensed craft.'), ask('Ask the Handwerkskammer whether small jobs such as tyres, cleaning and brake adjustment are allowed without registration.')]),
  cleaning: topic('Cleaning',
    [0, FIXED_AZ('Cleaning in private homes'), NO_LICENCE_AZ('Cleaning'), ask('Offices and rental companies are different from private homes. Ask which tax method applies.', 'azFixed', 'azSimplified')],
    [1, ok('Building cleaning is a craft that needs no licence, but you must notify the Handwerkskammer without delay.', 'deCraftB', 'deCraftNotice')]),
  solar: topic('Work on solar installations',
    [0, NO_LICENCE_AZ('Cleaning solar panels'), ask('Ask the owner or grid operator who may touch the installation.')],
    [1, ok('Building cleaning needs a notice to the Handwerkskammer.', 'deCraftB', 'deCraftNotice'), ok('Electrical work is a licensed craft, so do not open, connect or repair the system.', 'deCraftA'), ask('Ask the Berufsgenossenschaft about safety rules for work on roofs.')]),
  plumbing: topic('Water fittings',
    [0, NO_LICENCE_AZ('Installing rain barrels or garden irrigation'), ok('Construction work on buildings that need a building permit does require a licence.', 'azLicences'), ask('Ask the local water company before connecting anything to the mains.')],
    [2, licensedCraft('Plumbing and heating installation is a licensed craft.'), ask('Garden systems without a mains connection may be simpler. Confirm with the Handwerkskammer and the water supplier.')]),
  energy: topic('Fitting energy-saving parts',
    [0, NO_LICENCE_AZ('Fitting seals or simple energy checks'), ok('Installing gas systems does require a licence.', 'azLicences')],
    [2, licensedCraft('Insulation, heating installation and electrical work are licensed crafts.'), ask('Checks and advice without installation may be possible. Confirm with the Handwerkskammer.')]),
  garden: topic('Gardening',
    [0, FIXED_AZ('Gardening in private homes'), NO_LICENCE_AZ('Gardening'), FIXED_ASK],
    [0, ok('Gardening is not named in the craft lists.', 'deCraftA', 'deCraftB'), ask('Ask about plant protection products before using or selling them. Balcony changes may need the landlord’s consent.')]),
  food: topic('Food',
    [1, ok('Food businesses and sites are registered with AQTA, free of charge, within 7 working days.', 'azFood'), ok('Some sites also need approval, within 30 working days. Approval is free for micro and small businesses.', 'azFood'), open('No clear rule was found on cooking for sale in a home kitchen. Ask AQTA before you sell anything.')],
    [1, ok('Every food business must notify the food authority of each site so that it can be registered, before work starts there.', 'deFoodReg'), ok('People who handle certain foods need a health office instruction certificate, not older than three months when they start.', 'deFoodHealth'), ok('Bakers, confectioners and butchers are licensed crafts.', 'deCraftA'), ask('Ask the local food authority whether your kitchen, a home kitchen or a rented one is acceptable, and about labels and allergens.')]),
  usedGoods: topic('Second-hand goods',
    [0, NO_LICENCE_AZ('Trade in ordinary used goods'), ok('Selling gold or diamond jewellery or fur excludes you from simplified tax.', 'azSimplified')],
    [1, ok('Specialised second-hand dealers in electronics, bikes, cars, jewellery or fur and leather clothing are a monitored trade. You must apply for a certificate of good conduct and a trade register extract straight after registering.', 'deUsed'), ask('Ask the Gewerbeamt whether your category and size are covered.')]),
  animals: topic('Animals',
    [0, ok('Private veterinary services need a licence. Pet sitting is not named in the list we read.', 'azLicences'), ask('Ask AQTA before you board animals at your own place.')],
    [2, ok('Commercially keeping or boarding pets, and training dogs for others, needs a permit from the competent authority.', 'deAnimals'), open('The law does not name dog walking or visits at the owner’s home. Ask the local Veterinäramt before you start.', 'deAnimals')]),
  care: topic('Help for older people',
    [0, FIXED_AZ('Caring for elderly, sick or very young people in private homes'), ok('Private medical activity needs a licence, so stay with non-medical help.', 'azLicences')],
    [null, ok('Diagnosing or treating illness without a medical licence needs a permit.', 'deHealing'), open('Whether care insurance pays for your help depends on state recognition rules that were not checked. Ask the care insurer and your municipality.')]),
  wellbeing: topic('Health and wellbeing limits',
    [1, ok('Private medical activity needs a licence. Do not diagnose, treat or promise to heal.', 'azLicences')],
    [1, ok('Diagnosing, curing or relieving illness as a business needs a permit. Keep to relaxation and general wellbeing.', 'deHealing')]),
  teaching: topic('Teaching and coaching',
    [null, ok('Non-state vocational and further-education institutions need a licence.', 'azLicences'), open('It is unclear from the text whether one person giving private lessons or coaching counts as an institution. Ask the Ministry of Science and Education.', 'azLicences')],
    [1, ok('Independent teaching can count as freelance work. The Finanzamt decides from what you actually do.', 'deFreelance'), ok('Self-employed teachers without employees normally have compulsory state pension insurance.', 'dePension'), ask('Coaching without teaching may be a trade. Ask the Finanzamt before registering.')]),
  legalLimits: topic('Limits on legal and tax advice',
    [null, open('The rules on who may give legal or tax advice in Azerbaijan were not confirmed. Do not offer advice on individual cases until a lawyer has checked your service.')],
    [2, ok('Independent legal services are only allowed where a law permits them.', 'deLegalAdvice'), ok('Businesslike help in tax matters is reserved for authorised people.', 'deTaxAdvice'), tip('Offer organising, templates and reminders. Send individual legal or tax questions to a lawyer or tax adviser.')]),
  clientData: topic('Access to clients’ data and systems',
    [null, ok('Building or servicing personal data systems, and designing information protection tools, appear on the list of activities that need a licence for state security reasons.', 'azLicences'), open('It is unclear whether simple set-up help for small firms falls under this. Ask the licence portal or a lawyer before you sign a client.', 'azLicences')],
    [1, ok('If you handle personal data for clients, you need a data processing contract (GDPR Article 28).', 'deGdpr'), ask('IT set-up is often a trade, but some IT work is freelance. Ask the Finanzamt.')]),
  recruitment: topic('Recruitment',
    [null, open('No licence for job placement appears in the list we read, but employment law rules for agencies were not confirmed. Ask the Ministry of Labour.', 'azLicences')],
    [2, ok('A contract in which a job seeker uses your placement service must be in writing and state your fee.', 'dePlacement'), ok('Hiring out your own workers to other companies needs a permit.', 'deStaffing'), tip('Start with placement paid by the employer, not staff leasing.')]),
  tours: topic('Tours',
    [null, open('Guide and tour operator rules were not confirmed. The list we read names tour company accreditation only for e-visa requests. Ask the State Tourism Agency.', 'azLicences')],
    [null, open('Local guide rules, permits for parks and museums, and package travel law were not checked. Ask the municipality and IHK. Do not bundle transport or overnight stays before that.')]),
  export: topic('Cross-border trade',
    [1, ok('Controlled goods need an export or import permit. Food, plants and animal products can need health certificates.', 'azLicences'), ask('Ask customs about the exact product before you quote a price.')],
    [null, open('Customs, product safety and export control rules depend on the product and were not checked. Ask the customs service (Zoll) and IHK.')]),
  packaging: topic('Packaging',
    [null, open('Azerbaijani packaging and food-contact rules were not confirmed. Ask AQTA if the packaging touches food.')],
    [1, ok('Businesses that count as packaging producers must register with the packaging register (LUCID) before first supplying packaging.', 'dePackaging'), open('The law changed in August 2026, and sources disagree on whether small shops that ship within Germany count as producers. Ask the Zentrale Stelle Verpackungsregister.', 'dePackaging')]),
  onlineGoods: topic('Shipping goods to consumers',
    [0, ok('The 14-day exchange right for unused non-food goods applies to sales to consumers.', 'azConsumer')],
    [1, ok('Online buyers usually have a 14-day right of withdrawal, so plan for returns.', 'deWithdraw', 'deWithdrawTime'), ask('Ask whether shipping boxes make you register with the packaging register (LUCID).', 'dePackaging')]),
  electronics: topic('Batteries, lamps and power banks',
    [null, open('Product safety and import rules for electrical goods and batteries were not confirmed.')],
    [null, open('Producer registration, battery and product safety rules were not checked. They can hit importers and own-brand sellers. Buy from an EU distributor and ask IHK first.')]),
  propertyAdmin: topic('Working for landlords',
    [null, open('Rules for property services were not confirmed. Organising documents looks simpler than managing or letting, but ask a lawyer.')],
    [2, ok('Managing homes for others and brokering tenancies commercially need a permit.', 'deProperty'), ask('Filing documents and reminders alone may be outside this. Ask the Gewerbeamt or IHK to confirm your service description.')]),
};
