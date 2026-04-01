export const PricingTable = () => {
  const [highlighted, setHighlighted] = useState("pro");

  const plans = [
    {
      id: "startup",
      name: "Startup",
      cu: "40M",
      cuFull: "40 million",
      throughput: "1,000 CU/s",
      apps: "2",
      overage: "--",
      marketData: false,
      optimizedRouting: false,
      contractLauncher: "Testnets",
      liveSupport: false,
      support: "Email & Discord",
    },
    {
      id: "growth",
      name: "Growth",
      cu: "500M",
      cuFull: "500 million",
      throughput: "2,000 CU/s",
      apps: "5",
      overage: "4M CU/$",
      marketData: true,
      optimizedRouting: true,
      contractLauncher: "All",
      liveSupport: true,
      support: "Email & Discord",
    },
    {
      id: "pro",
      name: "Pro",
      popular: true,
      cu: "2B",
      cuFull: "2 billion",
      throughput: "8,000 CU/s",
      apps: "20",
      overage: "4M CU/$",
      marketData: true,
      optimizedRouting: true,
      contractLauncher: "All",
      liveSupport: true,
      support: "Priority",
    },
    {
      id: "business",
      name: "Business",
      cu: "5.5B",
      cuFull: "5.5 billion",
      throughput: "20,000 CU/s",
      apps: "Unlimited",
      overage: "4M CU/$",
      marketData: true,
      optimizedRouting: true,
      contractLauncher: "All",
      liveSupport: true,
      support: "Priority",
    },
    {
      id: "enterprise",
      name: "Enterprise",
      cu: "Custom",
      cuFull: "Custom",
      throughput: "Custom",
      apps: "Custom",
      overage: "Custom",
      marketData: true,
      optimizedRouting: true,
      contractLauncher: "All",
      liveSupport: true,
      support: "Dedicated",
    },
  ];

  const check = <svg width="16" height="16" viewBox="0 0 16 16" fill="none"><path d="M13.3 4.3L6 11.6L2.7 8.3" stroke="#1FB6FF" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>;
  const dash = <span style={{color: "#ccc", fontSize: "14px"}}>--</span>;

  return (
    <div className="pricing-wrap">
      <div className="pricing-grid">
        {plans.map((plan) => (
          <div
            key={plan.id}
            className={"pricing-card" + (plan.popular ? " pricing-card-popular" : "") + (highlighted === plan.id ? " pricing-card-active" : "")}
            onMouseEnter={() => setHighlighted(plan.id)}
          >
            {plan.popular && <div className="pricing-badge">MOST POPULAR</div>}
            <div className="pricing-card-header">
              <h3 className="pricing-plan-name">{plan.name}</h3>
              <div className="pricing-cu">{plan.cu}</div>
              <div className="pricing-cu-label">compute units / mo</div>
            </div>

            <div className="pricing-stats">
              <div className="pricing-stat-row">
                <span className="pricing-stat-label">Throughput</span>
                <span className="pricing-stat-value">{plan.throughput}</span>
              </div>
              <div className="pricing-stat-row">
                <span className="pricing-stat-label">Apps</span>
                <span className="pricing-stat-value">{plan.apps}</span>
              </div>
              <div className="pricing-stat-row">
                <span className="pricing-stat-label">Overage</span>
                <span className="pricing-stat-value">{plan.overage}</span>
              </div>
            </div>

            <div className="pricing-features">
              <div className="pricing-feature">{check}<span>Unified APIs</span></div>
              <div className="pricing-feature">{check}<span>JSON-RPC</span></div>
              <div className="pricing-feature">{check}<span>Webhooks</span></div>
              <div className="pricing-feature">{check}<span>Provider Management</span></div>
              <div className="pricing-feature">{plan.marketData ? check : dash}<span>Market Data</span></div>
              <div className="pricing-feature">{plan.optimizedRouting ? check : dash}<span>Optimized Routing</span></div>
              <div className="pricing-feature">{plan.liveSupport ? check : dash}<span>Live Support</span></div>
            </div>

            <div className="pricing-support">
              <span className="pricing-stat-label">Support</span>
              <span className="pricing-stat-value">{plan.support}</span>
            </div>

            <a href="https://dashboard.uniblock.dev" className={"pricing-cta" + (plan.popular ? " pricing-cta-primary" : "")}>
              {plan.id === "enterprise" ? "Contact Sales" : "Get Started"}
            </a>
          </div>
        ))}
      </div>

      <div className="pricing-note">
        <strong>Overage</strong> -- If you exceed your CU allocation on a paid plan, additional compute units are applied automatically at 4 million CU per USD.
      </div>
      <div className="pricing-note">
        <strong>Enterprise</strong> -- For custom throughput, SLAs, and dedicated infrastructure, <a href="https://www.uniblock.dev/contact">contact our team</a>.
      </div>
    </div>
  );
};
