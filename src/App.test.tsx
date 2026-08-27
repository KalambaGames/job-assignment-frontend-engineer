import { render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";

import { App } from "./App";

describe("application routes", () => {
  afterEach(() => {
    window.history.pushState({}, "", "/");
  });

  it("renders the article page for a readable article URL", async () => {
    window.history.pushState({}, "", "/articles/how-to-build-webapps-that-scale");

    render(<App />);

    expect(await screen.findByRole("heading", { name: "How to build webapps that scale" })).toBeInTheDocument();
  });

  it("renders a not-found page for an unknown URL", async () => {
    window.history.pushState({}, "", "/unknown-route");

    render(<App />);

    expect(await screen.findByRole("heading", { name: "Page not found" })).toBeInTheDocument();
  });

  it("renders the conduit home link at the root URL", async () => {
    render(<App />);

    expect((await screen.findAllByText(/conduit/i))[0]).toBeInTheDocument();
  });
});
