import type { TeachingGuide } from './types';

/**
 * AP Micro 3.6 (with 3.5), drafted from Garrett's Nov 27 Unit 3 tutoring session. The explanations and
 * examples are his; no student names or words are included. The worked example is the session's
 * practice question.
 */
export const microShutdownRule: TeachingGuide = {
  course: 'ap-microeconomics',
  slug: '3-6-profit-maximization-and-the-shutdown-rule',
  unit: 3,
  lesson: '3.6',
  alsoCovers: ['3.5'],
  lessonName: 'Short-Run Decisions to Produce',
  title: 'Profit maximization and the shutdown rule: when losing money is the right call',
  intro:
    'Every firm asks two questions: how much should we make, and should we be making anything at all? MR = MC answers the first. The shutdown rule answers the second, and it says something surprising: sometimes a firm should keep producing even while it loses money.',
  metaDescription:
    'AP Micro 3.5 and 3.6 explained by an AP teacher: the MR = MC rule, why a firm keeps producing at a loss, the shutdown rule (P < AVC), and the short-run supply curve. With practice questions.',
  updated: '2026-11-27',
  sections: [
    {
      id: 'mr-equals-mc',
      title: 'How much to make: produce where MR = MC',
      blocks: [
        {
          type: 'p',
          text: '**Marginal revenue (MR)** is what one more unit adds to revenue. **Marginal cost (MC)** is what one more unit adds to cost. For the firms in Unit 3, every unit sells for the same market price, so MR is a horizontal line at that price.',
        },
        {
          type: 'quote',
          text: 'If we sell every toy for $10, well, every unit we sell adds 10 to our total revenue. Whenever you’re unsure in economics, usually the intersection point is important. That’s true here.',
        },
        {
          type: 'p',
          text: 'The **profit-maximizing quantity** is where MR = MC. To see why, walk along the MC curve one unit at a time:',
        },
        {
          type: 'figures',
          items: [
            { value: 'MC < MR', label: 'Before MR = MC: each unit costs less to make than it sells for, so it adds profit. Keep going.', tone: 'up' },
            { value: 'MC > MR', label: 'After MR = MC: the next pizza costs $12 to make and sells for $10. Each one cuts profit. Stop.', tone: 'down' },
          ],
        },
        {
          type: 'p',
          text: 'Stop short and you leave profitable units unmade. Go past it and you make units that lose money. MR = MC is the only spot where you can’t do better by moving either way.',
        },
      ],
    },
    {
      id: 'maximizing-is-not-profiting',
      title: 'Maximizing profit doesn’t mean making a profit',
      blocks: [
        {
          type: 'p',
          text: 'MR = MC gives the *best* outcome available, but the best outcome can still be a loss. To see which, compare price with **average total cost (ATC)** at that quantity:',
        },
        {
          type: 'table',
          headers: ['At the MR = MC quantity', 'The firm is…'],
          rows: [
            ['P > ATC', 'earning economic profit'],
            ['P = ATC', 'breaking even (zero economic profit)'],
            ['P < ATC', 'taking an economic loss, but the smallest loss possible'],
          ],
        },
        {
          type: 'p',
          text: 'Think of an investor in a bad year. If the whole market falls 20% and your portfolio only falls 10%, you lost money, but you did well. Producing at MR = MC works the same way: sometimes the best you can do is **minimize your losses**.',
        },
      ],
    },
    {
      id: 'shutdown-rule',
      title: 'The shutdown rule',
      blocks: [
        {
          type: 'callout',
          title: 'The shutdown rule',
          text: 'If price falls below the minimum of **average variable cost (AVC)**, shut down and produce nothing. Otherwise, keep producing where MR = MC, even at a loss.',
        },
        { type: 'diagram', id: 'shutdown-rule' },
        {
          type: 'p',
          text: 'The reason sits in what AVC measures: the chef’s wages, the cheese and pepperoni, the electricity for the oven. Those are the costs you only pay *if you make the pizza*.',
        },
        {
          type: 'quote',
          text: 'If the cost of just hiring the chef, getting the pepperoni and the cheese, and running the oven is $12, but you’re only gonna make 10, then you’re losing more money by making that pizza.',
        },
        {
          type: 'p',
          text: 'P₁ and P₃ are the easy cases: shut down at P₁, keep producing at P₃. The interesting one is **P₂**, where the firm is losing money and *still* shouldn’t shut down.',
        },
      ],
    },
    {
      id: 'why-keep-producing',
      title: 'Why keep producing at a loss?',
      blocks: [
        {
          type: 'p',
          text: 'In the short run, **fixed costs** don’t go away when you stop producing. The lease is signed, the ovens are bought, the insurance is paid.',
        },
        {
          type: 'quote',
          text: 'Pretend this is us after we start the pizza restaurant. We’ve dug ourselves a hole. We bought these ovens, we’ve paid rent, we bought insurance. Those things are not going away. We can’t just tell our landlord we’re not paying. We signed a year-long lease.',
        },
        { type: 'diagram', id: 'loss-minimizing' },
        {
          type: 'p',
          text: 'At P₂, price is above AVC, so every pizza covers its own ingredients and wages *with money left over* (the gray area). That leftover pays down part of the fixed costs. If you shut down, you lose the leftover and still owe every dollar of fixed cost: your loss grows from the hatched area to the hatched *plus* the gray.',
        },
        {
          type: 'quote',
          text: 'You’re not getting out of the hole entirely. But you’re in a better situation than if you hadn’t produced. You’re climbing out of the hole. You’re not quite out yet, but you’re better off than if you’d done nothing.',
        },
      ],
    },
    {
      id: 'worked-example',
      title: 'Worked example: produce or shut down?',
      blocks: [
        {
          type: 'p',
          text: 'A perfectly competitive firm sells at a market price of **$25**. Where MR = MC it makes **100 units**, with ATC of **$30** and AVC of **$22**.',
        },
        {
          type: 'figures',
          items: [
            { value: '$25 > $22', label: 'P > AVC, so keep producing' },
            { value: '−$5 per unit', label: 'P − ATC = $25 − $30', tone: 'down' },
            { value: '−$500', label: 'Total loss: −$5 × 100 units', tone: 'down' },
            { value: '−$800', label: 'Loss if it shuts down: all fixed cost, ($30 − $22) × 100', tone: 'down' },
          ],
        },
        {
          type: 'p',
          text: 'Producing loses $500. Shutting down loses $800. So the firm produces and takes the smaller loss.',
        },
      ],
    },
    {
      id: 'short-run-supply',
      title: 'The firm’s short-run supply curve',
      blocks: [
        {
          type: 'p',
          text: 'There’s no curve labeled “supply” on a firm’s cost graph. But a firm always produces where MR = MC, so whatever the price, its quantity lands somewhere on the **MC curve**. And below minimum AVC it produces nothing.',
        },
        {
          type: 'callout',
          title: 'Short-run supply curve',
          text: 'A firm’s short-run supply curve is the part of its **MC curve above minimum AVC**. That’s the bold segment in the shutdown diagram above.',
        },
      ],
    },
  ],
  mistakes: [
    {
      said: '“The firm is losing money, so it should shut down.”',
      fix: 'Losing money isn’t the test. Compare price with **AVC**, not ATC. Between minimum AVC and minimum ATC the firm loses money but keeps producing.',
    },
    {
      said: '“A profit-maximizing firm produces where price is above ATC.”',
      fix: 'That tells you *whether* it profits, not *how much* to make. The quantity rule is always MR = MC (as long as P ≥ AVC).',
    },
    {
      said: '“At MR = MC the firm maximizes its marginal revenue.”',
      fix: 'For a price taker MR is the same at every quantity. MR = MC maximizes **profit** (or minimizes the loss).',
    },
    {
      said: '“If it shuts down, the firm’s loss is zero.”',
      fix: 'In the short run, a shut-down firm still pays its fixed costs, so its loss equals total fixed cost.',
    },
  ],
  questions: [
    {
      stem: 'A firm in a perfectly competitive market is maximizing profit in the short run. Which must be true?',
      options: [
        'It produces where price is above average total cost',
        'It produces where marginal revenue equals marginal cost, as long as price is at least average variable cost',
        'It produces where average total cost is at its minimum',
        'It produces where marginal revenue is at its maximum',
        'It shuts down whenever it earns an economic loss',
      ],
      correct: 1,
      explanation:
        'The quantity rule is MR = MC. The only exception is the shutdown rule: if price is below minimum AVC, the firm produces nothing.',
    },
    {
      figure: { type: 'diagram', id: 'shutdown-rule' },
      stem: 'In the graph, the market price is P₂. In the short run, the firm should',
      options: [
        'shut down, because price is below average total cost',
        'keep producing, because it earns an economic profit',
        'keep producing, because price is above average variable cost, even though it takes a loss',
        'raise its price to cover average total cost',
        'produce where average variable cost is at its minimum',
      ],
      correct: 2,
      explanation:
        'At P₂ price is below ATC, so the firm loses money, but above AVC, so each unit covers its variable cost and contributes to fixed cost. Producing loses less than shutting down.',
    },
    {
      stem: 'A firm sells at a price of $25. At the quantity where MR = MC it makes 100 units, with ATC of $30 and AVC of $22. In the short run, the firm will',
      options: [
        'produce and earn a profit of $500',
        'produce and take a loss of $500',
        'shut down and take a loss of $500',
        'shut down and take a loss of $800',
        'produce and take a loss of $800',
      ],
      correct: 1,
      explanation:
        'P ($25) is above AVC ($22), so it produces. It loses $30 − $25 = $5 per unit, or $500 total. Shutting down would cost all of its fixed cost, ($30 − $22) × 100 = $800.',
    },
    {
      stem: 'A firm should shut down in the short run when',
      options: [
        'price is below minimum average variable cost',
        'price is below minimum average total cost',
        'marginal cost is rising',
        'it earns zero economic profit',
        'total revenue is less than total fixed cost',
      ],
      correct: 0,
      explanation:
        'Below minimum AVC, every unit loses more than its own variable cost, so producing makes the loss bigger than just paying the fixed costs.',
    },
    {
      stem: 'A perfectly competitive firm’s short-run supply curve is',
      options: [
        'its average total cost curve above the minimum of AVC',
        'its marginal cost curve above the minimum of average variable cost',
        'its marginal revenue curve',
        'the horizontal line at the market price',
        'its entire marginal cost curve',
      ],
      correct: 1,
      explanation:
        'The firm always produces where P = MR = MC, so it moves along its MC curve. Below minimum AVC it shuts down, so only the part of MC above AVC counts.',
    },
  ],
};
