import type { TeachingGuide } from './types';

/**
 * AP Micro 3.7 (with the 3.4 economic profit idea), drafted from Garrett's Nov 27 Unit 3 tutoring
 * session. The explanations and examples are his; no student names or words are included.
 */
export const microPerfectCompetition: TeachingGuide = {
  course: 'ap-microeconomics',
  slug: '3-7-perfect-competition',
  unit: 3,
  lesson: '3.7',
  alsoCovers: ['3.4'],
  lessonName: 'Perfect Competition',
  title: 'Perfect competition: why profits never last',
  intro:
    'Perfect competition is the far end of the spectrum: lots of tiny firms selling the exact same thing. It barely exists in the real world, but it’s the benchmark for every market structure in Unit 4, and its big lesson is simple: in the long run, economic profit always goes back to zero.',
  metaDescription:
    'AP Micro 3.7 explained by an AP teacher: the traits of perfect competition, price takers and “Mr. DARP”, economic vs accounting profit, and how entry and exit return firms to zero economic profit. With practice questions.',
  updated: '2026-11-27',
  sections: [
    {
      id: 'market-structures',
      title: 'Market structures, and the extreme end',
      blocks: [
        {
          type: 'p',
          text: 'A **market structure** is how the firms in an industry are organized: how many there are, how different their products are, and how hard it is to get in. There are far fewer airlines in the U.S. than fast food restaurants. Two totally different structures.',
        },
        {
          type: 'p',
          text: 'In **perfect competition**, there are so many small, independent firms that no single one affects the market.',
        },
        {
          type: 'quote',
          text: 'If Apple slashes its prices at the end of the year, Samsung might slash theirs too. There are so few firms that the actions of one have a big impact on the other. But if a café in Maine charges a dollar more for its matcha, that’s not gonna have any effect on what a café in Phoenix, Arizona does.',
        },
        {
          type: 'table',
          headers: ['Perfect competition', 'Why it matters'],
          rows: [
            ['Many small, independent firms', 'No one firm can move the market price'],
            ['Identical products (no differentiation)', 'Buyers have no reason to pay one seller more'],
            ['Low barriers to entry and exit', 'Firms flood in when there’s profit and leave when there are losses'],
            ['Firms are price takers', 'Each firm sells at whatever price the market sets'],
          ],
        },
      ],
    },
    {
      id: 'why-not-airlines',
      title: 'Why most industries aren’t perfectly competitive',
      blocks: [
        {
          type: 'p',
          text: 'Airlines fail almost every test. Startup costs are enormous, you need licenses and legal approval, and established giants are hard to compete with (good luck starting a search engine against Google).',
        },
        {
          type: 'p',
          text: 'And their products aren’t identical. Airlines compete on seats, meals, movies, lounges and service. That’s **differentiation**, and firms do it for a reason:',
        },
        {
          type: 'quote',
          text: 'If your product’s the exact same as everybody else’s, you can’t convince someone to pay more for it. But as soon as McDonald’s says, we’re not selling another hamburger, we’re selling the Big Mac, it’s got an extra piece of bread and the secret sauce, and your favorite athlete eats it in a commercial, now it’s suddenly special, and you can’t get that everywhere.',
        },
        {
          type: 'p',
          text: 'The closest real example of perfect competition is farming. One soybean farmer’s soybeans are just like the next farmer’s.',
        },
      ],
    },
    {
      id: 'price-takers',
      title: 'Price takers and “Mr. DARP”',
      blocks: [
        {
          type: 'quote',
          text: 'If you’re a soybean farmer, you can’t really charge a higher rate for your soybeans, because there are lots of other soybean farmers selling the same thing for whatever the market rate is. If the market rate is $15 a kilo, you can’t get away with selling your goods for 20.',
        },
        {
          type: 'p',
          text: 'Raise your price even a little, and every buyer goes to the seller next door. So the demand curve facing one firm is **horizontal** at the market price: demand only exists at that price.',
        },
        {
          type: 'callout',
          title: 'Mr. DARP',
          text: 'For a perfectly competitive firm, **M**arginal **R**evenue = **D**emand = **A**verage **R**evenue = **P**rice. One horizontal line. Sell a pizza for $10 and every pizza adds $10 (MR), averages $10 (AR), and $10 is the only price anyone will pay (D).',
        },
        {
          type: 'p',
          text: 'That’s why perfect competition is drawn as **two graphs side by side**: the market graph on the left sets the price, and the firm graph on the right borrows it.',
        },
      ],
    },
    {
      id: 'economic-profit',
      title: 'Zero economic profit isn’t going broke',
      blocks: [
        {
          type: 'p',
          text: '**Accounting profit** is revenue minus the money you actually spend. **Economic profit** also subtracts your **opportunity cost**: what you gave up to do this instead.',
        },
        {
          type: 'p',
          text: 'Say an engineer quits an $80,000-a-year job to start a business, and spends $30,000 on equipment, materials and licenses. How much does the business have to bring in for an economist to say it was a good idea?',
        },
        {
          type: 'figures',
          label: 'Explicit costs $30,000 · opportunity cost $80,000 (the salary he gave up)',
          items: [
            { value: 'over $30K', label: 'Revenue needed for accounting profit' },
            { value: 'over $110K', label: 'Revenue needed for economic profit ($30K + $80K)' },
          ],
        },
        {
          type: 'p',
          text: 'At exactly $110,000 the engineer earns **zero economic profit**. That still leaves $80,000 to live on. It just means staying at the old job would have been no better or worse. Zero economic profit means *there’s nothing better to be doing*.',
        },
      ],
    },
    {
      id: 'long-run',
      title: 'Why profits don’t last',
      blocks: [
        {
          type: 'p',
          text: 'Suppose demand for the product jumps. The market price rises, every firm takes the new price, and firms earn positive economic profit. But barriers to entry are low, so nothing stops anyone else from copying them.',
        },
        {
          type: 'quote',
          text: 'The first firm really selling fidget spinners was probably living lavishly for a little while. But then others jump in and join. Supply of fidget spinners increases, and the price goes right back where it started. Now we’re back to zero economic profit.',
        },
        { type: 'diagram', id: 'pc-long-run' },
        {
          type: 'p',
          text: 'Losses work the same way in reverse. If firms are losing money, some **exit**. Market supply shifts left, the price rises, and the firms that stay are back to zero economic profit.',
        },
        {
          type: 'table',
          headers: ['Short run', 'What happens', 'Long run'],
          rows: [
            ['Economic profit (P > ATC)', 'Firms enter → market supply shifts right → price falls', 'Zero economic profit'],
            ['Economic loss (P < ATC)', 'Firms exit → market supply shifts left → price rises', 'Zero economic profit'],
          ],
        },
        {
          type: 'callout',
          title: 'How the AP exam asks about the long run',
          text: 'Trace the story from the **very beginning to the very end**, not just the first change. After a demand increase, the typical firm ends up at the **same price and same quantity** it started with (P = minimum ATC). What changed is the *market*: more firms, and a larger market quantity. And it’s always **supply** that shifts to get there.',
        },
      ],
    },
  ],
  mistakes: [
    {
      said: '“Demand rose, so in the long run each firm produces more.”',
      fix: 'Only in the short run. Entry pushes the price back down, and each firm returns to its original quantity. The extra market output comes from **more firms**, not bigger ones.',
    },
    {
      said: '“Zero economic profit means the firm makes no money.”',
      fix: 'It means the firm earns exactly its opportunity cost. Accounting profit can still be positive.',
    },
    {
      said: '“A firm in perfect competition can just raise its price.”',
      fix: 'Its product is identical and buyers have many other sellers. Charge a cent more and it sells nothing. It’s a price taker.',
    },
    {
      said: '“When firms enter, demand shifts.”',
      fix: 'Entry and exit change the number of sellers, so they shift **market supply**. Demand is what started the story.',
    },
  ],
  questions: [
    {
      figure: { type: 'diagram', id: 'pc-long-run' },
      stem: 'A perfectly competitive industry is in long-run equilibrium when market demand increases. Once the industry returns to long-run equilibrium, compared with where it started, the typical firm’s output is',
      options: [
        'higher, because the market price is higher',
        'lower, because new firms take some of its customers',
        'higher, because it earns economic profit',
        'the same, because the price falls back to minimum ATC',
        'zero, because the firm exits the industry',
      ],
      correct: 3,
      explanation:
        'The demand increase raises the price and the firm’s output in the short run. Profit attracts entry, supply shifts right, and the price falls back to minimum ATC, so the firm returns to its original quantity.',
    },
    {
      stem: 'Why is the demand curve facing a single perfectly competitive firm horizontal?',
      options: [
        'Consumers buy the same quantity at any price',
        'The firm’s product is identical to many other sellers’, so at a higher price it would sell nothing',
        'The government sets the price',
        'The firm’s marginal cost is constant',
        'The firm has no fixed costs',
      ],
      correct: 1,
      explanation:
        'With identical products and many sellers, buyers switch the moment one firm charges more. The firm can sell all it wants at the market price and nothing above it.',
    },
    {
      stem: 'For a perfectly competitive firm, which of the following are all equal?',
      options: [
        'Marginal cost, average total cost and price',
        'Marginal revenue, average revenue and price',
        'Total revenue, total cost and price',
        'Average variable cost, average total cost and marginal cost',
        'Marginal revenue, average total cost and demand',
      ],
      correct: 1,
      explanation:
        '“Mr. DARP”: marginal revenue = demand = average revenue = price, all on one horizontal line at the market price.',
    },
    {
      stem: 'An engineer quits an $80,000-a-year job to start a business. The business spends $30,000 and earns $100,000 in revenue in its first year. Its accounting profit and economic profit are',
      options: [
        'accounting $70,000; economic −$10,000',
        'accounting $70,000; economic $70,000',
        'accounting $100,000; economic $20,000',
        'accounting −$10,000; economic $70,000',
        'accounting $20,000; economic −$10,000',
      ],
      correct: 0,
      explanation:
        'Accounting profit = $100,000 − $30,000 = $70,000. Economic profit also subtracts the $80,000 salary given up: $70,000 − $80,000 = −$10,000. Staying at the job would have paid more.',
    },
    {
      stem: 'Firms in a perfectly competitive industry are earning economic losses. In the long run,',
      options: [
        'firms enter, market supply increases and the price falls',
        'firms exit, market supply decreases and the price rises until economic profit is zero',
        'firms exit, market demand decreases and the price falls',
        'firms raise their prices until they cover average total cost',
        'the losses continue, because the industry has high barriers to exit',
      ],
      correct: 1,
      explanation:
        'Low barriers make it easy to leave. Exit shifts market supply left, the price rises, and the remaining firms are back to zero economic profit.',
    },
  ],
};
