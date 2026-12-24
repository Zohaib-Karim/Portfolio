export interface EducationItem {
  id: string;
  period: string;
  degree: string;
  institution: string;
  scoreLabel?: string;
  highlighted?: boolean;
}

export const education: EducationItem[] = [
  {
    id: 'srm-btech',
    period: 'AUG 2023 – PRESENT',
    degree: 'B.Tech in Computer Science & Engineering',
    institution: 'SRM IST, Tiruchirappalli',
    scoreLabel: 'CGPA: 9.29',
    highlighted: true,
  },
  {
    id: 'senior-secondary',
    period: '2021-2022',
    degree: '12th Grade (Senior Secondary)',
    institution: 'Jesus & Mary Academy',
    scoreLabel: '63.6%'
  },
  {
    id: 'secondary',
    period: '2019-2020',
    degree: '10th Grade (Secondary)',
    institution: 'Delhi Public School',
    scoreLabel: '87%',
  },
];
