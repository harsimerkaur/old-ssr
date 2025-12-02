import {
  QuizChallengeStart,
  QuizChallenge,
  QuizQuestions,
  QuizResult,
  QuizLeaderboard,
} from './lazy';

const rootRoutes = [
  {
    path: '/quiz/:quiz_id',
    component: QuizChallengeStart,
    renderHeaderMobile: false,
  },
  {
    path: '/quiz',
    component: QuizChallenge,
    isPremiumContent: true,
    renderHeaderMobile: false,
  },
  {
    path: '/questions',
    component: QuizQuestions,
    renderHeaderMobile: false,
  },
  {
    path: '/quizResult',
    component: QuizResult,
    renderHeaderMobile: false,
  },
  {
    path: '/quizLeaderboard/:quizId',
    component: QuizLeaderboard,
    renderHeaderMobile: false,
  },
];

export default rootRoutes;
