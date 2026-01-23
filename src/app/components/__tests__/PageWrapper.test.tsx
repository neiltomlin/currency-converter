import { render, screen } from "@testing-library/react";
import { PageWrapper } from "../PageWrapper";

describe("PageWrapper", () => {
  it("renders page wrapper with children", () => {
    render(
      <PageWrapper>
        <p>Wrapper content</p>
        <button>Press me</button>
      </PageWrapper>
    );

    const childP = screen.getByText("Wrapper content");
    const childButton = screen.getByRole("button");

    expect(childP).toBeInTheDocument();
    expect(childButton).toBeInTheDocument();
  });
  it("matches the snapshot", () => {
    const { asFragment } = render(
      <PageWrapper>
        <p>Wrapper content</p>
        <button>Press me</button>
      </PageWrapper>
    );

    expect(asFragment()).toMatchSnapshot();
  });
});
