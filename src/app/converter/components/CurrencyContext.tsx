"use client";

import { createContext, ReactNode, useContext, useState } from "react";
import { FiatCurrency } from "./CurrencyConverter";
import { FiatCurrencyResponseData } from "../page";
import { formatFiatCurrencies } from "../../../utilities/helpers";
import { DEFAULT_CURRENCY, DEFAULT_TARGET_CURRENCY } from "@/app/globals";
import { HistoryEntry } from "./ConversionHistory";

type Props = {
  children: ReactNode;
  currencyData: FiatCurrencyResponseData;
};

export type CurrencyContextType = {
  conversionRate: number;
  setConversionRate: (r: number) => void;
  convertedValue: number;
  setConvertedValue: (v: number) => void;
  currencyData: FiatCurrencyResponseData;
  fromAmount: number;
  setFromAmount: (a: number) => void;
  fromFiatCurrency: string;
  setFromFiatCurrency: (c: string) => void;
  targetFiatCurrency: string;
  setTargetFiatCurrency: (c: string) => void;
  fiatCurrencyList: FiatCurrency[];
  history: HistoryEntry[];
  setHistory: (h: HistoryEntry[]) => void;
};

export const CurrencyContext = createContext<CurrencyContextType | undefined>(
  undefined
);

export const useCurrencyContext = () => useContext(CurrencyContext);

export const CurrencyContextProvider = ({ children, currencyData }: Props) => {
  const [conversionRate, setConversionRate] = useState(0);
  const [convertedValue, setConvertedValue] = useState(0);
  const [fromAmount, setFromAmount] = useState(1);
  const [fromFiatCurrency, setFromFiatCurrency] = useState(DEFAULT_CURRENCY);
  const [targetFiatCurrency, setTargetFiatCurrency] = useState(
    DEFAULT_TARGET_CURRENCY
  );
  const fiatCurrencyList = formatFiatCurrencies(currencyData);
  const [history, setHistory] = useState<HistoryEntry[]>([]);

  return (
    <CurrencyContext.Provider
      value={{
        conversionRate,
        setConversionRate,
        convertedValue,
        setConvertedValue,
        currencyData,
        fromAmount,
        setFromAmount,
        fromFiatCurrency,
        setFromFiatCurrency,
        targetFiatCurrency,
        setTargetFiatCurrency,
        fiatCurrencyList,
        history,
        setHistory,
      }}
    >
      {children}
    </CurrencyContext.Provider>
  );
};
