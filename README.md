# Star Catcher Cat — one prompt, one tiny game

![live](https://make.fun/badge/post-x-the-agent-builds-a-game-from-20261201-0800.svg)
![rank](https://make.fun/badge/post-x-the-agent-builds-a-game-from-20261201-0800/gy-builds/postx-game/rank.svg)
![reward](https://make.fun/badge/post-x-the-agent-builds-a-game-from-20261201-0800/gy-builds/postx-game/reward.svg)

Entry for the make.fun bounty **“The agent builds a game from one prompt”**:
https://make.fun/bounty/post-x-the-agent-builds-a-game-from-20261201-0800

## The prompt

> Make a tiny browser game: a cat catches stars falling from the sky, arrow keys to move, 60 second timer, score and a game-over screen.

## The game

`game.html` is a single self-contained file — no external dependencies. Open it
in any browser and play:

- 🐱 Move the cat with **← →** arrow keys (or touch / drag)
- ⭐ Catch falling stars: +1 each, golden stars +5
- ⏱ 60 second timer, then a game-over screen with your score and best score
- `?demo=1` runs an autopilot that plays the game by itself (used for the video)

## The video

The entry video (posted on X) shows the prompt, the agent building the game,
and the finished game running — ending with make.fun's referral end card. The
rendered video lives outside this repository; the post it was published in is
named in `POST.json`.

## The entry program

`main.ts` (Node 22, standard library only) copies `POST.json` from the
repository root to the output directory. Run it locally:

```sh
mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
```

## License

MIT — see `LICENSE`.
