// SPDX-License-Identifier: BUSL-1.1
// Copyright (c) 2026 Andrei Baranov (84softworks). Licensed under the Business Source License 1.1 - see LICENSE.
import { useEffect, useRef, useState, type KeyboardEvent, type PointerEvent as ReactPointerEvent } from 'react';
import { ActionIcon, Button, Checkbox, Popover, Stack, Text, type PopoverProps } from '@mantine/core';
import { IconArrowBackUp, IconGripVertical, IconLayoutColumns } from '@tabler/icons-react';

import { useLang } from '@/i18n/LangContext';

export interface ColumnsMenuItem {
  key: string;
  title: string;
  /** `not-fitting` – switched on, but the width is short. */
  state: 'shown' | 'hidden' | 'not-fitting';
}

interface ColumnsMenuProps {
  /** Every column with a name, in the order of the table. */
  items: ColumnsMenuItem[];
  isLayoutChanged: boolean;
  hasOperatorWidths: boolean;
  onShownChange: (key: string, isShown: boolean) => void;
  onOrderChange: (order: string[]) => void;
  onResetLayout: () => void;
  onResetWidths: () => void;
}

// The list scrolls inside the room left on the screen: a table low on the page would push the menu over the edge
const fitTheScreen: PopoverProps['middlewares'] = {
  flip: true,
  shift: true,
  size: {
    padding: 8,
    apply: ({ availableHeight, elements }) =>
      elements.floating.style.setProperty('--columns-menu-room', `${Math.floor(availableHeight)}px`),
  },
};

const moveKey = (keys: string[], key: string, to: number) => {
  const others = keys.filter((other) => other !== key);
  others.splice(to, 0, key);
  return others;
};

/**
 * The corner of the last heading of every table: which columns to show and in what order. A row
 * is dragged by its grip, from the keyboard – the arrows on the grip. A column that did not fit is not ticked: ticking
 * it brings it in instead of less important ones.
 */
export function ColumnsMenu({
  items,
  isLayoutChanged,
  hasOperatorWidths,
  onShownChange,
  onOrderChange,
  onResetLayout,
  onResetWidths,
}: ColumnsMenuProps) {
  const { t } = useLang();
  const listRef = useRef<HTMLDivElement>(null);
  const stopDragRef = useRef<() => void>(undefined);
  /** The order under the pointer; the table takes it when the row is dropped. */
  const [drag, setDrag] = useState<{ key: string; order: string[] }>();

  useEffect(() => () => stopDragRef.current?.(), []);

  const keys = items.map((item) => item.key);
  const itemByKey = new Map(items.map((item) => [item.key, item]));
  const rows = (drag?.order ?? keys).flatMap((key) => itemByKey.get(key) ?? []);
  const shownCount = items.filter((item) => item.state === 'shown').length;
  const notFittingCount = items.filter((item) => item.state === 'not-fitting').length;
  const hint = notFittingCount > 0 ? t.table.columnsHidden(notFittingCount) : t.table.columns;

  // On the window, not on the grip: a row moved in the document loses the pointer it has captured
  const startDrag = (event: ReactPointerEvent, key: string) => {
    if (event.button !== 0) return;
    event.preventDefault();
    let order = keys;
    setDrag({ key, order });

    const handleMove = (move: PointerEvent) => {
      const list = listRef.current;
      if (!list) return;
      const others = Array.from(list.querySelectorAll<HTMLElement>('[data-column-key]')).filter(
        (row) => row.dataset.columnKey !== key,
      );
      const to = others.filter((row) => {
        const { top, height } = row.getBoundingClientRect();
        return move.clientY > top + height / 2;
      }).length;
      order = moveKey(order, key, to);
      setDrag({ key, order });
    };
    const stop = () => {
      window.removeEventListener('pointermove', handleMove);
      window.removeEventListener('pointerup', handleDrop);
      window.removeEventListener('pointercancel', stop);
      stopDragRef.current = undefined;
      setDrag(undefined);
    };
    const handleDrop = () => {
      stop();
      if (order.some((other, index) => other !== keys[index])) onOrderChange(order);
    };
    window.addEventListener('pointermove', handleMove);
    window.addEventListener('pointerup', handleDrop);
    window.addEventListener('pointercancel', stop);
    stopDragRef.current = stop;
  };

  const handleGripKey = (event: KeyboardEvent, key: string) => {
    const step = { ArrowUp: -1, ArrowDown: 1 }[event.key];
    if (!step) return;
    event.preventDefault();
    const to = keys.indexOf(key) + step;
    if (to < 0 || to >= keys.length) return;
    onOrderChange(moveKey(keys, key, to));
    // The row moves in the document and may drop the focus
    const grip = event.currentTarget as HTMLElement;
    requestAnimationFrame(() => grip.focus());
  };

  return (
    <Popover position="bottom-end" withinPortal width={300} middlewares={fitTheScreen}>
      <Popover.Target>
        <ActionIcon
          size="md"
          variant="subtle"
          color={notFittingCount > 0 || isLayoutChanged ? 'accent' : 'gray'}
          aria-label={hint}
          title={hint}
        >
          <IconLayoutColumns size={16} />
        </ActionIcon>
      </Popover.Target>
      <Popover.Dropdown p="xs" className="tvx-columns-menu">
        <Text size="xs" c="dimmed" px={4} pb={4}>
          {t.table.columnsHint}
        </Text>
        {notFittingCount > 0 && (
          <Text size="xs" c="dimmed" px={4} pb={4}>
            {t.table.notFitted}
          </Text>
        )}
        <div ref={listRef} className="tvx-columns-menu__list">
          {rows.map((item) => (
            <div
              key={item.key}
              data-column-key={item.key}
              data-dragged={drag?.key === item.key || undefined}
              data-not-fitting={item.state === 'not-fitting' || undefined}
              className="tvx-columns-menu__row"
            >
              <button
                type="button"
                className="tvx-columns-menu__grip"
                aria-label={t.table.moveColumn(item.title)}
                onPointerDown={(event) => startDrag(event, item.key)}
                onKeyDown={(event) => handleGripKey(event, item.key)}
              >
                <IconGripVertical size={14} />
              </button>
              <Checkbox
                size="xs"
                className="tvx-columns-menu__checkbox"
                checked={item.state === 'shown'}
                // A table without a single column has nothing to say
                disabled={item.state === 'shown' && shownCount === 1}
                onChange={(event) => onShownChange(item.key, event.currentTarget.checked)}
                label={item.title}
              />
            </div>
          ))}
        </div>
        <Stack gap={2} mt="xs">
          <Button
            size="compact-sm"
            variant="subtle"
            color="gray"
            justify="flex-start"
            leftSection={<IconArrowBackUp size={14} />}
            disabled={!isLayoutChanged}
            onClick={onResetLayout}
          >
            {t.table.resetColumns}
          </Button>
          <Button
            size="compact-sm"
            variant="subtle"
            color="gray"
            justify="flex-start"
            leftSection={<IconArrowBackUp size={14} />}
            disabled={!hasOperatorWidths}
            onClick={onResetWidths}
          >
            {t.table.resetWidths}
          </Button>
        </Stack>
      </Popover.Dropdown>
    </Popover>
  );
}
