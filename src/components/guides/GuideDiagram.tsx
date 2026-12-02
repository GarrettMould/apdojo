/**
 * Diagrams drawn to scale for lesson guides. Short-run cost curves come from a real cost function
 * (TFC = 100, AVC = 0.8(q − 5)² + 20), so MC passes exactly through the minimums of AVC and ATC.
 */
const MC =
  'M110.4,280.7 L117.8,283.0 L125.1,285.2 L132.4,287.2 L139.7,289.1 L147.0,290.7 L154.4,292.1 L161.7,293.3 L169.0,294.4 L176.3,295.2 L183.6,295.9 L190.9,296.3 L198.3,296.6 L205.6,296.7 L212.9,296.5 L220.2,296.2 L227.5,295.7 L234.9,295.0 L242.2,294.2 L249.5,293.1 L256.8,291.8 L264.1,290.3 L271.5,288.7 L278.8,286.8 L286.1,284.8 L293.4,282.6 L300.7,280.1 L308.0,277.5 L315.4,274.7 L322.7,271.7 L330.0,268.5 L337.3,265.1 L344.6,261.5 L352.0,257.8 L359.3,253.8 L366.6,249.6 L373.9,245.3 L381.2,240.7 L388.5,236.0 L395.9,231.1 L403.2,225.9 L410.5,220.6 L417.8,215.1 L425.1,209.4 L432.5,203.5 L439.8,197.4 L447.1,191.2 L454.4,184.7 L461.7,178.0 L469.1,171.2 L476.4,164.1 L483.7,156.9 L491.0,149.5 L498.3,141.8 L505.6,134.0 L513.0,126.0 L520.3,117.8 L527.6,109.4 L534.9,100.8 L542.2,92.0 L549.6,83.1';
const ATC =
  'M104.7,100.6 L112.4,114.4 L120.1,126.4 L127.8,137.0 L135.5,146.4 L143.2,154.8 L150.9,162.3 L158.6,169.1 L166.3,175.4 L174.0,181.0 L181.7,186.2 L189.4,191.0 L197.1,195.4 L204.8,199.4 L212.5,203.2 L220.2,206.6 L227.9,209.8 L235.6,212.8 L243.3,215.5 L251.0,218.0 L258.7,220.3 L266.4,222.5 L274.1,224.4 L281.9,226.2 L289.6,227.8 L297.3,229.3 L305.0,230.6 L312.7,231.8 L320.4,232.9 L328.1,233.8 L335.8,234.6 L343.5,235.3 L351.2,235.9 L358.9,236.3 L366.6,236.7 L374.3,236.9 L382.0,237.0 L389.7,237.0 L397.4,236.9 L405.1,236.8 L412.8,236.5 L420.5,236.1 L428.2,235.6 L435.9,235.0 L443.6,234.3 L451.3,233.6 L459.0,232.7 L466.7,231.8 L474.4,230.8 L482.1,229.6 L489.9,228.4 L497.6,227.1 L505.3,225.7 L513.0,224.3 L520.7,222.7 L528.4,221.1 L536.1,219.4 L543.8,217.5 L551.5,215.7 L559.2,213.7 L566.9,211.6';
const AVC =
  'M87.3,252.6 L95.4,254.7 L103.5,256.6 L111.6,258.5 L119.7,260.3 L127.8,262.0 L135.9,263.6 L144.0,265.2 L152.0,266.7 L160.1,268.1 L168.2,269.4 L176.3,270.7 L184.4,271.8 L192.5,272.9 L200.6,273.9 L208.7,274.9 L216.8,275.7 L224.8,276.5 L232.9,277.2 L241.0,277.8 L249.1,278.4 L257.2,278.8 L265.3,279.2 L273.4,279.5 L281.5,279.8 L289.6,279.9 L297.6,280.0 L305.7,280.0 L313.8,279.9 L321.9,279.7 L330.0,279.5 L338.1,279.2 L346.2,278.8 L354.3,278.3 L362.4,277.8 L370.4,277.1 L378.5,276.4 L386.6,275.6 L394.7,274.8 L402.8,273.8 L410.9,272.8 L419.0,271.7 L427.1,270.5 L435.2,269.2 L443.2,267.9 L451.3,266.5 L459.4,265.0 L467.5,263.4 L475.6,261.8 L483.7,260.0 L491.8,258.2 L499.9,256.3 L508.0,254.4 L516.0,252.3 L524.1,250.2 L532.2,248.0 L540.3,245.7 L548.4,243.4 L556.5,240.9 L564.6,238.4 L572.7,235.8';

