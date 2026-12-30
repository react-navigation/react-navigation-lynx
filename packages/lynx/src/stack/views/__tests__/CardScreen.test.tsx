// Copyright 2026 The Lynx Authors. All rights reserved.
// Licensed under the Apache License Version 2.0 that can be found in the
// LICENSE file in the root directory of this source tree.

import { expect, test, vi } from 'vitest';
import {
  CommonActions,
  createNavigationContainerRef,
  type ParamListBase,
} from '@react-navigation/core';
import { act, render } from '@lynx-js/react/testing-library';

import { NavigationContainer } from '../../../NavigationContainer';
import type { LynxStackNavigationOptions } from '../../types';
import { createLynxStackNavigator } from '../../navigators/createLynxStackNavigator';

const renderStack = (screenOptions: LynxStackNavigationOptions = {}) => {
  const Stack = createLynxStackNavigator();
  const ref = createNavigationContainerRef<ParamListBase>();

  const screen = (name: string) => () => <text>{`content of ${name}`}</text>;

  const result = render(
    <NavigationContainer ref={ref}>
      <Stack.Navigator screenOptions={screenOptions}>
        <Stack.Screen name='A' component={screen('A')} />
        <Stack.Screen name='B' component={screen('B')} />
        <Stack.Screen name='C' component={screen('C')} />
      </Stack.Navigator>
    </NavigationContainer>
  );

  return { ...result, ref };
};

function dismissNatively(content: HTMLElement) {
  const screen = content.closest('ls-stack-screen');
  const view = content.ownerDocument.defaultView;
  if (!screen || !view) {
    throw new Error('Expected a mounted stack screen');
  }

  act(() => {
    screen.dispatchEvent(
      new view.CustomEvent('bindEvent:OnDismiss', {
        detail: { isNativeDismiss: true },
      })
    );
  });
}

test('dismisses the screen even when it has parameter history', () => {
  const { getByText, container, ref } = renderStack();

  act(() => ref.navigate('B'));
  act(() => ref.dispatch(CommonActions.pushParams({ page: 2 })));
  expect(ref.getCurrentRoute()?.params).toEqual({ page: 2 });

  dismissNatively(getByText('content of B'));

  expect(ref.getCurrentRoute()?.name).toBe('A');
  expect(container.textContent).not.toContain('content of B');
});

test('a late native dismissal only removes the screen that sent it', () => {
  const { getByText, ref } = renderStack();

  act(() => ref.navigate('B'));
  act(() => ref.navigate('C'));
  dismissNatively(getByText('content of B'));

  expect(ref.getRootState()?.routes.map((route) => route.name)).toEqual([
    'A',
    'C',
  ]);
});

test('keeps a popped screen rendered until the native side dismisses it', () => {
  const { container, ref } = renderStack();

  act(() => ref.navigate('B'));
  expect(container.textContent).toContain('content of B');

  act(() => ref.goBack());

  expect(container.textContent).toContain('content of B');
});

test('keeps screens deeper than the one behind the top rendered by default', () => {
  const { container, ref } = renderStack();

  act(() => ref.navigate('B'));
  act(() => ref.navigate('C'));

  expect(container.textContent).toContain('content of A');
});

test('unmounts inactive screens without a global queueMicrotask', () => {
  vi.stubGlobal('queueMicrotask', undefined);
  try {
    const { container, ref, unmount } = renderStack({
      inactiveBehavior: 'unmount',
    });

    act(() => ref.navigate('B'));
    act(() => ref.navigate('C'));

    expect(container.textContent).not.toContain('content of A');
    expect(container.textContent).toContain('content of B');
    unmount();
  } finally {
    vi.unstubAllGlobals();
  }
});
