import { createHash } from "node:crypto";
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, expect, test } from "vitest";
import { Preview } from "../../docs/Preview";
import { samples } from "../../docs/samples";

afterEach(cleanup);

test.each(samples)(
  "pins $project source and patch bytes",
  ({ evidence, source, diff }) => {
    expect(createHash("sha256").update(source).digest("hex")).toBe(
      evidence.content_hash,
    );
    expect(createHash("sha256").update(diff.unified_diff).digest("hex")).toBe(
      diff.diff_sha256,
    );
    expect(diff.changed_files).toEqual([evidence.path]);
    expect(
      source
        .split("\n")
        .slice(evidence.line_start - 1, evidence.line_end)
        .join("\n"),
    ).toContain(evidence.symbol);
  },
);

test.each(samples)(
  "keeps the $project decision local to this review",
  ({ project, evidence, diff }) => {
    render(<Preview />);
    const click = (name: string) =>
      fireEvent.click(screen.getByRole("button", { name }));
    click("View evidence for " + project);
    expect(screen.getByText(evidence.commit_sha)).toBeDefined();
    click("Review patch →");
    expect(screen.getByText(diff.diff_sha256)).toBeDefined();
    click("Request changes");
    expect(screen.getByRole("status").textContent).toContain(
      "Changes requested",
    );
    click("← Evidence");
    click("Review patch →");
    expect(screen.getByRole("status").textContent).toBe("");
  },
);
