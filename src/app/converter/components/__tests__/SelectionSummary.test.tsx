import { render, screen } from "@testing-library/react";
import { SelectionSummary } from "../SelectionSummary";
import { useCurrencyContext } from "../CurrencyContext";
import { mockedCurrencyContext } from "@/utilities/testData";

jest.mock("../CurrencyContext");

describe("SelectionSummary", () => {
  beforeEach(() => {
    (useCurrencyContext as jest.Mock).mockReturnValue(mockedCurrencyContext);
  });
  it("renders the long form of the currency selections", () => {
    render(<SelectionSummary />);

    const longSummary = screen.getByText("Pound Sterling to US Dollar");
    expect(longSummary).toBeInTheDocument();
  });
  it("matches the snapshot", () => {
    const { asFragment } = render(<SelectionSummary />);

    expect(asFragment()).toMatchSnapshot();
  });
});
