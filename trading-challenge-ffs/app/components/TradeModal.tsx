"use client";

import { useEffect, useMemo, useState } from "react";

type TradeAction = "BUY" | "SELL";

type TradeModalProps = {
  isOpen: boolean;
  onClose: () => void;
  cash: number;
  onTrade: (trade: {
    action: TradeAction;
    ticker: string;
    shares: number;
    price: number;
    rationale: string;
  }) => void;
};

const marketPrices: Record<string, number> = {
  AAPL: 229.35,
  MSFT: 511.28,
  NVDA: 181.24,
  AMZN: 232.12,
  GOOGL: 207.95,
  META: 752.41,
  TSLA: 339.15,
  AVGO: 342.66,
  JPM: 304.21,
  VOO: 521.42,
  SPY: 646.83,
  QQQ: 575.14,
  TLT: 88.91,
  GLD: 382.17,
};

export default function TradeModal({
  isOpen,
  onClose,
  cash,
  onTrade,
}: TradeModalProps) {
  const [action, setAction] = useState<TradeAction>("BUY");
  const [ticker, setTicker] = useState("");
  const [shares, setShares] = useState("");
  const [rationale, setRationale] = useState("");
  const [error, setError] = useState("");
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (!isOpen) {
      setAction("BUY");
      setTicker("");
      setShares("");
      setRationale("");
      setError("");
      setSubmitted(false);
    }
  }, [isOpen]);

  const normalizedTicker = ticker.trim().toUpperCase();

  const price = marketPrices[normalizedTicker];

  const shareCount = Number(shares);

  const tradeValue = useMemo(() => {
    if (!price || !shareCount || shareCount <= 0) {
      return 0;
    }

    return price * shareCount;
  }, [price, shareCount]);

  const formattedMoney = (value: number) =>
    value.toLocaleString("en-US", {
      style: "currency",
      currency: "USD",
      maximumFractionDigits: 2,
    });

  const handleSubmit = () => {
    setError("");

    if (!normalizedTicker) {
      setError("Enter a ticker symbol.");
      return;
    }

    if (!price) {
      setError(
        "Ticker not found. Try a supported security such as AAPL, MSFT, NVDA, VOO, SPY, QQQ, or TLT.",
      );
      return;
    }

    if (!Number.isInteger(shareCount) || shareCount <= 0) {
      setError("Enter a positive whole number of shares.");
      return;
    }

    if (!rationale.trim()) {
      setError("Please provide an investment rationale.");
      return;
    }

    if (action === "BUY" && tradeValue > cash) {
      setError("Insufficient cash for this trade.");
      return;
    }

    onTrade({
      action,
      ticker: normalizedTicker,
      shares: shareCount,
      price,
      rationale: rationale.trim(),
    });

    setSubmitted(true);
  };

  if (!isOpen) {
    return null;
  }

  if (submitted) {
    return (
      <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 px-6">
        <div className="w-full max-w-lg bg-white p-8 shadow-2xl">
          <div className="border-b border-[#D8D4CC] pb-6">
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#750014]">
              Trade Confirmed
            </p>

            <h2 className="mt-2 text-3xl font-bold">
              {action} {shareCount.toLocaleString()} {normalizedTicker}
            </h2>
          </div>

          <div className="mt-6 space-y-4">
            <div className="flex justify-between text-sm">
              <span className="text-[#5A6675]">Execution Price</span>
              <span className="font-semibold">
                {formattedMoney(price)}
              </span>
            </div>

            <div className="flex justify-between text-sm">
              <span className="text-[#5A6675]">Transaction Value</span>
              <span className="font-semibold">
                {formattedMoney(tradeValue)}
              </span>
            </div>

            <div className="border-t border-[#D8D4CC] pt-4">
              <p className="text-[10px] font-bold uppercase tracking-[0.15em] text-[#5A6675]">
                Investment Rationale
              </p>

              <p className="mt-2 text-sm leading-6 text-[#1E2933]">
                {rationale}
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="mt-8 w-full bg-[#750014] py-4 text-xs font-bold uppercase tracking-[0.1em] text-white transition hover:bg-[#5B0010]"
          >
            Return to Portfolio
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 px-6">
      <div className="w-full max-w-lg bg-white p-8 shadow-2xl">
        <div className="flex items-start justify-between border-b border-[#D8D4CC] pb-6">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#750014]">
              Trading
            </p>

            <h2 className="mt-2 text-3xl font-bold">
              Make a Trade
            </h2>

            <p className="mt-2 text-xs text-[#5A6675]">
              Available cash: {formattedMoney(cash)}
            </p>
          </div>

          <button
            onClick={onClose}
            className="text-2xl leading-none text-[#5A6675] transition hover:text-[#750014]"
            aria-label="Close"
          >
            ×
          </button>
        </div>

        {/* Buy / Sell */}
        <div className="mt-7 grid grid-cols-2 border border-[#C9C5BD]">
          <button
            onClick={() => {
              setAction("BUY");
              setError("");
            }}
            className={`py-3 text-xs font-bold uppercase tracking-[0.12em] transition ${
              action === "BUY"
                ? "bg-[#750014] text-white"
                : "bg-white text-[#5A6675] hover:bg-[#F5F3EE]"
            }`}
          >
            Buy
          </button>

          <button
            onClick={() => {
              setAction("SELL");
              setError("");
            }}
            className={`border-l border-[#C9C5BD] py-3 text-xs font-bold uppercase tracking-[0.12em] transition ${
              action === "SELL"
                ? "bg-[#1E2933] text-white"
                : "bg-white text-[#5A6675] hover:bg-[#F5F3EE]"
            }`}
          >
            Sell
          </button>
        </div>

        <div className="mt-6 space-y-5">
          {/* Ticker */}
          <div>
            <label className="text-[10px] font-bold uppercase tracking-[0.15em] text-[#1E2933]">
              Ticker
            </label>

            <input
              value={ticker}
              onChange={(event) => {
                setTicker(event.target.value.toUpperCase());
                setError("");
              }}
              placeholder="e.g. AAPL"
              maxLength={6}
              className="mt-2 w-full border border-[#C9C5BD] bg-white px-4 py-3 text-sm uppercase outline-none transition focus:border-[#750014]"
            />

            {price && (
              <p className="mt-2 text-xs text-[#2F6B45]">
                Current price: {formattedMoney(price)}
              </p>
            )}
          </div>

          {/* Shares */}
          <div>
            <label className="text-[10px] font-bold uppercase tracking-[0.15em] text-[#1E2933]">
              Number of Shares
            </label>

            <input
              value={shares}
              onChange={(event) => {
                setShares(event.target.value.replace(/\D/g, ""));
                setError("");
              }}
              placeholder="e.g. 5,000"
              inputMode="numeric"
              className="mt-2 w-full border border-[#C9C5BD] bg-white px-4 py-3 text-sm outline-none transition focus:border-[#750014]"
            />
          </div>

          {/* Trade Value */}
          {tradeValue > 0 && (
            <div className="border border-[#D8D4CC] bg-[#F5F3EE] p-4">
              <div className="flex items-center justify-between">
                <span className="text-xs uppercase tracking-wider text-[#5A6675]">
                  Estimated Transaction Value
                </span>

                <span className="text-lg font-bold">
                  {formattedMoney(tradeValue)}
                </span>
              </div>
            </div>
          )}

          {/* Rationale */}
          <div>
            <label className="text-[10px] font-bold uppercase tracking-[0.15em] text-[#1E2933]">
              Investment Rationale
            </label>

            <textarea
              value={rationale}
              onChange={(event) => {
                setRationale(event.target.value);
                setError("");
              }}
              placeholder="Why are you making this trade?"
              rows={4}
              className="mt-2 w-full resize-none border border-[#C9C5BD] bg-white px-4 py-3 text-sm leading-6 outline-none transition focus:border-[#750014]"
            />
          </div>

          {/* Error */}
          {error && (
            <div className="border border-[#750014]/20 bg-[#750014]/5 p-3 text-xs leading-5 text-[#750014]">
              {error}
            </div>
          )}

          {/* Submit */}
          <button
            onClick={handleSubmit}
            className="w-full bg-[#750014] py-4 text-xs font-bold uppercase tracking-[0.1em] text-white transition hover:bg-[#5B0010]"
          >
            Submit {action}
          </button>
        </div>

        <p className="mt-5 text-center text-[10px] leading-5 text-[#7A8189]">
          Trades execute using the displayed simulated market price.
          Live pricing will be connected later.
        </p>
      </div>
    </div>
  );
}