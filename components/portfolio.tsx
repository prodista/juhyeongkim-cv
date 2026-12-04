'use client'

import { useEffect, useState } from 'react'

type Language = 'ko' | 'en'

type Entry = {
  role: string
  organization: string
  location?: string
  period: string
  description: string[]
}

type Project = {
  name: string
  category: string
  period: string
  description: string[]
}

const content = {
  ko: {
    nav: [
      { label: '경력', href: '#experience' },
      { label: '프로젝트', href: '#projects' },
      { label: '학력', href: '#education' },
      { label: '교외 활동', href: '#activities' },
    ],
    eyebrow: '개인 포트폴리오 · 2026',
    title: '김주형',
    englishName: 'JUHYEONG KIM',
    lead: '수학적 사고를 기술로 연결합니다.',
    intro:
      '수학을 공부하며 기른 분석적 사고를 바탕으로, 데이터를 다루고 AI와 웹 기술을 활용한 서비스를 구현해 왔습니다.',
    contact: '연락하기',
    based: '서울, 대한민국',
    focus: '관심 분야',
    focusValue: '수학 · 데이터 · AI 서비스',
    educationLabel: '학력',
    educationIntro: '수학적 기반과 주요 수강 과목을 소개합니다.',
    educationDegree: '수학 학사 (BSc Mathematics)',
    educationSchool: "King’s College London",
    educationLocation: '런던, 영국',
    educationPeriod: '2020년 9월 – 2024년 10월',
    courseworkLabel: '주요 수강 과목',
    coursework: '해석학 · 확률과 통계 · 이산수학 · Python을 활용한 수치 및 계산 방법',
    experienceLabel: '경력',
    experienceTitle: '경력',
    experienceIntro: '통역과 마케팅 현장에서 쌓은 경험을 소개합니다.',
    experience: [
      {
        role: '영어 통역병',
        organization: '대한민국 육군 · 육군본부',
        location: '계룡, 대한민국',
        period: '2025년 2월 – 2026년 8월',
        description: ['대한민국 계룡 육군본부에서 영어 통역병으로 복무했습니다.'],
      },
      {
        role: '마케팅 인턴',
        organization: '넥센타이어 · 유럽 R&D 센터',
        location: '독일',
        period: '2019년 6월 – 2019년 7월',
        description: [
          'Excel로 계절별 마진을 계산하고 순가격을 산정하며 온라인 시장 가격을 모니터링해 10개 이상의 타이어 제품 판매 관리를 지원했습니다.',
          '팀 회의에 참석해 제품 실적, 가격 지수 분석, 마케팅 커뮤니케이션의 핵심 내용을 정리했습니다.',
          '유통 업체와의 국제 기본 계약 변경 사항을 검토하고 업데이트된 내용을 사내 데이터베이스에 반영했습니다.',
          'Excel로 제품을 일련번호순으로 정렬하고 지정 기간의 마진을 계산했으며, 계절별 마진을 비교하는 시각 자료를 만들었습니다.',
        ],
      },
    ] satisfies Entry[],
    projectsLabel: '프로젝트',
    projectsTitle: '프로젝트',
    projectsIntro: 'AI 영상 생성부터 실시간 항공 데이터까지, 문제를 작동하는 제품으로 구현했습니다.',
    projects: [
      {
        name: 'VidTalk',
        category: 'AI 영상 생성 서비스',
        period: '2025년 12월 – 2026년 9월',
        description: [
          'Google Cloud Vertex AI의 Veo 모델을 연동해 사용자 프롬프트로 영상을 생성하고, 결과물을 Google Cloud Storage에 저장했습니다.',
          'MongoDB로 사용자, 채팅, 생성 작업을 관리하고 작업 큐, 상태 관리, 예외 처리, PWA 및 Web Push 알림을 구현했습니다.',
        ],
      },
      {
        name: 'FlightTrackerLive',
        category: '실시간 항공 데이터 애플리케이션',
        period: '2025년 1월',
        description: [
          'Python, OpenSky Network API, Pandas를 사용해 실시간 항공편 추적기를 만들고, JSON 응답을 파싱해 항공기 데이터를 DataFrame으로 구성했습니다.',
          '일시정지·재개 기능이 있는 주기적 폴링을 구현하고, 필수 실시간 데이터만 요청해 불필요한 호출을 줄였습니다.',
        ],
      },
    ] satisfies Project[],
    skillsLabel: '기술 및 자격',
    skillsTitle: '기술 및 자격증',
    skills: [
      { label: '기술', value: 'Python · Pandas · SQL · MongoDB · Vertex AI · Google Cloud Storage · REST API · JSON · PWA · Web Push · Microsoft Excel' },
      { label: '자격증', value: 'SQLD (SQL 개발자) · 한국데이터산업진흥원 · 2025년 12월' },
      { label: '영어', value: 'TOEIC 970/990 · OPIc Advanced Low · 2026년 6월' },
    ],
    activitiesLabel: '리더십 및 활동',
    activitiesTitle: '교외 활동',
    activities: [
      {
        role: '회장',
        organization: "King’s Band · King’s College London",
        period: '2022년 9월 – 2024년 3월',
        description: ['대학교 밴드를 이끌고 구성원을 조율했으며, 국제적인 환경에서 한국 밴드 음악을 소개하는 라이브 공연을 기획했습니다.'],
      },
      {
        role: '팀원',
        organization: 'WorldQuant International Quant Championship',
        period: '2023년 3월 – 2023년 5월',
        description: ['퀀트 금융 경진대회에 참가해 예선을 통과했습니다.'],
      },
    ] satisfies Entry[],
    footer: '읽어주셔서 감사합니다.',
    emailLabel: '이메일',
    phoneLabel: '전화번호',
    locationLabel: '위치',
  },
  en: {
    nav: [
      { label: 'Work Experience', href: '#experience' },
      { label: 'Projects', href: '#projects' },
      { label: 'Education', href: '#education' },
      { label: 'Extracurricular Activities', href: '#activities' },
    ],
    eyebrow: 'PERSONAL PORTFOLIO · 2026',
    title: 'Juhyeong Andrew Kim',
    englishName: 'JUHYEONG KIM',
    lead: 'Connecting mathematical thinking with technology.',
    intro:
      'Grounded in the analytical thinking developed through mathematics, I work with data and build services using AI and web technologies.',
    contact: 'Get in touch',
    based: 'Seoul, South Korea',
    focus: 'FOCUS',
    focusValue: 'Mathematics · Data · AI Products',
    educationLabel: 'Education',
    educationIntro: 'Mathematical foundations and selected coursework.',
    educationDegree: 'BSc Mathematics',
    educationSchool: "King’s College London",
    educationLocation: 'London, UK',
    educationPeriod: 'September 2020 – October 2024',
    courseworkLabel: 'RELEVANT COURSEWORK',
    coursework: 'Analysis · Probability and Statistics · Discrete Mathematics · Numerical and Computational Methods with Python',
    experienceLabel: 'EXPERIENCE',
    experienceTitle: 'Work Experience',
    experienceIntro: 'Experience across interpretation and marketing.',
    experience: [
      {
        role: 'English Interpreter',
        organization: 'Republic of Korea Army · Army Headquarters',
        location: 'Gyeryong, South Korea',
        period: 'February 2025 – August 2026',
        description: ['Served as an English interpreter at Republic of Korea Army Headquarters in Gyeryong, South Korea.'],
      },
      {
        role: 'Marketing Intern',
        organization: 'Nexen Tire · European R&D Centre',
        location: 'Germany',
        period: 'June 2019 – July 2019',
        description: [
          'Assisted with sales management of 10+ tire products by calculating seasonal margins in Excel, determining net prices, and monitoring online market prices.',
          'Attended team meetings and summarised key information on product performance, price index analysis, and marketing communication.',
          'Reviewed changes to international framework agreements with retail businesses and reflected updates in the company database.',
          'Used Excel to sort products by serial number, calculate margins for designated periods, and create visuals comparing seasonal margins.',
        ],
      },
    ] satisfies Entry[],
    projectsLabel: 'PROJECTS',
    projectsTitle: 'Projects',
    projectsIntro: 'From AI video generation to live flight data, turning problems into working products.',
    projects: [
      {
        name: 'VidTalk',
        category: 'AI Video Generation with Chat Service',
        period: 'December 2025 – September 2026',
        description: [
          'Integrated Google Cloud Vertex AI’s Veo model to generate videos from user prompts and stored outputs in Google Cloud Storage.',
          'Managed users, chats, and generation jobs with MongoDB; implemented job queueing, state management, exception handling, and PWA/Web Push notifications.',
        ],
      },
      {
        name: 'FlightTrackerLive',
        category: 'Real-time Flight Data Application',
        period: 'January 2025',
        description: [
          'Built a real-time flight tracker with Python, OpenSky Network API, and Pandas; parsed JSON responses and structured aircraft data in DataFrames.',
          'Implemented periodic polling with pause/resume controls and reduced unnecessary requests by limiting polling to essential real-time data elements.',
        ],
      },
    ] satisfies Project[],
    skillsLabel: 'TECHNICAL SKILLS & CERTIFICATIONS',
    skillsTitle: 'Technical Skills & Certifications',
    skills: [
      { label: 'Technical', value: 'Python · Pandas · SQL · MongoDB · Vertex AI · Google Cloud Storage · REST APIs · JSON · PWA · Web Push · Microsoft Excel' },
      { label: 'Certification', value: 'SQLD (SQL Developer) · Korea Data Agency · December 2025' },
      { label: 'English', value: 'TOEIC 970/990 · OPIc Advanced Low · June 2026' },
    ],
    activitiesLabel: 'LEADERSHIP & ACTIVITIES',
    activitiesTitle: 'Extracurricular Activities',
    activities: [
      {
        role: 'President',
        organization: "King’s Band · King’s College London",
        period: 'September 2022 – March 2024',
        description: ['Led the university band, coordinated members, and organised a live performance introducing Korean band music in an international setting.'],
      },
      {
        role: 'Team Member',
        organization: 'WorldQuant International Quant Championship',
        period: 'March 2023 – May 2023',
        description: ['Participated in the quantitative finance competition and advanced through the preliminary round.'],
      },
    ] satisfies Entry[],
    footer: 'Thanks for stopping by.',
    emailLabel: 'EMAIL',
    phoneLabel: 'PHONE',
    locationLabel: 'LOCATION',
  },
} satisfies Record<Language, Record<string, unknown>>

