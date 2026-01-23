import { PageH2 } from "@/app/components";
import { useCurrencyContext } from "./CurrencyContext";
import { HISTORY_MAX_LENGTH } from "@/app/globals";

export type HistoryEntry = {
  fromAmount: string;
  convertedAmount: string;
  fromCurrency: string;
  targetCurrency: string;
};

export type UpdateHistoryParams = {
  entry: HistoryEntry;
  history: HistoryEntry[];
  setHistory: (h: HistoryEntry[]) => void;
};

export const updateHistory = ({
  entry,
  history,
  setHistory,
}: UpdateHistoryParams) => {
  if (history.length >= HISTORY_MAX_LENGTH) {
    history.pop();
  }
  history.unshift(entry);
  setHistory([...history]);
};

export const ConversionHistory = () => {
  const currencyContext = useCurrencyContext();

  if (!currencyContext) {
    return;
  }

  const { history } = currencyContext;

  return (
    <>
      <PageH2 className="mb-2">History</PageH2>
      <p className="mb-2">Shows up to {HISTORY_MAX_LENGTH} previous searches</p>
      <div className="flex flex-col gap-2 md:flex-row">
        {history?.map((h, index) => {
          return (
            <div
              className="bg-blue-400 rounded-sm p-1 w-full md:w-1/5"
              key={index}
            >
              <p>
                {h.fromAmount}
                <span className="text-xs">{h.fromCurrency}</span> =
              </p>
              <p className="font-bold w-100% text-center">
                {h.convertedAmount}
                <span className="text-xs">{h.targetCurrency}</span>
              </p>
            </div>
          );
        })}
      </div>
    </>
  );
};
