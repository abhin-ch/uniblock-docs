export const ApiPlayground = () => {
  const [tab, setTab] = useState("jsonrpc");
  const [chain, setChain] = useState("1");
  const [method, setMethod] = useState("eth_blockNumber");
  const [unifiedIdx, setUnifiedIdx] = useState(0);
  const [directIdx, setDirectIdx] = useState(0);
  const [view, setView] = useState("request");
  const [typedChars, setTypedChars] = useState(0);
  const [isTyping, setIsTyping] = useState(false);
  const [displayCode, setDisplayCode] = useState("");

  const CHAINS = [
    { id: "1", name: "Ethereum" },
    { id: "42161", name: "Arbitrum" },
    { id: "8453", name: "Base" },
    { id: "10", name: "Optimism" },
    { id: "137", name: "Polygon" },
    { id: "43114", name: "Avalanche" },
    { id: "56", name: "BNB Chain" },
  ];

  const JSON_RPC_METHODS = [
    { method: "eth_blockNumber", params: [] },
    { method: "eth_gasPrice", params: [] },
    { method: "eth_chainId", params: [] },
    { method: "eth_getBalance", params: ["0xd8dA6BF26964aF9D7eEd9e03E53415D37aA96045", "latest"] },
    { method: "eth_getBlockByNumber", params: ["latest", false] },
    { method: "eth_getTransactionCount", params: ["0xd8dA6BF26964aF9D7eEd9e03E53415D37aA96045", "latest"] },
    { method: "eth_estimateGas", params: [] },
    { method: "eth_getLogs", params: [] },
  ];

  const UNIFIED_ENDPOINTS = [
    { path: "token/metadata", name: "Token Metadata", query: "chainId=1&contractAddress=0xA0b86991c6218b36c1d19D4a2e9Eb0cE3606eB48" },
    { path: "token/balance", name: "Token Balance", query: "chainId=1&address=0xd8dA6BF26964aF9D7eEd9e03E53415D37aA96045" },
    { path: "token/price", name: "Token Price", query: "chainId=1&contractAddress=0xA0b86991c6218b36c1d19D4a2e9Eb0cE3606eB48" },
    { path: "nft/balance", name: "NFT Balance", query: "chainId=1&address=0xd8dA6BF26964aF9D7eEd9e03E53415D37aA96045" },
    { path: "nft/metadata", name: "NFT Metadata", query: "chainId=1&contractAddress=0xBC4CA0EdA7647A8aB7C2061c2E118A18a936f13D&tokenId=1" },
    { path: "transactions", name: "Transactions", query: "chainId=1&address=0xd8dA6BF26964aF9D7eEd9e03E53415D37aA96045" },
  ];

  const DIRECT_ENDPOINTS = [
    { provider: "Alchemy", name: "Get NFTs", path: "alchemy/nft/v3/getNFTsForOwner", query: "owner=0xd8dA6BF26964aF9D7eEd9e03E53415D37aA96045" },
    { provider: "Moralis", name: "Token Price", path: "moralis/erc20/price", query: "chain=eth&address=0xA0b86991c6218b36c1d19D4a2e9Eb0cE3606eB48" },
    { provider: "CoinGecko", name: "Trending", path: "coingecko/search/trending", query: "" },
    { provider: "Helius", name: "Get Assets", path: "helius/v1/assets", query: "ownerAddress=DRpbCBMxVnDK7maPM5tGv6MvB3v1sRMC86PZ8okm21hy" },
  ];

  const MOCK_RESPONSES = {
    eth_blockNumber: { jsonrpc: "2.0", id: 1, result: "0x134a1b0" },
    eth_gasPrice: { jsonrpc: "2.0", id: 1, result: "0x3b9aca00" },
    eth_chainId: { jsonrpc: "2.0", id: 1, result: "0x1" },
    eth_getBalance: { jsonrpc: "2.0", id: 1, result: "0x1bc16d674ec80000" },
    eth_getBlockByNumber: { jsonrpc: "2.0", id: 1, result: { number: "0x134a1b0", hash: "0x5d2f...", timestamp: "0x6605f3a0", transactions: [] } },
    eth_getTransactionCount: { jsonrpc: "2.0", id: 1, result: "0x3e8" },
    eth_estimateGas: { jsonrpc: "2.0", id: 1, result: "0x5208" },
    eth_getLogs: { jsonrpc: "2.0", id: 1, result: [] },
    "token/metadata": { name: "USD Coin", symbol: "USDC", decimals: 6, totalSupply: "43182937462194521" },
    "token/balance": { address: "0xd8dA...96045", balances: [{ token: "USDC", balance: "1250000000", decimals: 6 }] },
    "token/price": { contractAddress: "0xA0b8...eB48", priceUSD: "0.9998", change24h: "-0.02%" },
    "nft/balance": { address: "0xd8dA...96045", nfts: [{ name: "Bored Ape #7090", tokenId: "7090" }] },
    "nft/metadata": { name: "Bored Ape #1", tokenId: "1", image: "ipfs://Qm...", attributes: [] },
    transactions: { address: "0xd8dA...96045", transactions: [{ hash: "0xabc...", value: "1.5 ETH" }] },
    "alchemy/nft/v3/getNFTsForOwner": { ownedNfts: [{ title: "Bored Ape #7090", tokenId: "7090" }], totalCount: 42 },
    "moralis/erc20/price": { tokenAddress: "0xA0b8...eB48", usdPrice: 0.9998, tokenName: "USD Coin" },
    "coingecko/search/trending": { coins: [{ item: { name: "Bitcoin", symbol: "BTC", market_cap_rank: 1 } }] },
    "helius/v1/assets": { items: [{ id: "DRpb...21hy", content: { name: "Mad Lad #4502" } }] },
  };

  const startTyping = (fullText) => {
    setDisplayCode("");
    setTypedChars(0);
    setIsTyping(true);
    let i = 0;
    let rafId;
    let lastTime = 0;
    const CHUNK = 4;
    const INTERVAL = 12;
    const typeNext = (timestamp) => {
      if (timestamp - lastTime >= INTERVAL) {
        lastTime = timestamp;
        i = Math.min(i + CHUNK, fullText.length);
        setTypedChars(i);
        setDisplayCode(fullText.slice(0, i));
      }
      if (i < fullText.length) {
        rafId = requestAnimationFrame(typeNext);
      } else {
        setIsTyping(false);
      }
    };
    setTimeout(() => { rafId = requestAnimationFrame(typeNext); }, 100);
  };

  const buildRequestCode = (t, c, m, uIdx, dIdx) => {
    switch (t) {
      case "jsonrpc": {
        const found = JSON_RPC_METHODS.find((x) => x.method === m);
        const params = JSON.stringify(found ? found.params : []);
        return [
          "curl -X POST https://api.uniblock.dev/uni/v1/json-rpc?chainId=" + c + " \\",
          '  -H "Content-Type: application/json" \\',
          '  -H "X-API-KEY: YOUR_API_KEY" \\',
          "  -d '{",
          '    "jsonrpc": "2.0",',
          '    "method": "' + m + '",',
          '    "params": ' + params + ",",
          '    "id": 1',
          "  }'",
        ].join("\n");
      }
      case "unified": {
        const ep = UNIFIED_ENDPOINTS[uIdx];
        return [
          "curl -X GET \\",
          '  "https://api.uniblock.dev/uni/v1/' + ep.path + "?" + ep.query + '" \\',
          '  -H "X-API-KEY: YOUR_API_KEY"',
        ].join("\n");
      }
      case "direct": {
        const ep = DIRECT_ENDPOINTS[dIdx];
        const q = ep.query ? "?" + ep.query : "";
        return [
          "curl -X GET \\",
          '  "https://api.uniblock.dev/' + ep.path + q + '" \\',
          '  -H "X-API-KEY: YOUR_API_KEY"',
        ].join("\n");
      }
      default:
        return "";
    }
  };

  const buildResponseCode = (t, m, uIdx, dIdx) => {
    let key;
    switch (t) {
      case "jsonrpc": key = m; break;
      case "unified": key = UNIFIED_ENDPOINTS[uIdx].path; break;
      case "direct": key = DIRECT_ENDPOINTS[dIdx].path; break;
      default: key = "";
    }
    return JSON.stringify(MOCK_RESPONSES[key] || {}, null, 2);
  };

  const handleTabChange = (t) => {
    setTab(t);
    setView("request");
    const code = buildRequestCode(t, chain, method, unifiedIdx, directIdx);
    startTyping(code);
  };

  const handleChainChange = (val) => {
    setChain(val);
    setView("request");
    const code = buildRequestCode(tab, val, method, unifiedIdx, directIdx);
    startTyping(code);
  };

  const handleMethodChange = (val) => {
    setMethod(val);
    setView("request");
    const code = buildRequestCode(tab, chain, val, unifiedIdx, directIdx);
    startTyping(code);
  };

  const handleUnifiedChange = (val) => {
    setUnifiedIdx(val);
    setView("request");
    const code = buildRequestCode(tab, chain, method, val, directIdx);
    startTyping(code);
  };

  const handleDirectChange = (val) => {
    setDirectIdx(val);
    setView("request");
    const code = buildRequestCode(tab, chain, method, unifiedIdx, val);
    startTyping(code);
  };

  const handleRun = () => {
    const fullText = buildResponseCode(tab, method, unifiedIdx, directIdx);
    setView("response");
    startTyping(fullText);
  };

  const renderDropdowns = () => {
    switch (tab) {
      case "jsonrpc":
        return (
          <>
            <select
              className="apg-select"
              value={chain}
              onChange={(e) => handleChainChange(e.target.value)}
            >
              {CHAINS.map((c) => (
                <option key={c.id} value={c.id}>{c.name}</option>
              ))}
            </select>
            <select
              className="apg-select"
              value={method}
              onChange={(e) => handleMethodChange(e.target.value)}
            >
              {JSON_RPC_METHODS.map((m) => (
                <option key={m.method} value={m.method}>{m.method}</option>
              ))}
            </select>
          </>
        );
      case "unified":
        return (
          <>
            <select
              className="apg-select"
              value={unifiedIdx}
              onChange={(e) => handleUnifiedChange(Number(e.target.value))}
            >
              {UNIFIED_ENDPOINTS.map((ep, i) => (
                <option key={ep.path} value={i}>{ep.name}</option>
              ))}
            </select>
            <select
              className="apg-select"
              value={chain}
              onChange={(e) => handleChainChange(e.target.value)}
            >
              {CHAINS.map((c) => (
                <option key={c.id} value={c.id}>{c.name}</option>
              ))}
            </select>
          </>
        );
      case "direct":
        return (
          <select
            className="apg-select"
            value={directIdx}
            onChange={(e) => handleDirectChange(Number(e.target.value))}
          >
            {DIRECT_ENDPOINTS.map((ep, i) => (
              <option key={ep.path} value={i}>{ep.provider} — {ep.name}</option>
            ))}
          </select>
        );
      default:
        return null;
    }
  };

  const fullCode = isTyping ? displayCode : (view === "request" ? buildRequestCode(tab, chain, method, unifiedIdx, directIdx) : buildResponseCode(tab, method, unifiedIdx, directIdx));
  const lines = fullCode.split("\n");

  return (
    <div className="apg">
      <div className="apg-tabs">
        {[
          ["jsonrpc", "JSON-RPC"],
          ["unified", "Unified"],
          ["direct", "Direct"],
        ].map(([key, label]) => (
          <button
            key={key}
            className={"apg-tab" + (tab === key ? " apg-tab-active" : "")}
            onClick={() => handleTabChange(key)}
          >
            {label}
          </button>
        ))}
      </div>

      <div className="apg-header">
        <div className="apg-header-left">
          <span className="apg-label">{view === "request" ? "Request" : "Response"}</span>
          {renderDropdowns()}
        </div>
        <button
          className="apg-run"
          onClick={handleRun}
          disabled={view === "response"}
        >
          RUN
          <svg width="10" height="12" viewBox="0 0 10 12" fill="none">
            <path d="M1 1L9 6L1 11V1Z" fill="currentColor" />
          </svg>
        </button>
      </div>

      <div className="apg-code">
        <pre>
          <code>
            {lines.map((line, i) => (
              <div key={i} className="apg-code-line">
                <span className="apg-line-prefix">
                  {view === "request" ? (i === 0 ? "$" : ">") : String(i + 1).padStart(2)}
                </span>
                <span>{line}{isTyping && i === lines.length - 1 ? <span className="apg-cursor">|</span> : null}</span>
              </div>
            ))}
          </code>
        </pre>
      </div>
    </div>
  );
};