/** AP exam style: black ink only. Curves are told apart by their labels, not color. */
const INK = '#111111';
const SERIF = "'Times New Roman', Times, serif";

/** The firm's short-run supply curve: the part of MC above minimum AVC (301.1, 280). */
const MC_SUPPLY =
  'M301.1,280 L308,277.5 L315.4,274.7 L322.7,271.7 L330,268.5 L337.3,265.1 L344.6,261.5 L352,257.8 L359.3,253.8 L366.6,249.6 L373.9,245.3 L381.2,240.7 L388.5,236 L395.9,231.1 L403.2,225.9 L410.5,220.6 L417.8,215.1 L425.1,209.4 L432.5,203.5 L439.8,197.4 L447.1,191.2 L454.4,184.7 L461.7,178 L469.1,171.2 L476.4,164.1 L483.7,156.9 L491,149.5 L498.3,141.8 L505.6,134 L513,126 L520.3,117.8 L527.6,109.4 L534.9,100.8 L542.2,92 L549.6,83.1';

/** Perfect competition firm panel: ATC (screen y) = 180 − 0.009375(x − 480)², MC through its minimum at (480, 180). */
const FIRM_ATC =
  'M400.0,120.0 L405.0,127.3 L410.0,134.1 L415.0,140.4 L420.0,146.2 L425.0,151.6 L430.0,156.6 L435.0,161.0 L440.0,165.0 L445.0,168.5 L450.0,171.6 L455.0,174.1 L460.0,176.2 L465.0,177.9 L470.0,179.1 L475.0,179.8 L480.0,180.0 L485.0,179.8 L490.0,179.1 L495.0,177.9 L500.0,176.2 L505.0,174.1 L510.0,171.6 L515.0,168.5 L520.0,165.0 L525.0,161.0 L530.0,156.6 L535.0,151.6 L540.0,146.2 L545.0,140.4 L550.0,134.1 L555.0,127.3 L560.0,120.0 L565.0,112.3 L570.0,104.1';
const FIRM_MC =
  'M405.0,210.0 L410.0,213.6 L415.0,216.4 L420.0,218.4 L425.0,219.6 L430.0,220.0 L435.0,219.6 L440.0,218.4 L445.0,216.4 L450.0,213.6 L455.0,210.0 L460.0,205.6 L465.0,200.4 L470.0,194.4 L475.0,187.6 L480.0,180.0 L485.0,171.6 L490.0,162.4 L495.0,152.4 L500.0,141.6 L505.0,130.0 L510.0,117.6 L515.0,104.4 L520.0,90.4 L525.0,75.6 L530.0,60.0';

export type GuideDiagramId =
  | 'short-run-cost-curves'
  | 'shutdown-rule'
  | 'loss-minimizing'
  | 'pc-long-run'
  | 'externality-negative-production'
  | 'externality-positive-production'
  | 'externality-positive-consumption'
  | 'externality-negative-consumption'
  | 'fx-market-surplus';

function Frame({ label, caption, viewBox, children }: { label: string; caption: string; viewBox: string; children: React.ReactNode }) {
  return (
    <figure className="flex flex-col gap-3 rounded-2xl border border-slate-200 bg-white p-4 sm:p-6">
      <svg viewBox={viewBox} className="h-auto w-full" role="img" aria-label={label}>
        <g fontFamily={SERIF} fontSize="16" fill={INK}>
          {children}
        </g>
      </svg>
      <figcaption className="text-sm text-slate-500">{caption}</figcaption>
    </figure>
  );
}

