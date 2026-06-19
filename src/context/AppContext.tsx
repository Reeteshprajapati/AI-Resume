import React, { createContext, useContext, useState, useEffect } from 'react';

export interface User {
  name: string;
  email: string;
  role: string;
  isPremium: boolean;
}

export interface RoadmapTask {
  id: string;
  name: string;
  completed: boolean;
}

export interface MonthlyRoadmap {
  month: string;
  tasks: RoadmapTask[];
}

export interface ResumeData {
  fileName: string;
  atsScore: number;
  grammarScore: number;
  formatScore: number;
  skills: string[];
  missingKeywords: string[];
  suggestions: string[];
  strengths: string[];
  weaknesses: string[];
}

export interface JobMatchResult {
  score: number;
  matchedSkills: string[];
  missingSkills: string[];
  salaryEstimation: string;
  suggestions: string[];
}

export interface InterviewMessage {
  id: string;
  sender: 'interviewer' | 'candidate';
  text: string;
  audioUrl?: string;
}

export interface InterviewSession {
  domain: string;
  active: boolean;
  currentQuestionIndex: number;
  messages: InterviewMessage[];
  timeLeft: number; // in seconds
  completed: boolean;
  score: number;
  feedback: {
    communication: string;
    confidence: string;
    strengths: string[];
    improvements: string[];
  } | null;
}

export interface ChatMessage {
  id: string;
  sender: 'assistant' | 'user';
  text: string;
  timestamp: string;
}

interface AppContextType {
  user: User | null;
  activeTab: string;
  setActiveTab: (tab: string) => void;
  login: (email: string, name?: string) => void;
  register: (name: string, email: string, role: string) => void;
  logout: () => void;
  togglePremium: (status: boolean) => void;
  
  // Resume Intelligence
  resumeData: ResumeData | null;
  analyzeResume: (fileName: string) => Promise<void>;
  resetResume: () => void;
  enhanceResumePoint: (point: string) => string;
  generateCoverLetter: (tone: 'professional' | 'creative' | 'executive', details: string) => string;
  
  // Career Roadmap
  targetRole: string;
  setTargetRole: (role: string) => void;
  roadmap: MonthlyRoadmap[];
  toggleTask: (monthIdx: number, taskIdx: number) => void;
  
  // Job Matching
  jobMatch: JobMatchResult | null;
  matchJob: (jobDescription: string) => Promise<void>;
  
  // Mock Interview
  interview: InterviewSession;
  startInterview: (domain: string) => void;
  sendInterviewAnswer: (answer: string) => void;
  endInterview: () => void;
  resetInterview: () => void;
  
  // Career Assistant
  chatMessages: ChatMessage[];
  sendChatMessage: (msg: string) => void;
  
  // Admin stats
  adminStats: {
    totalUsers: number;
    activeUsers: number;
    premiumUsers: number;
    scansCount: number;
    skillsTrend: { name: string; count: number }[];
    monthlySubscribers: { month: string; premium: number; free: number }[];
  };
}

