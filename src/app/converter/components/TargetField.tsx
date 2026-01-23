import { useCurrencyContext } from "./CurrencyContext";
import { CurrencyOptions } from "./CurrencyOptions";

export const TargetField = () => {
  const currencyContext = useCurrencyContext();

  if (!currencyContext) {
    return;
  }

  const {
    targetFiatCurrency,
    setTargetFiatCurrency,
    fiatCurrencyList,
    setConversionRate,
    setConvertedValue,
  } = currencyContext;

  const handleTargetChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    setTargetFiatCurrency(e.target.value);
    setConversionRate(0);
    setConvertedValue(0);
  };

  return (
    <div className="flex flex-col gap-1">
      <label htmlFor="targetCurrency" className="font-bold">
        To:
      </label>
      <select
        name="targetCurrency"
        id="targetCurrency"
        className="bg-gray-50 border border-gray-300 text-sm rounded-md block w-full p-2.5 dark:bg-gray-800 dark:border-gray-500"
        value={targetFiatCurrency}
        onChange={handleTargetChange}
      >
        <CurrencyOptions currencyList={fiatCurrencyList} />
      </select>
    </div>
  );
};
