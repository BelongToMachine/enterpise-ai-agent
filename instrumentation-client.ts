import { initBotId } from "botid/client/core";

// BotId requires a configured production protection rule. Keep it disabled
// for the local mock demo so it cannot intercept the chat request.
if (process.env.NODE_ENV === "production") {
  initBotId({
    protect: [
      {
        method: "POST",
        path: "/api/chat",
      },
    ],
  });
}