const defaultRoadmaps: Record<string, MonthlyRoadmap[]> = {
  "React.js Developer": [
    {
      month: "Month 1: React Fundamentals & Modern JS",
      tasks: [
        { id: "1-1", name: "Master ES6+ syntax (destructuring, promises, modules)", completed: true },
        { id: "1-2", name: "Learn JSX, Props, State, and Component Life Cycle", completed: true },
        { id: "1-3", name: "Build a responsive grid-based personal portfolio website", completed: false }
      ]
    },
    {
      month: "Month 2: Hooks, State Management & Tailwind",
      tasks: [
        { id: "2-1", name: "Deep dive into built-in hooks: useEffect, useContext, useMemo", completed: false },
        { id: "2-2", name: "Implement global state using React Context API", completed: false },
        { id: "2-3", name: "Refactor portfolio styling using Tailwind CSS v3/v4 utility classes", completed: false }
      ]
    },
    {
      month: "Month 3: Advanced Architectures, Testing & Deployment",
      tasks: [
        { id: "3-1", name: "Study Next.js App Router, SSR, and ISR data fetching", completed: false },
        { id: "3-2", name: "Write unit tests for UI elements using React Testing Library", completed: false },
        { id: "3-3", name: "Deploy full frontend onto Vercel / Netlify with automated CI/CD pipeline", completed: false }
      ]
    }
  ],
  "Spring Boot Backend Engineer": [
    {
      month: "Month 1: Java Basics & OOP Concepts",
      tasks: [
        { id: "j1-1", name: "Understand JVM, JRE, JDK, and memory garbage collection", completed: true },
        { id: "j1-2", name: "Master Java Collections Framework & Stream API", completed: false },
        { id: "j1-3", name: "Implement Object-Oriented Programming (OOP) paradigms in console apps", completed: false }
      ]
    },
    {
      month: "Month 2: Spring Framework & Database Integration",
      tasks: [
        { id: "j2-1", name: "Learn Dependency Injection and Inversion of Control (IoC)", completed: false },
        { id: "j2-2", name: "Build secure RESTful APIs using Spring Boot and Hibernate JPA", completed: false },
        { id: "j2-3", name: "Configure PostgreSQL/MySQL connection pools and write SQL scripts", completed: false }
      ]
    },
    {
      month: "Month 3: Microservices & Deployment",
      tasks: [
        { id: "j3-1", name: "Study Eureka discovery server, API Gateway, and Feign client", completed: false },
        { id: "j3-2", name: "Implement secure user authentication with Spring Security & JWT tokens", completed: false },
        { id: "j3-3", name: "Containerize service with Docker and deploy to AWS ECS", completed: false }
      ]
    }
  ],
  "Human Resources Specialist": [
    {
      month: "Month 1: Hiring Pipelines & Talent Sourcing",
      tasks: [
        { id: "h1-1", name: "Master Boolean search strings on LinkedIn and ATS software", completed: true },
        { id: "h1-2", name: "Draft highly compelling job postings for tech roles", completed: true },
        { id: "h1-3", name: "Set up candidate communication templates for interview invites", completed: false }
      ]
    },
    {
      month: "Month 2: Screening, Interviewing & Labor Laws",
      tasks: [
        { id: "h2-1", name: "Conduct behavioral screen interviews using STAR method", completed: false },
        { id: "h2-2", name: "Understand federal/local employment and compensation laws", completed: false },
        { id: "h2-3", name: "Create structured competency scorecards for hiring panels", completed: false }
      ]
    },
    {
      month: "Month 3: Onboarding, Retention & HR Analytics",
      tasks: [
        { id: "h3-1", name: "Design an optimized 30-60-90 day employee onboarding journey", completed: false },
        { id: "h3-2", name: "Calculate key HR metrics: Time-to-hire, offer-acceptance rate, and churn rate", completed: false },
        { id: "h3-3", name: "Build a employee engagement survey dashboard using Excel/PowerBI", completed: false }
      ]
    }
  ]
};

