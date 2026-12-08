// Initial list of movies and TV shows
// trailerURL is the YouTube embed link used in the iframe of the details page
const movies = [
  {
    id: 1,
    title: 'Inception',
    description:
      "Dom Cobb is a thief with a rare talent: he steals secrets from people's minds while they are dreaming. Wanted by the police and far from his children, he gets one last job that could give him his life back. This time he doesn't have to steal an idea, he has to plant one.",
    posterURL: '/posters/inception.svg',
    trailerURL: 'https://www.youtube.com/embed/YoHD9XEInc0',
    rating: 5,
  },
  {
    id: 2,
    title: 'Interstellar',
    description:
      'The Earth is dying and food is running out. Cooper, a former pilot who became a farmer, leaves his family to lead a team of astronauts through a wormhole near Saturn. Their mission is to find a new home for humanity, but time does not pass at the same speed on the other side.',
    posterURL: '/posters/interstellar.svg',
    trailerURL: 'https://www.youtube.com/embed/zSWdZVtXT7E',
    rating: 5,
  },
  {
    id: 3,
    title: 'The Dark Knight',
    description:
      'With the help of Lieutenant Gordon and prosecutor Harvey Dent, Batman is about to clean up the streets of Gotham City. Then the Joker arrives, a criminal who does not care about money and only wants chaos. Batman will have to decide how far he can go to stop him.',
    posterURL: '/posters/dark-knight.svg',
    trailerURL: 'https://www.youtube.com/embed/EXeTwQWrcwY',
    rating: 4,
  },
  {
    id: 4,
    title: 'Gladiator',
    description:
      "Maximus is the best general of the Roman army and the Emperor's favorite. When the jealous Commodus takes the throne, Maximus loses his family and is sold as a slave. He becomes a gladiator and fights his way to the Colosseum to get his revenge.",
    posterURL: '/posters/gladiator.svg',
    trailerURL: 'https://www.youtube.com/embed/uvbavW31adA',
    rating: 4,
  },
  {
    id: 5,
    title: 'Breaking Bad',
    description:
      'Walter White, a chemistry teacher, learns that he has lung cancer. To leave some money to his family, he starts making drugs with Jesse Pinkman, one of his former students. Little by little, the quiet teacher becomes one of the most dangerous men in the region.',
    posterURL: '/posters/breaking-bad.svg',
    trailerURL: 'https://www.youtube.com/embed/VaOt6tXyf2Y',
    rating: 5,
  },
  {
    id: 6,
    title: 'Money Heist',
    description:
      'A mysterious man called the Professor recruits eight robbers, each with the name of a city. Their target is the Royal Mint of Spain, and the plan is to lock themselves inside and print their own money. Everything is prepared, except the feelings between the members of the team.',
    posterURL: '/posters/money-heist.svg',
    trailerURL: 'https://www.youtube.com/embed/_InqQJRqGW4',
    rating: 3,
  },
];

export default movies;
