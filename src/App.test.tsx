import { cleanup, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, expect, it } from "vitest";
import { App } from "./App";

afterEach(() => {
  cleanup();
  window.location.hash = "";
});

it("gives a verdict and a link that restores it", async () => {
  const user = userEvent.setup();
  const { unmount } = render(<App />);
  await user.click(screen.getByRole("button", { name: "Load sample numbers" }));
  expect(screen.getByText("B did better than A")).toBeTruthy();
  await user.click(screen.getByRole("button", { name: "Copy link to this result" }));

  unmount();
  window.location.hash = new URL(await navigator.clipboard.readText()).hash;
  render(<App />);
  expect(screen.getByText("B did better than A")).toBeTruthy();
});

it("explains impossible numbers", async () => {
  window.location.hash = "#av=10&ac=11&bv=10&bc=1";
  render(<App />);
  expect(screen.getByText(/Conversions can't be higher than visitors/)).toBeTruthy();
});

it("plans a test", async () => {
  const user = userEvent.setup();
  render(<App />);
  await user.type(screen.getByLabelText(/Conversion rate today/), "4");
  await user.type(screen.getByLabelText(/Smallest rise/), "1");
  expect(screen.getByText("6,743 visitors per version")).toBeTruthy();
});
