export const ChainMethods = ({ chainId, chainName, groups }) => {
  const [search, setSearch] = useState("");
  const [collapsed, setCollapsed] = useState({});

  const allMethods = groups.flatMap(g =>
    g.methods.map(m => ({ ...m, group: g.name }))
  );

  const totalMethods = allMethods.length;

  const filtered = search
    ? allMethods.filter(m =>
        m.name.toLowerCase().includes(search.toLowerCase())
      )
    : null;

  const toggle = (name) =>
    setCollapsed(prev => ({ ...prev, [name]: !prev[name] }));

  return (
    <div className="cm">
      {/* Header bar */}
      <div className="cm-header">
        <div className="cm-header-left">
          <span className="cm-header-label">API Reference</span>
          <span className="cm-header-stat">{groups.length} groups</span>
          <span className="cm-header-dot" />
          <span className="cm-header-stat">{totalMethods} methods</span>
        </div>
      </div>

      {/* Search */}
      <div className="cm-search">
        <svg className="cm-search-icon" width="14" height="14" viewBox="0 0 14 14" fill="none">
          <circle cx="6" cy="6" r="4.5" stroke="currentColor" strokeWidth="1.5"/>
          <path d="M9.5 9.5L13 13" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
        </svg>
        <input
          type="text"
          className="cm-input"
          placeholder={"Search " + totalMethods + " methods..."}
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
        {search && (
          <button className="cm-search-clear" onClick={() => setSearch("")}>
            <svg width="10" height="10" viewBox="0 0 10 10" fill="none">
              <path d="M1 1L9 9M9 1L1 9" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
            </svg>
          </button>
        )}
      </div>

      {/* Search results */}
      {filtered ? (
        <div className="cm-results">
          <div className="cm-results-count">
            {filtered.length} result{filtered.length !== 1 ? "s" : ""}
          </div>
          {filtered.length > 0 ? (
            <div className="cm-results-list">
              {filtered.map((m) => (
                <a key={m.path} href={m.path} className="cm-result-item">
                  <span className="cm-result-name">{m.name}</span>
                  <span className="cm-result-group">{m.group}</span>
                </a>
              ))}
            </div>
          ) : (
            <div className="cm-empty">No methods match "{search}"</div>
          )}
        </div>
      ) : (
        /* Method groups — all expanded by default */
        <div className="cm-groups">
          {groups.map((g) => (
            <div key={g.name} className="cm-group">
              <button
                className={"cm-group-header" + (collapsed[g.name] ? " cm-group-collapsed" : "")}
                onClick={() => toggle(g.name)}
              >
                <svg className="cm-group-chevron" width="10" height="6" viewBox="0 0 10 6" fill="none">
                  <path d="M1 1L5 5L9 1" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
                <span className="cm-group-name">{g.name}</span>
                <span className="cm-group-count">{g.methods.length}</span>
              </button>
              {!collapsed[g.name] && (
                <div className="cm-method-list">
                  {g.methods.map((m) => (
                    <a key={m.path} href={m.path} className="cm-method-item">
                      <span className="cm-method-dot" />
                      {m.name}
                    </a>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
