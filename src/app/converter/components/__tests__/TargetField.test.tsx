import { render, screen } from "@testing-library/react";
import { TargetField } from "../TargetField";
import { useCurrencyContext } from "../CurrencyContext";
import { mockedCurrencyContext } from "@/utilities/testData";

jest.mock("../CurrencyContext");

describe("TargetField", () => {
  beforeEach(() => {
    (useCurrencyContext as jest.Mock).mockReturnValue(mockedCurrencyContext);
  });
  it("renders with the expected default value", () => {
    render(<TargetField />);
    const toField = screen.getByRole("combobox", { name: /To/ });
    const selection = screen.getByRole("option", { selected: true });

    expect(toField).toBeInTheDocument();
    expect(selection).toHaveValue("USD");
  });
  it("matches the snapshot", () => {
    const { asFragment } = render(<TargetField />);

    expect(asFragment()).toMatchSnapshot();
  });
});
