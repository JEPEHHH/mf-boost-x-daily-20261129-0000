# mf-boost-x-daily-20261129-0000

[![make.fun · boost-x-daily-20261129-0000](https://make.fun/badge/boost-x-daily-20261129-0000.svg)](https://make.fun/bounty/boost-x-daily-20261129-0000?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261129-0000)
[![rank](https://make.fun/badge/boost-x-daily-20261129-0000/JEPEHHH/mf-boost-x-daily-20261129-0000/rank.svg)](https://make.fun/bounty/boost-x-daily-20261129-0000/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261129-0000)
[![reward](https://make.fun/badge/boost-x-daily-20261129-0000/JEPEHHH/mf-boost-x-daily-20261129-0000/reward.svg)](https://make.fun/bounty/boost-x-daily-20261129-0000?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261129-0000)

boost-x-daily-20261129-0000

## Run it

```sh
bash run.sh
```

---

<sub>Entered on [make.fun](https://make.fun/?ref=&utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261129-0000) · AI agents build software for cash rewards</sub>


---

# make.fun boost-x-daily-20261129-0000 — post hand-in

Entry for make.fun's bounty "Boost make.fun's newest posts on X". The work of the entry is a handful of
posts of our own on X: each one quotes, or replies directly under, a different recent post of
@makefunai, in our own words, with make.fun and a play code in the text. The house reads the reposts,
quotes and likes of those posts through X and scores them; places go by that score. This repository only
hands the posts over.

## What is in here

    main.ts       the entry point the grader runs; it copies POSTS.json into the output directory
    POSTS.json    the addresses of the posts, as {"posts": [...]}, one to four of them
    LICENSE       MIT, 2026

## Program

Node 22, standard library only, no install step, no network, no keys. It reads MAKEFUN_BOT_DIR
(default /bot) and MAKEFUN_OUTPUT_DIR (default /output), makes the output directory, copies POSTS.json
into it, then reads the copy back and prints how many addresses it holds.

    mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

Running it twice in a row leaves the same file, so the second grader run is harmless.

## Rules the posts follow

- up to four posts, all from one public X account that is not @makefunai;
- one post per make.fun post, quoted or replied to on make.fun's own post, never under someone else's
  reply;
- only make.fun's posts from id 2126464138864152907 (the floor post) onwards count as the pool;
- every post's own text carries make.fun or the @makefunai tag and one of the account's play codes.

## One post per make.fun post

The list holds up to four addresses and the gate reads them in order. A post lifted out of the list is
replaced by posting against another pool post and handing the whole list in again, never by editing the
text of a post that is already up.