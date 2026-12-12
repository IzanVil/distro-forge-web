import { describe, expect, test } from 'vitest';
import { COLUMNS, tools } from '../../src/data/compare';

describe('comparison data', () => {
  test('Distro Forge comes first', () => {
    expect(tools[0]?.name).toBe('Distro Forge');
  });

  test('every cell cites an https page of that tool', () => {
    for (const tool of tools) {
      for (const column of COLUMNS) {
        const cell = tool[column];
        if (cell === undefined) continue;
        expect(cell.source, `${tool.id} ${column}`).toMatch(/^https:\/\//);
        expect(cell.source.startsWith(tool.url), `${tool.id} ${column}: ${cell.source}`).toBe(true);
      }
    }
  });

  test('every cell is written in English and Spanish', () => {
    for (const tool of tools) {
      for (const column of COLUMNS) {
        const cell = tool[column];
        if (cell === undefined) continue;
        expect(cell.en.trim(), `${tool.id} ${column} en`).not.toBe('');
        expect(cell.es.trim(), `${tool.id} ${column} es`).not.toBe('');
      }
    }
  });

  test('a tool whose docs leave two facts unstated is not in the table', () => {
    for (const tool of tools) {
      expect(COLUMNS.filter((column) => tool[column] === undefined).length, tool.id).toBeLessThan(2);
    }
  });

  test('Distro Forge states every fact', () => {
    const forge = tools[0];
    expect(COLUMNS.every((column) => forge?.[column] !== undefined)).toBe(true);
  });
});
