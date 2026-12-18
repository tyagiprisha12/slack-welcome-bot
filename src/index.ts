import { App } from "@slack/bolt";
import { config } from "dotenv";

config();

const app = new App({
    token: process.env.SLACK_BOT_TOKEN!,
    signingSecret: process.env.SLACK_SIGNING_SECRET!,
});

(async () => {
    app.event("member_joined_channel", async ({ event, say }) => {
        if (event.channel === process.env.CHANNEL_ID) {
            await say(`ho ho ho! everyone wish <@${event.user}> a merry christmas!! ❄`)
        }
    })

    await app.start(process.env.PORT || 3000);

    app.logger.info('Your Slack bot is running!');
})();

app.message("merry christmas", async ({ message, say }) => {
    await say("merry christmas to you too!!!!!! 🎄");
});

app.command("/christmascarol", async ({ command, ack, respond }) => {
    await ack();
    await respond(`_🎶 Good tidings we bring to you and your kin, 
        We wish you a Merry Christmas and a Happy New Year!!! 🎶_`)
})