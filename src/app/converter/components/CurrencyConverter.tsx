"use client";

import { FromField } from "./FromField";
import { TargetField } from "./TargetField";
import { useCurrencyContext } from "./CurrencyContext";
import { getConversion } from "@/requests/currency";
import { AmountField } from "./AmountField";
import { PageSection } from "@/app/components";
import { ConversionRate } from "./ConversionRate";
import { SelectionSummary } from "./SelectionSummary";
import { ConvertedValue } from "./ConvertedValue";
import { FormEvent } from "react";
import { ConversionHistory, updateHistory } from "./ConversionHistory";

export type FiatCurrency = {
  id: number;
  name: string;
  shortCode: string;
};

export type FiatConversionResponseData = {
  timestamp: number;
  date: string;
  from: string;
  to: string;
  amount: number;
  value: number;
};

export const CurrencyConverter = () => {
  const currencyContext = useCurrencyContext();

  if (!currencyContext) {
    return;
  }

  const { setConversionRate, setConvertedValue, history, setHistory } =
    currencyContext;

  const handleCurrencySubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const fromAmount = formData.get("fromAmount") as string;
    const fromCurrency = formData.get("fromCurrency") as string;
    const targetCurrency = formData.get("targetCurrency") as string;

    const data = await getConversion({
      fromAmount,
      fromCurrency,
      targetCurrency,
    });

    const { value } = data;
    setConversionRate(value / Number(fromAmount));
    setConvertedValue(value);

    const roundedValue = Math.round(value * 100) / 100;
    updateHistory({
      entry: {
        fromAmount,
        convertedAmount: String(roundedValue),
        fromCurrency,
        targetCurrency,
      },
      history,
      setHistory,
    });
  };

  return (
    <>
      <PageSection>
        <div className="flex flex-col md:flex-row gap-8">
          <form
            className="flex flex-col gap-4"
            onSubmit={(e) => handleCurrencySubmit(e)}
          >
            <AmountField />
            <FromField />
            <TargetField />
            <button
              className="mt-6 cursor-pointer font-bold inline-block bg-orange-600 text-white py-2 px-4 rounded hover:bg-orange-700 focus:bg-orange-700 transition-colors"
              type="submit"
            >
              Convert
            </button>
          </form>

          <div className="flex flex-col gap-8">
            <SelectionSummary />
            <ConvertedValue />
            <ConversionRate />
          </div>
        </div>
      </PageSection>
      <PageSection>
        <ConversionHistory />
      </PageSection>
    </>
  );
};
