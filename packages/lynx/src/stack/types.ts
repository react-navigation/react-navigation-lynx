// Copyright 2026 The Lynx Authors. All rights reserved.
// Licensed under the Apache License Version 2.0 that can be found in the
// LICENSE file in the root directory of this source tree.

import type {
  DefaultNavigatorOptions,
  Descriptor,
  NavigationHelpers,
  NavigationProp,
  ParamListBase,
  RouteProp,
  StackActionHelpers,
  StackNavigationState,
  StackRouterOptions,
  Theme,
} from '@react-navigation/core';
import type * as Lynx from '@lynx-js/types';

export type LynxStackPresentation = 'card' | 'formSheet';

export type LynxStackNavigationOptions = {
  presentation?: LynxStackPresentation | undefined;
  contentStyle?: Lynx.CSSProperties | undefined;
  /**
   * What should happen when screens become inactive.
   * - `pause`: Effects are cleaned up.
   * - `unmount`: Screen is unmounted
   * - `none`: Screen renders normally
   *
   * Defaults to `pause`.
   *
   * Preloaded screens won't be paused until after navigated to.
   * This makes sure that effects are run to initialize the screen.
   *
   * Screens with nested navigators and last 2 screens won't be unmounted.
   */
  inactiveBehavior?: 'pause' | 'unmount' | 'none' | undefined;
  /**
   * Heights the sheet can rest at, as fractions of the screen, or
   * `'fitToContents'` to measure the content. `formSheet` only, as is every
   * option below. Names follow `@react-navigation/native-stack`.
   */
  sheetAllowedDetents?: number[] | 'fitToContents' | undefined;
  sheetInitialDetentIndex?: number | 'last' | undefined;
  /** Detents up to this one leave the content behind the sheet undimmed. */
  sheetLargestUndimmedDetentIndex?: number | 'none' | 'last' | undefined;
  sheetGrabberVisible?: boolean | undefined;
  sheetCornerRadius?: number | 'systemDefault' | undefined;
  sheetExpandsWhenScrolledToEdge?: boolean | undefined;
};

export type LynxStackNavigationEventMap = {
  transitionStart: { data: { closing: boolean } };
  transitionEnd: { data: { closing: boolean } };
  /** The detent a `formSheet` settled at, as an index into its detents. */
  sheetDetentChange: { data: { index: number } };
};

export type LynxStackNavigationProp<
  ParamList extends ParamListBase,
  RouteName extends keyof ParamList = string,
> = NavigationProp<
  ParamList,
  RouteName,
  StackNavigationState<ParamList>,
  LynxStackNavigationOptions,
  LynxStackNavigationEventMap,
  StackActionHelpers<ParamList>
>;

export type LynxStackScreenProps<
  ParamList extends ParamListBase,
  RouteName extends keyof ParamList = string,
> = {
  navigation: LynxStackNavigationProp<ParamList, RouteName>;
  route: RouteProp<ParamList, RouteName>;
};

export type LynxStackOptionsArgs<
  ParamList extends ParamListBase,
  RouteName extends keyof ParamList = keyof ParamList,
> = LynxStackScreenProps<ParamList, RouteName> & {
  theme: Theme;
};

export type LynxStackNavigationHelpers = NavigationHelpers<
  ParamListBase,
  StackNavigationState<ParamListBase>,
  LynxStackNavigationEventMap
>;

export type LynxStackDescriptor = Descriptor<
  LynxStackNavigationOptions,
  LynxStackNavigationProp<ParamListBase>,
  RouteProp<ParamListBase>
>;

export type LynxStackDescriptorMap = Record<string, LynxStackDescriptor>;

export type LynxStackNavigatorProps = DefaultNavigatorOptions<
  ParamListBase,
  StackNavigationState<ParamListBase>,
  LynxStackNavigationOptions,
  LynxStackNavigationEventMap,
  LynxStackNavigationHelpers
> &
  StackRouterOptions;
