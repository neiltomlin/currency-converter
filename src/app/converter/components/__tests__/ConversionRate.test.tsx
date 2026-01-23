import { render, screen } from "@testing-library/react";
import { ConversionRate } from "../ConversionRate";
import { useCurrencyContext } from "../CurrencyContext";
import {
  mockedCurrencyContext,
  mockedInitialContext,
} from "@/utilities/testData";

jest.mock("../CurrencyContext");

describe("ConversionRate", () => {
  beforeEach(() => {
    (useCurrencyContext as jest.Mock).mockReturnValue(mockedCurrencyContext);
  });
  it("renders the unrounded conversion rate", () => {
    render(<ConversionRate />);

    const baseValue = screen.getByText("1");
    const baseCurrency = screen.getByText("GBP");
    const rate = screen.getByText("1.3456789");
    const targetCurrency = screen.getByText("USD");

    expect(baseValue).toBeInTheDocument();
    expect(baseCurrency).toBeInTheDocument();
    expect(rate).toBeInTheDocument();
    expect(targetCurrency).toBeInTheDocument();
  });
  it("shows the prompt in the initial state", () => {
    (useCurrencyContext as jest.Mock).mockReturnValue(mockedInitialContext);
    render(<ConversionRate />);

    const longSummary = screen.getByText(
      "Submit your selections to view this conversion rate."
    );
    expect(longSummary).toBeInTheDocument();
  });
  it("matches the snapshot", () => {
    const { asFragment } = render(<ConversionRate />);

    expect(asFragment()).toMatchSnapshot();
  });
});
