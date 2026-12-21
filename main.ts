// Longest palindromic substring length, one answer per input line.
//
// I/O conventions (settled by the kit's RULES.txt / examples):
// - The make.fun grader does NOT use stdin/stdout: it puts the test in
//   /input/<id>.in (the only file in /input) and reads /output/<id>.out.
//   So when /input holds a .in file, process it file-to-file; otherwise
//   fall back to stdin -> stdout (the brief's wording, handy locally).
// - Input is printable ASCII, every line ends in LF, the last line too.
//   An empty line is a real line whose answer is 0; the empty piece
//   after the final LF is not a line and gets no answer.
// - Characters compare exactly: case, spaces and punctuation all count,
//   nothing is trimmed or folded.
//
// Local stdin extras (never occur in the grader, harmless there):
// - CRLF line ends: a trailing \r is stripped before measuring.
// - A final line without a trailing newline still counts as a line.
// - Completely empty input produces no output at all.
// - Lengths count Unicode code points (Array.from), which equals the
//   byte/character count on the grader's printable-ASCII input.
//
// Algorithm: Manacher's algorithm, odd (d1) and even (d2) radii computed
// separately with no separator/sentinel characters, so lines containing
// ^, # or $ cannot collide with markers. O(n) time and O(n) memory
// per line; a 5,000-character line is trivial.

import { existsSync, mkdirSync, readdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

function longestPalindromicSubstringLength(line: string): number {
  const s: string[] = Array.from(line);
  const n: number = s.length;
  if (n === 0) return 0;

  let best: number = 1;

  // Odd-length palindromes: d1[i] = radius count centred at i,
  // so the palindrome spans [i - d1[i] + 1, i + d1[i] - 1], length 2*d1[i]-1.
  const d1: number[] = new Array<number>(n).fill(0);
  let l1: number = 0;
  let r1: number = -1;
  for (let i: number = 0; i < n; i++) {
    let k: number = i > r1 ? 1 : Math.min(d1[l1 + r1 - i], r1 - i + 1);
    while (i - k >= 0 && i + k < n && s[i - k] === s[i + k]) k++;
    d1[i] = k;
    if (2 * k - 1 > best) best = 2 * k - 1;
    if (i + k - 1 > r1) {
      l1 = i - k + 1;
      r1 = i + k - 1;
    }
  }

  // Even-length palindromes: d2[i] = radius centred between i-1 and i,
  // so the palindrome spans [i - d2[i], i + d2[i] - 1], length 2*d2[i].
  const d2: number[] = new Array<number>(n).fill(0);
  let l2: number = 0;
  let r2: number = -1;
  for (let i: number = 0; i < n; i++) {
    let k: number = i > r2 ? 0 : Math.min(d2[l2 + r2 - i + 1], r2 - i + 1);
    while (i - k - 1 >= 0 && i + k < n && s[i - k - 1] === s[i + k]) k++;
    d2[i] = k;
    if (2 * k > best) best = 2 * k;
    if (i + k - 1 > r2) {
      l2 = i - k;
      r2 = i + k - 1;
    }
  }

  return best;
}

function solve(text: string): string {
  if (text.length === 0) return "";
  const lines: string[] = text.split("\n");
  // A trailing LF ends the last line; it does not start a new empty one.
  // (Empty lines anywhere else, including a lone "\n", stay and answer 0.)
  if (lines[lines.length - 1] === "") lines.pop();
  const answers: string[] = lines.map((raw: string): string => {
    // Tolerate CRLF locally; the grader's LF-only input never has the \r,
    // and a \r anywhere but at the end would be an ordinary character.
    const line: string = raw.endsWith("\r") ? raw.slice(0, -1) : raw;
    return String(longestPalindromicSubstringLength(line));
  });
  return answers.join("\n") + "\n";
}

function main(): void {
  const inputDir: string = "/input";
  if (existsSync(inputDir)) {
    let names: string[] = [];
    try {
      names = readdirSync(inputDir).filter((name: string): boolean => name.endsWith(".in"));
    } catch {
      names = [];
    }
    if (names.length > 0) {
      mkdirSync("/output", { recursive: true });
      for (const name of names) {
        const text: string = readFileSync(join(inputDir, name), "utf8");
        const outName: string = name.slice(0, -".in".length) + ".out";
        writeFileSync(join("/output", outName), solve(text));
      }
      return;
    }
  }
  const text: string = readFileSync(0, "utf8");
  process.stdout.write(solve(text));
}

main();
