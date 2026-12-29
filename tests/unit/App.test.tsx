import { render, screen } from "@testing-library/react";
import { expect, test } from "vitest";
import { App } from "../../src/app/App";

test("identifies the workspace", () => {
  render(<App />);
  expect(screen.getByRole("heading").textContent).toBe("Code Moderator");
});
