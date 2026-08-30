"use client";

import { useMemo, useState } from "react";
import { Barlow_Condensed, Inter } from "next/font/google";
import TradeModal from "../components/TradeModal";

const headingFont = Barlow_Condensed({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
});

const bodyFont = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

type TradeAction = "BUY" | "SELL";

type Holding = {
  ticker: string;
  name: string;
  price: number;
  shares: number;
  averageCost: number;
};

type Trade = {
  action: TradeAction;
  ticker: string;
  shares: number;
  price: number;
  rationale: string;
  time: string;
};

const initialHoldings: Holding[] = [
  {
    ticker: "VOO",
    name: "Vanguard S&P 500 ETF",
    price: 521.42,
    shares: 29149,
    averageCost: 499.38,
  },
  {
    ticker: "NVDA",
    name: "NVIDIA Corporation",
    price: 181.24,
    shares: 46380,
    averageCost: 155.71,
  },
  {
    ticker: "TLT",
    name: "iShares 20+ Year Treasury Bond ETF",
    price: 88.91,
    shares: 136092,
    averageCost: 90.48,
  },
  {
    ticker: "MSFT",
    name: "Microsoft Corporation",
    price: 511.28,
    shares: 14871,
    averageCost: 478.62,
  },
];

const initialTrades: Trade[] = [
  {
    action: "BUY",
    ticker: "NVDA",
    shares: 5000,
    price: 181.24,
    rationale: "Strong AI infrastructure demand and earnings momentum.",
    time: "10:42 AM",
  },
  {
    action: "BUY",
    ticker: "VOO",
    shares: 10000,
    price: 521.42,
    rationale: "Maintaining broad US equity exposure.",
    time: "9:51 AM",
  },
  {
    action: "SELL",
    ticker: "TLT",
    shares: 2500,
    price: 88.91,
    rationale: "Reducing duration exposure as rates remain elevated.",
    time: "Yesterday",
  },
];

const securityNames: Record<string, string> = {
  AAPL: "Apple Inc.",
  MSFT: "Microsoft Corporation",
  NVDA: "NVIDIA Corporation",
  AMZN: "Amazon.com Inc.",
  GOOGL: "Alphabet Inc.",
  META: "Meta Platforms Inc.",
  TSLA: "Tesla Inc.",
  AVGO: "Broadcom Inc.",
  JPM: "JPMorgan Chase & Co.",
  VOO: "Vanguard S&P 500 ETF",
  SPY: "SPDR S&P 500 ETF Trust",
  QQQ: "Invesco QQQ Trust",
  TLT: "iShares 20+ Year Treasury Bond ETF",
  GLD: "SPDR Gold Shares",
};

