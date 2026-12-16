export interface SkillModule {
  id: 'python' | 'java';
  name: string;
  tagline: string;
  description: string;
  focusAreas: Array<{
    title: string;
    detail: string;
    sampleCode: string;
  }>;
}

export interface ProjectTrack {
  id: string;
  title: string;
  language: string;
  status: string;
  summary: string;
  learningGoals: string[];
}

export interface CertificationTrack {
  id: string;
  title: string;
  category: 'Python' | 'Java' | 'Core CSE';
  provider: string;
  status: string;
  summary: string;
}

export interface AchievementItem {
  id: string;
  index: string;
  title: string;
  context: string;
  description: string;
}

export const RESUME_PROFILE = {
  name: 'JEYA SHEELA.S',
  title: 'BE Computer Science and Engineering | 2nd Year Student',
  contact: {
    mobile: '90032 97465',
    mobileHref: 'tel:+919003297465',
    email: 'sheela007@gmail.com',
    emailHref: 'mailto:sheela007@gmail.com',
  },
  careerObjective:
    'Motivated Computer Science and Engineering student seeking an internship opportunity to enhance technical skills, gain practical experience, and develop knowledge in software development and emerging technologies.',
  education: {
    degree: 'BE – Computer Science and Engineering',
    college: 'Dr. G. U. Pope College of Engineering',
    status: 'Currently pursuing 2nd Year',
    courseworkFocus: [
      'Programming in Python & Java',
      'Data Structures & Algorithmic Logic',
      'Object-Oriented Software Design',
      'Computer Systems & Engineering Fundamentals',
    ],
  },
  strengths: [
    'Leadership Qualities',
    'Quick Learning',
    'Problem-Solving Skills',
    'Teamwork',
  ],
  languages: ['Tamil', 'English'],
  projectsStatement:
    'Currently learning and exploring new technical concepts. Interested in developing real-world software projects.',
} as const;

export const TECHNICAL_SKILLS: SkillModule[] = [
  {
    id: 'python',
    name: 'Python',
    tagline: 'Scripting · Logic Building · Problem Solving',
    description:
      'Building strong fluency in clean Python syntax, modular functions, file handling, and structured problem solving for software development tasks.',
    focusAreas: [
      {
        title: 'Core Syntax & Control Flow',
        detail: 'Functions, loops, conditional branching, and clean readable code organization.',
        sampleCode: `def find_average(scores: list[int]) -> float:\n    if not scores:\n        return 0.0\n    return round(sum(scores) / len(scores), 2)`,
      },
      {
        title: 'Data Structures & Collections',
        detail: 'Working effectively with lists, dictionaries, sets, tuples, and string processing.',
        sampleCode: `student_skills = {\n    "language": "Python",\n    "focus": ["Lists", "Dictionaries", "Algorithms"]\n}`,
      },
      {
        title: 'Problem Solving & Automation',
        detail: 'Breaking down computational exercises into modular, testable Python scripts.',
        sampleCode: `def reverse_words(sentence: str) -> str:\n    words = sentence.strip().split()\n    return " ".join(reversed(words))`,
      },
    ],
  },
  {
    id: 'java',
    name: 'Java',
    tagline: 'Object-Oriented Programming · Core Java · Structured Design',
    description:
      'Developing solid foundations in strongly typed Java programming, object-oriented principles, class design, and clean application structure.',
    focusAreas: [
      {
        title: 'Object-Oriented Principles',
        detail: 'Classes, objects, encapsulation, inheritance, and polymorphism in structured programs.',
        sampleCode: `public class StudentProfile {\n    private final String name;\n    public StudentProfile(String name) {\n        this.name = name;\n    }\n}`,
      },
      {
        title: 'Core Java & Collections',
        detail: 'Arrays, ArrayList, HashMap, exception handling, and standard I/O operations.',
        sampleCode: `List<String> languages = List.of("Python", "Java");\nlanguages.forEach(System.out::println);`,
      },
      {
        title: 'Structured Application Logic',
        detail: 'Writing maintainable methods and console workflows ready for team software projects.',
        sampleCode: `public static int sumRange(int start, int end) {\n    int total = 0;\n    for (int i = start; i <= end; i++) total += i;\n    return total;\n}`,
      },
    ],
  },
];

export const PROJECT_TRACKS: ProjectTrack[] = [
  {
    id: 'python-utility',
    title: 'Python Console & Utility Applications',
    language: 'Python',
    status: 'Exploration Track',
    summary:
      'Applying core Python programming concepts to build practical command-line utilities, student record organizers, and structured data processors.',
    learningGoals: [
      'Modular function design and clean input validation',
      'File persistence using structured text and CSV formats',
      'Writing readable, maintainable scripts for everyday workflows',
    ],
  },
  {
    id: 'java-oop',
    title: 'Java Object-Oriented Software Foundations',
    language: 'Java',
    status: 'Exploration Track',
    summary:
      'Designing class-based Java programs that model real-world entities cleanly using encapsulation, interfaces, and structured exception handling.',
    learningGoals: [
      'Clean separation of models, logic, and console views',
      'Using Java Collections for searching and sorting records',
      'Practicing reliable debugging and edge-case testing',
    ],
  },
  {
    id: 'real-world-internship',
    title: 'Collaborative Real-World Software Engineering',
    language: 'Python & Java',
    status: 'Internship Goal',
    summary:
      'Prepared to contribute to live software engineering teams, learn production workflows, and turn academic fundamentals into reliable user-facing features.',
    learningGoals: [
      'Rapidly onboarding onto team codebases and tooling',
      'Collaborating through clear communication and teamwork',
      'Applying structured problem-solving skills to real deliverables',
    ],
  },
];

export const CERTIFICATION_TRACKS: CertificationTrack[] = [
  {
    id: 'cert-python',
    title: 'Python Programming & Problem Solving',
    category: 'Python',
    provider: 'Self-Paced Technical Study',
    status: 'In Progress',
    summary:
      'Building verified hands-on fluency in Python fundamentals, control structures, functions, and algorithmic exercises.',
  },
  {
    id: 'cert-java',
    title: 'Java & Object-Oriented Programming Foundations',
    category: 'Java',
    provider: 'Academic & Guided Coursework',
    status: 'In Progress',
    summary:
      'Strengthening object-oriented programming skills, class architecture, and core Java standard library usage.',
  },
  {
    id: 'cert-cse',
    title: 'BE Computer Science & Engineering Core Track',
    category: 'Core CSE',
    provider: 'Dr. G. U. Pope College of Engineering',
    status: '2nd Year Active',
    summary:
      'Completing core engineering subjects in programming, data structures, and computing principles.',
  },
];

export const ACHIEVEMENTS_LIST: AchievementItem[] = [
  {
    id: 'ach-academic',
    index: '01',
    title: 'BE CSE 2nd Year Academic Standing',
    context: 'Dr. G. U. Pope College of Engineering',
    description:
      'Currently pursuing the 2nd year in Computer Science and Engineering with consistent focus on core software programming and technical growth.',
  },
  {
    id: 'ach-leadership',
    index: '02',
    title: 'Leadership & Collaborative Teamwork',
    context: 'Academic Group Initiatives',
    description:
      'Demonstrating leadership qualities, quick learning ability, and constructive teamwork across classroom technical tasks and peer study sessions.',
  },
  {
    id: 'ach-bilingual',
    index: '03',
    title: 'Bilingual Technical Communication',
    context: 'Tamil · English',
    description:
      'Fluent in Tamil and English, enabling clear documentation, confident presentations, and smooth collaboration in diverse engineering teams.',
  },
];
