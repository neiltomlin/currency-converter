import { render, screen } from "@testing-library/react";
import Home from "./page";

describe("Home", () => {
  it("renders a heading", () => {
    render(<Home />);
    const heading = screen.getByText("Currency Converter");

    expect(heading).toBeInTheDocument();
  });

  it("renders a link to the currency converter", () => {
    render(<Home />);
    const link = screen.getByRole("link", { name: /View currency converter/ });

    expect(link).toBeInTheDocument();
  });

  it("matches the snapshot", () => {
    const { asFragment } = render(<Home />);

    expect(asFragment()).toMatchSnapshot();
  });
});
