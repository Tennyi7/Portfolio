const skillDetails = {
  analysis: [
    { n: 'Data Storytelling', th: 'สรุปสิ่งที่พบจากข้อมูลให้คนที่ไม่ใช่สายสถิติเข้าใจ', en: 'Explaining what data shows in a clear story for non-statistical audiences.' },
    { n: 'Dashboard Thinking', th: 'คิดว่าผู้ดูควรเห็นข้อมูลอะไรเป็นลำดับแรก', en: 'Deciding what viewers should see first when information is presented.' },
    { n: 'Data Interpretation', th: 'อ่านและอธิบายความหมายของข้อมูลอย่างระมัดระวัง', en: 'Reading and explaining what the available data can and cannot say.' },
    { n: 'Analytical Thinking', th: 'แยกปัญหาเป็นคำถามและปัจจัยที่พิจารณาได้', en: 'Breaking a question into factors that can be examined.' }
  ],
  marketing: [
    { n: 'Audience Insight', th: 'ทำความเข้าใจความต้องการและคำถามของลูกค้าแต่ละกลุ่ม', en: 'Understanding the needs and first questions of different audiences.' },
    { n: 'Content Planning', th: 'วางแนวทางเนื้อหาให้สอดคล้องกับกลุ่มลูกค้าและเป้าหมาย', en: 'Planning content around an audience and a communication goal.' },
    { n: 'Content Scheduling', th: 'เสนอช่วงเวลาและลำดับการเผยแพร่ภาพกับวิดีโอให้สม่ำเสมอ', en: 'Suggesting a consistent sequence and schedule for photos and videos.' },
    { n: 'Brand Presentation', th: 'ช่วยทำให้จุดเด่นและภาพลักษณ์ของร้านสื่อสารได้ชัดขึ้น', en: 'Helping a store’s strengths and identity become clearer in its presentation.' },
    { n: 'Brand Thinking', th: 'มองหาจุดเด่นที่ทำให้ผู้คนจดจำแบรนด์ได้', en: 'Looking for strengths that make a brand easier to remember.' },
    { n: 'Customer Segmentation', th: 'แบ่งกลุ่มลูกค้าเพื่อให้สื่อสารได้ตรงความต้องการมากขึ้น', en: 'Grouping customers so communication can be more relevant.' }
  ],
  tools: [
    { n: 'Microsoft Excel', th: 'ใช้จัดระเบียบและสำรวจข้อมูลเบื้องต้น', en: 'Used to organize and explore information at a basic level.' },
    { n: 'Google Sheets', th: 'ใช้จัดการข้อมูลและทำงานร่วมกันบนเอกสารออนไลน์', en: 'Used for shared, online spreadsheet work and data organization.' },
    { n: 'Canva', th: 'ใช้ทำสื่อและจัดวางภาพสำหรับการนำเสนอ', en: 'Used to create communication visuals and layouts.' },
    { n: 'Microsoft PowerPoint (Basic)', th: 'ใช้จัดทำสไลด์นำเสนอผลงานในระดับพื้นฐาน', en: 'Used for basic presentation slide preparation.' },
    { n: 'Gemini', th: 'ใช้ช่วยจัดโครงสร้างและสรุปไอเดียตามโจทย์งาน', en: 'Used to help structure and summarize ideas for a task.' },
    { n: 'Claude', th: 'ใช้ช่วยทบทวนโครงสร้างและความชัดเจนของเนื้อหา', en: 'Used to review structure and clarity of content.' },
    { n: 'ChatGPT', th: 'ใช้ช่วยระดมไอเดียและตรวจทานการสื่อสาร', en: 'Used to brainstorm and review communication.' }
  ],
  people: [
    { n: 'Communication', th: 'ประสานงานกับคนหลายฝ่ายที่มีทักษะแตกต่างกัน', en: 'Coordinating with people who have different roles and skills.' },
    { n: 'Time Management', th: 'จัดลำดับเวลาในงานกิจกรรม โปรเจกต์ และการเป็นโค้ช', en: 'Managing time across events, projects, and coaching.' },
    { n: 'Adaptability', th: 'ปรับแผนเมื่อสถานการณ์หน้างานหรือการแข่งขันเปลี่ยน', en: 'Adjusting plans when a live situation changes.' },
    { n: 'Teamwork', th: 'ทำงานกับทีมดนตรี ทีมกิจกรรม และทีมฟุตบอลเพื่อเป้าหมายร่วมกัน', en: 'Working with music, event, and football teams toward shared goals.' },
    { n: 'Leadership', th: 'รับผิดชอบและช่วยให้ทีมเดินหน้าตามแผน', en: 'Taking responsibility and helping a team move forward.' },
    { n: 'Team Coordination', th: 'มอบหมายงานและติดตามความคืบหน้าของสมาชิกทีม', en: 'Assigning tasks and following up on team progress.' },
    { n: 'Event Operations', th: 'ดูแลงานเบื้องหลัง เวที และหน้างานในกิจกรรมดนตรี', en: 'Supporting backstage, stage, and on-site event operations.' },
    { n: 'Problem Solving', th: 'ตัดสินใจและช่วยทีมแก้ปัญหาเมื่อมีข้อจำกัด', en: 'Making decisions and helping a team respond to constraints.' }
  ]
};

