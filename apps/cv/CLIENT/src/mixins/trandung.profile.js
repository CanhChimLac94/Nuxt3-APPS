const date = new Date();
const totalExperience = (date.getFullYear() - 2018);

export const profile = {
  fullName: 'Trần Văn Dũng',
  engName: 'Leonard Tran',
  birthday: '1994-05-07',
  sex: 'Male',
  email: 'trandung.dev@gmail.com',
  phoneNumber: '<a href="tel:+84915185358">0915 185 358</a>',
  address: '<a href="https://maps.google.com/?q=Xã Mê Linh, TP.Hà Nội, VN" target="_blank">Mê Linh, Hà Nội, Vietnam</a>',
  jobTitle: 'Information Technology Engineer',

  summary: [
    `Results-driven Software Engineer and Tech Leader with <b>${totalExperience}+ years</b> of experience in full-stack web development and delivering high-quality solutions for international clients (Japan, South Korea).`,
    `Strong expertise in modern technologies including Vue.js, React, Angular, NestJS, Laravel, and Java Spring Boot.`,
    `Currently serving as Tech Leader and Project Management Associate (PMA) at FPT Software, with hands-on experience in technical leadership, project planning, effort estimation, bidding, and cross-functional team coordination.`
  ],

  careerGoals: [
    `Advance to Tech Lead / Engineering Manager role within 2-3 years and aim for CTO position in the next 5 years.`,
    `Lead large-scale, impactful projects that deliver real business value to clients and the community.`,
    `Continuously improve technical expertise, leadership skills, and project management capabilities to contribute to team and company success.`
  ],

  study: [
    {
      "batch": "09/2013 ~ 08/2019",
      "school": 'Hanoi University of Mining and Geology',
      "rank": 'Good',
      "program": 'Information Technology',
      "major": 'Economic informatics',
      "description": [
        `Studied algorithms applied in economic fields including Microeconomics, Macroeconomics, and Econometrics.`,
        `Gained solid foundation in operating systems, computer networks, data structures, and algorithms.`,
        `Learned database fundamentals, MS-SQL, database analysis and design.`,
        `Studied object-oriented programming with C++ and .NET Framework.`,
        `Developed management web applications using PHP and .NET.`,
        `Applied Microsoft Office (Word, Excel, PowerPoint) in academic and professional contexts.`,
        `Practiced reading, analyzing, and understanding project requirement specifications.`
      ]
    }
  ],

  experience: [
    {
      "time": "08/2024 - Present",
      "company": 'FPT Software',
      "position": 'Software Engineer - Tech Leader | Project Management Associate (PMA)',
      "description": [
        `Led technical team in developing and delivering projects for clients from Japan and South Korea, ensuring high code quality and on-time delivery.`,
        `Designed system architecture and frontend structure using Vue.js, React, and Angular for maintainable and scalable codebases.`,
        `Developed new backend modules with NestJS and Java Spring Boot according to client requirements.`,
        `Monitored project progress, identified risks early, and proposed effective mitigation solutions.`,
        `Mentored junior developers, conducted code reviews, and supported knowledge sharing within the team.`,
        `Researched and integrated open-source libraries (e.g., Excalidraw for real-time whiteboard) to fulfill complex client needs.`,
        `Participated in PMA program: assisted in project planning, scheduling, milestone tracking, and stakeholder communication.`,
        `Conducted effort estimation using WBS and historical data; built and maintained Master Project Plans.`,
        `Contributed to pre-sales and bidding activities: analyzed RFPs, prepared technical proposals, and collaborated with Solution Architects and Sales teams.`,
        `Facilitated Agile/Scrum ceremonies and prepared project documentation including status reports and risk registers.`
      ]
    },
    {
      "time": "04/2022 - 08/2024",
      "company": 'CMC Global',
      "position": 'Software Engineer - Tech Leader',
      "description": [
        `Served as Tech Leader for the MSP project under the S2K super project, ensuring quality and timely delivery.`,
        `Designed and built project template using Vue.js for the development team.`,
        `Researched and integrated Vis.js charting library to meet advanced visualization requirements.`,
        `Developed new backend features with NestJS and Java as requested by clients.`,
        `Maintained existing system features, implemented improvements, and promptly fixed bugs.`,
        `Provided technical guidance and support to team members on complex issues.`
      ]
    },
    {
      "time": "04/2021 - 04/2022",
      "company": 'Novaon Group',
      "position": 'Expert Programming',
      "description": [
        `Developed the Oncustomer project using React.js for frontend interfaces.`,
        `Built RESTful APIs with HapiJS and MongoDB.`,
        `Designed database schema and analyzed functional requirements.`,
        `Deployed applications using Docker on Ubuntu servers.`,
        `Supported team members in resolving complex technical problems.`
      ]
    },
    {
      "time": "06/2018 - 04/2021",
      "company": 'SVMC (Samsung Vietnam Mobile R&D Center)',
      "position": 'Professional Engineer',
      "description": [
        `Developed and maintained cloud-based management systems for internal departments using Laravel and MySQL.`,
        `Built user interfaces with Vue.js, jQuery, and Chart.js.`,
        `Performed manual and automated testing (UiAutomator, Selenium, Java).`,
        `Analyzed testing challenges and developed supporting tools for automation.`,
        `Conducted technical sharing sessions every Friday and supported team members on difficult problems.`,
        `Participated in research groups and company training programs.`
      ]
    },
    {
      "time": "09/2017 - 03/2018",
      "company": 'Viladata',
      "position": 'Programmer',
      "description": [
        `Participated in developing the company’s shipping auction application system.`,
        `Built APIs using ASP.NET MVC5 framework.`,
        `Developed user interfaces with jQuery and AngularJS.`,
        `Supported team members in solving technical challenges.`
      ]
    }
  ],

  techSkills: {
    "Programming Languages": [
      "Node.js",
      "PHP",
      ".NET",
      "JavaScript / TypeScript",
      "Java"
    ],
    "Frameworks & Libraries": [
      "Laravel",
      "NestJS",
      "Vue.js (Nuxt.js)",
      "React.js",
      "Angular",
      "Spring Boot",
      "jQuery",
      "ASP.NET MVC"
    ],
    "Databases": [
      "MySQL",
      "PostgreSQL",
      "MongoDB",
      "MSSQL"
    ],
    "Tools & Others": [
      "Git, Jira",
      "Docker",
      "Visual Studio Code, IntelliJ, Visual Studio",
      "Apache"
    ]
  },

  language: [
    { title: 'English', rate: 4 },
    { title: 'Korean', rate: 2 }
  ],

  office: [
    { title: "Microsoft Word", rate: 4 },
    { title: "Microsoft Excel", rate: 4 },
    { title: "Microsoft PowerPoint", rate: 4 }
  ],

  skills: [
    "Team leadership & mentoring",
    "Project planning and estimation",
    "Problem-solving and analytical thinking",
    "Agile/Scrum methodologies",
    "Stakeholder communication",
    "Time management and prioritization",
    "Quick adaptation to new technologies"
  ],

  interest: [
    "Reading books",
    "Traveling",
    "Planting trees",
    "Meeting friends"
  ],

  certificates: [
    `/assets/images/TranVanDungPMPcertificate.JPG`,
    `/assets/images/Coursera-Project Management Capstone-PLGTJAX0S6DQ.png`,
    `/assets/images/2025-bootcamp-generative-ai-llm.jpg`,
    `/assets/images/FPT-AI Augmented Engineer for Developer.png`,
    `/assets/images/UseGenerativeAIasYourThoughtPartner-Coursera-O7MD1IKFXGUZ.png`,
    `/assets/images/Coursera-Avanced-React_DHEBAPOD29NR.png`,
    `/assets/images/Udemy-Spring boot 3.png`,
    `/assets/images/Coursera-Java-SpringMVC 7IMHMS38OKBT.png`,
    `/assets/images/Coursera-API-Testing-Automation-XN0OY1BPDC4Q.png`,
    `/assets/images/Bang-tot-nghiep-tran-dung.jpg`,
    `/assets/images/Agile Scrum - thuc chien.jpg`,
    `/assets/images/AI tao sinh 0-hero-EN.jpg`,
    `/assets/images/CertificateOfCompletion_Explore a Career in FrontEnd Web Development.png`,
    `/assets/images/CertificateOfCompletion_Negotiation Professional Certificate by American Negotiation Institute.png`,
    `/assets/images/Fintech and Branking Manage-EN.jpg`,
    `/assets/images/SKAX Tool_Certificate Of Recognition.png`
  ],

  personalProjects: {
    "Khám Phá Tính Cách MBTI": 'https://trandung.ddnsfree.com:30443',
    "My profile": 'https://trandung.ddnsfree.com:30243'
  },

  avatar: `/assets/images/tranVanDung-avarta.jpg`
}