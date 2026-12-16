// Longitude, latitude. The route references keys so returning to a city reuses its pin.
const cities = {
  birth: ['Belo Horizonte', -43.94, -19.92, 10, -31],
  home: ['São João del-Rei', -44.26, -21.14, 30, -8],
  school: ['São José dos Campos', -45.88, -23.18, 25, 22],
  usp: ['São Carlos', -47.89, -22.02, -25, 12],
  paris: ['Paris', 2.35, 48.86, 16, -10],
  bordeaux: ['Bordeaux', -0.58, 44.84, 14, 15],
  us: ['Framingham', -71.42, 42.28, -12, -15]
};

const journey = [
  ['birth', 'Birthplace · Minas Gerais', 'I was born in Belo Horizonte and moved to São João del-Rei when I was very young.'],
  ['home', 'Childhood · Minas Gerais', 'I grew up in São João del-Rei before moving to São Paulo state in my early teens.'],
  ['school', 'School · São Paulo state', 'I prepared for entrance exams at Poliedro Educação and chose Computer Engineering at USP.'],
  ['usp', 'University · Brazil', 'I joined EESC Finance and SAEComp and researched impulsive differential equations at USP.'],
  ['paris', 'Engineering & economics · France', 'I studied engineering at Télécom Paris and pursued the Master IREN at Paris Dauphine – PSL and Institut Polytechnique de Paris.'],
  ['bordeaux', 'Industry · France', 'I built data tools and dashboards at OVHcloud.'],
  ['usp', 'Return to USP · Brazil', 'Back in São Carlos, I worked on my thesis on option replication and transaction costs.'],
  ['home', 'Home today · Brazil', 'I now work from São João del-Rei with colleagues in Massachusetts.'],
  ['us', 'Remote work · United States', 'Framingham is where my team at Briko is based. I work with them from Brazil.', 'remote']
];
// Add trips as [name, longitude, latitude, short description].
const trips = [];

const milestones = [
  ['Birthplace', 'Minas Gerais, Brazil'],
  ['Early years', 'Minas Gerais, Brazil'],
  ['Through Jan 2020', 'Poliedro Educação'],
  ['2020 – 2023', 'University of São Paulo'],
  ['2023 – 2025', 'Télécom Paris · Paris Dauphine – PSL'],
  ['2025', 'OVHcloud'],
  ['2025 – 2026', 'USP · Undergraduate thesis'],
  ['Today', 'Minas Gerais, Brazil'],
  ['2026 – Present', 'Briko · Remote']
];
