import { FiatCurrency } from "../app/converter/components/CurrencyConverter";
import {
  FiatCurrencyResponseData,
  FiatCurrencyFull,
} from "../app/converter/page";

const mapToArray = (
  currencyJson: FiatCurrencyResponseData
): FiatCurrencyFull[] => {
  return Object.values(currencyJson);
};

export const formatFiatCurrencies = (
  currencyJson: FiatCurrencyResponseData
): FiatCurrency[] => {
  const currencyList = mapToArray(currencyJson);
  return currencyList.map((currency) => ({
    id: currency.id,
    name: currency.name,
    shortCode: currency.short_code,
  }));
};