export default function Dashboard() {
  const [cash, setCash] = useState(60_000_000);
  const [holdings, setHoldings] = useState<{
    [ticker: string]: Holding;
  }>(() => {
    const result: { [ticker: string]: Holding } = {};

    initialHoldings.forEach((holding) => {
      result[holding.ticker] = holding;
    });

    return result;
  });

  const [trades, setTrades] = useState<Trade[]>(initialTrades);
  const [showTrade, setShowTrade] = useState(false);

  const formatMoney = (value: number) =>
    value.toLocaleString("en-US", {
      style: "currency",
      currency: "USD",
      maximumFractionDigits: 0,
    });

  const portfolioValue = useMemo(() => {
    return (
      cash +
      Object.values(holdings).reduce(
        (total, holding) =>
          total + holding.shares * holding.price,
        0,
      )
    );
  }, [cash, holdings]);

  const investedValue = portfolioValue - cash;

  const totalPnl = useMemo(() => {
    return Object.values(holdings).reduce(
      (total, holding) =>
        total +
        (holding.price - holding.averageCost) * holding.shares,
      0,
    );
  }, [holdings]);

  const totalReturn =
    ((portfolioValue - 100_000_000) / 100_000_000) * 100;

  const handleTrade = (trade: {
    action: TradeAction;
    ticker: string;
    shares: number;
    price: number;
    rationale: string;
  }) => {
    const transactionValue = trade.shares * trade.price;

    setHoldings((current) => {
      const updated = { ...current };
      const existing = updated[trade.ticker];

      if (trade.action === "BUY") {
        if (existing) {
          const totalExistingCost =
            existing.averageCost * existing.shares;

          const totalNewCost = trade.price * trade.shares;

          const totalShares =
            existing.shares + trade.shares;

          updated[trade.ticker] = {
            ...existing,
            shares: totalShares,
            price: trade.price,
            averageCost:
              (totalExistingCost + totalNewCost) /
              totalShares,
          };
        } else {
          updated[trade.ticker] = {
            ticker: trade.ticker,
            name:
              securityNames[trade.ticker] ||
              `${trade.ticker} Security`,
            price: trade.price,
            shares: trade.shares,
            averageCost: trade.price,
          };
        }
      }

      if (trade.action === "SELL" && existing) {
        const remainingShares =
          existing.shares - trade.shares;

        if (remainingShares <= 0) {
          delete updated[trade.ticker];
        } else {
          updated[trade.ticker] = {
            ...existing,
            shares: remainingShares,
            price: trade.price,
          };
        }
      }

      return updated;
    });

    setCash((currentCash) => {
      if (trade.action === "BUY") {
        return currentCash - transactionValue;
      }

      return currentCash + transactionValue;
    });

    setTrades((currentTrades) => [
      {
        ...trade,
        time: "Just now",
      },
      ...currentTrades,
    ]);
  };

  const holdingRows = Object.values(holdings);

  return (
    <main
      className={`${bodyFont.className} min-h-screen bg-[#F5F3EE] text-[#1E2933]`}
    >
      {/* Header */}
      <header className="border-b border-[#D8D4CC] bg-white">
        <div className="mx-auto flex max-w-[1500px] items-center justify-between px-6 py-5 md:px-10">
          <div className="flex items-center gap-4">
            <div className="flex h-10 w-10 items-center justify-center border border-[#750014] text-xs font-bold text-[#750014]">
              FFS
            </div>

            <div>
              <p className="text-sm font-bold text-[#750014]">
                Fordham Finance Society
              </p>

              <p className="text-[10px] uppercase tracking-[0.15em] text-[#5A6675]">
                Investment Management Challenge
              </p>
            </div>
          </div>

          <div className="flex items-center gap-6">
            <div className="hidden text-right md:block">
              <p className="text-xs font-bold">Team 07</p>

              <p className="text-[10px] text-[#5A6675]">
                Active Participant
              </p>
            </div>

            <button className="text-xs font-semibold uppercase tracking-wider text-[#5A6675] hover:text-[#750014]">
              Log Out
            </button>
          </div>
        </div>
      </header>

      {/* Main */}
      <div className="mx-auto max-w-[1500px] px-6 py-10 md:px-10">
        {/* Status */}
        <div className="flex flex-col justify-between gap-4 border-b border-[#D8D4CC] pb-8 md:flex-row md:items-end">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#750014]">
              Investment Management Challenge
            </p>

            <h1 className="mt-2 text-4xl font-bold tracking-tight">
              Team 07 Portfolio
            </h1>
          </div>

          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#2F6B45]">
              <span className="h-2 w-2 rounded-full bg-[#2F6B45]" />
              Market Open
            </div>

            <div className="border-l border-[#D8D4CC] pl-4 text-xs font-semibold uppercase tracking-wider text-[#5A6675]">
              Day 1 / 14
            </div>
          </div>
        </div>

        {/* Metrics */}
        <div className="grid border-b border-[#D8D4CC] md:grid-cols-3">
          <div className="border-[#D8D4CC] py-8 md:border-r md:pr-8">
            <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-[#5A6675]">
              Portfolio Value
            </p>

            <p className="mt-2 text-4xl font-bold">
              {formatMoney(portfolioValue)}
            </p>
          </div>

          <div className="border-[#D8D4CC] py-8 md:border-r md:px-8">
            <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-[#5A6675]">
              Total P&amp;L
            </p>

            <p
              className={`mt-2 text-4xl font-bold ${
                totalPnl >= 0
                  ? "text-[#2F6B45]"
                  : "text-[#750014]"
              }`}
            >
              {totalPnl >= 0 ? "+" : ""}
              {formatMoney(totalPnl)}
            </p>
          </div>

          <div className="py-8 md:pl-8">
            <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-[#5A6675]">
              Total Return
            </p>

            <p
              className={`mt-2 text-4xl font-bold ${
                totalReturn >= 0
                  ? "text-[#2F6B45]"
                  : "text-[#750014]"
              }`}
            >
              {totalReturn >= 0 ? "+" : ""}
              {totalReturn.toFixed(2)}%
            </p>
          </div>
        </div>

        {/* Performance */}
        <section className="border-b border-[#D8D4CC] py-10">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#750014]">
                Performance
              </p>

              <h2 className="mt-1 text-xl font-bold">
                Portfolio Value
              </h2>
            </div>

            <p className="text-xs text-[#5A6675]">
              Since inception
            </p>
          </div>

          <div className="mt-8 flex h-64 items-end gap-3 border-b border-l border-[#D8D4CC] px-4 pb-0">
            {[100, 100, 101, 100, 102, 101, 103, 104, 103, 105, 106, 107].map(
              (height, index) => (
                <div
                  key={index}
                  className="flex-1 bg-[#750014] opacity-80"
                  style={{
                    height: `${height - 95}0%`,
                  }}
                />
              ),
            )}
          </div>

          <div className="mt-3 flex justify-between text-[10px] uppercase tracking-wider text-[#5A6675]">
            <span>Day 1</span>
            <span>Day 7</span>
            <span>Day 14</span>
          </div>
        </section>

        {/* Allocation + Cash */}
        <section className="grid border-b border-[#D8D4CC] md:grid-cols-2">
          <div className="border-[#D8D4CC] py-10 md:border-r md:pr-10">
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#750014]">
              Asset Allocation
            </p>

            <div className="mt-6 space-y-5">
              {[
                ["Invested", investedValue],
                ["Cash", cash],
              ].map(([asset, value]) => {
                const percentage =
                  portfolioValue > 0
                    ? ((value as number) / portfolioValue) * 100
                    : 0;

                return (
                  <div key={asset as string}>
                    <div className="flex justify-between text-sm">
                      <span>{asset as string}</span>

                      <span className="font-semibold">
                        {percentage.toFixed(1)}%
                      </span>
                    </div>

                    <div className="mt-2 h-1.5 bg-[#DEDAD2]">
                      <div
                        className="h-full bg-[#750014]"
                        style={{
                          width: `${percentage}%`,
                        }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="py-10 md:pl-10">
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#750014]">
              Available Capital
            </p>

            <p className="mt-4 text-5xl font-bold">
              {formatMoney(cash)}
            </p>

            <p className="mt-2 text-sm text-[#5A6675]">
              Available cash for new investments
            </p>

            <button
              onClick={() => setShowTrade(true)}
              className="mt-8 bg-[#750014] px-7 py-3.5 text-xs font-bold uppercase tracking-[0.1em] text-white transition hover:bg-[#5B0010]"
            >
              + Make a Trade
            </button>
          </div>
        </section>

        {/* Holdings */}
        <section className="py-10">
          <div className="flex items-end justify-between">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#750014]">
                Portfolio
              </p>

              <h2 className="mt-1 text-xl font-bold">
                Holdings
              </h2>
            </div>

            <p className="text-xs text-[#5A6675]">
              {holdingRows.length} positions
            </p>
          </div>

          <div className="mt-6 overflow-x-auto">
            <table className="w-full min-w-[800px] text-left">
              <thead className="border-y border-[#D8D4CC] text-[10px] uppercase tracking-[0.14em] text-[#5A6675]">
                <tr>
                  <th className="py-4">Security</th>
                  <th className="py-4">Price</th>
                  <th className="py-4">Shares</th>
                  <th className="py-4">Value</th>
                  <th className="py-4">Weight</th>
                  <th className="py-4 text-right">P&amp;L</th>
                </tr>
              </thead>

              <tbody>
                {holdingRows.map((holding) => {
                  const value =
                    holding.shares * holding.price;

                  const pnl =
                    (holding.price - holding.averageCost) *
                    holding.shares;

                  const weight =
                    portfolioValue > 0
                      ? (value / portfolioValue) * 100
                      : 0;

                  return (
                    <tr
                      key={holding.ticker}
                      className="border-b border-[#E1DED7]"
                    >
                      <td className="py-5">
                        <div className="font-bold">
                          {holding.ticker}
                        </div>

                        <div className="mt-1 text-xs text-[#5A6675]">
                          {holding.name}
                        </div>
                      </td>

                      <td className="py-5 text-sm">
                        {formatMoney(holding.price)}
                      </td>

                      <td className="py-5 text-sm">
                        {holding.shares.toLocaleString()}
                      </td>

                      <td className="py-5 text-sm">
                        {formatMoney(value)}
                      </td>

                      <td className="py-5 text-sm">
                        {weight.toFixed(1)}%
                      </td>

                      <td
                        className={`py-5 text-right text-sm font-semibold ${
                          pnl >= 0
                            ? "text-[#2F6B45]"
                            : "text-[#750014]"
                        }`}
                      >
                        {pnl >= 0 ? "+" : ""}
                        {formatMoney(pnl)}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </section>

        {/* Recent Trades */}
        <section className="border-t border-[#D8D4CC] py-10">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#750014]">
              Activity
            </p>

            <h2 className="mt-1 text-xl font-bold">
              Recent Trades
            </h2>
          </div>

          <div className="mt-6 overflow-x-auto">
            <table className="w-full min-w-[700px] text-left">
              <thead className="border-y border-[#D8D4CC] text-[10px] uppercase tracking-[0.14em] text-[#5A6675]">
                <tr>
                  <th className="py-4">Action</th>
                  <th className="py-4">Security</th>
                  <th className="py-4">Shares</th>
                  <th className="py-4">Price</th>
                  <th className="py-4 text-right">Time</th>
                </tr>
              </thead>

              <tbody>
                {trades.map((trade, index) => (
                  <tr
                    key={`${trade.ticker}-${index}`}
                    className="border-b border-[#E1DED7]"
                  >
                    <td className="py-5">
                      <span
                        className={
                          trade.action === "BUY"
                            ? "font-bold text-[#2F6B45]"
                            : "font-bold text-[#750014]"
                        }
                      >
                        {trade.action}
                      </span>
                    </td>

                    <td className="py-5 font-semibold">
                      {trade.ticker}
                    </td>

                    <td className="py-5 text-sm">
                      {trade.shares.toLocaleString()}
                    </td>

                    <td className="py-5 text-sm">
                      {formatMoney(trade.price)}
                    </td>

                    <td className="py-5 text-right text-sm text-[#5A6675]">
                      {trade.time}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      </div>

      {/* Trade Modal */}
      <TradeModal
        isOpen={showTrade}
        onClose={() => setShowTrade(false)}
        cash={cash}
        onTrade={handleTrade}
      />
    </main>
  );
}