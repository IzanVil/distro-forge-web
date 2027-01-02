function markIfScrollable(table: HTMLTableElement): void {
  if (table.scrollWidth > table.clientWidth) table.tabIndex = 0;
  else table.removeAttribute('tabindex');
}

export function mountScrollableTables(): void {
  const tables = [...document.querySelectorAll<HTMLTableElement>('main table')];
  const observer = new ResizeObserver((entries) => {
    for (const entry of entries) markIfScrollable(entry.target as HTMLTableElement);
  });
  for (const table of tables) observer.observe(table);
  void document.fonts.ready.then(() => tables.forEach(markIfScrollable));
}
