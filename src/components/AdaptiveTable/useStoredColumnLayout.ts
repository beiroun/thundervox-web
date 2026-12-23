// SPDX-License-Identifier: BUSL-1.1
// Copyright (c) 2026 Andrei Baranov (84softworks). Licensed under the Business Source License 1.1 - see LICENSE.
import { useCallback, useState } from 'react';

import { defaultColumnLayout, isDefaultLayout, type ColumnLayout } from '@/components/AdaptiveTable/columnLayout';

const storagePrefix = 'tvx-table-column-layout:';

const keysOf = (value: unknown): string[] =>
  Array.isArray(value) ? Array.from(new Set(value.filter((key): key is string => typeof key === 'string'))) : [];

// Storage can be missing or throw (a private window, blocked site data): the choice then lives until the reload
const readStoredLayout = (tableId: string): ColumnLayout => {
  try {
    const raw = window.localStorage.getItem(storagePrefix + tableId);
    if (!raw) return defaultColumnLayout;
    const parsed: unknown = JSON.parse(raw);
    if (!parsed || typeof parsed !== 'object') return defaultColumnLayout;
    const { order, hidden, pinned } = parsed as Record<string, unknown>;
    return {
      order: keysOf(order),
      hidden: keysOf(hidden),
      pinned: keysOf(pinned),
    };
  } catch {
    return defaultColumnLayout;
  }
};

const writeStoredLayout = (tableId: string, layout: ColumnLayout) => {
  try {
    if (isDefaultLayout(layout)) window.localStorage.removeItem(storagePrefix + tableId);
    else window.localStorage.setItem(storagePrefix + tableId, JSON.stringify(layout));
  } catch {
    // The choice stays for this visit only
  }
};

export interface StoredColumnLayout {
  layout: ColumnLayout;
  setColumnShown: (key: string, isShown: boolean) => void;
  setColumnOrder: (order: string[]) => void;
  resetLayout: () => void;
}

/**
 * Which columns of one table the operator shows and in what order, remembered in this browser under `tableId` next to
 * the widths.
 */
export function useStoredColumnLayout(tableId: string): StoredColumnLayout {
  const [stored, setStored] = useState(() => ({
    tableId,
    layout: readStoredLayout(tableId),
  }));

  // The same component can switch tables (the journal switcher): take the other table's choice
  if (stored.tableId !== tableId) {
    setStored({ tableId, layout: readStoredLayout(tableId) });
  }

  const change = useCallback(
    (next: (layout: ColumnLayout) => ColumnLayout) =>
      setStored((current) => {
        const layout = next(current.layout);
        writeStoredLayout(current.tableId, layout);
        return { ...current, layout };
      }),
    [],
  );

  const setColumnShown = useCallback(
    (key: string, isShown: boolean) =>
      change(({ order, hidden, pinned }) => {
        const otherHidden = hidden.filter((other) => other !== key);
        const otherPinned = pinned.filter((other) => other !== key);
        return {
          order,
          hidden: isShown ? otherHidden : [...otherHidden, key],
          pinned: isShown ? [...otherPinned, key] : otherPinned,
        };
      }),
    [change],
  );

  const setColumnOrder = useCallback((order: string[]) => change((layout) => ({ ...layout, order })), [change]);

  const resetLayout = useCallback(() => change(() => defaultColumnLayout), [change]);

  return { layout: stored.layout, setColumnShown, setColumnOrder, resetLayout };
}
