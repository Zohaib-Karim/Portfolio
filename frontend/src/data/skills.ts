export interface SkillItem {
  name: string;
  projectIds: string[];
}

export interface SkillCategory {
  id: string;
  title: string;
  skills: SkillItem[];
}

// Skills are grouped by practical work area. Project links are only attached
// where the portfolio includes a repository that demonstrates the skill.
export const skillCategories: SkillCategory[] = [
  {
    id: 'programming',
    title: 'Programming',
    skills: [
      { name: 'Python', projectIds: ['customer-behavior', 'nyc-311', 'airbnb-sentiment', 'future-sales', 'netflix-eda', 'asr-application'] },
      { name: 'SQL', projectIds: ['customer-behavior'] },
      { name: 'JavaScript', projectIds: ['job-portal', 'asr-application'] },
      { name: 'TypeScript', projectIds: ['asr-application'] },
      { name: 'C', projectIds: [] },
      { name: 'C++', projectIds: [] },
    ],
  },
  {
    id: 'analytics',
    title: 'Data analysis',
    skills: [
      { name: 'Excel', projectIds: ['customer-behavior'] },
      { name: 'Power BI', projectIds: ['customer-behavior'] },
      { name: 'Pandas', projectIds: ['customer-behavior', 'future-sales', 'netflix-eda', 'airbnb-sentiment'] },
      { name: 'NumPy', projectIds: ['customer-behavior', 'future-sales', 'nyc-311', 'airbnb-sentiment'] },
      { name: 'Data cleaning', projectIds: ['customer-behavior', 'netflix-eda'] },
      { name: 'Exploratory data analysis', projectIds: ['customer-behavior', 'netflix-eda', 'airbnb-sentiment'] },
      { name: 'Data visualization', projectIds: ['customer-behavior', 'nyc-311', 'airbnb-sentiment', 'netflix-eda'] },
      { name: 'Descriptive statistics', projectIds: ['customer-behavior', 'future-sales'] },
      { name: 'Matplotlib', projectIds: ['customer-behavior', 'future-sales', 'netflix-eda'] },
      { name: 'Seaborn', projectIds: ['customer-behavior', 'airbnb-sentiment', 'netflix-eda'] },
      { name: 'Plotly', projectIds: ['nyc-311', 'airbnb-sentiment', 'netflix-eda'] },
      { name: 'Data storytelling', projectIds: ['customer-behavior'] },
    ],
  },
  {
    id: 'data-science',
    title: 'Machine learning & data science',
    skills: [
      { name: 'Scikit-learn', projectIds: ['airbnb-sentiment', 'future-sales'] },
      { name: 'Feature engineering', projectIds: ['future-sales'] },
      { name: 'Model evaluation', projectIds: ['airbnb-sentiment', 'future-sales'] },
      { name: 'LightGBM', projectIds: ['future-sales'] },
      { name: 'XGBoost', projectIds: ['future-sales'] },
      { name: 'TensorFlow', projectIds: ['nyc-311'] },
      { name: 'Keras', projectIds: ['nyc-311'] },
      { name: 'Natural language processing', projectIds: ['nyc-311', 'airbnb-sentiment'] },
      { name: 'Speech recognition', projectIds: ['asr-application'] },
      { name: 'faster-whisper', projectIds: ['asr-application'] },
      { name: 'Time series forecasting', projectIds: ['future-sales'] },
    ],
  },
  {
    id: 'engineering',
    title: 'Application & data engineering',
    skills: [
      { name: 'REST APIs', projectIds: ['job-portal', 'asr-application'] },
      { name: 'FastAPI', projectIds: ['asr-application'] },
      { name: 'React', projectIds: ['job-portal', 'asr-application'] },
      { name: 'Node.js', projectIds: ['job-portal'] },
      { name: 'Express.js', projectIds: ['job-portal'] },
      { name: 'WebSockets', projectIds: ['asr-application'] },
      { name: 'MongoDB', projectIds: ['job-portal'] },
      { name: 'PostgreSQL', projectIds: [] },
      { name: 'Git', projectIds: ['customer-behavior', 'nyc-311', 'airbnb-sentiment', 'future-sales', 'job-portal', 'asr-application'] },
      { name: 'GitHub', projectIds: ['customer-behavior', 'nyc-311', 'airbnb-sentiment', 'future-sales', 'netflix-eda', 'job-portal', 'asr-application'] },
      { name: 'Jupyter Notebook', projectIds: ['customer-behavior', 'airbnb-sentiment', 'future-sales', 'netflix-eda'] },
      { name: 'Docker', projectIds: [] },
    ],
  },
  {
    id: 'delivery',
    title: 'Product delivery',
    skills: [
      { name: 'Requirements clarification', projectIds: [] },
      { name: 'Problem decomposition', projectIds: [] },
      { name: 'Technical documentation', projectIds: [] },
      { name: 'Stakeholder communication', projectIds: [] },
      { name: 'Debugging', projectIds: ['job-portal', 'asr-application'] },
    ],
  },
];
