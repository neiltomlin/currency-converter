import { render, screen } from "@testing-library/react";
import { PageTitle } from "../PageTitle";

describe("PageTitle", () => {
  it("renders heading level 1 with children", () => {
    render(<PageTitle>Heading Level 1</PageTitle>);

    const h1 = screen.getByRole("heading", { level: 1 });

    expect(h1.textContent).toBe("Heading Level 1");
  });
  it("matches the snapshot", () => {
    const { asFragment } = render(<PageTitle>Heading Level 1</PageTitle>);

    expect(asFragment()).toMatchSnapshot();
  });
});
