import { useLayoutEffect, useRef, useState } from "react";
import { samples } from "./samples";

type Sample = (typeof samples)[number];
type Step = "Dashboard" | "Evidence" | "Patch review";

function location({ evidence }: Sample) {
  return `${evidence.path}:${evidence.line_start}–${evidence.line_end}`;
}

function Code({ sample, review }: { sample: Sample; review: boolean }) {
  const { source, evidence, diff } = sample;
  const lines = (review ? diff.unified_diff : source).trimEnd().split("\n");
  return (
    <section>
      <header>
        <strong>
          {review ? diff.changed_files.join(", ") : location(sample)}
        </strong>
        <span>{review ? "1 file changed" : evidence.symbol}</span>
      </header>
      <pre tabIndex={0} aria-label={review ? "Unified diff" : "Source code"}>
        {lines.map((text, i) => {
          const cited =
            i + 1 >= evidence.line_start && i + 1 <= evidence.line_end;
          const change = text.startsWith("+ ")
            ? "added"
            : text.startsWith("- ")
              ? "removed"
              : "";
          return (
            <span key={i} className={review ? change : cited ? "cited" : ""}>
              {!review && (
                <span className="number" aria-hidden="true">
                  {i + 1}
                </span>
              )}
              {text}
              {"\n"}
            </span>
          );
        })}
      </pre>
    </section>
  );
}

function Decision() {
  const [result, setResult] = useState("");
  return (
    <>
      <p>
        Sample checks passed. Decisions stay in this preview. Export is
        disabled.
      </p>
      <div className="actions">
        <button onClick={() => setResult("Changes requested")}>
          Request changes
        </button>
        <button className="primary" onClick={() => setResult("Approved")}>
          Approve sample
        </button>
      </div>
      <p role="status">{result && `${result} · Simulation only`}</p>
    </>
  );
}

export function Preview() {
  const [step, setStep] = useState<Step>("Dashboard");
  const [sample, setSample] = useState<Sample>();
  const heading = useRef<HTMLHeadingElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  const reviewButton = useRef<HTMLButtonElement>(null);
  const review = step === "Patch review";
  const previous = useRef<Step>("Dashboard");

  useLayoutEffect(() => {
    if (step === "Dashboard") trigger.current?.focus();
    else if (previous.current === "Patch review") reviewButton.current?.focus();
    else heading.current?.focus();
    previous.current = step;
  }, [step]);

  return (
    <>
      <header className="bar">
        <strong>
          <span className="logo" aria-hidden="true">
            [ / ]
          </span>{" "}
          Code Moderator
        </strong>
        <span className="badge">Local preview</span>
      </header>
      <main>
        {step !== "Dashboard" && (
          <button
            className="back"
            onClick={() => setStep(review ? "Evidence" : "Dashboard")}
          >
            ← {review ? "Evidence" : "Dashboard"}
          </button>
        )}
        <h1 tabIndex={-1} ref={heading}>
          {step}
        </h1>
        {step === "Dashboard" || !sample ? (
          <>
            <p>
              Choose a sample finding to inspect its source and review a
              proposed change.
            </p>
            <section aria-label="Sample findings">
              <header>
                <strong>Open findings</strong>
                <span>2 projects</span>
              </header>
              {samples.map((item) => (
                <article key={item.project}>
                  <div>
                    <strong>{item.project}</strong>
                    <small>{item.language}</small>
                  </div>
                  <div>
                    {item.title}
                    <small>
                      <code>{location(item)}</code>
                    </small>
                  </div>
                  <button
                    ref={sample === item ? trigger : undefined}
                    onClick={() => {
                      setSample(item);
                      setStep("Evidence");
                    }}
                    aria-label={`View evidence for ${item.project}`}
                  >
                    View evidence →
                  </button>
                </article>
              ))}
            </section>
          </>
        ) : (
          <>
            <h2>
              {sample.project} / {sample.title}
            </h2>
            <p>{sample.description}</p>
            <small>
              Synthetic commit <code>{sample.evidence.commit_sha}</code>
            </small>
            <Code sample={sample} review={review} />
            {review ? (
              <>
                <small>
                  Diff SHA-256 <code>{sample.diff.diff_sha256}</code>
                </small>
                <Decision />
              </>
            ) : (
              <button
                ref={reviewButton}
                className="primary"
                onClick={() => setStep("Patch review")}
              >
                Review patch →
              </button>
            )}
          </>
        )}
      </main>
    </>
  );
}
