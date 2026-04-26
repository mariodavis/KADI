"use client";

type TickerProps = {
  count?: number;
};

export default function Ticker({ count = 0 }: TickerProps) {
  return <p>Verified voters: {count}</p>;
}
