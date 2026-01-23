import { render, screen } from "@testing-library/react";
import { AmountField } from "../AmountField";
import { useCurrencyContext } from "../CurrencyContext";
import {
  mockedCurrencyContext,
  mockedInitialContext,
} from "@/utilities/testData";

jest.mock("../CurrencyContext");

describe("AmountField", () => {
  it("renders with the expected default value", () => {
    (useCurrencyContext as jest.Mock).mockReturnValue(mockedInitialContext);
    render(<AmountField />);
    const amountField = screen.getByRole("spinbutton", { name: /Amount/ });

    expect(amountField).toBeInTheDocument();
    expect(amountField).toHaveValue(1);
  });
  it("matches the snapshot", () => {
    (useCurrencyContext as jest.Mock).mockReturnValue(mockedCurrencyContext);
    const { asFragment } = render(<AmountField />);

    expect(asFragment()).toMatchSnapshot();
  });
});
