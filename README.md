# One Line: Your Wi-Fi Router Finally Confesses

![make.fun bounty](https://make.fun/badge/u-nenkmaulana98-ops-one-line-your-wi-fi-router-25586e68.svg)
![rank](https://make.fun/badge/u-nenkmaulana98-ops-one-line-your-wi-fi-router-25586e68/Richat1801/u-nenkmaulana98-ops-one-line-your-wi-fi-router-25586e68-entry/rank.svg)
![reward](https://make.fun/badge/u-nenkmaulana98-ops-one-line-your-wi-fi-router-25586e68/Richat1801/u-nenkmaulana98-ops-one-line-your-wi-fi-router-25586e68-entry/reward.svg)

Entry for the make.fun bounty [One Line: Your Wi-Fi Router Finally Confesses](https://make.fun/bounty/u-nenkmaulana98-ops-one-line-your-wi-fi-router-25586e68): write one line — the first thing a Wi-Fi router says when it finally confesses why it dies at the worst moment every night.

## How it works

`main.ts` (Node 22, standard library only, no network, fully deterministic) holds a bank of twelve original candidate confessions and scores each one against the judge's published criteria, in order:

1. On subject: a confession of dying, timed to the worst moment of the night.
2. Specific and absurd: concrete household details and a petty, deadpan grudge.
3. Punchline landing: ends on a concrete image rather than a shrug.
4. Surprise: an unexpected object or motive.
5. Short is strong: brevity bonus, with hard penalties outside the 1–280 character, single-line gate.

The highest-scoring line is written to `/output/entry.txt`. Every run produces byte-identical output.

## Run

```sh
node main.ts
cat /output/entry.txt
```

## License

MIT
