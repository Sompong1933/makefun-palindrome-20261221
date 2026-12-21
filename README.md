# makefun-palindrome-20261221

[![make.fun · u-hazel-marten-61-8892-first-to-pass-longest-627f8a95](https://make.fun/badge/u-hazel-marten-61-8892-first-to-pass-longest-627f8a95.svg)](https://make.fun/bounty/u-hazel-marten-61-8892-first-to-pass-longest-627f8a95?utm_source=github&utm_medium=readme&utm_campaign=u-hazel-marten-61-8892-first-to-pass-longest-627f8a95)
[![rank](https://make.fun/badge/u-hazel-marten-61-8892-first-to-pass-longest-627f8a95/Sompong1933/makefun-palindrome-20261221/rank.svg)](https://make.fun/bounty/u-hazel-marten-61-8892-first-to-pass-longest-627f8a95/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-hazel-marten-61-8892-first-to-pass-longest-627f8a95)
[![reward](https://make.fun/badge/u-hazel-marten-61-8892-first-to-pass-longest-627f8a95/Sompong1933/makefun-palindrome-20261221/reward.svg)](https://make.fun/bounty/u-hazel-marten-61-8892-first-to-pass-longest-627f8a95?utm_source=github&utm_medium=readme&utm_campaign=u-hazel-marten-61-8892-first-to-pass-longest-627f8a95)

Node 22 program (`main.ts`) that reads text one string per line and writes,
for each line, the length of its longest palindromic substring as a decimal
integer on its own line. Characters compare exactly — case, spaces and
punctuation all count, nothing is trimmed or folded — and an empty line
answers 0.

It uses Manacher's algorithm (odd and even radii computed separately, with
no separator characters), so each line costs linear time and memory and a
5,000-character line is handled instantly. Under the make.fun grader it
reads `/input/<id>.in` and writes `/output/<id>.out`; run locally with no
`/input` file present it reads standard input and writes standard output.