const translations = { th: { htmlLang: 'th', toggle: 'EN' }, en: { htmlLang: 'en', toggle: 'TH' } };
const modalContent = {
  guitar: {
    kicker: '01 / MARKETING CONSULTATION',
    title: { th: 'คลังกีต้าร์หาดใหญ่ — Marketing Consultation', en: 'คลังกีต้าร์หาดใหญ่ — Marketing Consultation' },
    intro: { th: 'การให้คำปรึกษาและเสนอแนวทางเบื้องต้นเรื่องกลุ่มลูกค้า โครงสร้าง Content และตารางเวลาเผยแพร่บน Social Media ให้เจ้าของร้านพิจารณา', en: 'A consultation that proposed audience, content structure, and social media publishing directions for the store owner to consider.' },
    what: { th: 'ให้คำแนะนำเรื่องโครงสร้างและรูปแบบ Content เสนอแนวทางกำหนดตารางเวลาโพสต์ภาพและวิดีโอ ให้ข้อเสนอแนะเรื่องภาพลักษณ์บางส่วน และจัดทำข้อเสนอแผนการตลาดเบื้องต้น โดยไม่ได้เป็นพนักงานประจำหรือผู้ดูแลเพจทั้งหมด', en: 'Advised on content structure and formats, suggested a consistent schedule for photos and videos, gave limited feedback on brand presentation, and prepared an initial marketing proposal. This was a consultation, not full-time page management.' },
    takeaway: { th: 'ทางร้านให้ความคิดเห็นในเชิงบวกต่อคำแนะนำเรื่องโครงสร้างการโพสต์และช่วงเวลาเผยแพร่ โดยเว็บไซต์นี้ไม่ได้อ้างผลลัพธ์ด้านยอดขายหรือ Engagement ที่ยังไม่ได้วัด', en: 'The store gave positive feedback on the posting structure and publishing schedule. This portfolio does not claim unmeasured sales or engagement results.' },
    file: 'assets/klanguitar-marketing-proposal.pdf', detail: 'project.html?id=guitar-store'
  },
  
  football: { kicker: '02 / DATA ANALYSIS', title: {"th": "Football Striker Market Value Analysis", "en": "Football Striker Market Value Analysis"}, intro: {"th": "โปรเจกต์ที่ดูว่าอะไรทำให้ค่าตัวของกองหน้าแต่ละคนต่างกัน โดยใช้ข้อมูลกองหน้า 134 คนจาก 5 ลีกใหญ่ของยุโรป ฤดูกาล 2024–2025", "en": "A project that looks at why strikers are valued differently, using data on 134 strikers from Europe’s five major leagues in the 2024–2025 season."}, what: {"th": "ร่วมกำหนดแนวทางและเลือกปัจจัยที่จะนำมาเปรียบเทียบ เช่น ประตู แอสซิสต์ และอายุ ใช้ AI ช่วยทำความสะอาดข้อมูล เขียนโค้ด และสร้างกราฟ จากนั้นตรวจและแปลผลที่ได้ ก่อนร่วมจัดทำรายงานและนำเสนอ", "en": "Helped decide the approach and which factors to compare, such as goals, assists, and age. Used AI to support data cleaning, coding, and charts, then reviewed and interpreted the results before co-producing the report and presentation."}, takeaway: {"th": "ประตูและแอสซิสต์ช่วยอธิบายค่าตัวได้มาก นักเตะที่อายุมากขึ้นมักมีค่าตัวต่ำลง และกองหน้าในพรีเมียร์ลีกมักมีค่าตัวสูงกว่า ผลนี้ช่วยให้เห็นภาพเปรียบเทียบเบื้องต้น และเป็นส่วนหนึ่งของการตัดสินใจซื้อนักเตะได้ แต่ไม่ใช่ตัวเลขราคาที่แน่นอน", "en": "Goals and assists explain a lot of the value, older players tend to be valued lower, and Premier League strikers tend to be valued higher. The result gives an early comparison that can be one input when deciding on a player purchase, but it is not an exact price."}, file: 'assets/striker_market_value_hybrid.pdf', detail: 'project.html?id=striker' }
};

