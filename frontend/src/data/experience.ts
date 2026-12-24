export interface ExperienceItem {
  id: string;
  company: string;
  role: string;
  period: string;
  highlighted?: boolean;
  type: 'Internship' | 'Virtual Internship' | 'Job Simulation';
  details: string[];
  tags: string[];
}

export const experiences: ExperienceItem[] = [
  {
    id: 'altair-2025',
    company: 'Altair',
    role: 'Data Science Virtual Intern',
    period: 'Jul–Sep 2025',
    type: 'Virtual Internship',
    details: [
      'Applied supervised learning workflows, feature selection, and cross-validation pipelines on structured datasets.',
      'Evaluated model generalization metrics using RapidMiner / Altair AI Studio and Python notebooks.',
      'Enhanced proficiency in Python, SQL and data visualization libraries.'
    ],
    tags: ['Data Science', 'Feature Engineering', 'Model Evaluation'],
  },
  {
    id: 'cognifyz-2025',
    company: 'Cognifyz Technologies',
    role: 'Data Analyst Intern',
    period: 'Jun–Jul 2025',
    highlighted: false,
    type: 'Internship',
    details: [
      'Executed exploratory data analysis across multi-city restaurant and consumer datasets using Python and SQL.',
      'Delivered visual KPI breakdowns covering pricing tiers, cuisine trends, and rating distributions.',
      'Strengthened and applied SQL, Excel, and Python (Pandas, NumPy, Matplotlib) skills to process structured data and visualizations.'
    ],
    tags: ['Python', 'SQL', 'EDA', 'Data Visualization'],
  },
  {
    id: 'deloitte-2025',
    company: 'Deloitte',
    role: 'Data Analytics Job Simulation',
    period: 'Jun–Jul 2025',
    type: 'Job Simulation',
    details: [
      'Completed forensic telemetry analysis and executive Tableau dashboard design for client decision-making.',
      'Translated raw operational anomalies into concise, stakeholder-ready analytical recommendations.',
      'Strengthened real-world consulting workflows by improving problem-solving, data interpretation, and reporting efficiency'
    ],
    tags: ['Tableau', 'Excel', 'Forensic Analytics'],
  },
  {
    id: 'google-aiml-2025',
    company: 'Google',
    role: 'AI-ML Virtual Intern',
    period: 'Jan–Mar 2025',
    type: 'Virtual Internship',
    details: [
      'Built computer vision and deep learning classification models using TensorFlow and Keras architectures.',
      'Practiced training optimization, regularization, and inference evaluation in Google Colab.',
      'Earned exposure to Google Cloud tools and best practices for implementing AI/ML solutions in real-world contexts.'
    ],
    tags: ['TensorFlow', 'Keras', 'Deep Learning'],
  },
  {
    id: 'google-android-2024',
    company: 'Google',
    role: 'Android Developer Virtual Intern',
    period: 'Oct–Dec 2024',
    type: 'Virtual Internship',
    details: [
      'Developed modular mobile UI flows and state-driven screens following modern Android engineering standards.',
      'Strengthened software lifecycle discipline, debugging, and clean component architecture.',
      'Gained practical experience in developing Android applications using Java and Kotlin programming languages, with a focus on Android Studio for building and debugging.'
    ],
    tags: ['Android', 'Mobile UI', 'Architecture'],
  },
  {
    id: 'prodigy-2024',
    company: 'Prodigy InfoTech',
    role: 'Data Science Intern',
    period: 'Oct–Nov 2024',
    highlighted: false,
    type: 'Virtual Internship',
    details: [
      'Built regression, decision-tree, and clustering pipelines across real-world benchmark datasets.',
      'Performed sentiment analysis and demographic visualization with reproducible Python workflows.',
      'Finished multiple projects including predictive modeling, data analysis, and pattern recognition using Python, Pandas, and Scikit-learn'
    ],
    tags: ['Python', 'Pandas', 'Scikit-learn'],
  },
  {
    id: 'bcg-2024',
    company: 'BCG',
    role: 'GenAI Job Simulation',
    period: 'Sep 2024',
    type: 'Job Simulation',
    details: [
      'Designed an AI-powered financial chatbot prototype extracting insights from 10-K/10-Q filings.',
      'Integrated structured financial metrics into automated rule-based and LLM-assisted responses.',
    ],
    tags: ['GenAI', 'Financial Analytics', 'Python'],
  },
  {
    id: 'aws-2024',
    company: 'Amazon Web Services',
    role: 'Student Intern',
    period: 'Jul–Sep 2024',
    type: 'Internship',
    details: [
      'Gained hands-on experience with core AWS cloud primitives, IAM access governance, and scalable storage.',
      'Explored cloud-hosted analytics pipelines and deployment fundamentals.',
    ],
    tags: ['AWS', 'Cloud Architecture', 'IAM'],
  },
];
