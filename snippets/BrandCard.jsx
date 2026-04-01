export const BrandCard = ({ href, icon, title, description, gradient }) => {
  const defaultGradient = "linear-gradient(to bottom, transparent 60%, white), linear-gradient(135deg, #E8F6FF 0%, #F0E8FF 100%)";
  return (
    <a href={href || "#"} className="landing-card">
      <div className="landing-card-gradient" style={{ background: gradient || defaultGradient }}></div>
      <div className="landing-card-content">
        <span className="landing-card-icon">{icon || "◆"}</span>
        <h3>{title}</h3>
        <p>{description}</p>
      </div>
    </a>
  );
};

export const BrandCardGrid = ({ children, cols }) => {
  // CSS auto-fit handles responsive columns via --card-min variable.
  // Override --card-min inline when a specific column density is needed.
  const style = cols
    ? { "--card-min": Math.floor(900 / cols) + "px" }
    : {};
  return (
    <div className="landing-grid" style={style}>
      {children}
    </div>
  );
};
