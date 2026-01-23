import { useCurrencyContext } from "./CurrencyContext";
import { CurrencyOptions } from "./CurrencyOptions";

export const FromField = () => {
  const currencyContext = useCurrencyContext();

  if (!currencyContext) {
    return;
  }

  const {
    fromFiatCurrency,
    setFromFiatCurrency,
    fiatCurrencyList,
    setConversionRate,
    setConvertedValue,
  } = currencyContext;

  const handleFromCurrencyChange = (
    e: React.ChangeEvent<HTMLSelectElement>
  ) => {
    setFromFiatCurrency(e.target.value);
    setConversionRate(0);
    setConvertedValue(0);
  };

  return (
    <div className="flex flex-col gap-1">
      <label htmlFor="fromCurrency" className="font-bold">
        From:
      </label>
      <select
        name="fromCurrency"
        id="fromCurrency"
        className="bg-gray-50 border border-gray-300 text-sm rounded-md block w-full p-2.5 dark:bg-gray-800 dark:border-gray-500"
        value={fromFiatCurrency}
        onChange={handleFromCurrencyChange}
      >
        <CurrencyOptions currencyList={fiatCurrencyList} />
      </select>
    </div>
  );
};
