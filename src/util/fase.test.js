import { describe, it, expect } from 'vitest';
import { claveFase } from './fase';

describe('claveFase', () => {
  it('líquido y vapor saturados se distinguen del bifásico', () => {
    expect(claveFase('Bifásico', 0)).toBe('fase_liquido_saturado');
    expect(claveFase('Bifásico', 100)).toBe('fase_vapor_saturado');
    expect(claveFase('Bifásico', 99.99999999)).toBe('fase_vapor_saturado');
  });
  it('un título intermedio sigue siendo bifásico', () => {
    expect(claveFase('Bifásico', 9.295)).toBe('fase_bifasico');
  });
  it('las demás fases no cambian', () => {
    expect(claveFase('Vapor', '-')).toBe('fase_vapor');
    expect(claveFase('Líquido', '-')).toBe('fase_liquido');
    expect(claveFase('Desconocido', undefined)).toBe('fase_desconocida');
    expect(claveFase('Otra', 0)).toBeUndefined();
  });
});