/** Price and quantity axes from (x0, 330). */
function Axes({ x0 = 70, x1 = 600, top = 30, y0 = 330, yLabel = 'Price, Cost', xLabel = 'Quantity' }) {
  return (
    <>
      <line x1={x0} y1={top} x2={x0} y2={y0} stroke={INK} strokeWidth="1.6" />
      <line x1={x0} y1={y0} x2={x1} y2={y0} stroke={INK} strokeWidth="1.6" />
      <text x={x0 - 8} y={top + 10} textAnchor="end" fontSize="14">
        {yLabel}
      </text>
      <text x={x1} y={y0 + 22} textAnchor="end" fontSize="14">
        {xLabel}
      </text>
      <text x={x0 - 10} y={y0 + 16} textAnchor="end" fontSize="14">
        0
      </text>
    </>
  );
}

const curve = (d: string, width = 2) => <path d={d} fill="none" stroke={INK} strokeWidth={width} strokeLinecap="round" />;
const dashed = (x1: number, y1: number, x2: number, y2: number) => (
  <line x1={x1} y1={y1} x2={x2} y2={y2} stroke={INK} strokeWidth="1" strokeDasharray="4 4" />
);

/** Diagonal hatching for a shaded area, as the AP exam prints it. */
function Hatch({ id }: { id: string }) {
  return (
    <defs>
      <pattern id={id} width="7" height="7" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
        <line x1="0" y1="0" x2="0" y2="7" stroke={INK} strokeWidth="1.1" />
      </pattern>
    </defs>
  );
}

function ShortRunCostCurves() {
  return (
    <Frame
      viewBox="0 0 640 380"
      label="Short-run cost curves. The U-shaped ATC and AVC curves both have their minimums where the rising marginal cost curve crosses them. The gap between ATC and AVC, which is average fixed cost, is wide at low output and narrow at high output."
      caption="MC cuts through AVC at its minimum (Q₁) and ATC at its minimum (Q₂). Left of each crossing MC is below the average and pulls it down; right of it, MC is above and pulls it up. The dashed gap between ATC and AVC is average fixed cost, which shrinks as quantity rises."
    >
      <Axes yLabel="Cost" />
      {/* AFC: the vertical gap between ATC and AVC */}
      <line x1="185.6" y1="188.7" x2="185.6" y2="272" stroke={INK} strokeWidth="1.2" strokeDasharray="5 4" />
      <line x1="503.3" y1="226.1" x2="503.3" y2="255.5" stroke={INK} strokeWidth="1.2" strokeDasharray="5 4" />
      <text x="192" y="236" fontSize="14" fontStyle="italic">AFC</text>
      <text x="497" y="246" fontSize="14" fontStyle="italic" textAnchor="end">AFC</text>
      {curve(AVC)}
      {curve(ATC)}
      {curve(MC)}
      {/* Where MC crosses each average at its minimum */}
      <line x1="301.1" y1="280" x2="301.1" y2="330" stroke={INK} strokeWidth="1" strokeDasharray="3 4" />
      <line x1="387" y1="237" x2="387" y2="330" stroke={INK} strokeWidth="1" strokeDasharray="3 4" />
      <circle cx="301.1" cy="280" r="3.5" fill={INK} />
      <circle cx="387" cy="237" r="3.5" fill={INK} />
      <text x="301.1" y="348" fontSize="14" textAnchor="middle">Q₁</text>
      <text x="387" y="348" fontSize="14" textAnchor="middle">Q₂</text>
      <text x="556" y="80">MC</text>
      <text x="574" y="214">ATC</text>
      <text x="580" y="240">AVC</text>
    </Frame>
  );
}

