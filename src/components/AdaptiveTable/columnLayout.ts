// SPDX-License-Identifier: BUSL-1.1
// Copyright (c) 2026 Andrei Baranov (84softworks). Licensed under the Business Source License 1.1 - see LICENSE.
import type { TableColumn } from '@/components/AdaptiveTable/tableColumns';

/** What the operator chose for one table: which columns to show and in what order. */
export interface ColumnLayout {
  /** Column keys in the operator's order; empty – the table's own order. */
  order: readonly string[];
  /** Columns the operator switched off. */
  hidden: readonly string[];
  /** Columns the operator switched on, the latest last: when the width is short they leave after all the others. */
  pinned: readonly string[];
}

export const defaultColumnLayout: ColumnLayout = {
  order: [],
  hidden: [],
  pinned: [],
};

export const isDefaultLayout = ({ order, hidden, pinned }: ColumnLayout) =>
  order.length === 0 && hidden.length === 0 && pinned.length === 0;

/** The name of a column in the columns menu. */
export const menuTitleOf = <Row>({ title }: TableColumn<Row>) => title.trim();

/** A column without a name (a checkbox, buttons) is a part of the row, not a choice: it keeps its place. */
export const isChoosable = <Row>(column: TableColumn<Row>) => menuTitleOf(column) !== '';

/** Every column in the operator's order. A column the order does not know yet stands after its default neighbour. */
export function orderColumns<Row>(columns: TableColumn<Row>[], order: readonly string[]): TableColumn<Row>[] {
  if (order.length === 0) return columns;
  const choosable = columns.filter(isChoosable);
  const byKey = new Map(choosable.map((column) => [column.key, column]));
  const keys = order.filter((key) => byKey.has(key));
  choosable.forEach((column, index) => {
    if (keys.includes(column.key)) return;
    const previous = choosable[index - 1];
    keys.splice(previous ? keys.indexOf(previous.key) + 1 : 0, 0, column.key);
  });
  const ordered = keys.map((key) => byKey.get(key)!);
  let next = 0;
  return columns.map((column) => (isChoosable(column) ? (ordered[next++] ?? column) : column));
}

/** The columns the table lays out: in the operator's order, without the ones switched off. */
export function arrangeColumns<Row>(columns: TableColumn<Row>[], { order, hidden }: ColumnLayout): TableColumn<Row>[] {
  const ordered = orderColumns(columns, order);
  if (hidden.length === 0) return ordered;
  const shown = ordered.filter((column) => !isChoosable(column) || !hidden.includes(column.key));
  // The table changed since: every column it has left was switched off
  return shown.some(isChoosable) ? shown : ordered;
}
