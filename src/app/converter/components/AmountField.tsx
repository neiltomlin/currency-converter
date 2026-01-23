import { useCurrencyContext } from "./CurrencyContext";

export const AmountField = () => {
  const currencyContext = useCurrencyContext();

  if (!currencyContext) {
    return;
  }

  const { fromAmount, setFromAmount, conversionRate, setConvertedValue } =
    currencyContext;

  const handleAmountChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const amount = Number(e.target.value);
    setFromAmount(amount);

    if (conversionRate) {
      setConvertedValue(amount * conversionRate);
    }
  };

  return (
    <div className="flex flex-col gap-1 mt-4">
      <label htmlFor="fromAmount" className="font-bold">
        Amount:
      </label>
      <input
        name="fromAmount"
        id="fromAmount"
        type="number"
        step="0.01"
        className="bg-gray-50 border border-gray-300 text-sm rounded-md block w-full p-2.5 dark:bg-gray-800 dark:border-gray-500"
        defaultValue={fromAmount}
        onChange={handleAmountChange}
      />
    </div>
  );
};
