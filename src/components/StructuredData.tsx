/**
 * JSON-LD structured data for SEO.
 * Injects WebApplication schema for the World Cup AI Predictor.
 */
export function StructuredData() {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'WebApplication',
    name: 'World Cup 2026 AI Predictor',
    description:
      'AI-powered World Cup 2026 predictions using Elo ratings, Dixon-Coles bivariate Poisson model, and Monte Carlo simulation. Predict champion, knockout bracket, and match outcomes.',
    url: 'https://worldcup-ai-predictor.vercel.app',
    applicationCategory: 'SportsApplication',
    operatingSystem: 'All',
    offers: {
      '@type': 'Offer',
      price: '0',
      priceCurrency: 'USD',
    },
    author: {
      '@type': 'Organization',
      name: 'World Cup AI Predictor',
    },
    about: {
      '@type': 'SportsEvent',
      name: 'FIFA World Cup 2026',
      startDate: '2026-06-11',
      endDate: '2026-07-19',
      location: {
        '@type': 'Place',
        name: 'United States, Canada, Mexico',
      },
    },
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
    />
  );
}

/** FAQ structured data — inject on methodology page */
export function FAQStructuredData() {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: [
      {
        '@type': 'Question',
        name: 'How does the World Cup 2026 AI Predictor work?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'We use FIFA rankings to seed Elo ratings, a Dixon-Coles bivariate Poisson model to compute expected goals and score probabilities, and run 20,000 Monte Carlo tournament simulations to predict champion probabilities and knockout bracket outcomes.',
        },
      },
      {
        '@type': 'Question',
        name: 'What is the Elo rating system?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'Elo is a rating system that quantifies team strength based on historical match results. Higher Elo teams are expected to win more often. We calibrate Elo from FIFA rankings and update dynamically during simulations.',
        },
      },
      {
        '@type': 'Question',
        name: 'What is Monte Carlo simulation?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'Monte Carlo simulation runs the entire tournament 20,000 times, randomly sampling match outcomes based on probability distributions. By aggregating results, we estimate each team\'s probability of reaching each knockout round and winning the championship.',
        },
      },
    ],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
    />
  );
}
