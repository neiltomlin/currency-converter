import { render, screen } from "@testing-library/react";
import { PageH2 } from "../PageH2";

describe("PageH2", () => {
  it("renders heading level 2 with child", () => {
    render(<PageH2>Heading Level 2</PageH2>);

    const h2 = screen.getByRole("heading", { level: 2 });

    expect(h2.textContent).toBe("Heading Level 2");
  });
  it("matches the snapshot", () => {
    const { asFragment } = render(<PageH2>Heading Level 2</PageH2>);

    expect(asFragment()).toMatchSnapshot();
  });
});
