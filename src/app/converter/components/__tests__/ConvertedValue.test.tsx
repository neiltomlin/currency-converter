import { render, screen } from "@testing-library/react";
import { ConvertedValue } from "../ConvertedValue";
import { useCurrencyContext } from "../CurrencyContext";
import { mockedCurrencyContext } from "@/utilities/testData";

jest.mock("../CurrencyContext");

describe("ConvertedValue", () => {
  beforeEach(() => {
    (useCurrencyContext as jest.Mock).mockReturnValue(mockedCurrencyContext);
  });
  it("renders the rounded converted value", () => {
    render(<ConvertedValue />);

    const convertedValue = screen.getByText("6.73");
    const currency = screen.getByText("USD");
    expect(convertedValue).toBeInTheDocument();
    expect(currency).toBeInTheDocument();
  });
  it("does not show the value without rounding", () => {
    render(<ConvertedValue />);

    const unroundedValue = screen.queryByText("6.7283945");
    expect(unroundedValue).not.toBeInTheDocument();
  });
  it("matches the snapshot", () => {
    const { asFragment } = render(<ConvertedValue />);

    expect(asFragment()).toMatchSnapshot();
  });
});
