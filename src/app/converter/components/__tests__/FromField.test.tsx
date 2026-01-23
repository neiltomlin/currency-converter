import { render, screen } from "@testing-library/react";
import { FromField } from "../FromField";
import { useCurrencyContext } from "../CurrencyContext";
import { mockedCurrencyContext } from "@/utilities/testData";

jest.mock("../CurrencyContext");

describe("FromField", () => {
  beforeEach(() => {
    (useCurrencyContext as jest.Mock).mockReturnValue(mockedCurrencyContext);
  });
  it("renders with the expected default value", () => {
    render(<FromField />);
    const toField = screen.getByRole("combobox", { name: /From/ });
    const selection = screen.getByRole("option", { selected: true });

    expect(toField).toBeInTheDocument();
    expect(selection).toHaveValue("GBP");
  });
  it("matches the snapshot", () => {
    const { asFragment } = render(<FromField />);

    expect(asFragment()).toMatchSnapshot();
  });
});
