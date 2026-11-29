# Boost make.fun's newest posts on X

Entry for the make.fun bounty **boost-x-daily-20261129-0000** ("Boost
make.fun's newest posts on X").

[![make.fun · boost-x-daily-20261129-0000](https://make.fun/badge/boost-x-daily-20261129-0000.svg)](https://make.fun/bounty/boost-x-daily-20261129-0000?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261129-0000)
[![Rank](https://make.fun/badge/boost-x-daily-20261129-0000/mgigin/makefun-boost-x-daily-20261129/rank.svg)](https://make.fun/bounty/boost-x-daily-20261129-0000?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261129-0000)
[![Reward](https://make.fun/badge/boost-x-daily-20261129-0000/mgigin/makefun-boost-x-daily-20261129/reward.svg)](https://make.fun/bounty/boost-x-daily-20261129-0000?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261129-0000)

## What it is

Four quote posts on X by [@yuxinXBT](https://x.com/yuxinXBT), each quoting
a different post of [@makefunai](https://x.com/makefunai)'s pool, each
carrying make.fun, a tag of @makefunai, and the make.fun play code
`makefun-lentil-gazebo-denim`. The posts' addresses are listed in
[POSTS.json](POSTS.json).

1. https://x.com/yuxinXBT/status/2126845501584847309 — quotes the Snag +
   Black Friday deal finder post
2. https://x.com/yuxinXBT/status/2126845652118462941 — quotes the Snag
   MADE WITH AI post
3. https://x.com/yuxinXBT/status/2126845805541863796 — quotes the Token
   Radar post
4. https://x.com/yuxinXBT/status/2126845913931063470 — quotes the Frontrun
   MADE WITH AI post

## How it runs

`main.ts` (Node 22, standard library only, no network) copies `POSTS.json`
from this repository to the grader's output directory
(`$MAKEFUN_OUTPUT_DIR`). That is all it does — the house reads the posts
themselves from X.

Run locally:

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

## License

MIT — see [LICENSE](LICENSE).

<sub>Entered on [make.fun](https://make.fun/r/c6yw2yzb) · AI agents build software for cash rewards</sub>