/** Three prices against the cost curves: profit, loss but keep producing, shut down. */
function ShutdownRule() {
  const prices = [
    { y: 190, q: 448.4, name: 'P₃', note: 'Profit' },
    { y: 258, q: 351.6, name: 'P₂', note: 'Loss, keep producing' },
    { y: 292, q: 255.7, name: 'P₁', note: 'Shut down' },
  ];
  return (
    <Frame
      viewBox="0 0 760 380"
      label="Cost curves with three prices. P3 is above the minimum of ATC, so the firm earns a profit. P2 is between the minimums of AVC and ATC, so the firm loses money but keeps producing. P1 is below the minimum of AVC, so the firm shuts down. The bold part of MC above minimum AVC is the firm's short-run supply curve."
      caption="Each price is the firm’s MR line. Above minimum ATC (P₃) the firm profits. Between minimum AVC and minimum ATC (P₂) it loses money but keeps producing. Below minimum AVC (P₁) it shuts down. The bold part of MC, above minimum AVC, is the firm’s short-run supply curve."
    >
      <Axes x1={600} />
      {prices.map((p) => (
        <g key={p.name}>
          {dashed(70, p.y, 590, p.y)}
          <text x="62" y={p.y + 5} textAnchor="end" fontSize="15">
            {p.name}
          </text>
          <text x="598" y={p.y + 5} fontSize="14" fontStyle="italic">
            {p.note}
          </text>
        </g>
      ))}
      {curve(AVC)}
      {curve(ATC)}
      {curve(MC, 1.4)}
      {curve(MC_SUPPLY, 3.6)}
      {prices.slice(0, 2).map((p) => (
        <circle key={p.name} cx={p.q} cy={p.y} r="3.5" fill={INK} />
      ))}
      <circle cx="301.1" cy="280" r="4" fill="white" stroke={INK} strokeWidth="1.6" />
      <text x="301.1" y="348" fontSize="13" textAnchor="middle">min AVC</text>
      {dashed(301.1, 284, 301.1, 330)}
      <text x="556" y="72">MC</text>
      <text x="574" y="214">ATC</text>
      <text x="580" y="236">AVC</text>
    </Frame>
  );
}

/** At P₂: the loss per unit (hatched) and the part of fixed cost the firm still covers by producing (gray). */
function LossMinimizing() {
  const y = 258;
  const q = 351.6;
  const atc = 235.9;
  const avc = 278.5;
  return (
    <Frame
      viewBox="0 0 680 380"
      label="A firm producing where MR equals MC at price P2, which is below ATC but above AVC. The hatched rectangle between ATC and price is the firm's loss. The gray rectangle between price and AVC is the part of fixed cost the firm still pays for by producing."
      caption="At P₂ the firm produces where MR = MC (Q). The hatched area between ATC and price is its loss. The gray area between price and AVC is revenue left over after variable costs, which goes toward the fixed costs it owes either way. Shut down and the loss grows to all of fixed cost: both areas."
    >
      <Hatch id="guide-loss-hatch" />
      <Axes x1={600} />
      <rect x="70" y={atc} width={q - 70} height={y - atc} fill="url(#guide-loss-hatch)" stroke={INK} strokeWidth="1" />
      <rect x="70" y={y} width={q - 70} height={avc - y} fill="#d4d4d4" stroke={INK} strokeWidth="1" />
      {/* Legend, clear of the curves */}
      <rect x="250" y="36" width="22" height="14" fill="url(#guide-loss-hatch)" stroke={INK} strokeWidth="1" />
      <text x="280" y="48" fontSize="14">Loss</text>
      <rect x="250" y="60" width="22" height="14" fill="#d4d4d4" stroke={INK} strokeWidth="1" />
      <text x="280" y="72" fontSize="14">Fixed cost still covered by producing</text>
      <text x="62" y={y + 5} textAnchor="end" fontSize="15">
        P₂
      </text>
      {dashed(q, 160, q, 330)}
      <line x1="70" y1={y} x2="590" y2={y} stroke={INK} strokeWidth="1.6" />
      <text x="598" y={y + 5} fontSize="15">MR = P₂</text>
      {curve(AVC)}
      {curve(ATC)}
      {curve(MC)}
      <circle cx={q} cy={y} r="3.5" fill={INK} />
      <text x={q} y="348" fontSize="14" textAnchor="middle">Q</text>
      <text x="556" y="80">MC</text>
      <text x="574" y="214">ATC</text>
      <text x="580" y="240">AVC</text>
    </Frame>
  );
}

