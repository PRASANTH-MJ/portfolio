/* ------------------------------------------------------------------
   EVERYTHING YOU MAY WANT TO EDIT IS IN THIS FILE.
   Save it and refresh the page. There is nothing to build.
------------------------------------------------------------------- */
window.SITE = {
  name: 'PRASANTH',

  contact: {
    email: 'hello@data24zone.com',
    whatsapp: '919489931327',            // country code + number, digits only
    linkedin: 'https://www.linkedin.com/in/prasanth-mj282002',
    github: 'https://github.com/PRASANTH-MJ',
    website: 'https://data24zone.com'
  },

  // x / y: position around the centre (-1 to 1). z: depth (+ is closer). s: size. my: y on phones.
  // icon: a name from js/icons.js, or use `text` for a lettered cube.
  tools: [
    { name: 'Zoho One',      text: 'ZOHO',           color: '#ff5a4e', x: -.58, y: -.20, z:  60, s: 1.25 },
    { name: 'Claude Code',   icon: 'claudecode',         color: '#d97757', x:  .44, y: -.50, z:  90, s: 1.3  },
    { name: 'AI Automation', text: 'AI',             color: '#ff7ad1', x: -.27, y: -.60, z: -60, s: 1.15 },
    { name: 'Google Cloud',  icon: 'googlecloud',    color: '#8ab4f8', x:  .80, y: -.22, z:  20, s: 1.15 },
    { name: 'Python',        icon: 'python',         color: '#5b9bd5', x:  .36, y:  .46, z:  60, s: .9   },
    { name: 'Power BI',      text: 'BI',             color: '#f2c811', x: -.35, y:  .54, z:  40, s: .85  },
    { name: 'BigQuery',      icon: 'googlebigquery', color: '#669df6', x:  .35, y: -.16, z:-180, s: .95  },
    { name: 'MySQL',         icon: 'mysql',          color: '#7fb2cf', x: -.24, y: -.06, z:-160, s: .9   },
    { name: 'Salesforce',    icon: 'salesforce',     color: '#3fb5ee', x:  .09, y: -.50, z: -70, s: 1.05, my: -.31 },
    { name: 'Deluge',        text: '{ }',            color: '#ff8a65', x: -.86, y:  .20, z: -40, s: .95  },
    { name: 'JavaScript',    icon: 'javascript',     color: '#f7df1e', x: -.58, y:  .26, z:-100, s: .9   },
    { name: 'React',         icon: 'react',          color: '#61dafb', x:  .58, y:  .16, z: -90, s: 1    },
    { name: 'Node.js',       icon: 'nodedotjs',      color: '#6cc24a', x:  .88, y:  .30, z: -30, s: .95  },
    { name: 'Next.js',       icon: 'nextdotjs',      color: '#ffffff', x:  .70, y:  .62, z: -60, s: .8   }
  ],

  // The Story scene flies through these. lines: how the big words stack.
  roles: [
    { lines: ['Data', 'Analyst'], text: 'Where it started: SQL, Python and Power BI, and reports that run themselves.' },
    { lines: ['Technical', 'Trainer'], text: 'Freelance, alongside the job: data analytics, data science, data engineering, AI and full stack.', stat: '10,000+ learners, 50+ colleges' },
    { lines: ['System Development', 'Engineer'], text: 'Whole systems instead of single reports: Zoho One, integrations and data pipelines on Google Cloud.' },
    { lines: ['Freelancer'], text: 'Zoho, Salesforce, AI and Google Cloud, built around how each business already works.', stat: '15+ Zoho One projects' }
  ],

  years: [
    { year: '2017', title: 'Foundation', lines: ['Computer Science degree', 'Sri Krishna Arts & Science College', '2017 to 2020'] },
    { year: '2023', title: 'Data Analyst', lines: ['Phoenix 3D Metrology', 'SQL, Python and Power BI', 'Reports that ran themselves'] },
    { year: '2024', title: 'System Development Engineer', lines: ['Chelsea AiCademy', 'Zoho One, end to end', 'Pipelines on Google Cloud'] },
    { year: '2025', title: 'Founder & Freelancer', lines: ['Started Data24Zone', 'Zoho, Salesforce, AI and Google Cloud'] },
    { year: '2026', title: 'Own Products', lines: ['Flowsy live on Google Play', 'Billing, gym and ERP software', 'AI automation with Claude Code'] }
  ],
  // The second line in the Journey scene, running beside the jobs. from: the year it starts.
  alongside: { from: '2024', title: 'Alongside, since 2024: freelance technical trainer', text: 'Data Analytics, Data Science, Data Engineering, AI and Full Stack. 10,000+ learners at 50+ colleges.' },
  // The first half of this list is the top row of the wall, the second half the bottom row. Keep an even number.
  projects: [
    { name: 'Pure Stream', kind: 'Website', img: 'purestream', text: 'Lead-generation site for an industrial water treatment company in Kerala: solutions, case studies with video, and WhatsApp enquiry forms.', link: 'https://purestreamro.com/', label: 'Visit the site' },
    { name: 'Company ERP', kind: 'Business software', img: 'erp', text: 'One place for invoices, expenses, payroll, attendance, leads and projects, with the month’s numbers on the first screen. Shown with demo data.' },
    { name: 'Zoho One Projects', kind: '15+ delivered', img: 'zoho', text: 'More than 15 Zoho One projects completed for different industries: healthcare, immigration, services, manufacturing and more.', link: 'https://data24zone.com/zoho', label: 'See the Zoho services' },
    { name: 'AI Booking Assistant', kind: 'Chatbot and AI agent', img: 'assistant', text: 'The Data24Zone website chatbot answers questions, shows live free times and takes people to booking. Its WhatsApp version, an AI agent built on Claude that can chat, book a session and hand over to a person, is built and tested but not live yet.', link: 'https://data24zone.com/book', label: 'Try the website chatbot' },
    { name: 'Flowsy', kind: 'Web and Android app', img: 'flowsy', text: 'Habits, tasks, money, fitness and journaling in one app, with logins, sync and subscriptions. Live on the web and on Google Play.', link: 'https://flowsy.in', label: 'Open Flowsy' },
    { name: 'Bakery Billing', kind: 'Point of sale', img: 'bakery', text: 'Fast counter billing for a kitchen with two stores: item tiles, live stock, GST totals and bills on WhatsApp. Shown with demo data.' },
    { name: 'Dynamic Dumbbells', kind: 'Website', img: 'dumbbells', text: 'Multi-page website for a Coimbatore gym and its women’s studio, with timings, fees and online membership registration.', link: 'https://dynamicdumbbels.in/', label: 'Visit the site' },
    { name: 'Feelndshare', kind: 'Website', img: 'feelndshare', text: 'A calm, confidential site for a consultant psychologist in Palakkad: services, fees, a free first call and WhatsApp booking.', link: 'https://feelndshare.com/', label: 'Visit the site' },
    { name: 'Gym Software', kind: 'Desktop and web app', img: 'gym', text: 'Members, renewals, expiry reminders, dues, check-ins and a revenue against expenses chart. Works offline. Shown with demo data.' },
    { name: 'Data24CRM', kind: 'Web and Android app', img: 'crm', text: 'Leads and pipeline, attendance, invoices, payslips, team chat and a shared WhatsApp and email inbox.', link: 'https://data24crm.web.app', label: 'Open Data24CRM' },
    { name: 'Menswear Billing', kind: 'Shop software', img: 'menswear', text: 'Billing by size and stock for a clothing store, with profit tracked per purchase lot and bills sent on WhatsApp. Shown with demo data.' },
    { name: 'Digigron', kind: 'Website', img: 'digigron', text: 'Website for a digital marketing studio: services, pricing, reviews, client sign-in and a quote request flow.', link: 'https://digigron.in/', label: 'Visit the site' }
  ]
};