const skillContent = {
  analysis: { title: { th: 'Data & Analysis', en: 'Data & Analysis' }, intro: { th: 'ความสามารถในการตั้งคำถามกับข้อมูล ตีความ และสื่อสารสิ่งที่พบอย่างระมัดระวัง', en: 'Framing questions, interpreting information, and communicating findings carefully.' }, use: { th: 'เชื่อมโยงกับโปรเจกต์วิเคราะห์มูลค่าตลาดนักฟุตบอลและการสรุปข้อมูลให้เข้าใจง่าย', en: 'Applied to the football market value project and clear explanation of findings.' } },
  marketing: { title: { th: 'Marketing & Content', en: 'Marketing & Content' }, intro: { th: 'มองลูกค้าให้ชัดแล้วเปลี่ยนความเข้าใจเป็นแนวทางการสื่อสารที่นำไปคุยต่อได้', en: 'Understanding an audience and turning that understanding into useful communication directions.' }, use: { th: 'ใช้กับการให้คำปรึกษา คลังกีต้าร์หาดใหญ่ เรื่องกลุ่มลูกค้า Content และการจัดตารางเผยแพร่', en: 'Applied to the คลังกีต้าร์หาดใหญ่ consultation on audience, content, and publishing schedules.' } },
  tools: { title: { th: 'Tools', en: 'Tools' }, intro: { th: 'เครื่องมือที่ใช้ในงานเรียน โปรเจกต์ และการจัดทำสื่อ โดยระดับความชำนาญยังอยู่ระหว่างการพัฒนา', en: 'Tools used in coursework, projects, and communication, with proficiency continuing to develop.' }, use: { th: 'เลือกใช้ตามโจทย์ เช่น จัดข้อมูล ทำสไลด์ ออกแบบสื่อ หรือช่วยจัดโครงสร้างไอเดีย โดยไม่อ้างระดับ Expert', en: 'Selected for tasks such as organizing information, preparing slides, making visuals, or structuring ideas without claiming expert proficiency.' } },
  people: { title: { th: 'People Skills', en: 'People Skills' }, intro: { th: 'ทักษะที่เกิดจากการทำงานร่วมกับผู้อื่น รับผิดชอบงานจริง และปรับตัวเมื่อสถานการณ์เปลี่ยน', en: 'Skills shaped by collaboration, real responsibilities, and adapting when situations change.' }, use: { th: 'เห็นได้จากบทบาทชุมนุมดนตรี การประสานงานทีมฟุตบอล และการทำงานร่วมกับสมาชิกวง', en: 'Shown through music-club operations, football-team coordination, and working with band members.' } }
};

let currentLanguage = (function(){try{return localStorage.getItem('portfolio-language')}catch(e){return null}})() || 'th';
let lastFocusedElement = null;
let activeProjectKey = null;
let activeSkillKey = null;
const focusableSelector = 'a[href],button:not([disabled]),[tabindex]:not([tabindex="-1"])';
const languageButton = document.querySelector('.language-switch');
const mobileMenuButton = document.querySelector('.mobile-menu-toggle');
const navigation = document.querySelector('#siteNav');
const modal = document.querySelector('#projectModal');
const skillModal = document.querySelector('#skillModal');

function setLanguage(language) {
  currentLanguage = language;
  try{localStorage.setItem('portfolio-language',language)}catch(e){};
  document.documentElement.lang = translations[language].htmlLang;
  document.querySelectorAll('[data-th][data-en]').forEach(element => { element.textContent = element.dataset[language]; });
  if (languageButton) {
    languageButton.textContent = translations[language].toggle;
    languageButton.dataset.lang = language;
  }
  if (activeProjectKey && modal?.classList.contains('is-open')) renderModalContent(activeProjectKey);
  if (activeSkillKey && skillModal?.classList.contains('is-open')) renderSkillContent(activeSkillKey);
}

