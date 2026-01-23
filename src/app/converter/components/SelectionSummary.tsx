import { useCurrencyContext } from "./CurrencyContext";

export const SelectionSummary = () => {
  const currencyContext = useCurrencyContext();

  if (!currencyContext) {
    return;
  }

  const { fromFiatCurrency, targetFiatCurrency, fiatCurrencyList } =
    currencyContext;

  const longFrom = fiatCurrencyList.find(
    (cur) => cur.shortCode === fromFiatCurrency
  )?.name;
  const longTo = fiatCurrencyList.find(
    (cur) => cur.shortCode === targetFiatCurrency
  )?.name;

  return (
    <div>
      <p className="font-bold">Your selections: </p>
      <p>
        {longFrom} to {longTo}
      </p>
    </div>
  );
};
