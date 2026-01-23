import { FiatConversionResponseData } from "@/app/converter/components/CurrencyConverter";
import { FiatCurrencyResponseData } from "@/app/converter/page";
import {
  API_KEY,
  NEXT_SSR_CURRENCY_CACHE_INVALIDATION_TIME,
} from "@/app/globals";

export type ConversionParams = {
  fromCurrency: string;
  targetCurrency: string;
  fromAmount: string;
};

export const getCurrencies = async (): Promise<FiatCurrencyResponseData> => {
  const params = new URLSearchParams();
  params.append("api_key", API_KEY);
  params.append("type", "fiat");

  const res = await fetch(
    `https://api.currencybeacon.com/v1/currencies?${params}`,
    { next: { revalidate: NEXT_SSR_CURRENCY_CACHE_INVALIDATION_TIME } }
  );

  return res.json();
};

export const getConversion = async ({
  fromCurrency,
  targetCurrency,
  fromAmount,
}: ConversionParams): Promise<FiatConversionResponseData> => {
  const params = new URLSearchParams();
  params.append("api_key", API_KEY);
  params.append("from", String(fromCurrency));
  params.append("to", String(targetCurrency));
  params.append("amount", String(fromAmount));

  const res = await fetch(
    `https://api.currencybeacon.com/v1/convert?${params}`
  );

  return res.json();
};