const interviewQuestions: Record<string, string[]> = {
  "React.js": [
    "What are the major advantages of React compared to traditional JavaScript web development?",
    "Can you explain the difference between the Virtual DOM and the real DOM, and how reconciliation works?",
    "What is the difference between custom hooks and standard React components? Provide a quick use-case.",
    "Why do we need to specify keys when rendering a list of components, and what happens if we use array indices?"
  ],
  "Spring Boot": [
    "What is the core difference between the @Component, @Service, and @Repository annotations in Spring?",
    "How does Spring Boot resolve circular dependencies, and how can they be avoided?",
    "Can you explain the role of Spring Security Filters and how JWT authentication is wired up?",
    "What is Hibernate Lazy Loading and how do you resolve the N+1 select query problem?"
  ],
  "Java": [
    "What is the contract between the hashCode() and equals() methods in Java, and why is it crucial?",
    "Can you explain the difference between checked and unchecked exceptions? When would you use each?",
    "How does Java Garbage Collection work? Name at least two types of collectors.",
    "Explain the volatile keyword and how it differs from synchronized blocks in concurrent programming."
  ],
  "Human Resources (HR)": [
    "Tell me about a time when you had to resolve a serious conflict between two team members. How did you handle it?",
    "How do you handle prioritization when you have multiple competing high-priority deadlines?",
    "Why are you interested in joining NextHire AI, and what value do you hope to bring to our culture?",
    "Where do you see yourself in five years, and how does this role align with your long-term career roadmap?"
  ]
};

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(() => {
    const saved = localStorage.getItem('nexthire_user');
    return saved ? JSON.parse(saved) : null;
  });
  const [activeTab, setActiveTab] = useState<string>('dashboard');
  const [resumeData, setResumeData] = useState<ResumeData | null>(null);
  const [targetRole, setTargetRole] = useState<string>("React.js Developer");
  const [roadmap, setRoadmap] = useState<MonthlyRoadmap[]>(defaultRoadmaps["React.js Developer"]);
  const [jobMatch, setJobMatch] = useState<JobMatchResult | null>(null);

  const [chatMessages, setChatMessages] = useState<ChatMessage[]>([
    {
      id: '1',
      sender: 'assistant',
      text: "Hello! I am your NextHire AI Career Assistant. How can I help you accelerate your professional growth today?",
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    }
  ]);

  const [adminStats] = useState({
    totalUsers: 1420,
    activeUsers: 840,
    premiumUsers: 395,
    scansCount: 4890,
    skillsTrend: [
      { name: 'React.js', count: 482 },
      { name: 'Spring Boot', count: 329 },
      { name: 'Java', count: 287 },
      { name: 'Tailwind CSS', count: 250 },
      { name: 'TypeScript', count: 220 },
      { name: 'System Design', count: 180 }
    ],
    monthlySubscribers: [
      { month: 'Jan', premium: 120, free: 500 },
      { month: 'Feb', premium: 180, free: 620 },
      { month: 'Mar', premium: 250, free: 780 },
      { month: 'Apr', premium: 290, free: 890 },
      { month: 'May', premium: 350, free: 980 },
      { month: 'Jun', premium: 395, free: 1025 }
    ]
  });

  const [interview, setInterview] = useState<InterviewSession>({
    domain: '',
    active: false,
    currentQuestionIndex: 0,
    messages: [],
    timeLeft: 300,
    completed: false,
    score: 0,
    feedback: null
  });

  // Track target role change to update roadmap
  useEffect(() => {
    if (defaultRoadmaps[targetRole]) {
      setRoadmap(defaultRoadmaps[targetRole]);
    } else {
      // fallback
      setRoadmap(defaultRoadmaps["React.js Developer"]);
    }
  }, [targetRole]);

  // Timer logic for active interview
  useEffect(() => {
    let interval: any;
    if (interview.active && interview.timeLeft > 0 && !interview.completed) {
      interval = setInterval(() => {
        setInterview(prev => {
          if (prev.timeLeft <= 1) {
            clearInterval(interval);
            // End interview
            return {
              ...prev,
              timeLeft: 0,
              completed: true,
              score: 72,
              feedback: {
                communication: "Good flow but timed out before answering all questions fully.",
                confidence: "Moderately High. Good structured delivery.",
                strengths: ["Strong opening", "Technical clarity on first questions"],
                improvements: ["Manage pacing and time better", "Keep answers concise"]
              }
            };
          }
          return { ...prev, timeLeft: prev.timeLeft - 1 };
        });
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [interview.active, interview.timeLeft, interview.completed]);

  const login = (email: string, name?: string) => {
    const defaultUser: User = {
      name: name || "Jane Doe",
      email,
      role: "Software Developer",
      isPremium: false
    };
    setUser(defaultUser);
    localStorage.setItem('nexthire_user', JSON.stringify(defaultUser));
  };

  const register = (name: string, email: string, role: string) => {
    const newUser: User = {
      name,
      email,
      role,
      isPremium: false
    };
    setUser(newUser);
    localStorage.setItem('nexthire_user', JSON.stringify(newUser));
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('nexthire_user');
    setResumeData(null);
    setJobMatch(null);
    setActiveTab('dashboard');
  };

  const togglePremium = (status: boolean) => {
    if (user) {
      const updated = { ...user, isPremium: status };
      setUser(updated);
      localStorage.setItem('nexthire_user', JSON.stringify(updated));
    }
  };

  // Resume Analyzer simulation
  const analyzeResume = async (fileName: string) => {
    return new Promise<void>((resolve) => {
      setTimeout(() => {
        const isReact = targetRole === 'React.js Developer';
        const isJava = targetRole === 'Spring Boot Backend Engineer';

        const skills = isReact 
          ? ['HTML5', 'CSS3', 'JavaScript', 'React.js', 'Redux', 'Git', 'Webpack']
          : ['Java SE', 'OOP', 'SQL', 'Git', 'JUnit', 'Hibernate', 'RESTful API'];
        
        const missingKeywords = isReact
          ? ['TypeScript', 'Next.js', 'Tailwind CSS', 'Framer Motion', 'Unit Testing']
          : ['Spring Boot', 'Docker', 'Microservices', 'Spring Security', 'JWT'];

        const suggestions = isReact
          ? [
              "Incorporate TypeScript into your projects section to show type-safety skills.",
              "Highlight experience with Tailwind CSS to match the design system criteria of premium companies.",
              "Quantify achievements: write 'optimized render performance by 35%' instead of 'wrote clean React code'."
            ]
          : [
              "Add a Spring Boot REST API project with authentication to show MVC concepts.",
              "Specify Docker container usage in deployment steps.",
              "Rephrase: 'Developed microservices architecture resolving database locking bottlenecks by 22%'."
            ];

        setResumeData({
          fileName,
          atsScore: 78,
          grammarScore: 92,
          formatScore: 85,
          skills,
          missingKeywords,
          suggestions,
          strengths: [
            "Clear readable formatting and layout hierarchy",
            "Core JavaScript/Java understanding is well-represented",
            "No spelling mistakes detected"
          ],
          weaknesses: [
            "Missing hot technologies currently demanded (Next.js/Spring Boot)",
            "Few metrics-driven bullet points (needs percentage improvement metrics)"
          ]
        });
        resolve();
      }, 2000);
    });
  };

  const resetResume = () => {
    setResumeData(null);
  };

  // Professional bullet points enhancer
  const enhanceResumePoint = (point: string): string => {
    if (!point.trim()) return "Enter a resume point to enhance.";
    
    const enhancements = [
      `Led development of key features, boosting page responsiveness by 34% and increasing user engagement by 15% using optimized components.`,
      `Architected modern modular UI architectures and standard API structures, saving the team over 10 development hours per week.`,
      `Designed and deployed robust automated testing coverage, improving production application stability by 28% and eliminating critical regressions.`
    ];
    // Return a random one or construct one based on length
    return enhancements[point.length % enhancements.length];
  };

  // Cover Letter simulation
  const generateCoverLetter = (tone: 'professional' | 'creative' | 'executive', details: string): string => {
    const greeting = "Dear Hiring Manager,\n\n";
    const closing = `\n\nThank you for your time and consideration. I look forward to discussing how my experience can deliver immediate value to your organization.\n\nSincerely,\n${user?.name || 'Applicant'}`;

    const contentMap = {
      professional: `I am writing to express my strong interest in the target role at your company. With a solid foundation in modern technologies and hands-on experience developing highly functional software applications, I am confident in my ability to contribute to your engineering goals immediately.\n\nOver the past years, I have focused on writing highly optimized, clean, and scalable code. ${details ? `Having worked on "${details}", I understand` : 'I have focused on'} applying industry standard practices, solving challenging algorithmic issues, and delivering feature-rich, beautiful experiences.`,
      creative: `I've always believed that technology should feel magic—smooth, fast, and remarkably intuitive. That's why I'm thrilled to apply for this opening. I thrive at the intersection of robust logic and visual details, creating software that users actually love to interact with.\n\nMy portfolio spans interactive apps, responsive web interfaces, and robust systems. ${details ? `Specifically, with my work on "${details}", I've` : 'I have always'} challenged standard layouts to create sleek, high-performing frontend states.`,
      executive: `Please accept this letter as my application for your current engineering opening. As a seasoned developer, my career has been defined by delivering strategic technical solutions that align with business growth, operational efficiency, and team performance metrics.\n\nMy background matches your requirements for senior developer standards. ${details ? `Specifically, my work regarding "${details}" demonstrates` : 'My experience spans'} leadership in codebase refactoring, implementing microservices or component-driven standard systems, and optimizing release pipelines.`
    };

    return greeting + contentMap[tone] + closing;
  };

  // Career roadmap task toggle
  const toggleTask = (monthIdx: number, taskIdx: number) => {
    setRoadmap(prev => {
      const copy = [...prev];
      const month = { ...copy[monthIdx] };
      const tasks = [...month.tasks];
      tasks[taskIdx] = { ...tasks[taskIdx], completed: !tasks[taskIdx].completed };
      month.tasks = tasks;
      copy[monthIdx] = month;
      return copy;
    });
  };

  // Job matching simulation
  const matchJob = async (jobDescription: string) => {
    return new Promise<void>((resolve) => {
      setTimeout(() => {
        const score = jobDescription.length > 500 ? 84 : 58;
        const isReact = targetRole === 'React.js Developer';

        setJobMatch({
          score,
          matchedSkills: isReact 
            ? ['React.js', 'JavaScript', 'HTML5', 'CSS3', 'Git'] 
            : ['Java SE', 'OOP', 'SQL', 'Hibernate'],
          missingSkills: isReact 
            ? ['TypeScript', 'Next.js', 'Unit Testing (Jest)'] 
            : ['Spring Boot', 'Docker', 'Microservices'],
          salaryEstimation: isReact ? "$85,000 - $115,000" : "$90,000 - $125,000",
          suggestions: [
            `Add at least one custom project involving ${isReact ? 'TypeScript' : 'Spring Boot'} to your resume.`,
            "Optimize resume summary section to include automated testing methodologies.",
            "Write a cover letter tailored to high scale production environments."
          ]
        });
        resolve();
      }, 1500);
    });
  };

  // Mock interview system
  const startInterview = (domain: string) => {
    const firstQuestion = interviewQuestions[domain]?.[0] || "Could you introduce yourself and describe your technical background?";
    setInterview({
      domain,
      active: true,
      currentQuestionIndex: 0,
      messages: [
        {
          id: 'int-1',
          sender: 'interviewer',
          text: `Welcome to your mock interview session for ${domain}. I am your AI Interviewer. Let's begin.\n\nQuestion 1: ${firstQuestion}`
        }
      ],
      timeLeft: 300,
      completed: false,
      score: 0,
      feedback: null
    });
  };

  const sendInterviewAnswer = (answer: string) => {
    if (!answer.trim()) return;

    const currentDomain = interview.domain;
    const currentQIdx = interview.currentQuestionIndex;
    const questions = interviewQuestions[currentDomain] || [];

    const newCandidateMsg: InterviewMessage = {
      id: `cand-${Date.now()}`,
      sender: 'candidate',
      text: answer
    };

    setInterview(prev => {
      const updatedMessages = [...prev.messages, newCandidateMsg];
      const nextIdx = prev.currentQuestionIndex + 1;

      if (nextIdx >= questions.length) {
        // Complete the interview
        return {
          ...prev,
          messages: updatedMessages,
          completed: true,
          active: false,
          score: 85,
          feedback: {
            communication: "Clear explanations, solid vocabulary, and structured responses. Good use of specific examples.",
            confidence: "High. Prompt answers with direct phrasing.",
            strengths: [
              "Understands key architectural parameters",
              "Provides concrete examples of code implementation"
            ],
            improvements: [
              "Could dive deeper into edge cases and concurrency safety models",
              "Keep introductory answers slightly shorter to save time"
            ]
          }
        };
      } else {
        const nextQuestion = questions[nextIdx];
        const nextInterviewerMsg: InterviewMessage = {
          id: `int-${Date.now()}`,
          sender: 'interviewer',
          text: `Great. Let's move on to the next topic.\n\nQuestion ${nextIdx + 1}: ${nextQuestion}`
        };
        return {
          ...prev,
          currentQuestionIndex: nextIdx,
          messages: [...updatedMessages, nextInterviewerMsg]
        };
      }
    });
  };

  const endInterview = () => {
    setInterview(prev => ({
      ...prev,
      completed: true,
      active: false,
      score: 76,
      feedback: {
        communication: "Interview ended by user. Communication was decent but incomplete.",
        confidence: "Medium. Answers were brief.",
        strengths: ["Clean communication style"],
        improvements: ["Complete all questions for full detailed analytics report"]
      }
    }));
  };

  const resetInterview = () => {
    setInterview({
      domain: '',
      active: false,
      currentQuestionIndex: 0,
      messages: [],
      timeLeft: 300,
      completed: false,
      score: 0,
      feedback: null
    });
  };

  // AI Career Assistant chatbot
  const sendChatMessage = (msg: string) => {
    if (!msg.trim()) return;

    const userMsg: ChatMessage = {
      id: `chat-${Date.now()}`,
      sender: 'user',
      text: msg,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setChatMessages(prev => [...prev, userMsg]);

    // Simulated typing response
    setTimeout(() => {
      let botResponse = "That is an interesting career question! To achieve this, I recommend setting up a solid skill foundation, updating your resume ATS keywords, and practicing domain-specific questions in our Mock Interview tab.";

      const lowercase = msg.toLowerCase();
      if (lowercase.includes('java') || lowercase.includes('spring')) {
        botResponse = "For Java/Spring Boot development, focus on mastering Spring IoC/DI, Spring Security JWT config, Hibernate N+1 resolution, and deploying using microservice containers (Docker/K8s). You can select 'Spring Boot Backend Engineer' as your target role in the Career Roadmap tab to see your month-by-month learning tree.";
      } else if (lowercase.includes('react') || lowercase.includes('frontend') || lowercase.includes('next.js')) {
        botResponse = "For React frontend developers, essential tools include state management (Context API, Redux Toolkit), hook optimizations (useMemo, useCallback), typescript configurations, and learning Next.js App Router for SSR. Try out our Resume Builder to tailor your React projects section!";
      } else if (lowercase.includes('ats') || lowercase.includes('resume')) {
        botResponse = "ATS algorithms look for matching keywords directly from Job Descriptions. Use our 'AI Resume Intelligence' module to drag-and-drop your resume and find missing keywords, or paste a job description into our 'AI Job Matching' engine for matching grades!";
      } else if (lowercase.includes('interview')) {
        botResponse = "Preparing for an interview can be stressful. We support simulated live interview panels in React, Java, Spring Boot, and HR in the 'Mock Interview' module. Each includes interactive timers, scoring feedback, and confidence indicators!";
      } else if (lowercase.includes('project') || lowercase.includes('suggest')) {
        botResponse = "Project suggestion: Build an AI-driven dashboard system using React, Framer Motion, and Tailwind CSS. It highlights your ability to design premium, highly interactive client experiences. You can host it on Vercel to demonstrate cloud-first deployment skills.";
      }

      const botMsg: ChatMessage = {
        id: `chat-${Date.now() + 1}`,
        sender: 'assistant',
        text: botResponse,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };

      setChatMessages(prev => [...prev, botMsg]);
    }, 1000);
  };

  return (
    <AppContext.Provider
      value={{
        user,
        activeTab,
        setActiveTab,
        login,
        register,
        logout,
        togglePremium,
        
        resumeData,
        analyzeResume,
        resetResume,
        enhanceResumePoint,
        generateCoverLetter,
        
        targetRole,
        setTargetRole,
        roadmap,
        toggleTask,
        
        jobMatch,
        matchJob,
        
        interview,
        startInterview,
        sendInterviewAnswer,
        endInterview,
        resetInterview,
        
        chatMessages,
        sendChatMessage,
        
        adminStats
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
};
