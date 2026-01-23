import { FiatCurrency } from "./CurrencyConverter";

export const CurrencyOptions = ({
  currencyList,
}: {
  currencyList: FiatCurrency[];
}) => {
  return currencyList.map(
    (currency) =>
      currency.id &&
      currency.name &&
      currency.shortCode && (
        <option key={currency.id} value={currency.shortCode}>
          {`${currency.name} (${currency.shortCode})`}
        </option>
      )
  );
};
