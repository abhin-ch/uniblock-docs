#!/bin/bash
# Local dev server — uses 5 chains (Ethereum, Solana, Polygon, Base, Arbitrum)
# Production deployment uses config/jsonrpc-chains.prod.json with all 197 chains
#
# To add all chains for production:
#   cp config/jsonrpc-chains.prod.json config/jsonrpc-chains.json
#   cp -r <v1-repo>/reference/jsonrpc-docs/* reference/jsonrpc-docs/

export NODE_OPTIONS="--max-old-space-size=8192"
npx mintlify dev "$@"
