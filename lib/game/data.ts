import type { Level, Verdict, VerdictEffect } from "./types";

/* ============================================================
   AUREUS LOGIC — DECISION GOVERNANCE: THE GAME
   Verdicts: right | partial | wrong | fatal
   ============================================================ */

export const FX: Record<Verdict, VerdictEffect> = {
  right: { pts: 20, cap: 8000, dis: 5, badge: "Right Route" },
  partial: { pts: 10, cap: 1000, dis: -2, badge: "Partially Right" },
  wrong: { pts: 0, cap: -15000, dis: -10, badge: "Wrong Route · Danger" },
  fatal: { pts: -10, cap: -40000, dis: -20, badge: "Catastrophic Route · Consequence" },
};

export const PASS = 70;
export const STARTING_CAPITAL = 100000;
export const STARTING_DISCIPLINE = 100;

export const SAM_REACT: Record<Verdict, string[]> = {
  right: [
    "That is the route the desk takes. Notice how calm the right decision feels.",
    "Correct. Governance is not glamorous. It is simply what survives.",
    "Yes. You framed the risk before the opportunity. That ordering is the entire Code.",
    "Well governed. Restraint applied at the correct moment is the edge itself.",
  ],
  partial: [
    "Half right. The instinct is sound but the structure is missing, and structure is what gets paid.",
    "You are close. A partially right route repeated a thousand times is a slow leak, not an edge.",
    "I understand why you chose it. Now read why the desk would not.",
  ],
  wrong: [
    "Stop. Read the danger carefully, because this route feels reasonable, and that is exactly why it is expensive.",
    "This is the retail reflex. The market is engineered to reward it just often enough to keep you doing it.",
    "Wrong route. Not because it never works, but because it cannot be governed.",
  ],
  fatal: [
    "This is the route that ends accounts. Not over months. In one session.",
    "I have watched intelligent people take this exact path. None of them are still trading.",
    "Catastrophic. The market does not punish you for being wrong. It punishes you for being wrong with size and no exit.",
  ],
};

