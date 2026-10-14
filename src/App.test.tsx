import { render, screen, within } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";

import { App } from "./app";

describe("application routes", () => {
  afterEach(() => {
    window.history.pushState({}, "", "/");
  });

  it("renders the article page for a readable article URL", async () => {
    window.history.pushState({}, "", "/articles/how-to-build-webapps-that-scale");

    render(<App />);

    expect(await screen.findByRole("heading", { name: "How to build webapps that scale" })).toBeInTheDocument();
  });

  it("renders the profile page for a readable username URL", async () => {
    window.history.pushState({}, "", "/profile/ericsimmons");

    render(<App />);

    expect(await screen.findByRole("heading", { name: "Eric Simons" })).toBeInTheDocument();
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

  it("shows only navigation for implemented anonymous routes", async () => {
    render(<App />);

    const navigation = await screen.findByRole("navigation");

    expect(within(navigation).getByRole("link", { name: "Home" })).toBeInTheDocument();
    expect(within(navigation).getByRole("link", { name: "Sign in" })).toBeInTheDocument();
    expect(within(navigation).queryByRole("link", { name: /new article/i })).not.toBeInTheDocument();
    expect(within(navigation).queryByRole("link", { name: /settings/i })).not.toBeInTheDocument();
    expect(within(navigation).queryByRole("link", { name: /sign up/i })).not.toBeInTheDocument();
  });

  it("uses clean browser URLs for internal navigation", async () => {
    render(<App />);

    const links = await screen.findAllByRole("link");
    const internalLinks = links.filter(
      link => new URL(link.getAttribute("href") ?? "", window.location.origin).origin === window.location.origin
    );

    expect(internalLinks.length).toBeGreaterThan(0);
    internalLinks.forEach(link => {
      expect(new URL(link.getAttribute("href") ?? "", window.location.origin).hash).toBe("");
    });
  });

  it("keeps the shared application shell on the not-found route", async () => {
    window.history.pushState({}, "", "/unknown-route");

    render(<App />);

    expect(await screen.findByRole("heading", { name: "Page not found" })).toBeInTheDocument();
    expect(screen.getByRole("navigation")).toBeInTheDocument();
    expect(screen.getByRole("contentinfo")).toBeInTheDocument();
  });

  it("exposes login without registration controls", async () => {
    window.history.pushState({}, "", "/login");

    render(<App />);

    expect(await screen.findByRole("heading", { name: "Sign in" })).toBeInTheDocument();
    expect(screen.getByLabelText("Email")).toBeInTheDocument();
    expect(screen.getByLabelText("Password")).toBeInTheDocument();
    expect(screen.queryByRole("heading", { name: "Sign up" })).not.toBeInTheDocument();
  });
});