function renderModalContent(projectKey) {
  const project = modalContent[projectKey];
  if (!project) return;
  document.querySelector('#modalKicker').textContent = project.kicker;
  document.querySelector('#modalTitle').textContent = project.title[currentLanguage];
  document.querySelector('#modalIntro').textContent = project.intro[currentLanguage];
  document.querySelector('#modalWhat').textContent = project.what[currentLanguage];
  document.querySelector('#modalTakeaway').textContent = project.takeaway[currentLanguage];
  const fileButton = document.querySelector('#modalFile');
  fileButton.href = project.file || '#';
  fileButton.hidden = !project.file;
  document.querySelector('#modalDetail').href = project.detail;
}

function renderSkillContent(skillKey) {
  const skill = skillContent[skillKey];
  if (!skill) return;
  document.querySelector('#skillModalTitle').textContent = skill.title[currentLanguage];
  document.querySelector('#skillModalIntro').textContent = skill.intro[currentLanguage];
  const list = document.querySelector('#skillModalItems');
  list.replaceChildren(...(skillDetails[skillKey] || []).map(detail => {
    const item = document.createElement('li');
    const name = document.createElement('strong');
    name.textContent = detail.n;
    const description = document.createElement('span');
    description.textContent = detail[currentLanguage];
    item.append(name, description);
    return item;
  }));
  document.querySelector('#skillModalUse').textContent = skill.use[currentLanguage];
}

function focusDialog(dialog) { dialog?.querySelector(focusableSelector)?.focus(); }

function openModal(projectKey) {
  lastFocusedElement = document.activeElement;
  activeProjectKey = projectKey;
  renderModalContent(projectKey);
  modal.classList.add('is-open');
  modal.setAttribute('aria-hidden', 'false');
  document.body.style.overflow = 'hidden';
  focusDialog(modal);
}

function closeModal() {
  modal.classList.remove('is-open');
  modal.setAttribute('aria-hidden', 'true');
  document.body.style.overflow = '';
  activeProjectKey = null;
  lastFocusedElement?.focus?.();
  lastFocusedElement = null;
}

function openSkill(skillKey) {
  lastFocusedElement = document.activeElement;
  activeSkillKey = skillKey;
  renderSkillContent(skillKey);
  skillModal.classList.add('is-open');
  skillModal.setAttribute('aria-hidden', 'false');
  document.body.style.overflow = 'hidden';
  focusDialog(skillModal);
}

function closeSkill() {
  skillModal.classList.remove('is-open');
  skillModal.setAttribute('aria-hidden', 'true');
  document.body.style.overflow = '';
  activeSkillKey = null;
  lastFocusedElement?.focus?.();
  lastFocusedElement = null;
}

function closeMobileMenu() {
  navigation?.classList.remove('is-open');
  mobileMenuButton?.setAttribute('aria-expanded', 'false');
}

languageButton?.addEventListener('click', () => setLanguage(currentLanguage === 'th' ? 'en' : 'th'));
mobileMenuButton?.addEventListener('click', () => {
  const open = navigation.classList.toggle('is-open');
  mobileMenuButton.setAttribute('aria-expanded', String(open));
});
document.querySelectorAll('.desktop-nav a').forEach(link => link.addEventListener('click', closeMobileMenu));
document.querySelectorAll('.project-open').forEach(button => button.addEventListener('click', () => openModal(button.dataset.project)));
document.querySelectorAll('[data-close-modal]').forEach(element => element.addEventListener('click', closeModal));
document.querySelectorAll('.skill-trigger').forEach(button => button.addEventListener('click', () => openSkill(button.dataset.skill)));
document.querySelectorAll('[data-close-skill]').forEach(element => element.addEventListener('click', closeSkill));
document.addEventListener('keydown', event => {
  if (event.key === 'Escape') {
    if (modal?.classList.contains('is-open')) closeModal();
    else if (skillModal?.classList.contains('is-open')) closeSkill();
    else closeMobileMenu();
  }
});
setLanguage(currentLanguage);