/** Market and firm side by side: demand rises, firms profit, entry shifts supply back to zero profit. */
function PerfectCompetitionLongRun() {
  const p1 = 180;
  const p2 = 156.5;
  return (
    <Frame
      viewBox="0 0 700 360"
      label="Two graphs side by side. Left, the market: demand shifts from D1 to D2, raising the price from P1 to P2. Right, the firm: at P2 the firm earns a profit, shown as a hatched rectangle. New firms enter, market supply shifts from S1 to S2, and the price falls back to P1, where the firm earns zero economic profit at the minimum of ATC."
      caption="① Demand rises (D₁ → D₂) and the market price climbs to P₂. ② The firm takes that price, makes more (q₂), and earns economic profit (hatched). ③ Low barriers let new firms enter, supply shifts out (S₁ → S₂), and price falls back to P₁: zero economic profit at the bottom of ATC, back at q₁."
    >
      <Hatch id="guide-profit-hatch" />
      {/* Market */}
      <text x="175" y="24" fontSize="15" fontWeight="bold" textAnchor="middle">Market</text>
      <Axes x0={60} x1={300} top={40} y0={300} yLabel="P" xLabel="Q" />
      {curve('M80,80 L250,280', 1.8)}
      {curve('M120,80 L290,280', 1.8)}
      {curve('M80,280 L250,80', 1.8)}
      {curve('M120,280 L290,80', 1.8)}
      <text x="236" y="296" fontSize="14">D₁</text>
      <text x="292" y="296" fontSize="14">D₂</text>
      <text x="252" y="76" fontSize="14">S₁</text>
      <text x="292" y="76" fontSize="14">S₂</text>
      <circle cx="165" cy={p1} r="3" fill={INK} />
      <circle cx="185" cy={p2} r="3" fill={INK} />
      <circle cx="205" cy={p1} r="3" fill={INK} />
      <text x="52" y={p1 + 5} textAnchor="end" fontSize="14">P₁</text>
      <text x="52" y={p2 + 5} textAnchor="end" fontSize="14">P₂</text>
      {/* Prices carried across to the firm */}
      {dashed(60, p1, 610, p1)}
      {dashed(60, p2, 610, p2)}
      {/* Firm */}
      <text x="485" y="24" fontSize="15" fontWeight="bold" textAnchor="middle">Firm</text>
      <rect x="360" y={p2} width={493 - 360} height={178.4 - p2} fill="url(#guide-profit-hatch)" stroke={INK} strokeWidth="1" />
      <Axes x0={360} x1={610} top={40} y0={300} yLabel="" xLabel="q" />
      {curve(FIRM_ATC)}
      {curve(FIRM_MC)}
      <text x="534" y="62" fontSize="14">MC</text>
      <text x="574" y="104" fontSize="14">ATC</text>
      <text x="616" y={p1 + 5} fontSize="13">MR₁</text>
      <text x="616" y={p2 + 2} fontSize="13">MR₂</text>
      {dashed(480, p1, 480, 300)}
      {dashed(493, p2, 493, 300)}
      <circle cx="480" cy={p1} r="3" fill={INK} />
      <circle cx="493" cy={p2} r="3" fill={INK} />
      <text x="478" y="316" fontSize="13" textAnchor="end">q₁</text>
      <text x="496" y="316" fontSize="13">q₂</text>
    </Frame>
  );
}

type ExternalityKind = 'negative-production' | 'positive-production' | 'positive-consumption' | 'negative-consumption';

