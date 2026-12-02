import type { TeachingGuide } from './types';

/**
 * AP Micro 6.2 (with 6.1 efficient outcomes, 6.3 public goods and the per-unit vs lump-sum part of 6.4),
 * drafted from Garrett's Nov 29 Unit 6 tutoring session. The explanations and examples are his; no student
 * names or words are included.
 */
export const microExternalities: TeachingGuide = {
  course: 'ap-microeconomics',
  slug: '6-2-externalities',
  unit: 6,
  lesson: '6.2',
  alsoCovers: ['6.1', '6.3', '6.4'],
  lessonName: 'Externalities',
  title: 'Externalities: how to graph all four without mixing them up',
  intro:
    'Most students get the idea of an externality right away. The graph is where points get lost. Here’s a three-step method that draws any of the four types correctly: consumption or production, positive or negative, then label.',
  metaDescription:
    'AP Micro 6.2 explained by an AP teacher: a three-step method for graphing positive and negative, consumption and production externalities, where deadweight loss goes, per-unit vs lump-sum taxes and subsidies, and public goods. With practice questions.',
  updated: '2026-11-29',
  sections: [
    {
      id: 'what-is-it',
      title: 'What an externality is',
      blocks: [
        {
          type: 'p',
          text: 'An **externality** is a cost or benefit that lands on someone *outside* a transaction: a person who didn’t buy it, didn’t make it, and had no say. It can be good (**positive**) or bad (**negative**).',
        },
        {
          type: 'quote',
          text: 'If you buy a house, and then a year later they decide to open a new shopping mall down the street, you’re not in charge of that. You had no control over it. But now maybe your property value rises. You have a financial benefit, not because of anything you did. That’s a positive externality.',
        },
        {
          type: 'p',
          text: 'Picture a power plant. It pays to run the plant, and the people who work there breathe the dirty air. That’s the **private cost**. But everyone else in town breathes it too, without buying any electricity. That’s the **external cost**. Stack them and you get the full cost to society:',
        },
        {
          type: 'callout',
          title: 'The one equation to know',
          text: '`Social = Private + External`. Marginal social cost = marginal private cost + external cost. Marginal social benefit = marginal private benefit + external benefit. With no externality, private and social are the same curve, and the market already produces what society wants.',
        },
      ],
    },
    {
      id: 'the-graph',
      title: 'What the graph is saying',
      blocks: [
        {
          type: 'p',
          text: 'An externality graph is just supply and demand with the curves renamed. Benefit curves (**MPB**, **MSB**) slope down like demand. Cost curves (**MPC**, **MSC**) slope up like supply. When there’s an externality, one pair splits in two.',
        },
        {
          type: 'p',
          text: 'Two quantities fall out of it:',
        },
        {
          type: 'table',
          headers: ['Quantity', 'Where it is', 'Who picks it'],
          rows: [
            ['`Q_FM` (free market)', 'Where the **private** curves cross: MPB = MPC', 'Buyers and sellers, looking only at their own costs and benefits'],
            ['`Q_SO` (socially optimal)', 'Where the **social** curves cross: MSB = MSC', 'What society as a whole would want'],
          ],
        },
        { type: 'diagram', id: 'externality-negative-production' },
        {
          type: 'p',
          text: 'With pollution, the firm ignores the external cost, so it produces past the point society wants. **Negative externality: the market overproduces.** The gap between the two quantities is a triangle of **deadweight loss**.',
        },
      ],
    },
    {
      id: 'three-steps',
      title: 'The three-step method',
      blocks: [
        {
          type: 'p',
          text: 'Work through it with a scenario: *you’re less likely to get sick after your classmates get the flu shot.* You didn’t do anything, and you still got the benefit.',
        },
        {
          type: 'callout',
          title: 'Step 1: Consumption or production?',
          text: 'Is the side effect caused by someone **using** the good, or by someone **making** it? The flu shot helps you when classmates *get* it, so it’s consumption. **Consumption → two benefit curves (downward). Production → two cost curves (upward).** The other curve is a single line labeled both ways, like `MPC = MSC`.',
        },
        {
          type: 'callout',
          title: 'Step 2: Positive or negative? Label the quantities first',
          text: 'Positive means society wants *more* than the market makes, so `Q_SO` is the **bigger** quantity (on the right). Negative means the market overproduces the bad thing, so `Q_SO` is the **smaller** one (on the left). Mark both quantities before you name a single curve.',
        },
        {
          type: 'callout',
          title: 'Step 3: Label the curves, then deadweight loss',
          text: '`Q_SO` is always where **MSB = MSC**, so whichever doubled curve passes through `Q_SO` is the social one, and the other is private. Deadweight loss is a triangle **between the two quantities, pointing toward `Q_SO`**.',
        },
        {
          type: 'quote',
          text: 'I would have you do the quantities before you label the curves, because it actually makes labeling the curves easier. There’s only one cost curve, so that has to be social cost and private cost. Socially optimal is where MSB equals MSC. Well, here’s MSC, here’s our Q-SO, so this must be the social benefit. And voila, we got our graph labeled.',
        },
        { type: 'diagram', id: 'externality-positive-consumption' },
        {
          type: 'p',
          text: 'Why is MSB *above* MPB here? Because society gets everything the vaccinated classmate gets, plus more:',
        },
        {
          type: 'quote',
          text: 'Your classmate goes and gets the flu shot. Well, it helps them. They’re less likely to get sick. But it also reduces your chances of getting sick. That’s the external benefit. There’s more benefit to society than just the benefit to the person getting the flu shot.',
        },
      ],
    },
    {
      id: 'all-four',
      title: 'All four types',
      blocks: [
        {
          type: 'p',
          text: 'Run the same three steps on each one. A private company develops something like the internet and the whole public ends up using it: a **positive production** externality. Secondhand smoke: a **negative consumption** externality.',
        },
        {
          type: 'table',
          headers: ['Type', 'Example', 'Doubled curves', 'Which is bigger', 'Fix'],
          rows: [
            ['Negative production', 'Factory dumps toxic waste', 'Cost: MSC above MPC', '`Q_FM` > `Q_SO`', 'Per-unit tax'],
            ['Positive production', 'A firm’s research everyone uses', 'Cost: MSC below MPC', '`Q_SO` > `Q_FM`', 'Per-unit subsidy'],
            ['Positive consumption', 'Flu shots, education', 'Benefit: MSB above MPB', '`Q_SO` > `Q_FM`', 'Per-unit subsidy'],
            ['Negative consumption', 'Secondhand smoke', 'Benefit: MSB below MPB', '`Q_FM` > `Q_SO`', 'Per-unit tax'],
          ],
        },
        { type: 'diagram', id: 'externality-positive-production' },
        { type: 'diagram', id: 'externality-negative-consumption' },
        {
          type: 'p',
          text: 'Notice deadweight loss sits on the right in one pair of graphs and on the left in the other. You don’t need to memorize which. Find the two quantities, and the triangle always points toward `Q_SO`.',
        },
      ],
    },
    {
      id: 'why-these-curves',
      title: 'Why consumption gets benefit curves',
      blocks: [
        {
          type: 'p',
          text: 'The benefit curve is the **demand** side: it measures the value *consumers* get. The cost curve is the **supply** side: it measures what it costs *producers*. So if the side effect comes from using a good, it changes the benefit curve. If it comes from making the good, it changes the cost curve.',
        },
        {
          type: 'p',
          text: 'And the slopes never change. Benefits slope **down** because each extra unit is worth less than the last:',
        },
        {
          type: 'quote',
          text: 'The fifth donut is less enjoyable than the first one. The benefits decrease. And the workers you hire get less productive, so the cost of hiring them increases. Benefits slope down; costs slope up.',
        },
      ],
    },
    {
      id: 'fixing-it',
      title: 'Fixing it: per-unit, not lump sum',
      blocks: [
        {
          type: 'p',
          text: 'To get rid of deadweight loss, the government pushes the market from `Q_FM` to `Q_SO`. **Tax** a negative externality so less is made; **subsidize** a positive one so more is made. But the *kind* of tax or subsidy matters.',
        },
        {
          type: 'table',
          headers: ['', 'Per-unit', 'Lump sum'],
          rows: [
            ['What it is', 'Paid on every unit produced', 'One fixed amount, once'],
            ['Kind of cost', 'Variable', 'Fixed'],
            ['Curve it shifts', '**MC** (and AVC, ATC)', 'Only **ATC** (and AFC)'],
            ['Changes output?', '**Yes**: MR = MC moves', '**No**: MR = MC stays put; only profit changes'],
          ],
        },
        {
          type: 'quote',
          text: 'What’s gonna incentivize you to actually slow your production? If you get taxed once, and then never again, or if you get taxed every time you produce? If you get taxed once, there’s no punishment for doing it again. You have no incentive to actually reduce your production.',
        },
        {
          type: 'callout',
          title: 'When a lump-sum subsidy is the right answer',
          text: 'When the government already likes the quantity and just needs the firm to survive. A free-response question once used a local museum: the ticket price that brings in the crowds the city wants is too low to keep the doors open. So the city keeps the price where it is and writes a one-time check to cover the loss. Quantity doesn’t change, which is exactly the point.',
        },
      ],
    },
    {
      id: 'efficient-pollution',
      title: 'Why the goal isn’t zero pollution',
      blocks: [
        {
          type: 'p',
          text: 'Under an efficient policy, the **marginal social benefit of reducing pollution equals the marginal social cost of reducing it**. That almost never happens at zero pollution.',
        },
        {
          type: 'quote',
          text: 'Every 10 mile per hour reduction in the speed limit will save lives. If we wanted to get rid of traffic deaths, we could make the max speed limit anywhere 30 miles an hour. Why don’t we do that? At a certain point, nobody can get to work, nobody can get to school, no shipping can happen. It’s a balance between the benefit of reducing pollution and the cost of reducing pollution.',
        },
      ],
    },
    {
      id: 'public-goods',
      title: 'Public goods and the free rider problem',
      blocks: [
        {
          type: 'p',
          text: 'A **public good** has two traits. **Nonexcludable**: you can’t stop people who didn’t pay from enjoying it. **Nonrival**: my enjoying it doesn’t reduce yours.',
        },
        {
          type: 'quote',
          text: 'A hamburger is rivalrous. If I eat the hamburger, you can’t enjoy it too. A new album on Spotify is nonrival: I can listen to it, you can listen to it, at the same time. But Spotify isn’t a public good, because it’s excludable. You can be locked out of premium features if you don’t pay.',
        },
        {
          type: 'table',
          headers: ['', 'Rival', 'Nonrival'],
          rows: [
            ['**Excludable**', 'Private good (a hamburger)', 'Club good (Spotify Premium)'],
            ['**Nonexcludable**', 'Common resource (fish in the ocean)', '**Public good** (fireworks, national defense)'],
          ],
        },
        {
          type: 'p',
          text: 'Nobody can make money selling a public good. If a country club sells tickets to its July 4 fireworks, you just watch from the street. A missile defense system can’t protect the taxpayer next door and skip you. So the government provides these.',
        },
        {
          type: 'p',
          text: 'The reason the market fails is the **free rider problem**: people pretend not to want the good because they know they’ll get it anyway, so true demand gets underestimated.',
        },
        {
          type: 'quote',
          text: 'Say I move into a neighborhood where everyone pitches in for Christmas lights. I’m in the middle of the neighborhood. If I don’t buy lights, they’re not gonna leave my house dark. They’ll just buy them for me. So I say, sorry, I don’t really celebrate. Same thing in group projects. And if you’ve never had that problem, you’re probably the one doing the free riding.',
        },
      ],
    },
  ],
  mistakes: [
    {
      said: 'Drawing a production externality with two downward-sloping curves.',
      fix: 'Production means two **cost** curves, and cost curves slope **up**. Consumption means two benefit curves, sloping down. You need exactly one of the other kind.',
    },
    {
      said: 'Labeling the curves first and ending up with MSB crossing MPC at `Q_SO`.',
      fix: 'Label the quantities first. `Q_SO` is always where **MSB = MSC**, both social, and `Q_FM` is where MPB = MPC, both private.',
    },
    {
      said: 'Drawing the deadweight loss triangle pointing toward `Q_FM`.',
      fix: 'It goes between the two quantities and points toward **`Q_SO`**, with its tip at the point where MSB = MSC.',
    },
    {
      said: '“A lump-sum tax will make a polluter produce less.”',
      fix: 'A lump-sum tax is a fixed cost. It shifts ATC, not MC, so MR = MC and output don’t change. Only a **per-unit** tax reduces output.',
    },
    {
      said: '“Spotify is nonrival, so it’s a public good.”',
      fix: 'A public good must be nonrival **and** nonexcludable. Spotify can lock out people who don’t pay.',
    },
  ],
  questions: [
    {
      figure: { type: 'diagram', id: 'externality-negative-production' },
      stem: 'A factory releases toxic waste into a river as it produces. Compared with the socially optimal outcome, the unregulated market',
      options: [
        'produces too little at too high a price',
        'produces too much at too low a price',
        'produces too much at too high a price',
        'produces the socially optimal quantity at too low a price',
        'produces too little at too low a price',
      ],
      correct: 1,
      explanation:
        'It’s a negative production externality: the firm ignores the external cost, so its costs look lower than society’s. The market price is too low and the free-market quantity is bigger than the socially optimal one.',
    },
    {
      stem: 'Students who get a flu shot also make their classmates less likely to get sick. Which correctly describes this market without government action?',
      options: [
        'Marginal social cost is greater than marginal private cost, and too much is produced',
        'Marginal social benefit is greater than marginal private benefit, and too little is produced',
        'Marginal social benefit is less than marginal private benefit, and too much is produced',
        'Marginal private cost is greater than marginal social cost, and too little is produced',
        'Marginal social benefit equals marginal private benefit, and the market is efficient',
      ],
      correct: 1,
      explanation:
        'Getting the shot is consumption, and the side effect is good: a positive consumption externality. MSB = MPB + external benefit, so MSB is higher and the market underproduces.',
    },
    {
      stem: 'Production of good X creates a positive externality. Which policy would most likely move the market to the socially optimal quantity?',
      options: [
        'A per-unit tax on good X',
        'A lump-sum tax on producers of good X',
        'A per-unit subsidy to producers of good X',
        'A lump-sum subsidy to producers of good X',
        'A price ceiling below the market price',
      ],
      correct: 2,
      explanation:
        'The market makes too little, so it needs more output. A per-unit subsidy lowers marginal cost, so MR = MC happens at a larger quantity. A lump-sum subsidy only changes fixed cost and leaves output the same.',
    },
    {
      stem: 'The government charges a polluting firm a one-time fee of $1 million. In the short run, the firm’s profit-maximizing output will',
      options: [
        'decrease, because marginal cost rises',
        'increase, because average total cost rises',
        'stay the same, because marginal cost doesn’t change',
        'decrease, because average variable cost rises',
        'fall to zero, because the firm now earns a loss',
      ],
      correct: 2,
      explanation:
        'A one-time fee is a lump-sum tax, a fixed cost. It raises ATC but not MC, so MR = MC happens at the same quantity. Profit falls; output doesn’t.',
    },
    {
      stem: 'Which good is both nonrival and nonexcludable?',
      options: [
        'A slice of pizza',
        'A streaming music subscription',
        'A city’s public fireworks show',
        'Fish in the open ocean',
        'A seat at a sold-out concert',
      ],
      correct: 2,
      explanation:
        'Anyone nearby can watch the fireworks without paying (nonexcludable), and one more viewer doesn’t spoil the show for anyone else (nonrival). Streaming is nonrival but excludable; ocean fish are nonexcludable but rival.',
    },
  ],
};
