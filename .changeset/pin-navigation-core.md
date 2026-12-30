---
'@react-navigation/lynx': patch
---

Update the stack navigation helpers for `@react-navigation/core` 8.0.0-alpha.43 and pin that exact version so fresh installs cannot pick up incompatible alpha releases.

Use the new stack dismiss action so a native dismissal removes only the affected screen, even if it has parameter history or another screen has since opened.
