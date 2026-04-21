/* ═══════════════════════════════════════════════════════════
   CAREER GUIDE SYSTEM — ajax.js
   Simulates AJAX calls using Promises & setTimeout
   In a real app, replace with fetch() calls to your API
═══════════════════════════════════════════════════════════ */

'use strict';

/* ──────────────────────────────────────────
   DATA STORE — All course/app data lives here
────────────────────────────────────────────*/
const CareerData = {

  /* ── Courses ── */
  courses: [
    {
      id: 'be-cs',
      category: 'engineering',
      name: 'B.E. / B.Tech Computer Science',
      shortDesc: 'Core engineering degree covering software, hardware, and systems.',
      icon: 'fa-microchip',
      iconClass: 'eng',
      duration: '4 Years',
      feesMin: 80000,
      feesMax: 200000,
      badge: 'popular',
      badgeClass: 'badge-popular',
      fullDesc: 'B.E./B.Tech in Computer Science is one of India\'s most sought-after engineering degrees. It covers data structures, algorithms, operating systems, computer networks, database management, and emerging fields like AI and Machine Learning.',
      eligibility: ['10+2 with Physics, Chemistry, Mathematics (PCM)', 'Minimum 60% marks in PCM', 'Valid JEE Main / JEE Advanced / State CET score', 'Age: 17–25 years'],
      careers: ['Software Engineer', 'Data Scientist', 'AI/ML Engineer', 'Full Stack Developer', 'System Architect', 'CTO / Tech Lead'],
      institutes: ['IIT Bombay', 'IIT Delhi', 'NIT Trichy', 'BITS Pilani', 'VIT Vellore', 'Symbiosis Institute of Technology'],
      feeStructure: '₹80,000 – ₹2,00,000 per year. Government colleges are cheaper. Top private colleges may charge up to ₹2.5L/yr.'
    },
    {
      id: 'be-mech',
      category: 'engineering',
      name: 'B.E. Mechanical Engineering',
      shortDesc: 'Design, analysis and manufacturing of mechanical systems.',
      icon: 'fa-cogs',
      iconClass: 'eng',
      duration: '4 Years',
      feesMin: 60000,
      feesMax: 180000,
      badge: null,
      fullDesc: 'Mechanical Engineering is a broad discipline encompassing thermodynamics, fluid mechanics, machine design, manufacturing processes, and robotics. Graduates find roles in automobiles, aerospace, defence, and research.',
      eligibility: ['10+2 with PCM', 'Minimum 55% in PCM', 'JEE/State CET score'],
      careers: ['Design Engineer', 'Automobile Engineer', 'Aerospace Engineer', 'Production Manager', 'ISRO / DRDO Scientist'],
      institutes: ['IIT Madras', 'IIT Kanpur', 'NIT Surathkal', 'Pune University', 'COEP Pune'],
      feeStructure: '₹60,000 – ₹1,80,000 per year depending on college type.'
    },
    {
      id: 'mbbs',
      category: 'medical',
      name: 'MBBS — Bachelor of Medicine',
      shortDesc: 'The gold standard for a career in medicine and surgery.',
      icon: 'fa-stethoscope',
      iconClass: 'med',
      duration: '5.5 Years',
      feesMin: 50000,
      feesMax: 2500000,
      badge: 'hot',
      badgeClass: 'badge-hot',
      fullDesc: 'MBBS is the primary medical degree in India, followed by a mandatory 1-year internship. It covers human anatomy, physiology, pathology, pharmacology, surgery, and clinical practice across all major specialisations.',
      eligibility: ['10+2 with Physics, Chemistry, Biology (PCB)', 'Minimum 50% aggregate (40% for SC/ST)', 'NEET-UG mandatory', 'Age: 17–25 years'],
      careers: ['General Physician', 'Surgeon', 'Specialist Doctor (MD/MS)', 'Medical Researcher', 'Public Health Officer', 'Medical Professor'],
      institutes: ['AIIMS Delhi', 'CMC Vellore', 'JIPMER Pondicherry', 'Grant Medical College', 'Armed Forces Medical College'],
      feeStructure: 'Govt. Colleges: ₹50,000–₹2,00,000 total. Private Colleges: ₹50L–₹2.5Cr total.'
    },
    {
      id: 'bds',
      category: 'medical',
      name: 'BDS — Bachelor of Dental Surgery',
      shortDesc: 'Comprehensive dental education for aspiring dentists.',
      icon: 'fa-tooth',
      iconClass: 'med',
      duration: '5 Years',
      feesMin: 100000,
      feesMax: 1500000,
      badge: null,
      fullDesc: 'BDS trains students in oral medicine, dental surgery, orthodontics, and prosthodontics. Includes 1-year mandatory internship. After BDS, students can pursue MDS specialisation.',
      eligibility: ['10+2 with PCB', '50% aggregate marks', 'NEET-UG score'],
      careers: ['Dentist / Dental Surgeon', 'Orthodontist', 'Prosthodontist', 'Oral Pathologist', 'Academic/Researcher'],
      institutes: ['Maulana Azad Institute of Dental Sciences', 'KLE Dental College', 'Manipal College of Dental Sciences'],
      feeStructure: 'Govt: ₹1–3L total | Private: ₹10L–₹15L per year.'
    },
    {
      id: 'bca',
      category: 'it',
      name: 'BCA — Bachelor of Computer Applications',
      shortDesc: 'Focused IT degree covering programming, databases, and web tech.',
      icon: 'fa-laptop-code',
      iconClass: 'it',
      duration: '3 Years',
      feesMin: 30000,
      feesMax: 120000,
      badge: 'new',
      badgeClass: 'badge-new',
      fullDesc: 'BCA is a 3-year undergraduate programme focused on computer applications, programming languages, software development, networking, and database management. It\'s a popular alternative to B.Tech for students strong in mathematics and computation.',
      eligibility: ['10+2 in any stream', 'Mathematics as a subject preferred', 'Some colleges conduct entrance exams'],
      careers: ['Software Developer', 'Web Developer', 'Database Administrator', 'Network Administrator', 'IT Support Analyst'],
      institutes: ['Symbiosis Centre for Information Technology', 'Amity University', 'Manipal University', 'Fergusson College Pune'],
      feeStructure: '₹30,000 – ₹1,20,000 per year.'
    },
    {
      id: 'data-science',
      category: 'it',
      name: 'PG Diploma in Data Science & AI',
      shortDesc: 'Master machine learning, Python, and data analytics.',
      icon: 'fa-brain',
      iconClass: 'it',
      duration: '1 Year',
      feesMin: 50000,
      feesMax: 300000,
      badge: 'hot',
      badgeClass: 'badge-hot',
      fullDesc: 'A 1-year intensive postgraduate diploma covering Python, R, machine learning, deep learning, NLP, data visualisation, and real-world projects. Designed for science/engineering graduates looking to pivot into data roles.',
      eligibility: ['Any UG degree (Science/Engineering preferred)', 'Basic programming knowledge helpful', 'No specific entrance exam — merit-based admission'],
      careers: ['Data Scientist', 'Machine Learning Engineer', 'Data Analyst', 'AI Researcher', 'Business Intelligence Analyst'],
      institutes: ['IIT Madras (Online)', 'Great Learning', 'UpGrad', 'Simplilearn', 'CDAC Pune'],
      feeStructure: '₹50,000 – ₹3,00,000 depending on institute and mode (online/offline).'
    },
    {
      id: 'upsc',
      category: 'government',
      name: 'UPSC Civil Services (IAS/IPS/IFS)',
      shortDesc: 'India\'s premier administrative examination for Class I officers.',
      icon: 'fa-landmark',
      iconClass: 'gov',
      duration: '1–3 Years prep',
      feesMin: 10000,
      feesMax: 150000,
      badge: 'popular',
      badgeClass: 'badge-popular',
      fullDesc: 'The UPSC Civil Services Examination is conducted in three stages: Prelims, Mains, and Personality Test (Interview). Successful candidates join the IAS, IPS, IFS, and 20+ other All India Services. Preparation typically takes 1–3 years.',
      eligibility: ['Any UG degree from a recognised university', 'Age: 21–32 years (relaxation for reserved categories)', 'Indian citizenship required'],
      careers: ['IAS — District Collector / Secretary', 'IPS — Police Superintendent / DGP', 'IFS — Indian Ambassador', 'IRS — Income Tax / Customs Officer'],
      institutes: ['Vajiram & Ravi Delhi', 'Vision IAS', 'Insights IAS', 'Drishti IAS', 'Self-study with NCERT & standard books'],
      feeStructure: 'Coaching: ₹50,000–₹1,50,000. Self-study: ₹10,000–₹30,000 for books & tests.'
    },
    {
      id: 'ssc',
      category: 'government',
      name: 'SSC CGL — Staff Selection Commission',
      shortDesc: 'Central government jobs for graduates in various departments.',
      icon: 'fa-file-signature',
      iconClass: 'gov',
      duration: '6–12 months prep',
      feesMin: 5000,
      feesMax: 50000,
      badge: null,
      fullDesc: 'SSC CGL (Combined Graduate Level) selects candidates for Group B and C posts in ministries, departments and organisations under Government of India. Posts include Income Tax Inspector, CBI Sub-Inspector, Auditor, Accountant, etc.',
      eligibility: ['Any UG degree', 'Age: 18–32 years (post-dependent)', 'Indian citizenship'],
      careers: ['Income Tax Inspector', 'Auditor / Accountant', 'Assistant Section Officer', 'Sub-Inspector CBI', 'Statistical Investigator'],
      institutes: ['Adda247', 'Testbook', 'Paramount Coaching', 'Local SSC coaching centres'],
      feeStructure: 'Coaching fees: ₹5,000–₹50,000. Online preparation is most cost-effective.'
    },
    {
      id: 'mba',
      category: 'business',
      name: 'MBA — Master of Business Administration',
      shortDesc: 'Flagship management degree for business leaders and entrepreneurs.',
      icon: 'fa-briefcase',
      iconClass: 'biz',
      duration: '2 Years',
      feesMin: 200000,
      feesMax: 2500000,
      badge: 'popular',
      badgeClass: 'badge-popular',
      fullDesc: 'MBA is a 2-year postgraduate management programme covering finance, marketing, operations, HR, strategy, and entrepreneurship. Top B-schools offer world-class placements and alumni networks.',
      eligibility: ['Any UG degree with min 50% marks', 'CAT / MAT / GMAT / XAT score', 'Work experience preferred (for certain programs)', 'Age: No bar (generally)'],
      careers: ['Management Consultant', 'Investment Banker', 'Marketing Manager', 'Operations Director', 'Entrepreneur', 'CEO / CFO'],
      institutes: ['IIM Ahmedabad', 'IIM Bangalore', 'IIM Calcutta', 'XLRI Jamshedpur', 'ISB Hyderabad', 'SP Jain Mumbai'],
      feeStructure: 'IIMs: ₹23L–₹27L total. Top private B-schools: ₹10L–₹25L. Tier-2: ₹2L–₹8L.'
    },
    {
      id: 'bcom',
      category: 'business',
      name: 'B.Com — Bachelor of Commerce',
      shortDesc: 'Foundation degree in accounting, finance, and business law.',
      icon: 'fa-chart-line',
      iconClass: 'biz',
      duration: '3 Years',
      feesMin: 20000,
      feesMax: 100000,
      badge: 'new',
      badgeClass: 'badge-new',
      fullDesc: 'B.Com is a 3-year undergraduate degree providing strong foundation in accountancy, auditing, taxation, business law, economics, and financial management. It is a prerequisite for CA, CMA, and CS professional courses.',
      eligibility: ['10+2 in any stream', 'Commerce background preferred', 'No entrance exam for most colleges'],
      careers: ['Chartered Accountant (after CA)', 'Tax Consultant', 'Financial Analyst', 'Bank PO / Clerk', 'Accountant / Auditor'],
      institutes: ['Shri Ram College of Commerce (Delhi)', 'Christ University Bangalore', 'Loyola College Chennai', 'Jai Hind College Mumbai'],
      feeStructure: '₹20,000 – ₹1,00,000 per year depending on college tier.'
    }
  ],

  /* ── Guidance Data ── */
  guidance: {
    tenth: {
      roadmap: [
        { icon: 'fa-school',         label: '10th\nResults',      num: '01' },
        { icon: 'fa-flask',          label: 'Choose\nStream',     num: '02' },
        { icon: 'fa-book-open',      label: '11th & 12th\nStudy', num: '03' },
        { icon: 'fa-file-alt',       label: 'Entrance\nExams',    num: '04' },
        { icon: 'fa-university',     label: 'College\nAdmission', num: '05' }
      ],
      tips: [
        { icon: 'fa-compass', title: 'Choose the Right Stream', text: 'Science (PCM/PCB), Commerce, or Arts — pick based on your interests, NOT peer pressure. Each stream has excellent opportunities.' },
        { icon: 'fa-star',    title: 'Score Matters for Stream',  text: 'PCM typically needs 60%+. Your 10th percentage influences which colleges you qualify for in the future.' },
        { icon: 'fa-search',  title: 'Research Early',            text: 'Start exploring careers of interest. Talk to professionals, watch YouTube, attend career fairs.' },
        { icon: 'fa-heart',   title: 'Extra-Curriculars Count',   text: 'Sports, music, debate, coding clubs — these develop soft skills that define your long-term career success.' }
      ]
    },
    twelfth: {
      roadmap: [
        { icon: 'fa-graduation-cap', label: '12th\nResults',      num: '01' },
        { icon: 'fa-clipboard-list', label: 'Identify\nOptions',  num: '02' },
        { icon: 'fa-pencil-alt',     label: 'Entrance\nPrep',     num: '03' },
        { icon: 'fa-medal',          label: 'Appear &\nQualify',  num: '04' },
        { icon: 'fa-door-open',      label: 'College\nAdmission', num: '05' }
      ],
      tips: [
        { icon: 'fa-route',    title: 'Map Your Career Path',     text: 'Science PCM → JEE (Engineering) / NDA / BSc. Science PCB → NEET (Medical). Commerce → CA/MBA/BBA. Arts → CLAT/Law/Media.' },
        { icon: 'fa-clock',    title: 'Start Exam Prep Early',    text: 'JEE/NEET preparation should ideally start in Class 11 itself. 2 years of consistent preparation makes the difference.' },
        { icon: 'fa-wallet',   title: 'Know Your Budget',         text: 'Explore scholarship options, education loans, government college seats. Plan finances before applying.' },
        { icon: 'fa-laptop',   title: 'Online Courses Help',      text: 'Use free platforms like Khan Academy, NPTEL, and Coursera to supplement 12th preparation.' }
      ]
    },
    grad: {
      roadmap: [
        { icon: 'fa-user-graduate', label: 'Graduation\nComplete',  num: '01' },
        { icon: 'fa-briefcase',     label: 'Job / PG\nDecision',    num: '02' },
        { icon: 'fa-chart-bar',     label: 'Upskill &\nCertify',    num: '03' },
        { icon: 'fa-handshake',     label: 'Internship /\nPlacement', num: '04' },
        { icon: 'fa-trophy',        label: 'Career\nLaunch',        num: '05' }
      ],
      tips: [
        { icon: 'fa-road',     title: 'Job vs Higher Studies',    text: 'Consider MBA, M.Tech, UPSC, or foreign MS depending on your goals. Higher education pays off in the long run.' },
        { icon: 'fa-linkedin', title: 'Build Your LinkedIn',      text: 'Recruiters actively source on LinkedIn. Complete your profile, get recommendations, and post about your projects.' },
        { icon: 'fa-code',     title: 'Skill Up with Certs',      text: 'AWS, Google Cloud, Salesforce, PMP, CFA — industry certifications dramatically boost your resume.' },
        { icon: 'fa-network-wired', title: 'Network Actively',    text: '80% of jobs are filled through referrals. Attend meetups, alumni events, and industry conferences.' }
      ]
    }
  },

  /* ── FAQs ── */
  faqs: [
    { q: 'Which is the best course after 10th?', a: 'It entirely depends on your interests and aptitude. If you enjoy science and mathematics, choose PCM (for engineering) or PCB (for medical). Commerce is ideal for finance/business aspirants, and Arts for humanities, law, or creative fields.' },
    { q: 'What is the salary after B.Tech CSE?', a: 'Freshers from top colleges can expect ₹6–25 LPA. From Tier-2 colleges, ₹3–8 LPA is typical. With 3–5 years of experience in the right field (especially AI/ML or cloud), salaries can reach ₹20–60 LPA.' },
    { q: 'Is MBBS better than Engineering in India?', a: 'Both are excellent career choices. MBBS offers higher societal respect and long-term earning potential but requires more years of study (5.5 years + MD). Engineering offers earlier entry into the workforce and can be equally lucrative, especially in IT/software.' },
    { q: 'What is the easiest government exam to crack?', a: 'No government exam is "easy," but SSC CHSL, Railway NTPC, and Banking IBPS Clerk are considered relatively more accessible compared to UPSC or SSC CGL. Consistent daily preparation for 4–6 months is usually sufficient.' },
    { q: 'What is the scope of MBA in India?', a: 'MBA from a top B-school (IIMs, XLRI, ISB) can open doors to consulting, investment banking, and C-suite positions with salaries of ₹15–60 LPA. Tier-2 MBA is also valuable if combined with work experience and industry certifications.' },
    { q: 'Can Arts students do a good career?', a: 'Absolutely! Arts students can excel in Law (CLAT → LLB), Journalism, Civil Services (UPSC), Psychology, Design, Teaching, and many business roles. The Arts stream develops critical thinking, communication, and creativity — skills valued across industries.' },
    { q: 'What are the career options after BCA?', a: 'After BCA, you can pursue MCA, MBA (IT), or directly enter the IT industry as a junior software developer, web developer, or system analyst. With additional certifications in cloud or cybersecurity, the scope expands significantly.' }
  ],

  /* ── Contact Form Simulation ── */
  submitContactForm(data) {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        // Simulate 95% success rate
        if (Math.random() > 0.05) {
          resolve({ success: true, message: '🎉 Thank you! Your message has been received. Our counsellor will contact you within 24 hours.' });
        } else {
          reject({ success: false, message: '⚠️ Server error. Please try again in a moment.' });
        }
      }, 1800);
    });
  }
};