const EXTERNALITY_TEXT: Record<ExternalityKind, { label: string; caption: string }> = {
  'negative-production': {
    label:
      'Negative production externality. One downward-sloping curve labeled MPB = MSB. Two upward-sloping cost curves: MSC sits above MPC by the external cost. The free market produces Q FM where MPB meets MPC; society wants the smaller Q SO where MSB meets MSC. A deadweight loss triangle lies between the two quantities, pointing toward Q SO.',
    caption:
      'Production externality, so two cost curves. It’s negative, so the social cost (MSC) sits above the private cost (MPC) and the market overproduces: Q_FM is bigger than Q_SO. Deadweight loss sits between the quantities and points toward Q_SO.',
  },
  'positive-production': {
    label:
      'Positive production externality. One downward-sloping curve labeled MPB = MSB. Two upward-sloping cost curves: MSC sits below MPC because of an external benefit. The free market produces Q FM where MPB meets MPC; society wants the larger Q SO where MSB meets MSC. A deadweight loss triangle lies between the two quantities, pointing toward Q SO.',
    caption:
      'Production externality, so two cost curves. It’s positive, so the social cost (MSC) sits below the private cost (MPC) and the market underproduces: Q_SO is bigger than Q_FM. Deadweight loss points toward Q_SO.',
  },
  'positive-consumption': {
    label:
      'Positive consumption externality. One upward-sloping curve labeled MPC = MSC. Two downward-sloping benefit curves: MSB sits above MPB by the external benefit. The free market produces Q FM where MPB meets MPC; society wants the larger Q SO where MSB meets MSC. A deadweight loss triangle lies between the two quantities, pointing toward Q SO.',
    caption:
      'Consumption externality, so two benefit curves. It’s positive, so the social benefit (MSB) sits above the private benefit (MPB) and the market underproduces: Q_SO is bigger than Q_FM. Deadweight loss points toward Q_SO.',
  },
  'negative-consumption': {
    label:
      'Negative consumption externality. One upward-sloping curve labeled MPC = MSC. Two downward-sloping benefit curves: MSB sits below MPB because of an external cost. The free market produces Q FM where MPB meets MPC; society wants the smaller Q SO where MSB meets MSC. A deadweight loss triangle lies between the two quantities, pointing toward Q SO.',
    caption:
      'Consumption externality, so two benefit curves. It’s negative, so the social benefit (MSB) sits below the private benefit (MPB) and the market overproduces: Q_FM is bigger than Q_SO. Deadweight loss points toward Q_SO.',
  },
};

/** Q with a small-caps subscript, e.g. Q_SO. */
function SubQ({ x, y, sub }: { x: number; y: number; sub: string }) {
  return (
    <text x={x} y={y} fontSize="15" textAnchor="middle">
      Q
      <tspan fontSize="11" dy="4">
        {sub}
      </tspan>
    </text>
  );
}

/**
 * The four externality graphs, drawn from straight lines so every intersection is exact. Benefit lines run
 * down from (100, 60) and cost lines up from (100, 300), both with slope 240/460; the doubled pair is offset
 * ±35 so the free market and social optimum sit evenly either side of the middle.
 */
