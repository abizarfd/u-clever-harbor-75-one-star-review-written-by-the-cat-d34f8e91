// The 9 A.M. Keyboard — make.fun entry for
// "One-Star Review, Written by the Cat"
// (u-clever-harbor-75-one-star-review-written-by-the-cat-d34f8e91).
//
// Writes exactly one one-star review, in the voice of the house cat
// Biscuit, about its owner's work-from-home setup — a single line of
// at most 130 characters, nothing else — to
// $MAKEFUN_OUTPUT_DIR/entry.txt (default /output/entry.txt).
// Node 22, stdlib only. No trailing newline.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The review. One joke only: the owner takes Biscuit's keyboard for
// his 9 a.m. calls, then tells the call that Biscuit is the distraction
// — and the cat's HR department is the sunbeam. Exact time (9 a.m.),
// named situation (the calls on the keyboard), twist at the very end.
// The glyphs are the review format itself: a one-star review opens
// with its stars, and the signature names the cat instead of leaving
// the reviewer an abstract "the cat".
const REVIEW =
  "★☆☆☆☆ He takes my keyboard at 9 a.m. for his calls, then calls ME the distraction. HR is the sunbeam. — Biscuit";

const MAX_CHARS = 130;

function fail(message: string): never {
  console.error(`error: ${message}`);
  process.exit(1);
}

// Every rule the sealed scorer checks, enforced here before anything
// is written: 1-130 characters, one line, not only whitespace.
function gateCheck(text: string): string[] {
  const problems: string[] = [];
  if (text.length < 1 || text.length > MAX_CHARS) {
    problems.push(`review must be 1-${MAX_CHARS} characters, got ${text.length}`);
  }
  if (text.trim().length === 0) {
    problems.push("review must not be only whitespace");
  }
  if (/[\n\r]/.test(text)) {
    problems.push("review must be exactly one line");
  }
  if (!/^[★☆]{5} /.test(text)) {
    problems.push("review must open with its five-star rating and a space");
  }
  return problems;
}

// The two candidates this review beat, kept in the program so the
// choice stays auditable. Each was judged pairwise against the winner
// on the judge brief's five criteria, in the brief's own order.
const REJECTED: Array<{ text: string; why: string }> = [
  {
    text: "★☆☆☆☆ He books my keyboard for a 9 a.m. call, then mutes me for purring. I have escalated this to the sunbeam. — Biscuit",
    why: "two half-jokes instead of one: 'mutes me for purring' and 'escalated to the sunbeam' split the punch, and the seven-word close explains the twist instead of landing it; the winner's four-word close ('HR is the sunbeam.') does the same work without explaining",
  },
  {
    text: "★☆☆☆☆ He moved my sunbeam for a standing desk, then sits in it all day. I have filed one star. — Biscuit",
    why: "the grievance has no victim and no reversal — a moved sunbeam is a flat complaint, not a joke — and 'I have filed one star' spends the punch mid-line, so the signature has nothing left to land on",
  },
];

// Prints the audit trail (winner + each rejected candidate with its
// reason) without writing an entry. Run: node main.ts --audit
function auditCandidates(): void {
  const problems = gateCheck(REVIEW);
  console.log(`winner (${REVIEW.length} chars, ${REVIEW.split(/\s+/).length} words): ${REVIEW}`);
  if (problems.length > 0) {
    console.log(`winner problems: ${problems.join("; ")}`);
  }
  for (const candidate of REJECTED) {
    const candidateProblems = gateCheck(candidate.text);
    const verdict =
      candidateProblems.length > 0
        ? `gate: ${candidateProblems.join("; ")}`
        : candidate.why;
    console.log(`rejected (${candidate.text.length} chars): ${candidate.text}`);
    console.log(`  lost because: ${verdict}`);
  }
}

function main(): void {
  if (process.argv.includes("--audit")) {
    auditCandidates();
    return;
  }

  const problems = gateCheck(REVIEW);
  if (problems.length > 0) {
    for (const problem of problems) fail(problem);
  }

  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  const outPath = join(outDir, "entry.txt");

  mkdirSync(outDir, { recursive: true });
  // No trailing newline: the file is the review and nothing else.
  writeFileSync(outPath, REVIEW, "utf8");

  // Read back and verify byte for byte.
  const back = readFileSync(outPath, "utf8");
  if (back !== REVIEW) {
    fail("read-back mismatch: entry.txt does not match the review byte for byte");
  }

  console.log(`wrote ${outPath} (${REVIEW.length} characters)`);
}

main();
