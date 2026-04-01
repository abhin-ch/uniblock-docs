export const ChainPage = ({ chainName, chainId, groups, children }) => {
  const [search, setSearch] = useState("");
  const [openGroups, setOpenGroups] = useState({});

  const devChains = [
    { name: "Arbitrum", path: "/api-reference/json-rpc/arbitrum" },
    { name: "Base", path: "/api-reference/json-rpc/base" },
    { name: "Ethereum", path: "/api-reference/json-rpc/ethereum" },
    { name: "Polygon", path: "/api-reference/json-rpc/polygon" },
    { name: "Solana", path: "/api-reference/json-rpc/solana" },
  ];

  useEffect(() => {
    document.documentElement.setAttribute("data-chain-page", "true");
    return () => {
      document.documentElement.removeAttribute("data-chain-page");
    };
  }, []);

  var toggle = function(name) {
    setOpenGroups(function(prev) {
      var next = {};
      for (var k in prev) next[k] = prev[k];
      next[name] = !prev[name];
      return next;
    });
  };

  var allMethods = groups
    ? groups.flatMap(function(g) { return g.methods.map(function(m) { return {name: m.name, path: m.path, group: g.name}; }); })
    : [];

  var totalMethods = allMethods.length;

  var filtered = search
    ? allMethods.filter(function(m) { return m.name.toLowerCase().indexOf(search.toLowerCase()) >= 0; })
    : null;

  return (
    <div>
      <div className="ms">
        <div className="ms-inner">
          <div className="ms-header">
            <select
              className="ms-chain-select"
              value={chainName}
              onChange={function(e) {
                var c = devChains.find(function(x) { return x.name === e.target.value; });
                if (c) window.location.href = c.path;
              }}
            >
              {devChains.map(function(c) { return (
                <option key={c.name} value={c.name}>{c.name}</option>
              ); })}
            </select>
            <div className="ms-meta">
              <span>{totalMethods} methods</span>
            </div>
          </div>

          <div className="ms-search">
            <svg className="ms-search-icon" width="12" height="12" viewBox="0 0 14 14" fill="none">
              <circle cx="6" cy="6" r="4.5" stroke="currentColor" strokeWidth="1.5"/>
              <path d="M9.5 9.5L13 13" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
            </svg>
            <input
              type="text"
              className="ms-search-input"
              placeholder="Search methods..."
              value={search}
              onChange={function(e) { setSearch(e.target.value); }}
            />
            {search && (
              <button className="ms-search-clear" onClick={function() { setSearch(""); }}>
                <svg width="8" height="8" viewBox="0 0 10 10" fill="none">
                  <path d="M1 1L9 9M9 1L1 9" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
                </svg>
              </button>
            )}
          </div>

          <nav className="ms-nav">
            {filtered ? (
              <div className="ms-results">
                <div className="ms-results-count">
                  {filtered.length} result{filtered.length !== 1 ? "s" : ""}
                </div>
                {filtered.map(function(m) { return (
                  <a key={m.path} href={m.path} className="ms-method">
                    <span className="ms-method-name">{m.name}</span>
                    <span className="ms-method-tag">{m.group}</span>
                  </a>
                ); })}
                {filtered.length === 0 && (
                  <div className="ms-empty">No methods found</div>
                )}
              </div>
            ) : (
              groups && groups.map(function(g) { return (
                <div key={g.name} className="ms-group">
                  <button
                    className={"ms-group-btn" + (openGroups[g.name] ? " ms-open" : "")}
                    onClick={function() { toggle(g.name); }}
                  >
                    <svg className="ms-chevron" width="8" height="5" viewBox="0 0 8 5" fill="none">
                      <path d="M1 1L4 4L7 1" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                    <span className="ms-group-label">{g.name}</span>
                    <span className="ms-group-num">{g.methods.length}</span>
                  </button>
                  {openGroups[g.name] && (
                    <div className="ms-methods">
                      {g.methods.map(function(m) { return (
                        <a key={m.path} href={m.path} className="ms-method">
                          {m.name}
                        </a>
                      ); })}
                    </div>
                  )}
                </div>
              ); })
            )}
          </nav>
        </div>
      </div>
      {children}
    </div>
  );
};
