export interface SkillItem {
  name: string;
  projectIds: string[];
}

export interface SkillCategory {
  id: string;
  title: string;
  skills: SkillItem[];
}

export const skillCategories: SkillCategory[] = [
  {
    id: 'languages',
    title: 'Languages',
    skills: [
      { name: 'Python', projectIds: ['customer-behavior', 'nyc-311', 'airbnb-sentiment', 'future-sales', 'netflix-eda', 'asr-application'] },
      { name: 'SQL', projectIds: ['customer-behavior'] },
      { name: 'C', projectIds: [] },
      { name: 'C++', projectIds: [] },
    ],
  },
  {
    id: 'data-analytics',
    title: 'Data analytics',
    skills: [
      { name: 'Pandas', projectIds: ['customer-behavior', 'future-sales', 'netflix-eda', 'airbnb-sentiment'] },
      { name: 'NumPy', projectIds: ['customer-behavior', 'future-sales', 'nyc-311', 'airbnb-sentiment'] },
      { name: 'EDA', projectIds: ['customer-behavior', 'netflix-eda', 'airbnb-sentiment'] },
      { name: 'Statistics', projectIds: ['customer-behavior', 'future-sales'] },
      { name: 'Power BI', projectIds: ['customer-behavior'] },
      { name: 'Excel', projectIds: ['customer-behavior'] },
    ],
  },
  {
    id: 'ml-ai',
    title: 'ML / AI',
    skills: [
      { name: 'Scikit-learn', projectIds: ['airbnb-sentiment', 'future-sales'] },
      { name: 'TensorFlow', projectIds: ['nyc-311'] },
      { name: 'Keras', projectIds: ['nyc-311'] },
      { name: 'NLP', projectIds: ['nyc-311', 'airbnb-sentiment'] },
      { name: 'LightGBM', projectIds: ['future-sales'] },
      { name: 'XGBoost', projectIds: ['future-sales'] },
      { name: 'faster-whisper', projectIds: ['asr-application'] },
    ],
  },
  {
    id: 'full-stack',
    title: 'Web development',
    skills: [
      { name: 'React', projectIds: ['job-portal', 'asr-application'] },
      { name: 'TypeScript', projectIds: ['asr-application'] },
      { name: 'Node.js', projectIds: ['job-portal'] },
      { name: 'FastAPI', projectIds: ['asr-application'] },
      { name: 'WebSockets', projectIds: ['asr-application'] },
    ],
  },
  {
    id: 'databases',
    title: 'Databases',
    skills: [
      { name: 'MongoDB', projectIds: ['job-portal'] },
    ],
  },
  {
    id: 'tools',
    title: 'Tools',
    skills: [
      { name: 'Git', projectIds: ['customer-behavior', 'nyc-311', 'airbnb-sentiment', 'future-sales', 'job-portal', 'asr-application'] },
      { name: 'GitHub', projectIds: ['customer-behavior', 'nyc-311', 'airbnb-sentiment', 'future-sales', 'netflix-eda', 'job-portal', 'asr-application'] },
      { name: 'Jupyter', projectIds: ['customer-behavior', 'airbnb-sentiment', 'future-sales', 'netflix-eda'] },
      { name: 'Power BI', projectIds: ['customer-behavior'] },
      { name: 'Plotly', projectIds: ['nyc-311', 'airbnb-sentiment', 'netflix-eda'] },
    ],
  },
];
