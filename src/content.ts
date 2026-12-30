export const focusAreas = [
  {title:'Data Engineering', text:'Building structured data workflows, organizing information and designing reliable database systems.'},
  {title:'Data Analytics', text:'Exploring data, identifying patterns and transforming complex information into understandable insights.'},
  {title:'Software Development', text:'Building functional applications, backend services and APIs that connect data with real user needs.'},
];

export const profile = [
  ['Education','Computer Science'],
  ['University','Hubei University of Technology (HBUT)'],
  ['Graduation','2026'],
  ['Professional focus','Data Analytics & Data Engineering'],
  ['Secondary focus','Python Backend Development'],
  ['Languages','English and Arabic'],
];

export interface StoryBeat {
  title:string;
  text:string;
  details?:string[];
}
export interface Project {
  title:string;
  status:string;
  hook:string;
  media:string;
  beats:StoryBeat[];
  stack:{label:string;tools:string[]}[];
  link?:string;
  demo?:string;
}
export const projects:Project[]=[
  {
    title:'Morocco Automotive Intelligence',
    status:'Live dashboard · Power BI & web',
    hook:'How much can Morocco shift away from China before imports become more concentrated elsewhere?',
    media:'automotive.jpg',
    link:'https://github.com/AOURAM/morocco-automotive-intelligence',
    demo:'/automotive/',
    beats:[
      {title:'The finding',text:'In 2025, automotive exports reached MAD 159.2 billion, or 33.9% of national exports. I built five interactive views to explore what Morocco exports, where it sells and which countries supply its parts.'},
      {title:'The simulator',text:'Choose how much sourcing to shift from China and set a growth limit for each alternative. Compare two plans by import concentration and the largest increase any one country would need to supply. These are scenarios with assumed limits.'},
    ],
    stack:[{label:'Data preparation',tools:['Python','SQL','Power Query']},{label:'Analysis and delivery',tools:['Power BI','DAX','JavaScript']}],
  },
  {
    title:'Huaxia AI Platform',
    status:'Completed · Graduation Thesis',
    hook:'An AI-driven platform designed to help international students navigate academic, cultural and everyday life in China.',
    media:'huaxia-landing.jpg',
    beats:[
      {title:'The problem',text:'International students often face difficulties finding reliable information about universities, cities, local services, cultural activities and everyday life. Information can be fragmented across different platforms, making it difficult to access relevant and practical guidance.'},
      {title:'What I built',text:'I developed a centralized platform that combines student-oriented information, community interaction and AI-assisted guidance. The project brings together structured information and digital services through a web application designed around the needs of international students.'},
      {title:'Technical implementation',text:'The backend uses FastAPI, SQLAlchemy and PostgreSQL. The project includes database design, API development, user authentication and the integration of frontend and backend services.'},
      {title:'The result',text:'Huaxia became my graduation thesis project and provided practical experience in developing a complete application, from technical architecture and database implementation to deployment.'},
    ],
    stack:[{label:'Technology stack',tools:['Python','FastAPI','PostgreSQL','SQLAlchemy','Uvicorn','Cloudflare Pages','Neon']}],
    link:'https://github.com/AOURAM/huaxia-ai-platform',
    demo:'https://huaxia-ai-platform.pages.dev/',
  },
  {
    title:'Financial Risk Intelligence',
    status:'Flagship Project · In Development',
    hook:'A financial intelligence platform designed to help businesses transform financial documents into understandable, explainable risk insights.',
    media:'fri.png',
    link:'https://github.com/AOURAM/Financial-Risk-Intelligence',
    beats:[
      {title:'The problem',text:'Businesses often manage financial information across multiple documents, systems and reporting periods. Traditional financial analysis can be time-consuming, fragmented and difficult to interpret, particularly for businesses without dedicated financial analysis teams.'},
      {title:'What I am building',text:'Financial Risk Intelligence aims to simplify financial document processing, organize financial information and provide structured diagnostics that support better business visibility and decision-making.'},
      {title:'Five diagnostic areas',text:'The platform is designed around five diagnostic areas:',details:['Financial health','Credit risk','Financial fraud detection','Cash flow intelligence','Bankruptcy risk']},
      {title:'Technical approach',text:'The project combines data engineering, financial data standardization, document processing, hybrid analytical methodologies and software development.'},
      {title:'Planned architecture',text:'Its planned architecture considers explainable analysis, data quality validation, historical comparisons, country-specific financial methodologies and privacy-first processing.'},
      {title:'Current progress',text:'The project is in active development. Its frontend, core architecture, analytical methodology and data preparation are being developed as foundations for the future diagnostic system.'},
      {title:'Vision',text:'To make financial risk intelligence more accessible, understandable and useful for businesses, without replacing professional judgment.'},
    ],
    stack:[
      {label:'Implemented frontend',tools:['React','TypeScript']},
      {label:'Data preparation',tools:['DuckDB','Apache Parquet']},
      {label:'Planned backend',tools:['Python','FastAPI','PostgreSQL']},
    ],
  },
];

export const skillFamilies=[
  {name:'Programming',tools:['Python','SQL']},
  {name:'Databases',tools:['PostgreSQL','MySQL']},
  {name:'Backend Development',tools:['FastAPI','SQLAlchemy','REST APIs']},
  {name:'Frontend Development',tools:['React','TypeScript','HTML','CSS']},
  {name:'Development Tools',tools:['Git','GitHub']},
  {name:'Deployment experience',tools:['Cloudflare Pages','Neon','GitHub Pages']},
];

export const milestones=[
  {date:'Education',name:'International education',detail:'Hubei University of Technology · Wuhan, China',text:'An international Computer Science education that developed my technical foundations and ability to adapt to new environments.'},
  {date:'Leadership',name:'Leadership experience',detail:'International Student Association · General Affairs Group Leader',text:'Developed organizational, communication and team coordination skills within an international student community.'},
  {date:'Thesis',name:'Graduation thesis',detail:'Huaxia AI Platform',text:'Designed and developed an AI-driven platform addressing the needs of international students in China.'},
  {date:'2026',name:'Graduation',detail:'2026',text:'Completed my Computer Science studies at Hubei University of Technology.'},
  {date:'2026',name:'Technical development',detail:'2026 · HackerRank SQL Advanced',text:'Earned the HackerRank SQL Advanced certification and continued developing practical expertise in data and software engineering.'},
  {date:'Now',name:'Current focus',detail:'Financial Risk Intelligence',text:'Developing a financial intelligence platform while strengthening my skills in data analytics, data engineering, backend development and system architecture.'},
];

// Populate only with confirmed professional contact details and supplied public files.
export const contact:{email?:string;cv?:string}={email:"maroua.elmessari3@gmail.com"};
export const certificates=[
  {title:'SQL (Advanced)',issuer:'HackerRank',date:'December 16, 2026',description:'Advanced SQL skills certification awarded by HackerRank.',image:'/media/sql-certificate.png',verification:"https://www.hackerrank.com/certificates/e06f022816d7"},
];
