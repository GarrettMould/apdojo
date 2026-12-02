import type { TeachingGuide } from './types';

/**
 * AP Macro 6.1, drafted from Garrett's Dec 1 Unit 6 tutoring session. The explanations and examples are
 * his; no student names or words are included. Exchange rates (6.2) are in macroExchangeRates.ts.
 */
export const macroBalanceOfPayments: TeachingGuide = {
  course: 'ap-macroeconomics',
  slug: '6-1-balance-of-payments-accounts',
  unit: 6,
  lesson: '6.1',
  lessonName: 'Balance of Payments Accounts',
  title: 'Balance of payments: following the money across borders',
  intro:
    'Every unit before this one looked at a country on its own. Unit 6 is about what happens when countries trade and invest with each other, and the balance of payments is how we keep score. Its two accounts always balance out, and that one idea answers most exam questions on it.',
  metaDescription:
    'AP Macro 6.1 explained by an AP teacher: the current account and the financial account, credits and debits, why the two accounts balance, and trade deficits vs budget deficits. With practice questions.',
  updated: '2026-12-01',
  sections: [
    {
      id: 'big-picture',
      title: 'The big picture of Unit 6',
      blocks: [
        {
          type: 'p',
          text: 'Remember net exports in GDP? Unit 6 zooms in on that slice: the goods we buy from and sell to other countries, plus the money that crosses borders to be invested.',
        },
        {
          type: 'quote',
          text: 'You probably buy stuff, whether you realize it or not, that’s been imported from other countries. If somebody you know owns a business, they might sell stuff to other countries. Unit 6 looks at what happens when countries interact with other countries.',
        },
      ],
    },
    {
      id: 'credits-debits',
      title: 'A ledger of everything coming in and going out',
      blocks: [
        {
          type: 'p',
          text: 'The **balance of payments** is a ledger of every transaction between one country and the rest of the world. Money coming in is a **credit** (+). Money going out is a **debit** (−).',
        },
        {
          type: 'quote',
          text: 'Every time the U.S. buys something from China, that’s a debit on our current account, just like every time you swipe your card, that’s a debit on your bank balance. If we sell something to another country, that’s a credit, just like when you get a paycheck.',
        },
        {
          type: 'p',
          text: 'It’s split into two accounts. The names don’t give you much of a hint, so the easiest way to remember them: the **financial account is all the investing**. Everything else goes in the **current account**.',
        },
      ],
    },
    {
      id: 'current-account',
      title: 'The current account',
      blocks: [
        {
          type: 'table',
          headers: ['Current account', 'What it tracks', 'Example'],
          rows: [
            ['**Net exports** (trade balance)', 'Goods and services sold abroad minus bought from abroad', 'A U.S. company sells tractors to Brazil (+); Americans buy cars from Japan (−)'],
            ['**Net income from abroad**', 'Earnings on assets owned in another country: dividends, interest, rent', 'A U.S. developer collects rent on apartments it owns overseas (+); a foreign owner collects rent on U.S. buildings (−)'],
            ['**Net unilateral transfers**', 'Money sent abroad with nothing expected back', 'Foreign aid to Japan after an earthquake and tsunami (−); a worker in the U.S. sends part of each paycheck to family in Mexico (−)'],
          ],
        },
        {
          type: 'p',
          text: 'A unilateral transfer is the country-to-country version of a **transfer payment**, like a COVID stimulus check: money sent without anything made or done in return. Disaster relief and aid programs (fighting malaria, funding schools) count here, and so do **remittances**, the money immigrants send home to family. The U.S. sends more remittances than any other country.',
        },
        {
          type: 'callout',
          title: 'Income from abroad or a transfer?',
          text: 'Ask whether the money is a **return on something owned** abroad. Rent from an apartment, interest on a bond and dividends from a stock are **income from abroad**. A gift with nothing owned behind it, whether aid from a government or money a worker sends home, is a **unilateral transfer**.',
        },
      ],
    },
    {
      id: 'financial-account',
      title: 'The financial account',
      blocks: [
        {
          type: 'p',
          text: 'The **financial account** (also called the capital account) tracks investment across borders: stocks, bonds, real estate and businesses.',
        },
        {
          type: 'table',
          headers: ['Financial account', 'Direction', 'Example'],
          rows: [
            ['Foreigners buy U.S. assets', '**Inflow** (+)', 'A Chinese investor buys stock in a U.S. company that just went public; a Swedish bank buys U.S. government bonds'],
            ['Americans buy foreign assets', '**Outflow** (−)', 'A U.S. investor buys stock in a Japanese company'],
          ],
        },
        {
          type: 'p',
          text: 'The U.S. government debt market is one of the most traded financial markets in the world. Banks, governments and investors everywhere treat lending to the U.S. government as a very safe investment, so a huge amount of money flows in that way.',
        },
        {
          type: 'callout',
          title: 'Same investment, two different lines',
          text: 'Buying Japanese stock is an outflow in the **financial** account. But when that stock pays dividends and the money comes home, that’s **income from abroad**, a credit in the **current** account.',
        },
      ],
    },
    {
      id: 'they-balance',
      title: 'The two accounts balance out',
      blocks: [
        {
          type: 'p',
          text: 'Here’s the one idea to take away: **the current account and the financial account add up to zero.** A deficit in one means a surplus of the same size in the other. (Real-world numbers never match perfectly, but on the exam they do.)',
        },
        {
          type: 'figures',
          label: 'A simple example: if the current account is −$100 billion…',
          items: [
            { value: '−$100B', label: 'Current account (deficit)', tone: 'down' },
            { value: '+$100B', label: 'Financial account (surplus)', tone: 'up' },
          ],
        },
        {
          type: 'p',
          text: 'Why? Follow the dollars. The U.S. buys more from the world than it sells, so foreigners end up holding a lot of dollars. Some of those dollars come right back as investment: U.S. stocks and U.S. government bonds are some of the most sought-after investments in the world.',
        },
        {
          type: 'quote',
          text: 'The U.S. buys a bunch of stuff from other countries. What are they gonna do with that money? Some of it gets used to invest, and a lot of people look to invest in U.S. markets. The money we’re giving them is kind of coming back to us, by being invested in our financial markets.',
        },
        {
          type: 'table',
          headers: ['U.S. account', 'Usual balance', 'Why'],
          rows: [
            ['Net exports', 'Negative', 'We import far more than we export'],
            ['Net unilateral transfers', 'Negative', 'We send more aid and remittances abroad than we receive'],
            ['Net income from abroad', 'Close to zero', 'Long positive, slightly negative since 2024; too small to change the total'],
            ['**Current account overall**', '**Deficit**', 'Net exports and transfers outweigh everything else'],
            ['**Financial account**', '**Surplus** (net inflows)', 'Foreigners invest heavily in U.S. stocks and bonds'],
          ],
        },
        {
          type: 'callout',
          title: 'How the AP exam asks it',
          text: '“Country X has a trade surplus, and the rest of its current account is balanced. What must be true of its financial account?” Trade surplus → net exports positive → current account positive → financial account **negative**: a deficit, or **net outflows** of financial capital. More money leaving to be invested elsewhere than coming in.',
        },
        {
          type: 'p',
          text: 'All that foreign investment has a side effect: to buy U.S. stocks or bonds, foreigners first need dollars, and that pushes up the dollar’s exchange rate. That’s where the next lesson, exchange rates, picks up.',
        },
      ],
    },
    {
      id: 'trade-vs-budget',
      title: 'Trade deficit is not budget deficit',
      blocks: [
        {
          type: 'table',
          headers: ['', 'Means', 'Does the U.S. have one?'],
          rows: [
            ['**Trade deficit**', 'The country imports more than it exports (net exports < 0)', 'Yes'],
            ['**Trade surplus**', 'The country exports more than it imports (net exports > 0)', 'No'],
            ['**Budget deficit**', 'The government spends more than it collects in taxes', 'Yes, too'],
          ],
        },
        {
          type: 'p',
          text: 'They sound alike, but a trade deficit is about the whole country’s buying and selling with the world. A budget deficit is about one government’s spending and taxes.',
        },
      ],
    },
  ],
  mistakes: [
    {
      said: '“The current account is negative $100 billion, so the financial account is zero.”',
      fix: 'The two accounts *together* add to zero. A −$100 billion current account means a **+$100 billion** financial account.',
    },
    {
      said: '“The U.S. has net financial outflows.”',
      fix: 'The opposite. Foreigners invest so heavily in U.S. stocks and government bonds that the U.S. has net **inflows**, a financial account surplus that mirrors its current account deficit.',
    },
    {
      said: '“Money a worker sends home to their family is income from abroad.”',
      fix: 'It’s a **unilateral transfer**: nothing is owned or sold in return. Income from abroad is a return on assets, like dividends, interest or rent.',
    },
    {
      said: '“Buying a foreign company’s stock goes in the current account.”',
      fix: 'Buying assets is investment, so it’s the **financial** account. Only the dividends it pays later show up in the current account.',
    },
    {
      said: '“A trade deficit means the government is spending too much.”',
      fix: 'That’s a **budget** deficit. A trade deficit means the country imports more than it exports.',
    },
  ],
  questions: [
    {
      stem: 'Country X has a trade surplus, and the rest of its current account is balanced. Which of the following must be true?',
      options: [
        'Its financial account has a surplus of the same size',
        'Its financial account has a deficit, with net outflows of financial capital',
        'Its financial account is balanced',
        'Its government has a budget surplus',
        'Its currency must be depreciating',
      ],
      correct: 1,
      explanation:
        'A trade surplus makes net exports and the current account positive. The two accounts balance, so the financial account is negative: more money leaving the country to be invested elsewhere than coming in.',
    },
    {
      stem: 'India’s current account surplus increases. Which of the following would most likely accompany this?',
      options: [
        'A decrease in India’s financial account deficit',
        'An increase in India’s national debt',
        'An increase in foreign purchases of Indian assets',
        'An increase in Indian purchases of foreign assets',
        'A decrease in Indian exports',
      ],
      correct: 3,
      explanation:
        'A bigger current account surplus means a bigger financial account deficit, which comes from more outflows. Indian businesses earning money from exports invest some of it back into foreign assets.',
    },
    {
      stem: 'Which transaction is recorded in the U.S. financial account?',
      options: [
        'The U.S. sends disaster relief to Haiti',
        'An American buys a car made in Japan',
        'A Swedish bank buys U.S. government bonds',
        'A worker in the U.S. sends part of their paycheck to family in Mexico',
        'A U.S. company sells software to a French firm',
      ],
      correct: 2,
      explanation:
        'Buying bonds is an investment, so it goes in the financial account, as an inflow for the U.S. The disaster relief and the money sent home are unilateral transfers, and the car and the software are net exports: all current account.',
    },
    {
      stem: 'A U.S. investor receives dividends from shares they own in a Japanese company. In the U.S. balance of payments, this is recorded as',
      options: [
        'a debit in the financial account',
        'a credit in the financial account',
        'a credit to net income from abroad in the current account',
        'a credit to net unilateral transfers in the current account',
        'a debit to net exports in the current account',
      ],
      correct: 2,
      explanation:
        'Dividends are a return on an asset owned abroad, and the money flows into the U.S., so they’re a credit to net income from abroad in the current account. Buying the shares in the first place was the financial account outflow.',
    },
    {
      stem: 'The United States has a current account deficit of $500 billion. Assuming the balance of payments balances, its financial account',
      options: [
        'has a deficit of $500 billion',
        'has a surplus of $500 billion',
        'is balanced at zero',
        'has a surplus, but its size cannot be determined',
        'has a deficit equal to the federal budget deficit',
      ],
      correct: 1,
      explanation:
        'The two accounts add to zero, so a −$500 billion current account means a +$500 billion financial account: net inflows of foreign investment.',
    },
  ],
};
