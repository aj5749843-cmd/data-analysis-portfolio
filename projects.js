// ============================================================
//  PROJECTS — to add a new dashboard:
//  1) put its screenshot in the images/ folder
//  2) copy one block below, paste it at the end, and edit it
//  The contents page, page numbers and navigation update by themselves.
// ============================================================
window.PROJECTS = [
  {
    title: 'Sales Performance Dashboard',
    short: 'Sales Performance',
    image: 'images/01-sales.png',
    question: 'Where do sales come from? A view of revenue by channel, city, customer type, gender, product and month.',
    tool: 'Power BI',
    data: 'Sales records by channel, city, customer & product',
    insight: 'Online drives 93% of sales (92M vs 7M in store)'
  },
  {
    title: 'Social Media Sentiment Analysis',
    short: 'Sentiment Analysis',
    image: 'images/02-sentiment.png',
    question: 'How does tweet sentiment shift by hour and weekday, and who are the most active users?',
    tool: 'Power BI',
    data: '1.59M tweets labeled positive / negative',
    insight: 'Sentiment splits almost evenly: 50.06% negative vs 49.94% positive'
  },
  {
    title: 'Exam Score Prediction',
    short: 'Exam Score Prediction',
    image: 'images/03-exam-score.png',
    question: 'How do exam scores and study habits vary by gender, course, study method and exam difficulty?',
    tool: 'Power BI',
    data: 'Student records: scores, study & sleep hours, course, method',
    insight: 'Scores and study hours split almost evenly across genders (about a third each)'
  },
  {
    title: 'Training Programs by Gender & Sector',
    short: 'Training Programs',
    image: 'images/04-training.png',
    question: 'How are training program enrollments distributed by gender, sector and program?',
    tool: 'Power BI',
    data: 'Training program records by sector, program and gender',
    insight: 'Men take 64.84% of programs (53.4K vs 29.0K for women); IT and General Administration lead'
  },
  {
    title: 'Google Trends Keyword Dashboard',
    short: 'Google Trends',
    image: 'images/05-google-trends.png',
    question: 'How does search interest in Data Analyst, Power BI, Python, SQL and Excel change over time, and which related topics are rising?',
    tool: 'Power BI · Power Query · DAX',
    data: 'Practice data in Google Trends export format: 5 keywords, 2004–2026, last 7 days, 69 countries, related topics',
    insight: 'In this practice sample Python overtakes Excel around 2022, and Data engineering is the fastest-rising related topic (+3,400%). Design inspired by The Developer.'
  }
];
