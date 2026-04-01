export const ChainSelector = ({ current }) => {
  const chains = [
    { name: "Arbitrum", id: "42161", path: "/api-reference/json-rpc/arbitrum" },
    { name: "Base", id: "8453", path: "/api-reference/json-rpc/base" },
    { name: "Ethereum", id: "1", path: "/api-reference/json-rpc/ethereum" },
    { name: "Polygon", id: "137", path: "/api-reference/json-rpc/polygon" },
    { name: "Solana", id: "solana", path: "/api-reference/json-rpc/solana" },
  ];

  const handleChange = (e) => {
    const path = e.target.value;
    if (path) window.location.href = path;
  };

  return (
    <div className="chain-sel">
      <label className="chain-sel-label">Chain</label>
      <select
        className="chain-sel-select"
        value={chains.find(c => c.name === current)?.path || ""}
        onChange={handleChange}
      >
        {chains.map((c) => (
          <option key={c.id} value={c.path}>{c.name}</option>
        ))}
      </select>
    </div>
  );
};
