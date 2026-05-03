export interface SlideData {
  id: number;
  title: string;
  tagline: string;
  teachingPoints: string[];
  example: string;
  speakerNote: string;
  visualType: string;
}

export const slides: SlideData[] = [
  {
    id: 1,
    title: "Estimation Theory",
    tagline: "Bridging the gap between raw data and hidden population truths.",
    teachingPoints: [
      "The foundation of modern statistical inference.",
      "Estimating unknown population parameters.",
      "Using sample data to make global predictions.",
      "Crucial for AI, Engineering, and Finance."
    ],
    example: "Predicting the average life of 1,000,000 batteries by testing only 500.",
    speakerNote: "Welcome to Module 04. Today, we aren't just looking at numbers; we are learning how to decipher reality using limited data.",
    visualType: "sigma-cube"
  },
  {
    id: 2,
    title: "The Scale Challenge",
    tagline: "Why we cannot measure every single data point in a population.",
    teachingPoints: [
      "Populations are often infinite or extremely large.",
      "Destructive testing (e.g. crash tests) prevents total data collection.",
      "Time and resource constraints in engineering.",
      "Need for a representative subset."
    ],
    example: "Testing every lightbulb's lifespan leaves you with no inventory to sell.",
    speakerNote: "Start by asking: 'If I want to know the average height of everyone on Earth, can I measure them all?' Clearly no. We need estimation.",
    visualType: "pop-extraction"
  },
  {
    id: 3,
    title: "Population vs Sample",
    tagline: "The universe of interest vs the slice we actually observe.",
    teachingPoints: [
      "Population (N): The entire group of interest.",
      "Sample (n): The small group we measure.",
      "The sample must be a 'mirror' of the population.",
      "Randomness is key to avoiding bias."
    ],
    example: "All 5,000 university students (Population) vs 100 surveyed students (Sample).",
    speakerNote: "Think of a digital image. The population is the 4K reality; the sample is the compressed version that still shows the same face.",
    visualType: "sphere-comparison"
  },
  {
    id: 4,
    title: "Parameter vs Statistic",
    tagline: "Differentiating between the hidden truth and the calculated result.",
    teachingPoints: [
      "Parameter: Fixed population value (Greek μ, σ).",
      "Statistic: Calculated sample value (Latin x̄, s).",
      "Parameters are usually unknown and constant.",
      "Statistics are known but vary from sample to sample."
    ],
    example: "μ is the true world avg height. x̄ is the avg of the 50 people in this room.",
    speakerNote: "Greek letters (Mu, Sigma) are the 'Gods'—true but hidden. Latin letters (x, s) are the 'Tools'—visible and calculated.",
    visualType: "param-stat-glass"
  },
  {
    id: 5,
    title: "Estimation Pipeline",
    tagline: "The three-step journey from raw observations to population truth.",
    teachingPoints: [
      "Step 1: Collect high-quality sample data.",
      "Step 2: Calculate the sample statistic.",
      "Step 3: Apply estimator to predict the parameter.",
      "This process connects data to decision making."
    ],
    example: "50 Test Samples → Average 85% → Estimating the whole batch quality.",
    speakerNote: "Estimation is the formal bridge. Without this pipeline, your data is just noise without context.",
    visualType: "data-pipeline-3d"
  },
  {
    id: 6,
    title: "The Four Constraints",
    tagline: "Understanding the physical and financial limits of data.",
    teachingPoints: [
      "Time: Results needed before the deadline.",
      "Cost: Data collection is expensive.",
      "Practicality: Infinite datasets cannot be captured.",
      "Decision-making: Estimates power real-time actions."
    ],
    example: "Why estimate? Because waiting for 100% data usually means the opportunity has passed.",
    speakerNote: "Estimation isn't a shortcut; it's an optimization for engineering and business reality.",
    visualType: "four-glass-cards"
  },
  {
    id: 7,
    title: "Types of Estimation",
    tagline: "Choosing between a single precise point and a reliable safety range.",
    teachingPoints: [
      "Point Estimation: A single 'best guess' value.",
      "Interval Estimation: A range with a confidence level.",
      "Trade-off: Precision vs. Certainty.",
      "Point estimates are simpler; Intervals are safer."
    ],
    example: "Point: 'Average is 72.' vs Interval: 'Average is between 68 and 76.'",
    speakerNote: "A point estimate is like a sniper shot; an interval is like a safety net. We need both depending on the risk.",
    visualType: "point-interval-panels"
  },
  {
    id: 8,
    title: "Point Estimation",
    tagline: "The math behind the single-value best guess.",
    teachingPoints: [
      "Uses a single number to estimate a parameter.",
      "Calculated from Sample Mean (x̄) = Σx/n.",
      "Quick to calculate, easy to communicate.",
      "Highly sensitive to sampling error."
    ],
    example: "Heights: 160, 170, 180. The Point Estimate (x̄) is exactly 170.",
    speakerNote: "Point estimation is brave but risky. It gives you one number, but it doesn't tell you how wrong you might be.",
    visualType: "formula-machine"
  },
  {
    id: 9,
    title: "Interval Estimation",
    tagline: "Providing a range that accounts for natural data uncertainty.",
    teachingPoints: [
      "Defines a range (Confidence Interval).",
      "Includes a Confidence Level (usually 95% or 99%).",
      "Expresses the margin of error clearly.",
      "Critical for safety-critical engineering designs."
    ],
    example: "The bridge can hold 50 tons ± 5 tons with 95% confidence.",
    speakerNote: "In engineering, we never give just one number. We give a tolerance. That's interval estimation.",
    visualType: "ci-number-line-3d"
  },
  {
    id: 10,
    title: "Estimator vs Estimate",
    tagline: "The distinction between the logical rule and the final outcome.",
    teachingPoints: [
      "Estimator: The formula or rule (The Tool).",
      "Estimate: The numerical result (The Product).",
      "Example: Mean formula is the Estimator.",
      "Example: 75.4 is the Estimate."
    ],
    example: "Recipe (Estimator) vs Cake (Estimate). You can change ingredients but keep the recipe.",
    speakerNote: "This is a common exam trap. Remember: The Estimator is the math; the Estimate is the number.",
    visualType: "transform-card"
  },
  {
    id: 11,
    title: "The Good Estimator",
    tagline: "The four properties that define a reliable statistical tool.",
    teachingPoints: [
      "Unbiasedness: Hits the target on average.",
      "Consistency: Gets smarter as data grows.",
      "Efficiency: Smallest possible error range.",
      "Sufficiency: Uses all available data info."
    ],
    example: "A broken clock is consistent (it's always off by 5 mins) but biased.",
    speakerNote: "If your estimator doesn't have these properties, your decisions are built on a shaky foundation.",
    visualType: "property-orbit"
  },
  {
    id: 12,
    title: "Unbiasedness",
    tagline: "Ensuring our estimator has no systematic lean or error.",
    teachingPoints: [
      "Expected value of estimate = true parameter.",
      "E(θ̂) = θ.",
      "No tendency to over- or under-estimate.",
      "Center of the distribution is the truth."
    ],
    example: "A fair scale is unbiased. A scale that always adds 1kg is biased.",
    speakerNote: "Even if individual estimates are off, they must average out to the truth. That's unbiasedness.",
    visualType: "target-bullseye-3d"
  },
  {
    id: 13,
    title: "Consistency",
    tagline: "Why more data always leads us closer to the absolute truth.",
    teachingPoints: [
      "Estimate collapses to parameter as n → ∞.",
      "Large samples reduce the 'noise' of random chance.",
      "Reliability increases with sample volume.",
      "The core principle behind big data."
    ],
    example: "Polling 10,000 people is much more 'consistent' than polling 10 people.",
    speakerNote: "Watch the graph: as the sample size grows, the estimates stop jumping around and settle on the mean.",
    visualType: "convergence-graph-3d"
  },
  {
    id: 14,
    title: "Efficiency & Sufficiency",
    tagline: "Optimizing precision and maximizing information capture.",
    teachingPoints: [
      "Efficiency: Minimal variance (tight clustering).",
      "Sufficiency: Leaving no useful data behind.",
      "The Mean is often the most efficient estimator.",
      "The goal is the 'Best Linear Unbiased Estimator' (BLUE)."
    ],
    example: "The Mean uses all numbers (Sufficient); the Median ignores most (Less Sufficient).",
    speakerNote: "Efficient estimators are stable; sufficient estimators are thorough. We want both.",
    visualType: "efficiency-panels-premium"
  },
  {
    id: 15,
    title: "Knowledge Synthesis",
    tagline: "Connecting every concept into a unified theory of estimation.",
    teachingPoints: [
      "Population truth is hidden; Samples reveal it.",
      "Point estimates give speed; Intervals give safety.",
      "Quality estimators must be unbiased and consistent.",
      "Curve fitting (OLS) extends this to relationships."
    ],
    example: "Final Question: Is a 100% accurate model possible without a 100% census?",
    speakerNote: "End by asking students to identify one real-life estimation problem in their field of interest.",
    visualType: "final-concept-map"
  }
];
