import { useCurrencyContext } from "./CurrencyContext";

export const ConversionRate = () => {
  const currencyContext = useCurrencyContext();

  if (!currencyContext) {
    return;
  }

  const { fromFiatCurrency, targetFiatCurrency, conversionRate } =
    currencyContext;

  return conversionRate !== 0 ? (
    <div>
      <p className="font-bold">Conversion rate:</p>
      <p>
        <span className="font-bold">1</span>
        <span className="text-xs">{fromFiatCurrency}</span> =
        <span className="font-bold">{` ${conversionRate}`}</span>
        <span className="text-xs">{targetFiatCurrency}</span>
      </p>
    </div>
  ) : (
    <p className="font-bold">
      Submit your selections to view this conversion rate.
    </p>
  );
};
