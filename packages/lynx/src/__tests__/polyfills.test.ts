// Copyright 2026 The Lynx Authors. All rights reserved.
// Licensed under the Apache License Version 2.0 that can be found in the
// LICENSE file in the root directory of this source tree.

import { expect, test, vi } from 'vitest';

test('does not install a card-scoped scheduler on the shared global', async () => {
  vi.stubGlobal('queueMicrotask', undefined);
  try {
    await import('../index');
    expect(globalThis.queueMicrotask).toBeUndefined();
  } finally {
    vi.unstubAllGlobals();
  }
});
