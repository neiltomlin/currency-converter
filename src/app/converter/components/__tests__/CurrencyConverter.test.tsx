import { render, screen } from "@testing-library/react";
import { CurrencyConverter } from "../CurrencyConverter";
import { useCurrencyContext } from "../CurrencyContext";
import {
  mockedCurrencyContext,
  mockedInitialContext,
} from "@/utilities/testData";

jest.mock("../CurrencyContext");

describe("CurrencySelection", () => {
  beforeEach(() => {
    (useCurrencyContext as jest.Mock).mockReturnValue(mockedCurrencyContext);
  });
  it("renders the expected default values", () => {
    render(<CurrencyConverter />);
    const fromField = screen.getByRole("combobox", { name: /From/ });
    const toField = screen.getByRole("combobox", { name: /To/ });
    const selections = screen.getAllByRole("option", { selected: true });

    expect(fromField).toBeInTheDocument();
    expect(toField).toBeInTheDocument();
    expect(selections[0]).toHaveValue("GBP");
    expect(selections[1]).toHaveValue("USD");
  });
  it("shows the long summary", () => {
    render(<CurrencyConverter />);
    const summaryText = screen.getByText("Pound Sterling to US Dollar");

    expect(summaryText).toBeInTheDocument();
  });
  it("shows the prompt to begin", () => {
    (useCurrencyContext as jest.Mock).mockReturnValue(mockedInitialContext);
    render(<CurrencyConverter />);
    const prompt = screen.getByText(
      "Submit your selections to view this conversion rate."
    );

    expect(prompt).toBeInTheDocument();
  });
});
