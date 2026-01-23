import { render, screen } from "@testing-library/react";
import { PageSection } from "../PageSection";

describe("PageSection", () => {
  it("renders section with children", () => {
    render(
      <PageSection>
        <p>Section content</p>
        <button>Press me</button>
      </PageSection>
    );

    expect(screen.getByText("Section content")).toBeInTheDocument();
    expect(screen.getByRole("button")).toBeInTheDocument();
  });
  it("matches the snapshot", () => {
    const { asFragment } = render(
      <PageSection>
        <p>Section content</p>
        <button>Press me</button>
      </PageSection>
    );

    expect(asFragment()).toMatchSnapshot();
  });
});