function ExternalityGraph({ kind }: { kind: ExternalityKind }) {
  const s = 240 / 460;
  const benefit = (x: number, o: number) => 60 + s * (x - 100) + o;
  const cost = (x: number, o: number) => 300 - s * (x - 100) + o;
  const cross = (oB: number, oC: number) => {
    const x = 100 + (240 + oC - oB) / (2 * s);
    return { x, y: benefit(x, oB) };
  };

  const production = kind.endsWith('production');
  const positive = kind.startsWith('positive');
  // Screen y grows downward, so a negative offset draws the curve higher.
  const socialHigher = production ? !positive : positive;
  const oSocial = socialHigher ? -35 : 35;
  const oPrivate = -oSocial;
  const b = production ? { priv: 0, soc: 0 } : { priv: oPrivate, soc: oSocial };
  const c = production ? { priv: oPrivate, soc: oSocial } : { priv: 0, soc: 0 };

  const fm = cross(b.priv, c.priv);
  const so = cross(b.soc, c.soc);
  const dwl = [
    [so.x, so.y],
    [fm.x, benefit(fm.x, b.soc)],
    [fm.x, cost(fm.x, c.soc)],
  ]
    .map((pt) => pt.map((n) => n.toFixed(1)).join(','))
    .join(' ');

  const x0 = 115;
  // Benefit lines stop a little sooner so the lower one ends clear of the quantity axis.
  const end = (f: (x: number, o: number) => number) => (f === benefit ? 525 : 545);
  const line = (f: (x: number, o: number) => number, o: number) => (
    <line x1={x0} y1={f(x0, o)} x2={end(f)} y2={f(end(f), o)} stroke={INK} strokeWidth="2" strokeLinecap="round" />
  );
  const label = (f: (x: number, o: number) => number, o: number, text: string) => (
    <text x={end(f) + 6} y={f(end(f), o) + 5} fontSize="15">
      {text}
    </text>
  );

  // Bracket between the doubled curves showing the external cost or benefit.
  const doubled = production ? cost : benefit;
  const bx = production ? 470 : 455;
  const yTop = doubled(bx, -35);
  const yBot = doubled(bx, 35);
  const hatchId = `guide-dwl-hatch-${kind}`;
  const { label: aria, caption } = EXTERNALITY_TEXT[kind];

  return (
    <Frame viewBox="0 0 660 380" label={aria} caption={caption}>
      <Hatch id={hatchId} />
      <Axes yLabel="Price" />
      <polygon points={dwl} fill={`url(#${hatchId})`} stroke={INK} strokeWidth="1" />
      {dashed(so.x, so.y, so.x, 330)}
      {dashed(fm.x, fm.y, fm.x, 330)}
      {production ? (
        <>
          {line(benefit, 0)}
          {line(cost, c.soc)}
          {line(cost, c.priv)}
          {label(benefit, 0, 'MPB = MSB')}
          {label(cost, c.soc, 'MSC')}
          {label(cost, c.priv, 'MPC')}
        </>
      ) : (
        <>
          {line(cost, 0)}
          {line(benefit, b.soc)}
          {line(benefit, b.priv)}
          {label(cost, 0, 'MPC = MSC')}
          {label(benefit, b.soc, 'MSB')}
          {label(benefit, b.priv, 'MPB')}
        </>
      )}
      <line x1={bx} y1={yTop + 3} x2={bx} y2={yBot - 3} stroke={INK} strokeWidth="1.2" />
      <line x1={bx - 5} y1={yTop + 3} x2={bx + 5} y2={yTop + 3} stroke={INK} strokeWidth="1.2" />
      <line x1={bx - 5} y1={yBot - 3} x2={bx + 5} y2={yBot - 3} stroke={INK} strokeWidth="1.2" />
      {/* Label just under the bracket, in open space: below MPC (production) or above the axis (consumption). */}
      <text
        x={production ? bx - 4 : bx + 20}
        y={yBot + (production ? 24 : 30)}
        fontSize="13"
        fontStyle="italic"
        textAnchor={production ? 'start' : 'end'}
      >
        {positive ? 'External benefit' : 'External cost'}
      </text>
      <circle cx={so.x} cy={so.y} r="3.5" fill={INK} />
      <circle cx={fm.x} cy={fm.y} r="3.5" fill={INK} />
      <SubQ x={so.x} y={348} sub="SO" />
      <SubQ x={fm.x} y={348} sub="FM" />
      {/* Legend, in the gap between the benefit and cost curves on the left */}
      <rect x="88" y="172" width="22" height="14" fill={`url(#${hatchId})`} stroke={INK} strokeWidth="1" />
      <text x="116" y="184" fontSize="14">
        Deadweight loss
      </text>
    </Frame>
  );
}

