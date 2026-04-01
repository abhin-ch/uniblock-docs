export const ChainDirectory = () => {
  const [query, setQuery] = useState("");
  const [showAll, setShowAll] = useState(false);

  const chains = [
    { name: "Abstract", id: "2741", path: "/api-reference/json-rpc/abstract" },
    { name: "Abstract Testnet", id: "11124", path: "/api-reference/json-rpc/abstract-testnet" },
    { name: "ADI Mainnet", id: "36900", path: "/api-reference/json-rpc/adi-mainnet" },
    { name: "Anime", id: "69000", path: "/api-reference/json-rpc/anime" },
    { name: "Anime Sepolia", id: "6900", path: "/api-reference/json-rpc/anime-sepolia" },
    { name: "ApeChain", id: "33139", path: "/api-reference/json-rpc/apechain" },
    { name: "ApeChain Curtis", id: "33111", path: "/api-reference/json-rpc/apechain-curtis" },
    { name: "Arbitrum", id: "42161", path: "/api-reference/json-rpc/arbitrum" },
    { name: "Arbitrum Nova", id: "42170", path: "/api-reference/json-rpc/arbitrum-nova" },
    { name: "Arbitrum Sepolia", id: "421614", path: "/api-reference/json-rpc/arbitrum-sepolia" },
    { name: "Astar", id: "592", path: "/api-reference/json-rpc/astar" },
    { name: "Aurora", id: "1313161554", path: "/api-reference/json-rpc/aurora" },
    { name: "Avalanche C-Chain", id: "43114", path: "/api-reference/json-rpc/avalanche-c-chain" },
    { name: "Avalanche Fuji Testnet", id: "43113", path: "/api-reference/json-rpc/avalanche-fuji-testnet" },
    { name: "B2 Network", id: "223", path: "/api-reference/json-rpc/b2-network" },
    { name: "Bahamut", id: "5165", path: "/api-reference/json-rpc/bahamut" },
    { name: "Base", id: "8453", path: "/api-reference/json-rpc/base" },
    { name: "Base Sepolia", id: "84532", path: "/api-reference/json-rpc/base-sepolia" },
    { name: "Berachain", id: "80094", path: "/api-reference/json-rpc/berachain" },
    { name: "Berachain Bepolia", id: "80069", path: "/api-reference/json-rpc/berachain-bepolia" },
    { name: "Bitcoin", id: "bitcoin", path: "/api-reference/json-rpc/bitcoin" },
    { name: "Bitcoin Testnet", id: "bitcoin-testnet", path: "/api-reference/json-rpc/bitcoin-testnet" },
    { name: "Bitcoin Testnet 4", id: "bitcoin-testnet4", path: "/api-reference/json-rpc/bitcoin-testnet-4" },
    { name: "Bitlayer", id: "200901", path: "/api-reference/json-rpc/bitlayer" },
    { name: "BLAST", id: "81457", path: "/api-reference/json-rpc/blast" },
    { name: "Blast Sepolia", id: "168587773", path: "/api-reference/json-rpc/blast-sepolia" },
    { name: "BNB Smart Chain", id: "56", path: "/api-reference/json-rpc/bnb-smart-chain" },
    { name: "BNB Smart Chain Testnet", id: "97", path: "/api-reference/json-rpc/bnb-smart-chain-testnet" },
    { name: "BOB", id: "60808", path: "/api-reference/json-rpc/bob" },
    { name: "BOB Sepolia", id: "808813", path: "/api-reference/json-rpc/bob-sepolia" },
    { name: "Boba Network", id: "288", path: "/api-reference/json-rpc/boba-network" },
    { name: "Boba Sepolia", id: "28882", path: "/api-reference/json-rpc/boba-sepolia" },
    { name: "Botanix", id: "3636", path: "/api-reference/json-rpc/botanix" },
    { name: "Botanix Testnet", id: "3637", path: "/api-reference/json-rpc/botanix-testnet" },
    { name: "Celo", id: "42220", path: "/api-reference/json-rpc/celo" },
    { name: "Celo Alfajores", id: "44787", path: "/api-reference/json-rpc/celo-alfajores" },
    { name: "Celo Sepolia", id: "11142220", path: "/api-reference/json-rpc/celo-sepolia" },
    { name: "Chiliz", id: "8888", path: "/api-reference/json-rpc/chiliz" },
    { name: "Chiliz Testnet", id: "88882", path: "/api-reference/json-rpc/chiliz-testnet" },
    { name: "Citrea Testnet", id: "62298", path: "/api-reference/json-rpc/citrea-testnet" },
    { name: "Core", id: "1116", path: "/api-reference/json-rpc/core" },
    { name: "Corn", id: "21000000", path: "/api-reference/json-rpc/corn" },
    { name: "Cronos", id: "25", path: "/api-reference/json-rpc/cronos" },
    { name: "Cronos zkEVM", id: "388", path: "/api-reference/json-rpc/cronos-zkevm" },
    { name: "CrossFi", id: "4158", path: "/api-reference/json-rpc/crossfi" },
    { name: "CrossFi Testnet", id: "4157", path: "/api-reference/json-rpc/crossfi-testnet" },
    { name: "Degen", id: "666666666", path: "/api-reference/json-rpc/degen" },
    { name: "Electroneum", id: "52014", path: "/api-reference/json-rpc/electroneum" },
    { name: "Ethereum", id: "1", path: "/api-reference/json-rpc/ethereum" },
    { name: "Ethereum Classic", id: "61", path: "/api-reference/json-rpc/ethereum-classic" },
    { name: "Ethereum Hoodi", id: "560048", path: "/api-reference/json-rpc/ethereum-hoodi" },
    { name: "Ethereum Sepolia", id: "11155111", path: "/api-reference/json-rpc/ethereum-sepolia" },
    { name: "Etherlink", id: "42793", path: "/api-reference/json-rpc/etherlink" },
    { name: "Fantom", id: "250", path: "/api-reference/json-rpc/fantom" },
    { name: "Filecoin", id: "314", path: "/api-reference/json-rpc/filecoin" },
    { name: "Flare", id: "14", path: "/api-reference/json-rpc/flare" },
    { name: "Flow", id: "747", path: "/api-reference/json-rpc/flow" },
    { name: "Flow Testnet", id: "545", path: "/api-reference/json-rpc/flow-testnet" },
    { name: "Fraxtal", id: "252", path: "/api-reference/json-rpc/fraxtal" },
    { name: "Fuse Mainnet", id: "122", path: "/api-reference/json-rpc/fuse-mainnet" },
    { name: "Gensyn Testnet", id: "685685", path: "/api-reference/json-rpc/gensyn-testnet" },
    { name: "Gnosis", id: "100", path: "/api-reference/json-rpc/gnosis" },
    { name: "Gnosis Testnet", id: "10200", path: "/api-reference/json-rpc/gnosis-testnet" },
    { name: "Goat", id: "2345", path: "/api-reference/json-rpc/goat" },
    { name: "Gravity", id: "1625", path: "/api-reference/json-rpc/gravity" },
    { name: "Haqq", id: "11235", path: "/api-reference/json-rpc/haqq" },
    { name: "Haqq Testnet", id: "54211", path: "/api-reference/json-rpc/haqq-testnet" },
    { name: "Harmony", id: "1666600000", path: "/api-reference/json-rpc/harmony" },
    { name: "Hemi", id: "43111", path: "/api-reference/json-rpc/hemi" },
    { name: "Hemi Testnet", id: "743111", path: "/api-reference/json-rpc/hemi-testnet" },
    { name: "Horizen EON", id: "7332", path: "/api-reference/json-rpc/horizen-eon" },
    { name: "Humanity", id: "1942999413", path: "/api-reference/json-rpc/humanity" },
    { name: "Hyperliquid", id: "999", path: "/api-reference/json-rpc/hyperliquid" },
    { name: "Hyperliquid Testnet", id: "998", path: "/api-reference/json-rpc/hyperliquid-testnet" },
    { name: "Ink", id: "57073", path: "/api-reference/json-rpc/ink" },
    { name: "Ink Sepolia", id: "763373", path: "/api-reference/json-rpc/ink-sepolia" },
    { name: "IOTA EVM", id: "8822", path: "/api-reference/json-rpc/iota-evm" },
    { name: "IoTeX", id: "4689", path: "/api-reference/json-rpc/iotex" },
    { name: "Kaia", id: "8217", path: "/api-reference/json-rpc/kaia" },
    { name: "Kaia Testnet", id: "1001", path: "/api-reference/json-rpc/kaia-testnet" },
    { name: "Katana", id: "1740", path: "/api-reference/json-rpc/katana" },
    { name: "Katana Testnet", id: "1741", path: "/api-reference/json-rpc/katana-testnet" },
    { name: "Kava", id: "2222", path: "/api-reference/json-rpc/kava" },
    { name: "Ku Coin", id: "321", path: "/api-reference/json-rpc/ku-coin" },
    { name: "Ku Coin Testnet", id: "322", path: "/api-reference/json-rpc/ku-coin-testnet" },
    { name: "Lens", id: "37111", path: "/api-reference/json-rpc/lens" },
    { name: "Lens Sepolia", id: "37211", path: "/api-reference/json-rpc/lens-sepolia" },
    { name: "Linea", id: "59144", path: "/api-reference/json-rpc/linea" },
    { name: "Linea Sepolia", id: "59141", path: "/api-reference/json-rpc/linea-sepolia" },
    { name: "Lisk", id: "1135", path: "/api-reference/json-rpc/lisk" },
    { name: "Lisk Testnet", id: "4202", path: "/api-reference/json-rpc/lisk-testnet" },
    { name: "Lumia", id: "994873017", path: "/api-reference/json-rpc/lumia" },
    { name: "Lumia Testnet", id: "1952959480", path: "/api-reference/json-rpc/lumia-testnet" },
    { name: "Manta Pacific", id: "169", path: "/api-reference/json-rpc/manta-pacific" },
    { name: "Mantle", id: "5000", path: "/api-reference/json-rpc/mantle" },
    { name: "Mantle Sepolia", id: "5003", path: "/api-reference/json-rpc/mantle-sepolia" },
    { name: "Matchain", id: "698", path: "/api-reference/json-rpc/matchain" },
    { name: "MegaETH", id: "6342", path: "/api-reference/json-rpc/megaeth" },
    { name: "MegaETH Testnet", id: "6345", path: "/api-reference/json-rpc/megaeth-testnet" },
    { name: "Metis", id: "1088", path: "/api-reference/json-rpc/metis" },
    { name: "Mode", id: "34443", path: "/api-reference/json-rpc/mode" },
    { name: "Mode Sepolia", id: "919", path: "/api-reference/json-rpc/mode-sepolia" },
    { name: "Monad", id: "10143", path: "/api-reference/json-rpc/monad" },
    { name: "Monad Testnet", id: "10143", path: "/api-reference/json-rpc/monad-testnet" },
    { name: "Moonbeam", id: "1284", path: "/api-reference/json-rpc/moonbeam" },
    { name: "Moonriver", id: "1285", path: "/api-reference/json-rpc/moonriver" },
    { name: "Morph", id: "2818", path: "/api-reference/json-rpc/morph" },
    { name: "Morph Holesky Testnet", id: "2810", path: "/api-reference/json-rpc/morph-holesky-testnet" },
    { name: "NEAR", id: "near", path: "/api-reference/json-rpc/near" },
    { name: "NEAR Testnet", id: "near-testnet", path: "/api-reference/json-rpc/near-testnet" },
    { name: "Oasis", id: "42262", path: "/api-reference/json-rpc/oasis" },
    { name: "Oasis Testnet", id: "42261", path: "/api-reference/json-rpc/oasis-testnet" },
    { name: "Optimism", id: "10", path: "/api-reference/json-rpc/optimism" },
    { name: "Optimism Binance Smart Chain", id: "204", path: "/api-reference/json-rpc/optimism-binance-smart-chain" },
    { name: "Optimism Binance Smart Chain Testnet", id: "5611", path: "/api-reference/json-rpc/optimism-binance-smart-chain-testnet" },
    { name: "Optimism Sepolia", id: "11155420", path: "/api-reference/json-rpc/optimism-sepolia" },
    { name: "Palm", id: "11297108109", path: "/api-reference/json-rpc/palm" },
    { name: "Palm Testnet", id: "11297108099", path: "/api-reference/json-rpc/palm-testnet" },
    { name: "Planq Mainnet", id: "7070", path: "/api-reference/json-rpc/planq-mainnet" },
    { name: "Plasma", id: "10218", path: "/api-reference/json-rpc/plasma" },
    { name: "Plasma Testnet", id: "10200", path: "/api-reference/json-rpc/plasma-testnet" },
    { name: "Plume", id: "98866", path: "/api-reference/json-rpc/plume" },
    { name: "Polkadot", id: "polkadot", path: "/api-reference/json-rpc/polkadot" },
    { name: "Polygon", id: "137", path: "/api-reference/json-rpc/polygon" },
    { name: "Polygon Amoy", id: "80002", path: "/api-reference/json-rpc/polygon-amoy" },
    { name: "Polygon zkEVM", id: "1101", path: "/api-reference/json-rpc/polygon-zkevm" },
    { name: "Polygon zkEVM Cardona Testnet", id: "2442", path: "/api-reference/json-rpc/polygon-zkevm-cardona-testnet" },
    { name: "PulseChain", id: "369", path: "/api-reference/json-rpc/pulsechain" },
    { name: "Redbelly Network Mainnet", id: "151", path: "/api-reference/json-rpc/redbelly-network-mainnet" },
    { name: "Ripple", id: "ripple", path: "/api-reference/json-rpc/ripple" },
    { name: "Rise Testnet", id: "11155931", path: "/api-reference/json-rpc/rise-testnet" },
    { name: "Rollux", id: "570", path: "/api-reference/json-rpc/rollux" },
    { name: "RONIN", id: "2020", path: "/api-reference/json-rpc/ronin" },
    { name: "Ronin Saigon", id: "2021", path: "/api-reference/json-rpc/ronin-saigon" },
    { name: "Rootstock", id: "30", path: "/api-reference/json-rpc/rootstock" },
    { name: "Scroll", id: "534352", path: "/api-reference/json-rpc/scroll" },
    { name: "Scroll Sepolia", id: "534351", path: "/api-reference/json-rpc/scroll-sepolia" },
    { name: "Sei Network Mainnet", id: "1329", path: "/api-reference/json-rpc/sei-network-mainnet" },
    { name: "Sei Testnet", id: "1328", path: "/api-reference/json-rpc/sei-testnet" },
    { name: "Settlus", id: "6542", path: "/api-reference/json-rpc/settlus" },
    { name: "Settlus Testnet", id: "6541", path: "/api-reference/json-rpc/settlus-testnet" },
    { name: "Shape", id: "360", path: "/api-reference/json-rpc/shape" },
    { name: "Shape Sepolia", id: "11011", path: "/api-reference/json-rpc/shape-sepolia" },
    { name: "Solana", id: "solana", path: "/api-reference/json-rpc/solana" },
    { name: "Solana Devnet", id: "solana-devnet", path: "/api-reference/json-rpc/solana-devnet" },
    { name: "Somnia", id: "50312", path: "/api-reference/json-rpc/somnia" },
    { name: "Soneium", id: "1868", path: "/api-reference/json-rpc/soneium" },
    { name: "Soneium Minato", id: "1946", path: "/api-reference/json-rpc/soneium-minato" },
    { name: "Sonic Blaze Testnet", id: "57054", path: "/api-reference/json-rpc/sonic-blaze-testnet" },
    { name: "Sonic Mainnet", id: "146", path: "/api-reference/json-rpc/sonic-mainnet" },
    { name: "Sonic Testnet", id: "64165", path: "/api-reference/json-rpc/sonic-testnet" },
    { name: "Stable", id: "10218", path: "/api-reference/json-rpc/stable" },
    { name: "Stable Testnet", id: "10200", path: "/api-reference/json-rpc/stable-testnet" },
    { name: "StarkNet", id: "starknet", path: "/api-reference/json-rpc/starknet" },
    { name: "StarkNet Sepolia", id: "starknet-sepolia", path: "/api-reference/json-rpc/starknet-sepolia" },
    { name: "Stellar", id: "stellar", path: "/api-reference/json-rpc/stellar" },
    { name: "Stellar Testnet", id: "stellar-testnet", path: "/api-reference/json-rpc/stellar-testnet" },
    { name: "Story", id: "1516", path: "/api-reference/json-rpc/story" },
    { name: "Story Aeneid", id: "1315", path: "/api-reference/json-rpc/story-aeneid" },
    { name: "Sui", id: "sui", path: "/api-reference/json-rpc/sui" },
    { name: "Superseed", id: "5330", path: "/api-reference/json-rpc/superseed" },
    { name: "Superseed Testnet", id: "53302", path: "/api-reference/json-rpc/superseed-testnet" },
    { name: "Swellchain", id: "1923", path: "/api-reference/json-rpc/swellchain" },
    { name: "Swellchain Testnet", id: "1924", path: "/api-reference/json-rpc/swellchain-testnet" },
    { name: "Syndicate", id: "5101", path: "/api-reference/json-rpc/syndicate" },
    { name: "Syscoin", id: "57", path: "/api-reference/json-rpc/syscoin" },
    { name: "TAC", id: "2391", path: "/api-reference/json-rpc/tac" },
    { name: "Taiko Mainnet", id: "167000", path: "/api-reference/json-rpc/taiko-mainnet" },
    { name: "Tea Sepolia", id: "10218", path: "/api-reference/json-rpc/tea-sepolia" },
    { name: "Telos EVM", id: "40", path: "/api-reference/json-rpc/telos-evm" },
    { name: "Tempo", id: "1301", path: "/api-reference/json-rpc/tempo" },
    { name: "Tempo Moderato", id: "1301", path: "/api-reference/json-rpc/tempo-moderato" },
    { name: "Tenet", id: "1559", path: "/api-reference/json-rpc/tenet" },
    { name: "Tron Protocol", id: "728126428", path: "/api-reference/json-rpc/tron-protocol" },
    { name: "Unichain", id: "130", path: "/api-reference/json-rpc/unichain" },
    { name: "Unichain Sepolia", id: "1301", path: "/api-reference/json-rpc/unichain-sepolia" },
    { name: "Viction", id: "88", path: "/api-reference/json-rpc/viction" },
    { name: "World", id: "480", path: "/api-reference/json-rpc/world" },
    { name: "World Mobile Chain", id: "28121970", path: "/api-reference/json-rpc/world-mobile-chain" },
    { name: "World Sepolia", id: "4801", path: "/api-reference/json-rpc/world-sepolia" },
    { name: "X Layer", id: "196", path: "/api-reference/json-rpc/x-layer" },
    { name: "Xai", id: "660279", path: "/api-reference/json-rpc/xai" },
    { name: "Xinfin", id: "50", path: "/api-reference/json-rpc/xinfin" },
    { name: "Xinfin Testnet", id: "51", path: "/api-reference/json-rpc/xinfin-testnet" },
    { name: "XMTP Ropsten", id: "241320161", path: "/api-reference/json-rpc/xmtp-ropsten" },
    { name: "Zero Gravity", id: "16600", path: "/api-reference/json-rpc/zero-gravity" },
    { name: "Zero Network", id: "543210", path: "/api-reference/json-rpc/zero-network" },
    { name: "ZetaChain", id: "7000", path: "/api-reference/json-rpc/zetachain" },
    { name: "ZetaChain Testnet", id: "7001", path: "/api-reference/json-rpc/zetachain-testnet" },
    { name: "Zilliqa", id: "32769", path: "/api-reference/json-rpc/zilliqa" },
    { name: "Zilliqa Testnet", id: "33101", path: "/api-reference/json-rpc/zilliqa-testnet" },
    { name: "ZKsync", id: "324", path: "/api-reference/json-rpc/zksync" },
    { name: "ZKSync Testnet", id: "280", path: "/api-reference/json-rpc/zksync-testnet" },
    { name: "Zora", id: "7777777", path: "/api-reference/json-rpc/zora" },
    { name: "Zora Sepolia", id: "999999999", path: "/api-reference/json-rpc/zora-sepolia" },
  ];

  const filtered = query
    ? chains.filter(c =>
        c.name.toLowerCase().includes(query.toLowerCase()) ||
        c.id.toLowerCase().includes(query.toLowerCase())
      )
    : chains;

  const visible = query ? filtered : (showAll ? filtered : filtered.slice(0, 30));
  const hasMore = !query && !showAll && filtered.length > 30;

  return (
    <div className="chain-dir">
      <div className="chain-dir-search">
        <input
          type="text"
          className="chain-dir-input"
          placeholder="Search chains by name or chain ID..."
          value={query}
          onChange={(e) => { setQuery(e.target.value); setShowAll(false); }}
        />
        <span className="chain-dir-count">{filtered.length} chains</span>
      </div>
      <div className="chain-dir-grid">
        {visible.map((c) => (
          <a key={c.name} href={c.path} className="chain-dir-card">
            <span className="chain-dir-name">{c.name}</span>
            <span className="chain-dir-id">{c.id}</span>
          </a>
        ))}
      </div>
      {hasMore && (
        <button className="chain-dir-more" onClick={() => setShowAll(true)}>
          Show all {filtered.length} chains
        </button>
      )}
      {filtered.length === 0 && (
        <div className="chain-dir-empty">No chains match "{query}"</div>
      )}
    </div>
  );
};