/* ──────────────────────────────────────────
   AJAX HELPER FUNCTIONS
   Simulates network fetch with realistic delay
────────────────────────────────────────────*/

/**
 * Fetch all courses (optionally filtered by category)
 * @param {string} category - 'all' or category slug
 * @returns {Promise<Array>}
 */
function ajaxGetCourses(category = 'all') {
  return new Promise((resolve) => {
    setTimeout(() => {
      const data = category === 'all'
        ? CareerData.courses
        : CareerData.courses.filter(c => c.category === category);
      resolve(data);
    }, 300);
  });
}

/**
 * Fetch a single course by ID (simulates AJAX detail call)
 * @param {string} id
 * @returns {Promise<Object|null>}
 */
function ajaxGetCourseById(id) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      const course = CareerData.courses.find(c => c.id === id);
      if (course) resolve(course);
      else reject(new Error('Course not found'));
    }, 600); // slightly longer to simulate a detail API call
  });
}

/**
 * Search courses by query
 * @param {string} query
 * @returns {Promise<Array>}
 */
function ajaxSearchCourses(query) {
  return new Promise((resolve) => {
    setTimeout(() => {
      const q = query.trim().toLowerCase();
      const results = CareerData.courses.filter(c =>
        c.name.toLowerCase().includes(q) ||
        c.shortDesc.toLowerCase().includes(q) ||
        c.category.toLowerCase().includes(q)
      );
      resolve(results.slice(0, 6));
    }, 200);
  });
}

/**
 * Submit contact form data
 * @param {Object} formData
 * @returns {Promise<Object>}
 */
function ajaxSubmitContact(formData) {
  return CareerData.submitContactForm(formData);
}
