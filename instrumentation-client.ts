import { initBotId } from "botid/client/core";

// Basic mode is free on all plans. Only contact submissions are protected.
initBotId({
  protect: [
    {
      path: "/api/contact",
      method: "POST",
      advancedOptions: { checkLevel: "basic" },
    },
  ],
});