function SectionHeading({ title, intro, id }: { title: string; intro?: string; id?: string }) {
  return (
    <div className="section-heading">
      <h2 className="font-serif" id={id}>{title}</h2>
      {intro && <p className="section-intro">{intro}</p>}
    </div>
  )
}

function ExperienceItem({ item }: { item: Entry }) {
  return (
    <article className="timeline-item">
      <div className="timeline-meta">
        <p className="period font-mono">{item.period}</p>
        {item.location && <p className="muted">{item.location}</p>}
      </div>
      <div className="timeline-content">
        <h3>{item.role}</h3>
        <p className="organization">{item.organization}</p>
        <ul className="detail-list">
          {item.description.map((line) => <li key={line}>{line}</li>)}
        </ul>
      </div>
    </article>
  )
}

export function Portfolio() {
  const [language, setLanguage] = useState<Language>('ko')
  const copy = content[language] as (typeof content)['ko']

  useEffect(() => {
    document.documentElement.lang = language
  }, [language])

  return (
    <div className="portfolio-shell font-sans">
      <header className="site-header">
        <a className="wordmark" href="#top" aria-label="Juhyeong Andrew Kim home">Juhyeong Andrew Kim</a>
        <nav className="main-nav" aria-label={language === 'ko' ? '주요 메뉴' : 'Main navigation'}>
          {copy.nav.map((item) => <a key={item.href} href={item.href}>{item.label}</a>)}
        </nav>
        <button
          className="language-toggle font-mono"
          type="button"
          onClick={() => setLanguage((current) => current === 'ko' ? 'en' : 'ko')}
          aria-label={language === 'ko' ? 'View this portfolio in English' : '한국어 포트폴리오로 보기'}
          aria-pressed={language === 'en'}
        >
          {language === 'ko' ? 'English' : '한국어'}
          <span aria-hidden="true">↗</span>
        </button>
      </header>

      <main id="top">
        <section className="hero" aria-labelledby="hero-title">
          <div className="hero-copy">
            <p className="eyebrow font-mono">{copy.eyebrow}</p>
            <p className="hero-name-english font-mono">{copy.englishName}</p>
            <h1 id="hero-title" className="font-serif">{copy.title}</h1>
            <p className="hero-lead">{copy.lead}</p>
            <p className="hero-intro">{copy.intro}</p>
            <a className="contact-link" href="mailto:ndrwkm01@gmail.com">
              {copy.contact}<span aria-hidden="true"> ↗</span>
            </a>
          </div>
          <aside className="hero-aside" aria-label={language === 'ko' ? '프로필 정보' : 'Profile details'}>
            <div className="aside-row">
              <span className="eyebrow font-mono">{copy.locationLabel}</span>
              <span>{copy.based}</span>
            </div>
            <div className="aside-row">
              <span className="eyebrow font-mono">{copy.focus}</span>
              <span>{copy.focusValue}</span>
            </div>
            <div className="aside-row">
              <span className="eyebrow font-mono">{copy.emailLabel}</span>
              <a className="email-address font-mono" href="mailto:ndrwkm01@gmail.com">ndrwkm01@gmail.com</a>
            </div>
            <div className="aside-row">
              <span className="eyebrow font-mono">{copy.phoneLabel}</span>
              <a className="phone-number font-mono" href="tel:+82109493361">010-9493-0361</a>
            </div>
          </aside>
        </section>

        <section className="content-section education-section" id="education" aria-labelledby="education-title">
          <SectionHeading title={copy.educationLabel} intro={copy.educationIntro} id="education-title" />
          <div className="section-body">
            <article className="timeline-item education-item">
              <div className="timeline-meta">
                <p className="period font-mono">{copy.educationPeriod}</p>
                <p className="muted">{copy.educationLocation}</p>
              </div>
              <div className="timeline-content">
                <h3>{copy.educationDegree}</h3>
                <p className="organization">{copy.educationSchool}</p>
                <div className="coursework">
                  <p className="eyebrow font-mono">{copy.courseworkLabel}</p>
                  <p>{copy.coursework}</p>
                </div>
              </div>
            </article>
          </div>
        </section>

        <section className="content-section" id="experience" aria-labelledby="experience-title">
          <SectionHeading title={copy.experienceTitle} intro={copy.experienceIntro} id="experience-title" />
          <div className="section-body">
            {copy.experience.map((item) => <ExperienceItem key={item.role} item={item} />)}
          </div>
        </section>

        <section className="content-section projects-section" id="projects" aria-labelledby="projects-title">
          <SectionHeading title={copy.projectsTitle} intro={copy.projectsIntro} id="projects-title" />
          <div className="section-body project-list">
            {copy.projects.map((project) => (
              <article className="project-item" key={project.name}>
                <div className="project-meta">
                  <p className="period font-mono">{project.period}</p>
                  <p className="project-category">{project.category}</p>
                </div>
                <div className="project-content">
                  <h3 className="font-serif">{project.name}</h3>
                  <ul className="detail-list">
                    {project.description.map((line) => <li key={line}>{line}</li>)}
                  </ul>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="content-section skills-section" aria-labelledby="skills-title">
          <SectionHeading title={copy.skillsTitle} id="skills-title" />
          <div className="section-body skill-list">
            {copy.skills.map((skill) => (
              <div className="skill-row" key={skill.label}>
                <h3>{skill.label}</h3>
                <p>{skill.value}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="content-section activities-section" id="activities" aria-labelledby="activities-title">
          <SectionHeading title={copy.activitiesTitle} id="activities-title" />
          <div className="section-body activity-list">
            {copy.activities.map((item) => <ExperienceItem key={item.role} item={item} />)}
          </div>
        </section>
      </main>

      <button
        className="back-to-top"
        type="button"
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        aria-label={language === 'ko' ? '맨 위로 이동' : 'Back to top'}
      >
        <span aria-hidden="true">↑</span>
      </button>

      <footer className="site-footer">
        <p>{copy.footer}</p>
        <a href="mailto:ndrwkm01@gmail.com">ndrwkm01@gmail.com</a>
        <span className="font-mono">© 2026 JUHYEONG KIM</span>
      </footer>
    </div>
  )
}
