import { PageTitle, PageWrapper } from "@/app/components";
import { getCurrencies } from "@/requests/currency";

import { CurrencyContextProvider } from "./components/CurrencyContext";
import { CurrencyConverter } from "./components/CurrencyConverter";

export type FiatCurrencyFull = {
  id: number;
  name: string;
  short_code: string;
  code: string;
  precision: number;
  subunit: number;
  symbol: string;
  symbol_first: boolean;
  decimal_mark: string;
  thousands_separator: string;
};

export type FiatCurrencyResponseData = Record<number, FiatCurrencyFull>;

const Converter = async () => {
  const currencyData = await getCurrencies();

  return (
    <PageWrapper>
      <main className="w-full">
        <PageTitle>Currency Converter</PageTitle>
        <CurrencyContextProvider currencyData={currencyData}>
          <CurrencyConverter />
        </CurrencyContextProvider>
      </main>
    </PageWrapper>
  );
};

export default Converter;
