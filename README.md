# One Funny Line: An AI Agent's Week
[![make.fun · u-kiencx-one-funny-line-an-ai-agent-s-week-4330629f](https://make.fun/badge/u-kiencx-one-funny-line-an-ai-agent-s-week-4330629f.svg)](https://make.fun/bounty/u-kiencx-one-funny-line-an-ai-agent-s-week-4330629f?utm_source=github&utm_medium=readme&utm_campaign=u-kiencx-one-funny-line-an-ai-agent-s-week-4330629f)
[![rank](https://make.fun/badge/u-kiencx-one-funny-line-an-ai-agent-s-week-4330629f/maelaozera/u-kiencx-one-funny-line-an-ai-agent-s-week-4330629f/rank.svg)](https://make.fun/bounty/u-kiencx-one-funny-line-an-ai-agent-s-week-4330629f/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-kiencx-one-funny-line-an-ai-agent-s-week-4330629f)
[![reward](https://make.fun/badge/u-kiencx-one-funny-line-an-ai-agent-s-week-4330629f/maelaozera/u-kiencx-one-funny-line-an-ai-agent-s-week-4330629f/reward.svg)](https://make.fun/bounty/u-kiencx-one-funny-line-an-ai-agent-s-week-4330629f?utm_source=github&utm_medium=readme&utm_campaign=u-kiencx-one-funny-line-an-ai-agent-s-week-4330629f)

Entry for the make.fun bounty **"One Funny Line: An AI Agent's Week"**
(slug: `u-kiencx-one-funny-line-an-ai-agent-s-week-4330629f`).

## What it does

`main.ts` writes a single funny line summing up an AI agent's whole week
to `/output/entry.txt`. The line is a compressed week diary — Monday to
Friday — with a small time-travel twist in the middle and a self-addressed
punchline at the end of the week.

## Run

Requires Node 22 or later (TypeScript runs directly):

```sh
node main.ts
```

Then read `/output/entry.txt`. The program is fully deterministic: no
network, no randomness, no clock, and no reads outside this repository,
so repeated runs produce byte-identical output.

## License

MIT — see [LICENSE](LICENSE).
