export const ChainRPC = ({ chainName, chainId, chainType, testnets, data }) => {
  var [search, setSearch] = useState("");
  var [openGroups, setOpenGroups] = useState({});
  var [activeMethod, setActiveMethod] = useState(null);
  var [response, setResponse] = useState(null);
  var [loading, setLoading] = useState(false);

  // Check URL hash for method selection on mount
  useEffect(function() {
    if (!data) return;
    var hash = window.location.hash.replace("#", "");
    if (hash) {
      for (var i = 0; i < data.length; i++) {
        for (var j = 0; j < data[i].m.length; j++) {
          if (data[i].m[j].n === hash) {
            setActiveMethod(data[i].m[j]);
            setOpenGroups(function(prev) {
              var next = {};
              for (var k in prev) next[k] = prev[k];
              next[data[i].g] = true;
              return next;
            });
            break;
          }
        }
      }
    }
  }, []);

  if (!data) return null;

  var totalMethods = 0;
  var allMethods = [];
  for (var i = 0; i < data.length; i++) {
    totalMethods += data[i].m.length;
    for (var j = 0; j < data[i].m.length; j++) {
      allMethods.push({n: data[i].m[j].n, d: data[i].m[j].d, p: data[i].m[j].p, g: data[i].g});
    }
  }

  var filtered = search
    ? allMethods.filter(function(m) { return m.n.toLowerCase().indexOf(search.toLowerCase()) >= 0; })
    : null;

  var toggle = function(name) {
    setOpenGroups(function(prev) {
      var next = {};
      for (var k in prev) next[k] = prev[k];
      next[name] = !prev[name];
      return next;
    });
  };

  var selectMethod = function(m, groupName) {
    setActiveMethod(m);
    setResponse(null);
    setLoading(false);
    window.history.replaceState(null, "", "#" + m.n);
    // Open the group
    setOpenGroups(function(prev) {
      var next = {};
      for (var k in prev) next[k] = prev[k];
      next[groupName] = true;
      return next;
    });
  };

  var tryIt = function() {
    setLoading(true);
    setResponse(null);
    var params = [];
    try { params = JSON.parse(activeMethod.p || "[]"); } catch(e) {}

    fetch("https://api.uniblock.dev/uni/v1/json-rpc?chainId=" + chainId, {
      method: "POST",
      headers: {"Content-Type": "application/json"},
      body: JSON.stringify({
        jsonrpc: "2.0",
        method: activeMethod.n,
        params: params,
        id: 1
      })
    })
    .then(function(r) { return r.json(); })
    .then(function(json) {
      setResponse(JSON.stringify(json, null, 2));
      setLoading(false);
    })
    .catch(function(err) {
      setResponse("Error: " + err.message);
      setLoading(false);
    });
  };

  var [copied, setCopied] = useState(false);

  var curlCmd = activeMethod ?
    "curl -X POST \"https://api.uniblock.dev/uni/v1/json-rpc?chainId=" + chainId + "\" \\\n" +
    "  -H \"Content-Type: application/json\" \\\n" +
    "  -H \"X-API-KEY: YOUR_API_KEY\" \\\n" +
    "  -d '{\n" +
    "    \"jsonrpc\": \"2.0\",\n" +
    "    \"method\": \"" + activeMethod.n + "\",\n" +
    "    \"params\": " + (activeMethod.p || "[]") + ",\n" +
    "    \"id\": 1\n" +
    "  }'" : "";

  // Fix response data: MDX escapes {} as () to avoid JSX parsing
  var fixBraces = function(str) {
    if (!str) return str;
    return str.replace(/^\(\s/, "{\n").replace(/\s\)$/, "\n}").replace(/\(\s\s\s/g, "{\n   ").replace(/\s\)/g, "\n}").replace(/^\(/, "{").replace(/\)$/, "}");
  };

  var formatDefault = function(val) {
    if (!val) return null;
    if (val.length > 40) return val.substring(0, 40) + "...";
    return val;
  };

  var copyRequest = function() {
    navigator.clipboard.writeText(curlCmd).then(function() {
      setCopied(true);
      setTimeout(function() { setCopied(false); }, 2000);
    });
  };

  return (
    <div className="cr">
      {/* Sidebar */}
      <div className="cr-side">
        <div className="cr-side-inner">
          <div className="cr-header">
            <div className="cr-chain-name">{chainName}</div>
            <div className="cr-meta">{totalMethods} methods</div>
          </div>

          <button
            className={"cr-overview-btn" + (!activeMethod ? " cr-active" : "")}
            onClick={function() { setActiveMethod(null); setResponse(null); window.history.replaceState(null, "", window.location.pathname); }}
          >
            Overview
          </button>

          <div className="cr-search">
            <svg className="cr-search-icon" width="12" height="12" viewBox="0 0 14 14" fill="none">
              <circle cx="6" cy="6" r="4.5" stroke="currentColor" strokeWidth="1.5"/>
              <path d="M9.5 9.5L13 13" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
            </svg>
            <input
              type="text"
              className="cr-search-input"
              placeholder="Search methods..."
              value={search}
              onChange={function(e) { setSearch(e.target.value); }}
            />
            {search && (
              <button className="cr-search-clear" onClick={function() { setSearch(""); }}>
                <svg width="8" height="8" viewBox="0 0 10 10" fill="none">
                  <path d="M1 1L9 9M9 1L1 9" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
                </svg>
              </button>
            )}
          </div>

          <nav className="cr-nav">
            {filtered ? (
              <div>
                <div className="cr-results-count">{filtered.length} result{filtered.length !== 1 ? "s" : ""}</div>
                {filtered.map(function(m) { return (
                  <button key={m.n} className={"cr-item" + (activeMethod && activeMethod.n === m.n ? " cr-active" : "")} onClick={function() { selectMethod(m, m.g); }}>
                    <span className="cr-item-name">{m.n}</span>
                    <span className="cr-item-tag">{m.g}</span>
                  </button>
                ); })}
                {filtered.length === 0 && <div className="cr-empty">No methods found</div>}
              </div>
            ) : (
              data.map(function(g) { return (
                <div key={g.g} className="cr-group">
                  <button className={"cr-group-btn" + (openGroups[g.g] ? " cr-open" : "")} onClick={function() { toggle(g.g); }}>
                    <svg className="cr-chevron" width="8" height="5" viewBox="0 0 8 5" fill="none">
                      <path d="M1 1L4 4L7 1" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                    <span className="cr-group-label">{g.g}</span>
                    <span className="cr-group-num">{g.m.length}</span>
                  </button>
                  {openGroups[g.g] && (
                    <div className="cr-methods">
                      {g.m.map(function(m) { return (
                        <button key={m.n} className={"cr-item" + (activeMethod && activeMethod.n === m.n ? " cr-active" : "")} onClick={function() { selectMethod(m, g.g); }}>
                          {m.n}
                        </button>
                      ); })}
                    </div>
                  )}
                </div>
              ); })
            )}
          </nav>
        </div>
      </div>

      {/* Content */}
      <div className="cr-content">
        {activeMethod ? (
          <div className="cr-method-view">
            {/* ---- Left column: docs ---- */}
            <div className="cr-method-left">
              <h1 className="cr-method-title">{activeMethod.n}</h1>
              <p className="cr-method-desc">{activeMethod.d}</p>

              <div className="cr-endpoint">
                <span className="cr-endpoint-method">POST</span>
                <span className="cr-endpoint-url">/uni/v1/json-rpc?chainId={chainId}</span>
              </div>

              {activeMethod.params && activeMethod.params.length > 0 && (
                <div className="cr-section">
                  <h3 className="cr-section-title">Parameters</h3>
                  <div className="cr-params">
                    {activeMethod.params.map(function(p) { return (
                      <div key={p.name} className="cr-param">
                        <div className="cr-param-header">
                          <span className="cr-param-name">{p.name}</span>
                          <span className="cr-param-type">{p.type}</span>
                          {p.required && <span className="cr-param-required">required</span>}
                        </div>
                        {p.default && <div className="cr-param-default-row"><code>{formatDefault(p.default)}</code></div>}
                        {p.desc && <div className="cr-param-desc">{p.desc}</div>}
                      </div>
                    ); })}
                  </div>
                </div>
              )}

              {(!activeMethod.params || activeMethod.params.length === 0) && (
                <div className="cr-section">
                  <h3 className="cr-section-title">Parameters</h3>
                  <div className="cr-no-params">This method does not accept any parameters.</div>
                </div>
              )}
            </div>

            {/* ---- Right column: request/response ---- */}
            <div className="cr-method-right">
              <div className="cr-panel">
                <div className="cr-panel-header">
                  <span className="cr-panel-label">Request</span>
                  <div className="cr-panel-actions">
                    <button className="cr-copy-btn" onClick={copyRequest}>
                      <svg width="14" height="14" viewBox="0 0 16 16" fill="none"><rect x="5" y="5" width="9" height="9" rx="1.5" stroke="currentColor" strokeWidth="1.5"/><path d="M11 5V3.5A1.5 1.5 0 009.5 2h-6A1.5 1.5 0 002 3.5v6A1.5 1.5 0 003.5 11H5" stroke="currentColor" strokeWidth="1.5"/></svg>
                      {copied ? "Copied" : "Copy"}
                    </button>
                    <button className="cr-run-btn" onClick={tryIt} disabled={loading}>
                      {loading ? "Running..." : "Run"}
                    </button>
                  </div>
                </div>
                <pre className="cr-panel-code"><code>{curlCmd}</code></pre>
              </div>

              {(activeMethod.resp || response) && (
                <div className="cr-panel cr-panel-response">
                  <div className="cr-panel-header">
                    <span className="cr-panel-label">Response</span>
                    {response && <span className="cr-panel-live">Live</span>}
                  </div>
                  <pre className="cr-panel-code"><code>{response || fixBraces(activeMethod.resp)}</code></pre>
                </div>
              )}
            </div>
          </div>
        ) : (
          <div className="cr-overview">
            <div className="cr-info">
              <div className="cr-info-row">
                <span className="cr-info-label">Type</span>
                <span className="cr-info-value">{chainType}</span>
              </div>
              <div className="cr-info-row">
                <span className="cr-info-label">Chain ID</span>
                <span className="cr-info-value cr-mono">{chainId}</span>
              </div>
              <div className="cr-info-row">
                <span className="cr-info-label">Endpoint</span>
                <span className="cr-info-value cr-mono">POST /uni/v1/json-rpc?chainId={chainId}</span>
              </div>
              {testnets && (
                <div className="cr-info-row">
                  <span className="cr-info-label">Testnets</span>
                  <span className="cr-info-value">{testnets}</span>
                </div>
              )}
            </div>

            <p className="cr-overview-hint">Select a method from the sidebar to view its documentation and try it.</p>

            <div className="cr-groups-grid">
              {data.map(function(g) { return (
                <button key={g.g} className="cr-group-card" onClick={function() { toggle(g.g); }}>
                  <span className="cr-group-card-name">{g.g}</span>
                  <span className="cr-group-card-count">{g.m.length} methods</span>
                </button>
              ); })}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
