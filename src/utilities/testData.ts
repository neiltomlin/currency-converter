import { CurrencyContextType } from "@/app/converter/components/CurrencyContext";
import { formatFiatCurrencies } from "@/utilities/helpers";
import { FiatCurrencyResponseData } from "@/app/converter/page";
import { DEFAULT_CURRENCY, DEFAULT_TARGET_CURRENCY } from "@/app/globals";

export const mockedCurrencyData: FiatCurrencyResponseData = {
  1: {
    id: 46,
    name: "Euro",
    short_code: "EUR",
    code: "978",
    precision: 2,
    subunit: 100,
    symbol: "\u20ac",
    symbol_first: true,
    decimal_mark: ",",
    thousands_separator: ".",
  },
  2: {
    id: 49,
    name: "Pound Sterling",
    short_code: "GBP",
    code: "826",
    precision: 2,
    subunit: 100,
    symbol: "\u00a3",
    symbol_first: true,
    decimal_mark: ".",
    thousands_separator: ",",
  },
  3: {
    id: 147,
    name: "US Dollar",
    short_code: "USD",
    code: "840",
    precision: 2,
    subunit: 100,
    symbol: "$",
    symbol_first: true,
    decimal_mark: ".",
    thousands_separator: ",",
  },
};

const mockFormattedFiatCurrencies = formatFiatCurrencies(mockedCurrencyData);

export const mockedCurrencyContext: CurrencyContextType = {
  currencyData: mockedCurrencyData,
  fromFiatCurrency: DEFAULT_CURRENCY,
  setFromFiatCurrency: jest.fn,
  targetFiatCurrency: DEFAULT_TARGET_CURRENCY,
  setTargetFiatCurrency: jest.fn,
  fiatCurrencyList: mockFormattedFiatCurrencies,
  conversionRate: 1.3456789,
  setConversionRate: jest.fn,
  fromAmount: 5,
  setFromAmount: jest.fn,
  convertedValue: 6.7283945,
  setConvertedValue: jest.fn(),
  history: [],
  setHistory: jest.fn()
};

export const mockedInitialContext: CurrencyContextType = {
  currencyData: mockedCurrencyData,
  fromFiatCurrency: DEFAULT_CURRENCY,
  setFromFiatCurrency: jest.fn,
  targetFiatCurrency: DEFAULT_TARGET_CURRENCY,
  setTargetFiatCurrency: jest.fn,
  fiatCurrencyList: mockFormattedFiatCurrencies,
  conversionRate: 0,
  setConversionRate: jest.fn,
  fromAmount: 1,
  setFromAmount: jest.fn,
  convertedValue: 0,
  setConvertedValue: jest.fn(),
  history: [],
  setHistory: jest.fn()
};
