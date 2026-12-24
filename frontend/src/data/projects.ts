export interface ProjectItem {
  id: string;
  title: string;
  summary: string;
  featured?: boolean;
  status?: 'In Progress' | 'Completed';
  tags: { label: string; accent: 'primary' | 'secondary' }[];
  githubUrl: string;
  caseStudy: {
    problem: string;
    approach: string;
    techStack: string[];
    highlights: string[];
  };
}

export const projects: ProjectItem[] = [
  {
    id: 'customer-behavior',
    title: 'Customer Shopping Behavior Analysis',
    summary:
      'An analytics project combining a Python notebook, SQL queries, a Power BI dashboard, and written findings about customer shopping behavior.',
    featured: true,
    status: 'Completed',
    tags: [
      { label: 'Python', accent: 'primary' },
      { label: 'SQL', accent: 'primary' },
      { label: 'Power BI', accent: 'primary' },
    ],
    githubUrl: 'https://github.com/Zohaib-Karim/Customer-Trend-Data-Analysis',
    caseStudy: {
      problem:
        'Make customer shopping data easier to explore and turn into business findings.',
      approach:
        'The repository includes a Jupyter notebook for data preparation and analysis, SQL queries for business questions, a Power BI dashboard, and report and presentation deliverables.',
      techStack: ['Python', 'Pandas', 'Jupyter', 'SQL', 'Power BI'],
      highlights: [
        'Includes both analysis artifacts and a stakeholder-facing dashboard.',
        'Documents the workflow from data preparation through findings.',
      ],
    },
  },
  {
    id: 'nyc-311',
    title: 'NYC 311 Borough Classifier',
    summary:
      'A Streamlit project for exploring borough classification from 311 complaint text, with a saved BiLSTM model artifact and interactive result views.',
    status: 'Completed',
    tags: [
      { label: 'Python', accent: 'primary' },
      { label: 'BiLSTM', accent: 'secondary' },
      { label: 'Streamlit', accent: 'primary' },
    ],
    githubUrl: 'https://github.com/Zohaib-Karim/NYC-311-Bourough-Classifier',
    caseStudy: {
      problem:
        'Explore whether the text of a 311 complaint can be used to associate it with one of New York City’s five boroughs.',
      approach:
        'The repository contains a Streamlit interface, a BiLSTM model file, and a tokenizer artifact. The currently published interface uses simulated prediction probabilities and synthetic dashboard counts, so its displayed results should be treated as a prototype.',
      techStack: ['Python', 'TensorFlow', 'Keras', 'BiLSTM', 'Streamlit', 'Plotly', 'Folium'],
      highlights: [
        'Built a multi-tab interface for text entry, prediction display, history, and map exploration.',
        'Includes a saved model artifact alongside the application code.',
        'Current public app output is simulated; it does not yet demonstrate live model inference.',
      ],
    },
  },
  {
    id: 'airbnb-sentiment',
    title: 'Airbnb Review Sentiment Analysis',
    summary:
      'A review-analysis project comparing classical machine learning, deep learning, and an LLM-based approach, with a Dash and Plotly dashboard.',
    status: 'Completed',
    tags: [
      { label: 'NLP', accent: 'secondary' },
      { label: 'Scikit-learn', accent: 'primary' },
      { label: 'Dash / Plotly', accent: 'primary' },
    ],
    githubUrl: 'https://github.com/Zohaib-Karim/AirBNB-Sentimental-Analysis',
    caseStudy: {
      problem:
        'Explore sentiment patterns in Airbnb reviews beyond the summary provided by star ratings.',
      approach:
        'The repository describes a staged workflow for review preprocessing, classical models using TF-IDF, deep-learning experiments, LLM-based classification, and dashboard exploration.',
      techStack: ['Python', 'Pandas', 'Scikit-learn', 'TF-IDF', 'Deep Learning', 'LLMs', 'Dash', 'Plotly'],
      highlights: [
        'Compares several model families on the same review-analysis task.',
        'Includes cleaned data, saved model artifacts, notebooks, and dashboard files tracked with Git LFS.',
      ],
    },
  },
  {
    id: 'asr-application',
    title: 'Automatic Speech Recognition App',
    summary:
      'A React and FastAPI application for transcribing uploaded audio and handling live speech recognition with faster-whisper.',
    status: 'Completed',
    tags: [
      { label: 'React', accent: 'primary' },
      { label: 'FastAPI', accent: 'primary' },
      { label: 'faster-whisper', accent: 'secondary' },
    ],
    githubUrl: 'https://github.com/Zohaib-Karim/Automatic-Speech-Recognition',
    caseStudy: {
      problem:
        'Provide a browser interface for converting uploaded or live speech into text.',
      approach:
        'The repository separates a React frontend from a FastAPI backend. The backend validates and converts audio, runs faster-whisper transcription, and includes HTTP and WebSocket paths plus a sample-audio integration test.',
      techStack: ['React', 'TypeScript', 'FastAPI', 'Python', 'faster-whisper', 'FFmpeg', 'WebSockets'],
      highlights: [
        'Supports both uploaded audio and a live-recognition interface.',
        'Includes backend tests and a sample speech fixture.',
      ],
    },
  },
  {
    id: 'future-sales',
    title: 'Predicting Future Sales',
    summary:
      'A Kaggle forecasting project with notebooks for lag-feature generation, LightGBM and XGBoost tuning, and model ensembling.',
    status: 'Completed',
    tags: [
      { label: 'Time Series', accent: 'secondary' },
      { label: 'LightGBM', accent: 'primary' },
      { label: 'XGBoost', accent: 'primary' },
    ],
    githubUrl: 'https://github.com/Zohaib-Karim/Predicting-Future-Sales-Kaggle',
    caseStudy: {
      problem:
        'Forecast monthly product sales for each shop from historical daily transaction data.',
      approach:
        'The repository splits the workflow across notebooks for lag features, LightGBM tuning, XGBoost tuning, and ensembling.',
      techStack: ['Python', 'Pandas', 'NumPy', 'LightGBM', 'XGBoost', 'Scikit-learn', 'Jupyter'],
      highlights: [
        'Explores lag-based features for a product and shop forecasting problem.',
        'Compares multiple boosted-tree approaches and an ensemble workflow.',
      ],
    },
  },
  {
    id: 'job-portal',
    title: 'Job Portal',
    summary:
      'A MERN recruitment application with job seeker and employer flows for listings, applications, and account management.',
    status: 'Completed',
    tags: [
      { label: 'React', accent: 'primary' },
      { label: 'Node.js', accent: 'primary' },
      { label: 'MongoDB', accent: 'secondary' },
    ],
    githubUrl: 'https://github.com/Zohaib-Karim/Job-Portal',
    caseStudy: {
      problem:
        'Bring job listings, applications, and employer workflows into one web application.',
      approach:
        'The repository contains a React frontend and an Express backend with user, job, and application routes, JWT-based authentication, MongoDB models, and Cloudinary upload integration.',
      techStack: ['React', 'Node.js', 'Express', 'MongoDB', 'JWT', 'Cloudinary'],
      highlights: [
        'Separates user, job, and application responsibilities in the backend.',
        'Includes application management for job seekers and employers.',
      ],
    },
  },
  {
    id: 'netflix-eda',
    title: 'Netflix Catalog Analysis',
    summary:
      'A Jupyter-based exploration of Netflix catalog titles by format, country, genre, rating, and release year.',
    status: 'Completed',
    tags: [
      { label: 'Python', accent: 'primary' },
      { label: 'Pandas', accent: 'primary' },
      { label: 'Data Visualization', accent: 'secondary' },
    ],
    githubUrl: 'https://github.com/Zohaib-Karim/Netflix-Analysis',
    caseStudy: {
      problem:
        'Summarize how the Netflix catalog varies across content types, countries, genres, ratings, and years.',
      approach:
        'The repository centers on a Jupyter notebook covering data cleanup, exploratory analysis, and visualizations of catalog patterns.',
      techStack: ['Python', 'Pandas', 'NumPy', 'Jupyter', 'Matplotlib', 'Seaborn', 'Plotly'],
      highlights: [
        'Covers catalog composition and time-based patterns in one notebook.',
        'Provides a useful foundation for exploratory analysis and visualization practice.',
      ],
    },
  },
];