export const LEVELS: Level[] = [
  {
    tag: "Level I · Novice",
    name: "First Contact",
    sub: "For people who know nothing about trading. Yet.",
    intro:
      "Welcome. I am Sam Onigbanjo. You know nothing about trading, which means you have nothing to unlearn. That is an advantage. Five scenarios. Choose your route through each.",
    bridge:
      "You now know more than most people who have already funded an account. The next level builds your foundations.",
    scenarios: [
      {
        t: "The Instagram Millionaire",
        s: "A friend shows you an Instagram trader posting rented supercars and promising 300% monthly returns, guaranteed. You have £2,000 in savings and the trader says slots close tonight.",
        q: "What is your route?",
        hint: "Ask yourself one question: who, in legitimate finance, is allowed to use the word guaranteed?",
        o: [
          { v: "right", t: "Walk away. Guaranteed returns is the loudest red flag in finance, and manufactured urgency is the second loudest. Risk nothing, learn the fundamentals first.", w: "No legitimate market participant guarantees returns, ever. Pension funds with billions and PhDs cannot guarantee 3% a year; a stranger guaranteeing 300% a month is telling you precisely what he is. The 'slots close tonight' pressure exists to stop you doing exactly what you just did: thinking." },
          { v: "partial", t: "Ask the trader for documented results and independent verification before deciding whether the offer is credible.", w: "The verification instinct is correct, but the method fails. Screenshots, account statements and even live 'results calls' are trivially faked. Real verification means regulated audited track records, which this person will never have. You asked the right question of the wrong source." },
          { v: "wrong", t: "Send a small £200 test payment, watch the dashboard for a week, and increase the deposit only after a successful withdrawal actually reaches my bank.", w: "Danger: this is the scam working as designed. The £200 will 'grow' beautifully on a fake dashboard, because the small win is engineered bait for the real extraction: your £2,000, then a 'withdrawal fee', then whatever you can borrow. You are not testing them. They are testing you." },
          { v: "fatal", t: "Send the full £2,000 immediately to secure the promised slot before tonight's artificial deadline closes.", w: "Consequence: total loss with no recourse. The money typically moves through unrecoverable channels within hours. Victims are then placed on 'sucker lists' and re-targeted by recovery scammers offering to retrieve the funds, for a fee. One decision, two harvests." },
        ],
      },
      {
        t: "What Is This, Really?",
        s: "Before any chart, any account, any video course, you need one honest sentence about what forex trading actually is.",
        q: "Which understanding do you adopt?",
        hint: "The honest definition includes who is on the other side of your trade.",
        o: [
          { v: "right", t: "Exchanging one currency against another while competing with banks, funds and algorithms that are usually on the other side.", w: "This is the institutional-grade definition because it includes the opponent. Every trade has a counterparty, and in FX the counterparty ecosystem is the most heavily capitalised, best informed on earth. Respecting that fact is the beginning of decision governance." },
          { v: "partial", t: "Buying currencies already rising so I can sell them later at a higher price for a profit.", w: "Half true. Currencies only rise relative to other currencies, and you can profit from falls by selling short. More importantly, 'buying what goes up' describes the outcome you want, not a decision process. A definition that contains no process cannot protect you." },
          { v: "wrong", t: "A flexible way to generate reliable passive income from home by trading whenever it suits me.", w: "Danger: the word 'income' creates an obligation to trade daily, and obligation is the enemy of selectivity. Traders who need this month's rent from the market take trades the market never offered. Trading is the conversion of governed decisions into occasional asymmetric gains. It is the opposite of a salary." },
          { v: "fatal", t: "A skill you can master in a weekend course, then scale up fast with leverage.", w: "Consequence: maximum confidence meets maximum leverage with minimum experience. Regulators across the UK and EU require brokers to disclose that the substantial majority of retail accounts lose money. The weekend masters are not the exception in that statistic. They are its main supply." },
        ],
      },
      {
        t: "The Leverage Lever",
        s: "You open a demo broker account and see an option that reads: Leverage 1:500. It sounds like a gift.",
        q: "What does leverage actually mean for you?",
        hint: "Whatever it does to your gains, it does identically to your losses. Now re-read the offer.",
        o: [
          { v: "right", t: "It multiplies gains and losses equally; at 1:500, even tiny adverse moves can erase margin quickly, so leverage must always be governed.", w: "Correct. At 1:500, a 0.2% move against a fully levered position wipes the margin behind it, and currencies move 0.2% in minutes. Institutions use leverage sparingly against hedged books. Brokers offer it generously to retail because amplified activity, win or lose, is their revenue." },
          { v: "partial", t: "It lets me control a large position with a small deposit, so my money works harder.", w: "Accurate and dangerously incomplete. You described the marketing brochure: the loss side of the same sentence is missing. Money that 'works harder' in both directions is not working harder. It is simply moving faster, including toward zero." },
          { v: "wrong", t: "Higher leverage is better. Take the maximum available, you do not have to use it all.", w: "Danger: available leverage gets used. Under pressure, the option to oversize becomes the decision to oversize; that is how human beings work. Governance means removing the catastrophic option in calm moments so it cannot be chosen in emotional ones." },
          { v: "fatal", t: "Leverage is money the broker gives you to trade with. If the trade loses, that is mostly the broker's problem.", w: "Consequence: a margin call arrives, the position is force-closed at the worst price, and depending on jurisdiction and account type you may owe more than you deposited. People have learned this definition error from a single Swiss franc-style move. It is the most expensive misunderstanding in retail trading." },
        ],
      },
      {
        t: "Demo or Live?",
        s: "You have watched ten YouTube videos. You feel ready, genuinely ready. Your savings account is open in the next tab.",
        q: "What is your first real move?",
        hint: "What are you actually trying to train at this stage: profit, or process?",
        o: [
          { v: "right", t: "Trade a demo account under written rules for two to three months, journaling every decision as if real capital depended on it.", w: "Correct. At this stage you are not training profit, you are training process: sizing, stops, patience, journaling. Demo is where process errors are free. The traders who skip this stage still pay for it; they simply pay in live capital, at a far worse exchange rate." },
          { v: "partial", t: "Open a tiny live account immediately because only real money can teach the psychology that demo trading cannot.", w: "The psychology point is genuinely true, demo cannot replicate the feeling of real loss. But sequencing matters: psychology training is stage two. Going live before your process exists means funding your tuition with capital instead of structure, and you will learn fear before you learn skill." },
          { v: "wrong", t: "Go live with my full savings because real pressure accelerates learning, sharpens focus, and forces me to take every decision more seriously than demo trading.", w: "Danger: pressure does not accelerate learning, it degrades decision quality, which is the very thing you are trying to build. Stress narrows thinking and rewards impulse. You will not learn trading faster. You will learn panic fluently." },
          { v: "fatal", t: "Borrow on a credit card to start with enough size to make it worth your time.", w: "Consequence: debt plus leverage plus inexperience is the single fastest documented route to serious financial harm in retail trading. The interest clock runs whether you win or lose, which forces overtrading, which guarantees the losses arrive sooner. This route does not risk your account. It risks your life stability." },
        ],
      },
      {
        t: "Where the Money Goes",
        s: "A fact sits behind every regulated broker's risk warning: the substantial majority of retail accounts lose money. Before you join the market, you should know where that money actually goes.",
        q: "What is the primary destination of lost retail capital?",
        hint: "Costs and tricks exist, but neither is the main killer. Look in the mirror of behaviour.",
        o: [
          { v: "right", t: "It is consumed by ungoverned decisions: overtrading, misused leverage and absent risk plans. Restraint is what protects capital.", w: "Correct, and this is the founding insight of Aureus Logic. Retail traders rarely lose to a single catastrophe; they bleed out through hundreds of small, ungoverned decisions that each felt reasonable. The fix is not more information. It is a decision framework that governs when information is allowed to become action." },
          { v: "partial", t: "It goes mainly to brokers through spreads, commissions, overnight financing charges and all the transaction costs created by frequent trading activity.", w: "A real cost, worth minimising, but not the main killer. Spreads explain a slow drip; they do not explain the substantial majority losing. A disciplined trader survives broker costs for decades. An undisciplined one cannot survive zero-fee trading for a year." },
          { v: "wrong", t: "It flows to traders with superior indicators and private tools that ordinary retail traders cannot access.", w: "Danger: this belief sends you on the indicator-buying treadmill, purchasing tool after tool while the actual problem, your decision process, remains untouched. Institutions do not win on secret paint. They win on process, capital and patience. There is no indicator shop at Goldman Sachs." },
          { v: "fatal", t: "The market is rigged so retail cannot win, therefore the only answer is bigger, bolder bets to beat the riggers.", w: "Consequence: 'rigged, therefore bet bigger' is the logic of martingale, and martingale is the one strategy with a mathematical guarantee of ruin. The market does have structural traps for retail, which is exactly why the answer is governance and selectivity, never escalation. This route turns a hard game into a finished one." },
        ],
      },
    ],
  },
  {
    tag: "Level II · Beginner",
    name: "Foundations",
    sub: "You have an idea of trading. Now build the floor that everything stands on.",
    intro:
      "You returned. Good. This level is about the four foundations: risk per trade, the stop loss, the losing streak, and the news event. Master these and you outlive ninety percent of the people who started with you.",
    bridge:
      "Foundations set. Next we read the market the way the desk reads it: structure, liquidity and timeframes.",
    scenarios: [
      {
        t: "The First Question of Sizing",
        s: "You have a £10,000 account and a trade idea you believe in strongly. Belief is exactly the condition under which sizing errors happen.",
        q: "How much do you risk on this single idea?",
        hint: "The professional question is never 'how much can I make'. It is 'what can I survive a streak of'.",
        o: [
          { v: "right", t: "About 1%, £100. I place my stop where the idea is proven wrong, then size the position backwards from that distance.", w: "Correct, and notice the ordering: stop first, size second. At 1% you can absorb a ten-loss streak, which any real strategy will eventually produce, and still be standing with 90% of your capital. Sizing is not about this trade. It is about guaranteeing there is a next trade." },
          { v: "partial", t: "5%, because 1% grows too slowly and I am here to build capital, not protect a museum piece.", w: "Survivable, briefly. The growth logic feels right but the streak math is unforgiving: six consecutive losses at 5% is a 26% drawdown, and you now need a 35% gain just to recover. Worse, psychology cracks before arithmetic does; traders in deep drawdown stop following any plan at all." },
          { v: "wrong", t: "Risk whatever the broker's margin system permits, because the platform automatically limits exposure and will not allow a position larger than my account can afford.", w: "Danger: margin is the broker's protection, not yours. It measures what keeps the position open, not what your strategy can survive. Sizing by margin means your leverage, not your logic, is making the decision, and one volatile session settles the matter permanently." },
          { v: "fatal", t: "50%. A Telegram group I trust flagged this one as a guaranteed move, and conviction this strong deserves size.", w: "Consequence: you are two coin flips from zero. And consider the source: any 'sure thing' broadcast to thousands of followers is, at best, noise, and at worst exit liquidity, a crowd buying so earlier entrants can sell. Maximum conviction plus maximum size is the precise signature of every blown account." },
        ],
      },
      {
        t: "Where the Stop Belongs",
        s: "Every trade needs a point at which you accept you were wrong. Where you place that point determines whether your losses are planned costs or random tragedies.",
        q: "Where does your stop loss belong?",
        hint: "The stop is not a pain threshold. It is the price at which your reason for the trade no longer exists.",
        o: [
          { v: "right", t: "At the price where my trade idea is structurally invalidated, then I size the position so that distance equals my fixed 1% risk.", w: "Correct. The stop answers a logical question, 'where is my idea dead?', and the position size answers the financial one, 'how much do I lose if it dies?'. Separated this way, every loss becomes a planned business cost. Merged, every loss is a surprise." },
          { v: "partial", t: "A fixed 20 pips on every trade. Consistency is what matters and it keeps my risk identical every time.", w: "The consistency instinct is right, but you have standardised the wrong variable. The market does not know about your 20 pips; volatility and structure differ across every pair and session. Your stop will sit inside random noise on some trades and absurdly far on others. Standardise the £ risk, let structure set the distance." },
          { v: "wrong", t: "No hard stop. I watch my trades closely and will exit manually if it turns against me.", w: "Danger: 'watching closely' works until the moment it matters, then it becomes hoping closely. Under real loss, humans renegotiate: one more candle, wait for the bounce. A stop is a decision made by your calm self and enforced against your stressed self. Remove it and the stressed self runs the account." },
          { v: "fatal", t: "Place a stop, but move it further away whenever price gets close. No point being knocked out right before the reversal.", w: "Consequence: this single habit, stop-widening, converts small planned losses into account-defining ones, and it is arguably the most common way disciplined-looking traders die. Each widening feels tiny and reasonable. The sum of them is a position with no exit, which is a position that owns you." },
        ],
      },
      {
        t: "Three Losses Before Lunch",
        s: "You lost three trades in a row this morning. All within your rules, all small. The London session is still open, the charts are still moving, and something in your chest wants the morning back.",
        q: "What is your route?",
        hint: "Identify which variable is now compromised. It is not the strategy and it is not the market.",
        o: [
          { v: "right", t: "Stop for the day. Three in-rule losses are variance; the urge to win them back means my judgement needs a reset.", w: "Correct. The strategy did not break; your neutrality did. 'Win it back' is the market renting space in your head, and decisions made from that state are not trading, they are gambling with a trading interface. Walking away flat-minded is one of the highest-paid skills in this profession." },
          { v: "partial", t: "Cut my position size in half and keep trading. Reduced risk, but I stay in the game.", w: "Harm reduction, not a fix. The compromised variable is your judgement, and a tilted mind makes poor decisions at half size too, just more slowly. You have answered a psychological problem with a mathematical adjustment. The desk answer is simpler: the decision-maker is offline, so no decisions get made." },
          { v: "wrong", t: "Double my size on the next valid setup because my strategy wins more than it loses, making a winner statistically more likely after three losses.", w: "Danger: this is revenge trading wearing a statistics costume. Each trade is independent; the market owes you nothing for your morning. Doubling after losses means your size is now set by your emotional deficit rather than your plan, and the market is ruthlessly efficient at finding traders priced by emotion." },
          { v: "fatal", t: "Remove the stops and average down on everything until the positions come back. They always come back eventually.", w: "Consequence: 'they always come back' is true right up until the one trending day when they do not, and that day liquidates everything, including the profits of every patient month before it. No stops plus averaging down is not a strategy. It is a countdown." },
        ],
      },
      {
        t: "Ten Minutes to NFP",
        s: "US Non-Farm Payrolls releases in ten minutes. Your textbook EURUSD setup has just completed, every criterion met. The setup does not know the news is coming. You do.",
        q: "What is your route?",
        hint: "Can you measure your risk in the sixty seconds after the release? If risk cannot be measured, can it be governed?",
        o: [
          { v: "right", t: "Stand down. Spreads widen, liquidity vanishes and stops slip; reassess only after the market has absorbed the release.", w: "Correct. Around major releases your stop is a suggestion, not a contract: price can gap straight through it and fill you far beyond. Governance requires measurable risk, and for those minutes risk is unmeasurable. The setup may even improve after the print. Patience costs nothing here; impatience can cost the week." },
          { v: "partial", t: "Take the trade at half size. The setup is valid and the reduced exposure respects the event risk.", w: "Half size halves a number you cannot calculate. Slippage during NFP can be ten times normal, so 'half' of an unmeasurable risk is still unmeasurable. The instinct to scale risk to uncertainty is institutional; applying it to a moment when risk has no upper bound is not." },
          { v: "wrong", t: "Take it at full size. News is short-term noise and my setup is based on structure, which matters more.", w: "Danger: structure governs where price wants to go; a payroll surprise decides whether your stop even functions on the way. You are not wrong that structure matters more over days. You are wrong about the next four minutes, and the next four minutes is where your stop lives." },
          { v: "fatal", t: "Take maximum size deliberately, to ride the NFP spike. Biggest move of the month, biggest opportunity of the month.", w: "Consequence: the release whipsaws both directions within seconds; both the buyers and the sellers of the first move can be stopped out before the real move begins. Add tenfold slippage and maximum size, and this is, on the actual evidence of broker liquidation data, where retail margin calls cluster. You are not trading the news. You are donating to it." },
        ],
      },
      {
        t: "The Mathematics of Getting Paid",
        s: "Two setups present today. Setup A: risk 1 to make 2.5 at a structural target, historical win rate around 45%. Setup B: win rate around 80%, but it risks 3 to make 1.",
        q: "Which do you take, and why?",
        hint: "Run both through one sentence: (win% × reward) minus (loss% × risk). Feelings cannot do this arithmetic.",
        o: [
          { v: "right", t: "Setup A. Its expectancy is +0.575R per trade; high win rates can hide weak expectancy, so probability alone is misleading.", w: "Correct. A: (0.45 × 2.5) − (0.55 × 1) = +0.575R per trade. B: (0.8 × 1) − (0.2 × 3) = +0.2R, and that is before costs and before one bad streak. Professionals happily feel wrong 55% of the time to be paid correctly. Amateurs pay heavily to feel right." },
          { v: "partial", t: "Setup B. An 80% win rate proves a stronger edge, while frequent small wins should grow the account and reinforce confidence more consistently.", w: "It is positive expectancy, narrowly, so this is not a disaster. But you chose comfort over mathematics: one loss erases three wins, costs eat a thin 0.2R edge quickly, and the psychological crash when the 20% arrives in a cluster, and it will, breaks the very confidence you were buying. The win rate was the headline. Expectancy was the contract." },
          { v: "wrong", t: "Whichever instrument has moved most today. Big movement means big opportunity, and opportunity beats theory.", w: "Danger: movement without a defined edge is just risk in motion. Chasing the day's biggest mover means entering late, against the position of whoever caused the move, with no structural invalidation point. Volatility is the cost of opportunity, not the opportunity itself." },
          { v: "fatal", t: "Both, plus a couple of correlated pairs for good measure. More positions means more chances to win.", w: "Consequence: EURUSD, GBPUSD and their cousins move substantially on the same variable, the dollar. Four 'diversified' positions can be one large bet wearing four names, and a single dollar move hits them simultaneously, multiplying your intended risk fourfold without a single rule technically broken. Correlation is how careful traders blow up politely." },
        ],
      },
    ],
  },
  {
    tag: "Level III · Intermediate",
    name: "Reading Structure",
    sub: "Stop seeing candles. Start seeing decisions made by people with more capital than you.",
    intro:
      "Now we read the market the way the desk reads it. Structure, liquidity, timeframes, volatility regimes, and the relationships between instruments. From here, the wrong answers start looking intelligent. Stay sharp.",
    bridge:
      "You can read the battlefield. Next level: the institutional lens, where volume, macro and drawdown protocols govern everything.",
    scenarios: [
      {
        t: "The Drop Inside the Trend",
        s: "GBPUSD daily chart: higher highs and higher lows for three consecutive weeks, a clean uptrend. This morning the 1-hour chart shows a sharp, fast drop. Your social feed is calling a crash.",
        q: "How do you frame what you are seeing?",
        hint: "Whose timeframe are you trading? The answer decides which chart is signal and which is noise.",
        o: [
          { v: "right", t: "Treat the 1H fall as a pullback within the daily uptrend. Wait for structure to confirm; no action is the current position.", w: "Correct. Higher timeframes are where the larger capital makes decisions, and three weeks of daily structure outweighs three hours of panic. Pullbacks are how uptrends breathe, and how institutions build positions at better prices. Waiting for confirmation at a level is not hesitation. It is the framework refusing to act on noise." },
          { v: "partial", t: "Short the 1H breakdown. The momentum is clearly down right now and trading is about now.", w: "Tradeable for a specialist, but understand what you are doing: fighting the dominant flow for a counter-trend scalp. That demands precise entries, fast exits and the humility to be flat in minutes, a skill set most intermediates believe they have and do not. Right tactic, wrong stage of development, and the timeframe conflict was the warning." },
          { v: "wrong", t: "Buy immediately. The trend is up, the drop is a discount, and discounts do not wait.", w: "Danger: trend-following without location. A pullback can travel a long way and still leave the daily trend intact, which means 'buy any dip instantly' catches falling knives mid-flight with no structural level behind you and no logical stop. The trend tells you the direction to prefer. It does not tell you the price to act at." },
          { v: "fatal", t: "Short with full size and no stop. Look at the speed of that drop, it is obviously the start of a crash.", w: "Consequence: speed is not direction; sharp counter-moves inside uptrends are routine and frequently engineered. When the daily trend resumes, and statistically it usually does, you are holding maximum size against three weeks of structure with no exit defined. This is the trade that does not just lose. It compounds against you while you negotiate with it." },
        ],
      },
      {
        t: "The Spike Below Support",
        s: "Price spikes hard below an obvious support level, the one every textbook and every retail trader can see, then snaps back above it within minutes on heavy volume.",
        q: "What did you most likely just witness?",
        hint: "Ask the institutional question: whose orders were resting just below that obvious level, and who needed them?",
        o: [
          { v: "right", t: "A liquidity sweep: stops below support supplied sell orders, institutional buyers absorbed them, and the fast high-volume reclaim signals demand.", w: "Correct. Large positions need large opposing liquidity, and the densest pool of it sits just beyond obvious levels, in the form of stops. The sweep-and-reclaim is one of the most repeatable institutional footprints on any chart. Once you see stops as fuel rather than protection-gone-wrong, the level stops being a line and becomes a mechanism." },
          { v: "partial", t: "A failed breakdown. Support broke but sellers could not hold it, so the level remains valid.", w: "The shape is right and 'failed breakdown' will keep you out of the worst trade here. But the description is missing its engine: why do these failures cluster at obvious levels with volume signatures? Without the liquidity mechanism you can name the pattern after it happens but never anticipate it before. The why is what compounds." },
          { v: "wrong", t: "Support has broken. A break is a break; the market has turned bearish and I should look for shorts.", w: "Danger: this is the exact read the sweep is designed to produce. Shorting the 'break' places you in the crowd whose stops and breakout entries just financed an institutional fill, and the reclaim that follows runs directly over your position. A close beyond a level on sustained volume is a break. A wick through it that snaps back is a harvest." },
          { v: "fatal", t: "A data glitch from my broker's feed. Real levels do not get pierced and recovered in minutes; ignore it and trust the original analysis.", w: "Consequence: you have just classified the single most informative event on the chart as an error, which means your framework can no longer learn from the market's clearest institutional tell. Traders who explain away disconfirming evidence do not stay wrong once. They industrialise being wrong. The market was speaking. You hung up." },
        ],
      },
      {
        t: "The Order of Operations",
        s: "Two traders use identical indicators, identical pairs, identical hours. One is consistently profitable. The difference, almost always, is the sequence in which they make decisions.",
        q: "What is the correct multi-timeframe workflow?",
        hint: "Decide in the order of capital: the biggest money sets the direction, the smallest money only sets the entry.",
        o: [
          { v: "right", t: "Work top down: weekly and daily bias, 4H decision area, then 1H or 15m trigger. Disagreement means no action.", w: "Correct, and note the last clause, it is the entire point. The hierarchy mirrors capital: the timeframes that move trillions outrank the ones that move your entry by three pips. Requiring agreement across layers is what converts a chart-reading habit into a governance system, because disagreement has a defined output: nothing." },
          { v: "partial", t: "Daily for bias, then straight to the 5-minute chart for entries. Bias plus trigger, the rest is clutter in between.", w: "The skeleton is right, the skipped middle is where it breaks. Without the 4H layer you have no definition of where the daily bias is actually actionable, so you will end up taking 5-minute triggers in dead mid-range territory the 4H would have dismissed instantly. Bias tells you which way. The middle timeframe tells you where. You kept which and deleted where." },
          { v: "wrong", t: "Bottom up. Find a strong 5-minute signal first, then check the higher timeframes for confirmation before entering.", w: "Danger: this sequence feels diligent and is structurally corrupt. Once a juicy 5-minute signal exists, you are no longer checking the higher timeframes, you are searching them for permission, and a motivated search always finds something. Confirmation bias is not a character flaw; it is the guaranteed output of analysing in this order." },
          { v: "fatal", t: "One timeframe is plenty if the indicator is good enough. Multi-timeframe analysis is complexity for the sake of it.", w: "Consequence: a single timeframe with no higher context will generate technically perfect signals directly against the dominant flow, indefinitely, and you will have no mechanism to know which ones those are. This trader does not blow up on one trade. They grind down over hundreds, blaming the indicator, replacing it, and repeating, the treadmill in its purest form." },
        ],
      },
      {
        t: "The Regime Has Changed",
        s: "Average true range on your main pair has doubled in two weeks. The stop distances that served you all quarter are now being clipped by what looks like random noise. Your strategy 'stopped working'.",
        q: "What is your route?",
        hint: "Two dials exist: stop distance and position size. The regime moved one. Which one restores your original £ risk?",
        o: [
          { v: "right", t: "Widen the stop to genuine structure and reduce size proportionally, keeping the same fixed £ risk in the new volatility regime.", w: "Correct. Volatility regimes change; your risk per trade must not. Doubling the stop distance while halving the size keeps every £ figure identical while letting the trade breathe at the market's new amplitude. This is what 'the strategy stopped working' usually means: the strategy was fine, the calibration was stale." },
          { v: "partial", t: "Widen the stops to fit the new volatility. The size can stay; the strategy itself has not changed.", w: "You fixed the visible problem and silently doubled the invisible one. Same size across double the stop distance equals double the £ risk on every single trade, a change you never decided to make. This is the most common calibration error in trading precisely because nothing looks different on the chart. Audit the £ number, not the picture." },
          { v: "wrong", t: "Keep the tight stops and simply take more trades. More attempts will compensate for the extra stop-outs.", w: "Danger: your stops are now inside the market's random noise, which means they trigger regardless of whether your ideas are right. Taking more trades in that condition is buying more tickets to a lottery you have mispriced, death by a thousand stop-outs, plus the costs of every one of them." },
          { v: "fatal", t: "Volatility is opportunity, so double the size. Bigger moves deserve bigger positions and this is the moment to press.", w: "Consequence: double size into double volatility is quadruple risk, decided in the regime where gaps, slippage and margin calls concentrate. High-volatility regimes are precisely when institutions cut exposure and when retail, smelling action, raises it. One session of this can return a month of disciplined gains to the market with interest." },
        ],
      },
      {
        t: "Gold Says Yes, the Dollar Says No",
        s: "Your gold long setup is textbook: structure, level, trigger, all present. Final check: DXY, the dollar index, is breaking out upward with real momentum. Gold is priced in dollars.",
        q: "What is your route?",
        hint: "Your setup is one instrument's opinion. What is the rest of the board saying about the same variable?",
        o: [
          { v: "right", t: "Pause the long. DXY strength directly challenges the gold thesis; wait for that breakout to fail or stand aside.", w: "Correct. Gold sustaining a rally into genuine dollar strength is rare; the inverse relationship is one of the most persistent in macro markets. Cross-instrument confirmation is exactly how the desk filters: every position is a claim about a variable, and the other instruments pricing that same variable get a vote. Today the board voted against you. Listen." },
          { v: "partial", t: "Take the gold long at half size. The setup earned an entry, the DXY conflict earns a discount.", w: "Better than ignorance, but examine the logic: you identified the strongest cross-asset signal on the board, then acted against it anyway, just politely. Sizing down is for ambiguity. This is not ambiguous, it is contradicted. The framework's answer to direct disconfirming evidence is not a smaller yes. It is not yet." },
          { v: "wrong", t: "Ignore DXY. I trade gold, the gold chart contains everything I need, and cross-checking other instruments is analysis paralysis.", w: "Danger: instrument tunnel vision. Gold's price is a fraction with dollars in the denominator; pretending the denominator is irrelevant means half your trade is invisible to you. The trader who only reads one chart is always the last to know why it suddenly stopped behaving." },
          { v: "fatal", t: "Long gold and long dollar pairs simultaneously, full size each. If they are inversely linked, this is a natural hedge, and diversification is professional.", w: "Consequence: you have built inverted bets on the same variable and called it diversification. If the relationship holds, the positions strangle each other while you pay spread, swap and slippage on both, guaranteed bleed. If it temporarily breaks, both can lose together. This is not a hedge. It is a misunderstanding, leveraged." },
        ],
      },
    ],
  },
  {
    tag: "Level IV · Slightly Advanced",
    name: "The Institutional Lens",
    sub: "Volume, macro windows, drawdown protocol, and the discipline to obey your own circuit breakers.",
    intro:
      "From here the questions stop being about charts and start being about you. Volume tells you who is acting. Macro tells you when not to. And the drawdown protocol decides whether you are still here next year. Proceed.",
    bridge:
      "One level remains: the War Room itself, where every input you have trained converges into single decisions.",
    scenarios: [
      {
        t: "Effort Versus Result",
        s: "Price climbs toward a 4-hour supply zone, but volume declines on every leg of the rise. At the zone, a single high-volume rejection candle prints, sharp and decisive.",
        q: "What is the decision?",
        hint: "Read it as physics: rising price is effort. What does fading volume say about the force behind the effort?",
        o: [
          { v: "right", t: "Fading rally volume plus high-volume rejection at supply supports evaluating a short, with structural invalidation and fixed risk.", w: "Correct. Declining volume into resistance means the advance is running out of participants, and the high-volume rejection shows committed sellers meeting it exactly where they should. Note the governance in your own phrasing: conditions justify evaluating, not 'this is certain'. The framework grades evidence; it never grants certainty." },
          { v: "partial", t: "Promising, but wait for three more confirming candles before acting. Confirmation is what separates professionals from gamblers.", w: "Caution is a virtue with a price tag, and here the price is the trade. By full confirmation the move is underway, your entry is worse, your stop is twice as far, and the asymmetry that made this worth doing is gone. Professionals do not wait for certainty. They act on defined evidence with defined risk, which you already had." },
          { v: "wrong", t: "Buy the breakout as price touches the zone. Momentum carried it all the way here; momentum will carry it through.", w: "Danger: you are buying the precise location where the volume evidence says institutions are distributing, selling their inventory to late-arriving momentum buyers. The fading volume was the warning that the move was exhausting, and the breakout-buyer crowd is the liquidity the rejection candle was made of. Location plus volume outranks momentum, every time." },
          { v: "fatal", t: "Sell with ten times normal size. Structure, volume and location all align; signals this clean appear a few times a year and deserve to be pressed.", w: "Consequence: no signal, however clean, justifies abandoning sizing, because the signal contains information and the size contains your survival. Ten-times size means a routine 45% miss rate event now removes months of equity in one trade. Size is governance, not conviction. The moment conviction sets size, the framework is already dead; the account just has not noticed yet." },
        ],
      },
      {
        t: "The Macro Window",
        s: "Your swing setup needs three to four days to mature. The calendar: CPI prints tomorrow, FOMC the day after. Two repricing events sit directly inside your trade's lifespan.",
        q: "What is your route?",
        hint: "Your edge is structural. What kind of event can overrule structure entirely, and is one scheduled?",
        o: [
          { v: "right", t: "Stand down. CPI and FOMC can invalidate the setup's logic; preserve capital and reassess after both events have cleared.", w: "Correct, and this is decision governance in its purest form: the analysis was good and the answer is still no. Your edge is structural; scheduled macro repricing overrules structure without consulting it. Often the appropriate outcome is no action, and that distinction is precisely what preserves capital. The setup, if real, will reform on the other side." },
          { v: "partial", t: "Enter at half size with a wide stop that allows for event volatility. Risk respected, opportunity retained.", w: "You have quantified the unquantifiable. Event gaps do not respect stops, wide or otherwise; price can open beyond them and fill you wherever liquidity resumes. Half size against an unbounded risk is not half risk, it is an unknown number with a smaller font. The professional adjustment to unmeasurable risk is zero, not half." },
          { v: "wrong", t: "Enter at full size. My analysis already accounts for CPI expectations, the market has priced it in, and structure prevails over noise.", w: "Danger: the consensus is priced in; the surprise component is not, and the surprise component is the only part that moves markets. Nobody prices in the deviation, by definition. 'My analysis accounts for the event' is the sentence traders say before learning what a 60-pip gap through a stop feels like." },
          { v: "fatal", t: "Enter maximum size deliberately timed for the CPI print. Volatility is opportunity and this is the biggest volatility of the month.", w: "Consequence: this is not a trade, it is a coin flip with slippage, taken at maximum size into the exact minutes when spreads explode and stops are decorative. A single adverse print can multiply your intended loss several times before your platform even responds. The market reserves its fastest punishments for size deployed into scheduled chaos." },
        ],
      },
      {
        t: "The Winner That Keeps Winning",
        s: "You are +2R, and price has just touched the structural target you defined before entry. It is still moving in your favour, fast. Every instinct says this one is different.",
        q: "What is the route?",
        hint: "At what moment was your highest-quality thinking done: now, mid-profit and flooded, or before entry, when you were neutral?",
        o: [
          { v: "right", t: "Execute the written exit plan: take the predefined target or follow existing partial-and-trail rules. In-trade emotion gets no vote.", w: "Correct. The plan was authored by the most neutral version of you that will ever look at this trade; the person watching profits tick is chemically compromised in the happy direction, which is no less dangerous than fear. Systems beat luck, and they also beat euphoria. Banking the planned 2R, repeated for years, is the entire business." },
          { v: "partial", t: "Move the stop to breakeven and hold the full position for the larger move. Risk is now zero and the upside is open.", w: "Reasonable mechanics, wrong moment to invent them. If trail-beyond-target was in your written plan, this is simply execution. Decided now, mid-profit, it is improvisation, and 'risk-free' is not quite true either: you are risking the entire open 2R gain, which is real money by any honest accounting. The test is one question: was this written down before entry?" },
          { v: "wrong", t: "Remove the target and let it run on feel. Rigid targets cap winners, and the big trades are what make the year.", w: "Danger: 'let it run on feel' means greed is now your exit strategy, and greed has no exit strategy. Winners managed by feel routinely round-trip to breakeven or worse, because there is never a moment that feels like the top until it is well past. The big trades do make the year, when capturing them was in the plan, not when the plan was deleted mid-trade." },
          { v: "fatal", t: "Add maximum size right here at the target. The trade has proven itself; pressing winners is what professionals do.", w: "Consequence: you are placing your largest exposure at your worst price, the precise location your own analysis nominated as where the move exhausts. A routine pullback from your target now erases the entire gain and drags the position negative at maximum size. Professionals press winners early, at structure, by plan. Pressing at the target is buying the top of your own trade." },
        ],
      },
      {
        t: "Eight Percent Down",
        s: "Your written plan caps monthly drawdown at 10%. It is the 19th of the month and you are down 8%. The plan was written by you, in a calm month, for exactly this moment.",
        q: "What is the route?",
        hint: "What is a circuit breaker for: stopping at the line, or making sure you never reach it at speed?",
        o: [
          { v: "right", t: "Halve risk immediately and stop for the month if drawdown reaches 10%. A circuit breaker should prevent failure, not merely record it.", w: "Correct. At 8% with full risk, two routine losses end your month at the line; halving risk means the breaker engages gently rather than being struck at speed. This is the institutional pattern: risk reductions trigger before the hard limit, because the limit is the failure state, not the target. You are managing toward survival, which is the only edge that compounds." },
          { v: "partial", t: "Keep trading at normal size until exactly 10%, then stop as the plan says. The rules are the rules and 8% is not 10%.", w: "Technically inside the rules, and that matters, you have not broken anything. But you are driving at full speed toward a wall you can see, planning to brake at the wall. The drawdown cap defines where trading must stop, not how to behave on approach. Rule-following is the floor of governance. Anticipation is the actual skill." },
          { v: "wrong", t: "Increase risk modestly to recover before month-end. Ending the month down 8% looks like failure; a focused push can fix it.", w: "Danger: drawdown arithmetic is merciless, an 8% hole needs 8.7% just to reach flat, and raising risk to chase it deepens the hole faster than it fills. Worse, your motive has changed: trades are now selected to repair the month, not because the market offered them. The calendar is not a trading signal. It never was." },
          { v: "fatal", t: "Suspend the cap for the rest of the month. It was written for normal conditions, and this month has clearly been abnormal.", w: "Consequence: this is how 8% becomes 40%. The cap was written by the calm version of you precisely because the desperate version, the one proposing this, was predicted and could not be trusted. Every month feels abnormal from inside a drawdown; that feeling is the condition the rule exists for. Accounts rarely survive the month the rules died, and the trader rarely sees it happening." },
        ],
      },
      {
        t: "The Unease You Cannot Name",
        s: "A trade meets every written criterion: structure, volume, timeframe alignment, calendar clear. But something about the macro flow bothers you, and you cannot articulate what. The framework says yes. Something older says wait.",
        q: "What does decision governance do with an instinct it cannot verify?",
        hint: "The signal is unverified, not worthless. What does a good system do with low-confidence information: obey it, delete it, or weight it?",
        o: [
          { v: "right", t: "Reduce size or pass, record the discomfort, then audit it over time. Unverified pattern recognition is weighted evidence, not a command.", w: "Correct, and this is the mature reading of governance: a framework that can register low-confidence information without being ruled by it. Experienced pattern recognition sometimes fires before language catches up. By logging every instance, you let the journal deliver the verdict over twenty occurrences: if the unease predicts nothing, you will retire it with evidence; if it predicts trouble, you will formalise it into a rule you can name and add to the framework itself." },
          { v: "partial", t: "Trust the discomfort completely and pass, because years of pattern recognition deserve more weight than a checklist.", w: "The instinct to respect experience is sound, but you have inverted the hierarchy: an unverified feeling should never outrank a fully verified, written framework on its own say-so. Treated this way, 'gut feeling' becomes an unfalsifiable veto that can kill any trade, on any day, for any reason, and you will never learn whether it was right, because you never logged it and never tested it. Respect requires measurement, not surrender." },
          { v: "wrong", t: "Ignore the unease entirely and take the trade at full plan size. Feelings are not evidence and the checklist is what the checklist is for.", w: "Danger: this is half right and dangerously incomplete. The checklist is genuinely the primary evidence, but 'not proof' and 'zero information' are not the same thing; experienced pattern recognition often flags real structural cues before they can be consciously named. Discarding it wholesale means you learn nothing from it, in either direction, and you will repeat this exact dismissal on the one occasion it was trying to save you." },
          { v: "fatal", t: "Increase size specifically to prove to yourself that the feeling is irrelevant and that fear has no place in a governed process.", w: "Consequence: you have turned risk management into a personal dare. Sizing a trade up in order to defeat your own psychology is not governance, it is combat with yourself conducted with real capital, and the market does not care which side of that fight wins. Whatever the unease was, you have now made its cost catastrophic instead of simply unmeasured." },
        ],
      },
    ],
  },
  {
    tag: "Level V · The War Room",
    name: "The War Room",
    sub: "Every input you have trained now arrives at once. This is where it is graded together.",
    intro:
      "Welcome to the War Room. Nothing new is taught here. Sizing, stops, structure, volume, macro, drawdown, and the discipline to sit with an unresolved feeling, all of it converges into single decisions now, the way it actually happens on a desk. Five scenarios. No single input decides any of them alone.",
    bridge:
      "You have completed Decision Governance. What you carry forward is not a prediction method. It is a way of deciding.",
    scenarios: [
      {
        t: "The Full Board",
        s: "GBPUSD 4H shows a clean higher-low forming at a demand zone, structure favours longs. The reaction candle off that zone printed on volume well above average, an institutional footprint. DXY is flat, not opposing the move. But the calendar shows UK GDP printing in ninety minutes. The setup meets every criterion except timing.",
        q: "What is your route?",
        hint: "You have three confirmations and one override. Which one outranks the other three combined?",
        o: [
          { v: "right", t: "Wait. If the zone still holds once GDP has cleared, take the trade then; a good setup with unmeasurable near-term risk is not yet a trade.", w: "Correct. Structure, volume and DXY all voted yes, and none of them can vote on the next ninety minutes of a data print. Scheduled macro risk overrules confirmed structure without consulting it, the same rule from the Macro Window, now applied to a setup that actually deserves to be taken, later." },
          { v: "partial", t: "Enter now at half size to capture part of the move before the release, tightening the stop to manage the event.", w: "The half-size instinct belongs to ambiguous evidence, not to unmeasurable risk. A tight stop into a data print does not reduce your risk, it just guarantees you get stopped out by the pre-print noise before finding out if you were right. You have applied a Level II tool to a Level IV problem." },
          { v: "wrong", t: "Enter now at full size. Structure and volume both confirm, and the higher-timeframe picture is what actually matters.", w: "Danger: structure and volume tell you where price wants to go over days, not what happens to your stop in the next ninety minutes. You are ignoring the one input in this scenario that is capable of overriding all the others, the exact mistake the Macro Window was built to inoculate you against." },
          { v: "fatal", t: "Enter at double size specifically to front-run the GDP print. Three confirmations plus a catalyst is the best setup of the month.", w: "Consequence: you have taken a fully governed, patient setup and converted it into the CPI and FOMC scenario at maximum size. The confirmations were real. The size deployed into the release is what turns a good idea into a blown week." },
        ],
      },
      {
        t: "Three Green Weeks",
        s: "You are up three consecutive winning weeks, +18% cumulative, comfortably inside your drawdown cap. Today's setup is average, it meets your minimum written criteria and nothing more. You feel, unmistakably, in the zone.",
        q: "What is your route?",
        hint: "The setup has not changed. What has?",
        o: [
          { v: "right", t: "Grade the setup on its own written merits and size it exactly as the plan specifies. Average evidence earns average size, regardless of the streak.", w: "Correct. A three-week streak is a fact about your recent P&L, not new information about today's evidence. The hot hand feels like proof of a sharper edge; it is not measured that way in the plan, and the plan is what has been surviving. Confidence is not a risk input." },
          { v: "partial", t: "Increase size moderately. Three green weeks is live proof the process is working right now, and that deserves to be pressed.", w: "The streak is real, but it is not evidence about this specific, average setup. You are sizing based on how you feel about the last three weeks rather than on what today's trade actually shows you. That gap between feeling and evidence is exactly where overconfidence enters a governed account." },
          { v: "wrong", t: "Skip the trade entirely. Three green weeks is not something to risk on an average setup, better to protect the gain.", w: "Danger: this is also ungoverned, just wearing a cautious face. An average setup that meets your written criteria is a planned trade regardless of your recent P&L; refusing it because you are 'up enough' lets attachment to the number, not the framework, make the decision." },
          { v: "fatal", t: "Go in far oversized. Three weeks like this do not come along often, and this feels like the one that changes everything.", w: "Consequence: 'this is the one' is the exact sentence that precedes almost every account-ending trade in this profession. A streak does not change the mathematics of a single average setup; it only changes how loudly your instincts argue that it does." },
        ],
      },
      {
        t: "The Correlated Storm",
        s: "You are already short USDJPY from a valid setup, currently +1.2R unrealised. A new signal appears on EURUSD, long, textbook on its own criteria. Structurally, both trades are the same underlying bet: dollar weakness.",
        q: "What is your route?",
        hint: "Count your actual exposure to the variable, not the number of tickets on your screen.",
        o: [
          { v: "right", t: "Treat EURUSD as additional exposure to the same dollar variable. Only take it, if at all, within the risk budget already committed to USDJPY, not as a fresh 1%.", w: "Correct. Two pairs is not two independent bets when they price the same underlying variable, the exact lesson from Gold Says Yes, the Dollar Says No, now applied to your own live book instead of a chart. Governance measures exposure to the variable, not the number of tickets." },
          { v: "partial", t: "Take EURUSD at full normal size since it is a different pair with its own valid criteria.", w: "Technically a different instrument, structurally the same trade. This recreates the 'diversification' that is actually concentration wearing two names, now with real capital already on the table rather than a hypothetical." },
          { v: "wrong", t: "Close the profitable USDJPY position early to free up risk budget for the new EURUSD idea.", w: "Danger: exiting a winning position for a reason that has nothing to do with your written exit plan is decision-by-impulse, chasing the newer, shinier idea. A plan you abandon under a good mood is not different from one abandoned under a bad one." },
          { v: "fatal", t: "Add EURUSD at double size. Two independent dollar-weakness signals confirming each other is high conviction and deserves it.", w: "Consequence: you have counted the same underlying bet twice and called it confirmation. This is correlation blindness taken to maximum size, the exact mechanism, at higher stakes, that turns one adverse dollar move into a loss on both positions simultaneously." },
        ],
      },
      {
        t: "The Sam Test",
        s: "A trader you genuinely respect, with a long, real, verifiable track record, posts that risk management is 'for people without real edge' and reveals he sizes 10 to 20 percent per idea when conviction is high. Your own results this year prove your 1% discipline works. His results are also real.",
        q: "What is your route?",
        hint: "His edge is verified. Is his risk tolerance, capital base, and psychology also yours?",
        o: [
          { v: "right", t: "Keep your own governed process. His track record does not transfer his capital base, drawdown tolerance, or psychology onto your account.", w: "Correct, and this closes the loop from the Instagram Millionaire, now dressed in a real, legitimate track record instead of a scam. Borrowed conviction, however genuine its source, is not your evidence. Systems beat luck, including someone else's system attached to someone else's luck." },
          { v: "partial", t: "Test his approach on a small separate account, to see whether it fits before changing anything on the main one.", w: "Better than blind adoption, but examine what is actually being tested: maximum-conviction sizing on any account tests whether you can survive ruin, not whether the method works. A more honest test would be studying his full track record for its drawdowns, which conviction posts never show." },
          { v: "wrong", t: "Gradually raise your own per-trade risk toward his numbers. His results are proof the higher sizing works.", w: "Danger: one visible winner is not the population. Survivorship bias means you are seeing the trader still posting, not the many who sized the same way and no longer are. Proof requires the denominator, not one success story." },
          { v: "fatal", t: "Abandon your plan entirely and copy his stated sizing on your next high-conviction idea.", w: "Consequence: this is the Instagram Millionaire's arithmetic wearing a legitimate name, which makes it more dangerous, not less, because the source feels credible. Someone else's edge, sized at someone else's risk tolerance, on your account, is still the fastest route to zero." },
        ],
      },
      {
        t: "The War Room Decision",
        s: "Everything arrives at once, the way it actually happens. EURUSD 4H and daily both point long. The 1H trigger is valid but printed on merely average volume. A secondary, lower-tier data release is due in forty minutes, the kind that nudges rather than reprices. You are +6% this month, comfortably inside your 10% cap. Risk:reward is 1:1.8, acceptable, not exceptional. And there is a small, familiar unease you cannot name.",
        q: "Everything you have trained for is now one decision. What is your route?",
        hint: "No single input here is disqualifying. What is the framework actually for: waiting for perfect, or weighing what is in front of you?",
        o: [
          { v: "right", t: "Take it at standard size, tightened only enough to respect the pending release, log the unease, and let the plan run.", w: "Correct. This is the entire course arriving as one decision: nothing here is catastrophic, nothing here is perfect, and a governed process was never built for perfect. It was built for exactly this, an ordinary decision under ordinary uncertainty, sized and logged like every other one. That, repeated for years, is the whole edge." },
          { v: "partial", t: "Pass. Average volume, a pending release and an unnamed unease is three reasons for caution against only a middling reward.", w: "Defensible, but count what you actually have: two aligned timeframes, a valid trigger, a manageable event, capital well inside its cap, and a positive-expectancy reward. That is a governed yes, not a coin flip. Treating every minor imperfection as a veto quietly starves a sound process of the ordinary trades it needs to compound." },
          { v: "wrong", t: "Take it at full conviction size, since the daily and 4H both agree and the smaller details are noise beneath a clear trend.", w: "Danger: you graded the evidence correctly and then ignored your own grade. Average volume and a pending release call for standard size, not maximum size. Conviction about direction is not certainty about timing, and this size was never earned by this evidence." },
          { v: "fatal", t: "Skip the analysis entirely, let the unease decide alone, and stand aside from trading altogether until you feel total certainty.", w: "Consequence: this is not discipline, it is abdication. A framework overruled by an unexamined feeling is not a framework, and total certainty never arrives, which means this route quietly ends a trading career by starving it of every decision at all, not just this one. Governance means acting on graded evidence under uncertainty, not waiting for the uncertainty to end." },
        ],
      },
    ],
  },
];
