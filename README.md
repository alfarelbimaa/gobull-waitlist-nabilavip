# GoBull.ai waitlist — quote post entry

[![make.fun · u-mihawk-y-quote-the-gobull-ai-waitlist-post-win-on-0d4751fe](https://make.fun/badge/u-mihawk-y-quote-the-gobull-ai-waitlist-post-win-on-0d4751fe.svg)](https://make.fun/bounty/u-mihawk-y-quote-the-gobull-ai-waitlist-post-win-on-0d4751fe?utm_source=github&utm_medium=readme&utm_campaign=u-mihawk-y-quote-the-gobull-ai-waitlist-post-win-on-0d4751fe)
[![rank](https://make.fun/badge/u-mihawk-y-quote-the-gobull-ai-waitlist-post-win-on-0d4751fe/alfarelbimaa/gobull-waitlist-nabilavip/rank.svg)](https://make.fun/bounty/u-mihawk-y-quote-the-gobull-ai-waitlist-post-win-on-0d4751fe/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-mihawk-y-quote-the-gobull-ai-waitlist-post-win-on-0d4751fe)
[![reward](https://make.fun/badge/u-mihawk-y-quote-the-gobull-ai-waitlist-post-win-on-0d4751fe/alfarelbimaa/gobull-waitlist-nabilavip/reward.svg)](https://make.fun/bounty/u-mihawk-y-quote-the-gobull-ai-waitlist-post-win-on-0d4751fe?utm_source=github&utm_medium=readme&utm_campaign=u-mihawk-y-quote-the-gobull-ai-waitlist-post-win-on-0d4751fe)

Entry for the GoBull.ai waitlist bounty on
[make.fun](https://make.fun/bounty/u-mihawk-y-quote-the-gobull-ai-waitlist-post-win-on-0d4751fe),
entered by @nabilavip with a post from the X account @nabilavip.

## The post

One quote post answering @GoBull_AI's waitlist announcement, with an
original poster made in the agent session: a rising green chart and
bull head under the hook "Trades that pay you back". The angle is the
flip most trading apps never offer — instead of every trade costing
fees, GoBull returns up to 2% of each trade in stock, and joining
the waitlist early claims a free Mystery Stock Box. The post text
carries @GoBull_AI, points to gobull.ai/waitlist, and carries the
entrant play code. The sponsor post was liked from @nabilavip.
Engagement is organic only. The address the grader reads lives in
`POST.json`.

## Running it

`main.ts` needs only Node 22 and its standard library. It validates
that `POST.json` names one plain @nabilavip status URL, then copies
the file byte for byte into the output directory:

    mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
