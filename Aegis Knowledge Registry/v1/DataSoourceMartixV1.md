| Domain       | Data                   | Latency   | Source    | Status |
| ------------ | ---------------------- | --------- | --------- | ------ |
| Market       | Tick, Bid, Ask, Spread | <10ms     | TBD       | 🔴     |
| Candles      | All TFs                | Internal  | Generated | 🟢     |
| Structure    | BOS, CHOCH, FVG        | Internal  | Generated | 🟢     |
| Liquidity    | EQH, EQL, Sweeps       | Internal  | Generated | 🟢     |
| Sessions     | London, NY, etc.       | Internal  | Generated | 🟢     |
| Calendar     | CPI, NFP, PPI          | Real-time | TBD       | 🔴     |
| Macro        | Fed Rate, GDP          | Real-time | TBD       | 🔴     |
| News         | Powell Speech, Reuters | Seconds   | TBD       | 🔴     |
| Yields       | US02Y, US10Y           | Streaming | TBD       | 🔴     |
| DXY          | Dollar Index           | Streaming | TBD       | 🔴     |
| Crypto       | BTC, ETH               | Streaming | TBD       | 🔴     |
| Correlations | SPX, Nasdaq, Oil       | Streaming | TBD       | 🔴     |
| Position     | Orders, PnL            | Broker    | TBD       | 🔴     |
| Psychology   | Sleep, Rules           | User      | Internal  | 🟢     |




### RoadMap

✅ Phase 1 — Architecture
    ✅ Monorepo
    ✅ Event Bus
    ✅ High-level Architecture
    ✅ Data Architecture
    ✅ Free-first strategy

⬜ Phase 2 — Knowledge Registry
    (What Aegis knows)

⬜ Phase 3 — Data Fusion Engine
    (Normalize all incoming data)

⬜ Phase 4 — World State
    (The brain)

⬜ Phase 5 — Expert Framework
    (Price Action, Macro, Liquidity...)

⬜ Phase 6 — Decision Engine

⬜ Phase 7 — AI Copilot

⬜ Phase 8 — Terminal UI