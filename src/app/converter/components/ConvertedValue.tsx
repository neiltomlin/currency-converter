import { useCurrencyContext } from "./CurrencyContext";

export const ConvertedValue = () => {
  const currencyContext = useCurrencyContext();

  if (!currencyContext) {
    return;
  }

  const { fromAmount, fromFiatCurrency, targetFiatCurrency, convertedValue } =
    currencyContext;

  const roundedValue = Math.round(convertedValue * 100) / 100;

  return (
    convertedValue !== 0 && (
      <div className="border-1 border-t-blue-400 border-b-blue-400 border-l-0 border-r-0 p-1">
        <p>
          {fromAmount}
          <span className="text-xs">{fromFiatCurrency}</span> =
        </p>
        <p className="text-blue-900 dark:text-blue-400 text-6xl font-bold">
          {roundedValue}
          <span className="text-4xl">{targetFiatCurrency}</span>
        </p>
      </div>
    )
  );
};
