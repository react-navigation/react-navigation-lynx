---
"@react-navigation/lynx": patch
---

Remove the global `queueMicrotask` polyfill so destroying a navigation card no longer prevents other cards in the same Lynx group from rendering updates. Upgrade `@react-navigation/core` to 8.0.0-alpha.37, which schedules option changes with a local Promise.