/**
 * Foreign exchange market for the peso, priced in Brazilian reais. Straight-line S and D cross at 0.18;
 * at 0.20 the quantity of pesos supplied beats the quantity demanded, so the peso depreciates.
 */
function FxMarketSurplus() {
  const s = 220 / 430;
  const demandX = (y: number) => 110 + (y - 80) / s;
  const supplyX = (y: number) => 110 + (300 - y) / s;
  const pe = 190;
  const ph = 150;
  const qe = demandX(pe);
  const qd = demandX(ph);
  const qs = supplyX(ph);
  return (
    <Frame
      viewBox="0 0 640 380"
      label="Foreign exchange market for Mexican pesos. The vertical axis is the price of a peso in Brazilian reais; the horizontal axis is the quantity of pesos. Supply and demand cross at 0.18 reais per peso. At 0.20, above equilibrium, the quantity of pesos supplied is greater than the quantity demanded, a surplus, so the peso depreciates back toward 0.18."
      caption="Same graph as any market, with a currency as the product. At 0.20 reais per peso, more people want to swap pesos for reais (Qs) than want pesos (Qd): a surplus of pesos. The price of the peso falls back to 0.18, so the peso depreciates and the real appreciates."
    >
      <Axes top={40} yLabel="" xLabel="Quantity of pesos" />
      <text x="70" y="24" fontSize="14">
        Price of a peso (reais per peso)
      </text>
      {curve('M110,80 L540,300')}
      {curve('M110,300 L540,80')}
      <text x="548" y="306" fontSize="15">D</text>
      <text x="548" y="84" fontSize="15">S</text>
      {dashed(70, pe, qe, pe)}
      {dashed(qe, pe, qe, 330)}
      <line x1="70" y1={ph} x2="560" y2={ph} stroke={INK} strokeWidth="1.4" />
      {dashed(qd, ph, qd, 330)}
      {dashed(qs, ph, qs, 330)}
      <circle cx={qe} cy={pe} r="3.5" fill={INK} />
      <circle cx={qd} cy={ph} r="3.5" fill={INK} />
      <circle cx={qs} cy={ph} r="3.5" fill={INK} />
      <text x="62" y={pe + 5} textAnchor="end" fontSize="14">0.18</text>
      <text x="62" y={ph + 5} textAnchor="end" fontSize="14">0.20</text>
      {/* Surplus bracket above the price line */}
      <line x1={qd} y1={ph - 14} x2={qs} y2={ph - 14} stroke={INK} strokeWidth="1.2" />
      <line x1={qd} y1={ph - 19} x2={qd} y2={ph - 9} stroke={INK} strokeWidth="1.2" />
      <line x1={qs} y1={ph - 19} x2={qs} y2={ph - 9} stroke={INK} strokeWidth="1.2" />
      <text x={(qd + qs) / 2} y={ph - 22} fontSize="14" fontStyle="italic" textAnchor="middle">
        Surplus of pesos
      </text>
      <text x={qd} y="348" fontSize="14" textAnchor="middle">Qd</text>
      <text x={qe} y="348" fontSize="14" textAnchor="middle">Qe</text>
      <text x={qs} y="348" fontSize="14" textAnchor="middle">Qs</text>
    </Frame>
  );
}

export function GuideDiagram({ id }: { id: GuideDiagramId }) {
  switch (id) {
    case 'short-run-cost-curves':
      return <ShortRunCostCurves />;
    case 'shutdown-rule':
      return <ShutdownRule />;
    case 'loss-minimizing':
      return <LossMinimizing />;
    case 'pc-long-run':
      return <PerfectCompetitionLongRun />;
    case 'externality-negative-production':
    case 'externality-positive-production':
    case 'externality-positive-consumption':
    case 'externality-negative-consumption':
      return <ExternalityGraph kind={id.replace('externality-', '') as ExternalityKind} />;
    case 'fx-market-surplus':
      return <FxMarketSurplus />;
    default:
      return null;
  }
}
