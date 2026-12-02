import type { TeachingGuide } from './types';

/**
 * AP Macro 6.2 (with a first look at the 6.3 foreign exchange graph), drafted from Garrett's Dec 1 Unit 6
 * tutoring session. The explanations and examples are his; no student names or words are included.
 * The balance of payments (6.1) is in macroBalanceOfPayments.ts.
 */
export const macroExchangeRates: TeachingGuide = {
  course: 'ap-macroeconomics',
  slug: '6-2-exchange-rates',
  unit: 6,
  lesson: '6.2',
  alsoCovers: ['6.3'],
  lessonName: 'Exchange Rates',
  title: 'Exchange rates: who wins when the dollar gets stronger',
  intro:
    'An exchange rate is just a price: what one currency costs in another. When it changes, it’s never simply good for one country and bad for the other. Some people in each country win and some lose, and the exam wants you to say exactly who.',
  metaDescription:
    'AP Macro 6.2 explained by an AP teacher: what an exchange rate is, appreciation and depreciation, who wins and loses when a currency gets stronger, why a country might accept a weaker currency, and a first look at the foreign exchange graph. With practice questions.',
  updated: '2026-12-01',
  sections: [
    {
      id: 'what-it-is',
      title: 'An exchange rate is a price',
      blocks: [
        {
          type: 'quote',
          text: 'When you went to France, you probably didn’t spend U.S. dollars there. You exchanged your currency, and a dollar got you a certain amount of euros. Whatever the exchange rate was five years ago, chances are it’s not the same today.',
        },
        {
          type: 'p',
          text: 'An **exchange rate** is the price of one currency in terms of another: with one unit of my currency, how much of yours can I get? It gets confusing because both sides are money, so swap one side for something simpler:',
        },
        {
          type: 'quote',
          text: 'Imagine instead of currencies, it was cookies. In 2020, $1 could get you 100 cookies. In 2025, $1 can get you 150 cookies. Did the dollar get stronger or weaker? Stronger. Now, of course, we’re not talking about cookies. We’re talking about the Japanese yen.',
        },
      ],
    },
    {
      id: 'appreciate-depreciate',
      title: 'Appreciation and depreciation',
      blocks: [
        {
          type: 'figures',
          label: 'Roughly what happened to the dollar and the yen',
          items: [
            { value: '$1 = ¥100', label: '2020 (really closer to ¥105)' },
            { value: '$1 = ¥150', label: '2025: the dollar appreciated', tone: 'up' },
            { value: '¥150 per $1', label: 'From Japan’s side: the yen depreciated', tone: 'down' },
          ],
        },
        {
          type: 'p',
          text: 'A currency that buys more of another has **appreciated** (gotten stronger). One that buys less has **depreciated** (gotten weaker). Flip the numbers to see Japan’s side: getting $1 used to cost ¥100, and now it costs ¥150.',
        },
        {
          type: 'p',
          text: 'That means two currencies can’t both appreciate against *each other*:',
        },
        {
          type: 'quote',
          text: 'It’s like in sports. If one team wins, the other one loses. We can’t have two winners of a soccer game.',
        },
        {
          type: 'p',
          text: 'The yen getting weaker against the dollar says nothing for certain about the yen against, say, the Chinese yuan. It’s always one pair at a time.',
        },
      ],
    },
    {
      id: 'winners-losers',
      title: 'Who wins and who loses',
      blocks: [
        {
          type: 'p',
          text: 'It’s tempting to say a stronger dollar is good for the U.S. and bad for Japan. It’s more specific than that. If you only buy Japanese goods and never leave Japan, you’re barely affected. Ask who is **buying across the border** and who is **selling across it**.',
        },
        {
          type: 'table',
          headers: ['When the dollar appreciates against the yen', 'Better off', 'Worse off'],
          rows: [
            ['In the U.S.', 'Americans traveling to Japan; U.S. buyers of Japanese goods', 'U.S. sellers exporting to Japan: their goods now cost Japanese buyers more yen'],
            ['In Japan', 'Japanese sellers exporting to the U.S.: their goods got cheaper for Americans', 'Japanese travelers, students and buyers paying in dollars'],
          ],
        },
        {
          type: 'quote',
          text: 'Let’s say college costs $100,000 to finish four years at a good school. Even if tuition stayed the same price, you’ve gotta give way more yen to pay that $100,000 now. Your tuition went up even if U.S. prices stayed the same.',
        },
        {
          type: 'p',
          text: 'Now the seller’s side. Say a Japanese tea farm sells a pound of matcha for ¥10,000.',
        },
        {
          type: 'figures',
          label: 'A ¥10,000 pound of matcha, priced for an American buyer',
          items: [
            { value: '$100', label: 'At ¥100 per dollar' },
            { value: '$67', label: 'At ¥150 per dollar', tone: 'down' },
          ],
        },
        {
          type: 'quote',
          text: 'You’re getting the same amount of yen, whatever your matcha costs. But now it’s cheaper for other buyers, so you might get more sales as a result.',
        },
        {
          type: 'p',
          text: 'And the American exporter loses for the same reason in reverse: buyers in Japan have effectively gotten poorer in dollars, so by the law of demand they buy less from the U.S.',
        },
      ],
    },
    {
      id: 'weak-currency',
      title: 'Why a weaker currency isn’t all bad',
      blocks: [
        {
          type: 'p',
          text: 'Governments can’t fully control their currency’s value, but they can influence it, and some have accepted a weaker currency to help their exporters.',
        },
        {
          type: 'callout',
          title: 'Turkey’s lira',
          text: 'In 2010, $1 bought about 1.5 Turkish lira. In late 2026, it buys about 50. Most of that fall came from very high inflation. For a few years (around 2021 to 2023), Turkey’s government openly accepted a weaker lira because it made Turkish goods cheap for the rest of the world. Since 2023 it has tried to slow the slide. For Turkish families, though, anything bought from abroad costs dozens of times more lira than it used to.',
        },
        {
          type: 'p',
          text: 'Investment moves exchange rates too. To buy U.S. stocks or bonds, foreigners first need dollars, which drives the dollar’s price up and makes U.S. exports more expensive. That’s the link back to the balance of payments in 6.1.',
        },
      ],
    },
    {
      id: 'fx-graph',
      title: 'Preview: the foreign exchange graph',
      blocks: [
        {
          type: 'p',
          text: 'Currencies trade in a market with supply and demand, just like anything else. The one rule for labeling: **whichever currency is on the horizontal axis goes on the bottom of the price fraction.** For a peso market priced in Brazilian reais, the price is `reais / peso`: how many reais one peso buys.',
        },
        { type: 'diagram', id: 'fx-market-surplus' },
        {
          type: 'quote',
          text: 'Forget the zero point. Let’s say 1 peso normally gets you 18 Brazilian coins. Now for some reason, the market is 1 peso gets you 20. If you have pesos, you’re happy. But Brazilians aren’t gonna be happy. So we have a lot of supply of pesos, and not a lot of demand. That’s a surplus, and we always get pushed back to equilibrium.',
        },
        {
          type: 'p',
          text: 'Above equilibrium means a **surplus**, so the peso **depreciates** back to 0.18 (and the real appreciates). Below equilibrium means a shortage, so the currency appreciates. What shifts these curves is the next lesson.',
        },
      ],
    },
  ],
  mistakes: [
    {
      said: '“The dollar appreciated, so everyone in the U.S. is better off.”',
      fix: 'U.S. buyers and travelers win, but U.S. **exporters** lose: their goods now cost foreign buyers more.',
    },
    {
      said: '“The dollar and the yen both got stronger against each other.”',
      fix: 'Impossible. If $1 buys more yen, then ¥1 buys fewer dollars. One appreciates, the other depreciates.',
    },
    {
      said: '“The yen depreciated, so Japanese matcha farmers get less money.”',
      fix: 'They still get the same yen per pound. Their matcha just got cheaper for Americans, so they may **sell more**.',
    },
    {
      said: '“$1 = ¥150 means the yen is stronger, because 150 is bigger than 100.”',
      fix: 'Read it as a price: one dollar now **buys** more yen, so the dollar is stronger and the yen is weaker.',
    },
  ],
  questions: [
    {
      stem: 'In 2020, $1 bought 100 yen. In 2025, $1 bought 150 yen. Which group was most likely made worse off by this change?',
      options: [
        'American tourists visiting Japan',
        'Japanese firms exporting goods to the United States',
        'American firms exporting goods to Japan',
        'American consumers buying Japanese goods',
        'Japanese consumers who buy only Japanese goods',
      ],
      correct: 2,
      explanation:
        'The dollar appreciated and the yen depreciated. U.S. goods now cost Japanese buyers more yen, so U.S. exporters sell less to Japan. American tourists and buyers gain, and so do Japanese exporters.',
    },
    {
      stem: 'If the U.S. dollar appreciates against the euro, which of the following is true?',
      options: [
        'The euro also appreciates against the dollar',
        'The euro depreciates against the dollar',
        'The euro must depreciate against every other currency',
        'U.S. goods become cheaper for European buyers',
        'European goods become more expensive for U.S. buyers',
      ],
      correct: 1,
      explanation:
        'Two currencies can’t both get stronger against each other. A stronger dollar means a weaker euro, which makes European goods cheaper for Americans and U.S. goods pricier for Europeans. It says nothing for certain about the euro against other currencies.',
    },
    {
      stem: 'A Japanese student plans to pay $100,000 in U.S. tuition. If the yen depreciates against the dollar and tuition stays at $100,000, the cost to the student',
      options: [
        'falls in yen',
        'rises in yen',
        'stays the same in yen',
        'falls in dollars',
        'rises in dollars',
      ],
      correct: 1,
      explanation:
        'Each yen now buys fewer dollars, so the student needs more yen to pay the same $100,000. The dollar price didn’t change; the yen price went up.',
    },
    {
      figure: { type: 'diagram', id: 'fx-market-surplus' },
      stem: 'In the foreign exchange market for Mexican pesos shown, the price is 0.20 Brazilian reais per peso. As the market moves to equilibrium,',
      options: [
        'there is a shortage of pesos, and the peso appreciates',
        'there is a surplus of pesos, and the peso depreciates',
        'there is a surplus of pesos, and the peso appreciates',
        'there is a shortage of pesos, and the real appreciates',
        'the quantity of pesos supplied equals the quantity demanded at 0.20',
      ],
      correct: 1,
      explanation:
        'At 0.20, above equilibrium, more pesos are offered than wanted: a surplus. The price of the peso falls back to 0.18, so the peso depreciates (and the real appreciates).',
    },
  ],
};
