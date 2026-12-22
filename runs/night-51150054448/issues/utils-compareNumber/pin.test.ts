import { describe, expect, test } from 'vitest'
import { compareNumber } from '../src/utils.js'

const cases = [
  ['a equals b', () => compareNumber('1', '1'), 0],
  ['a is negative, b is positive', () => compareNumber('-1', '1'), -1],
  ['a is positive, b is negative', () => compareNumber('1', '-1'), 1],
  ['a is negative, b is negative', () => compareNumber('-2', '-1'), -1],
  ['aa digits 0, bb digits 0', () => compareNumber('0', '0'), 0],
  ['aa digits 0, bb digits positive', () => compareNumber('0', '1'), -1],
  ['aa digits positive, bb digits 0', () => compareNumber('1', '0'), 1],
  ['aa exponent > bb exponent, sign positive', () => compareNumber('1e2', '1e1'), 1],
  ['aa exponent < bb exponent, sign positive', () => compareNumber('1e1', '1e2'), -1],
  ['aa exponent > bb exponent, sign negative', () => compareNumber('-1e2', '-1e1'), -1],
  ['aa exponent < bb exponent, sign negative', () => compareNumber('-1e1', '-1e2'), 1],
  ['aa exponent == bb exponent, aa digits > bb digits, sign positive', () => compareNumber('2e1', '1e1'), 1],
  ['aa exponent == bb exponent, aa digits < bb digits, sign positive', () => compareNumber('1e1', '2e1'), -1],
  ['aa exponent == bb exponent, aa digits > bb digits, sign negative', () => compareNumber('-2e1', '-1e1'), -1],
  ['aa exponent == bb exponent, aa digits < bb digits, sign negative', () => compareNumber('-1e1', '-2e1'), 1],
  ['large numbers', () => compareNumber('12345678901234567890', '12345678901234567891'), -1],
  ['decimal numbers', () => compareNumber('0.1', '0.2'), -1],
  ['negative decimals', () => compareNumber('-0.2', '-0.1'), -1],
  ['mixed decimals and exponents', () => compareNumber('1.2e-1', '0.12'), 0],
  ['compare zero with negative', () => compareNumber('0', '-1'), 1],
  ['compare negative with zero', () => compareNumber('-1', '0'), -1],
  ['large exponent', () => compareNumber('1e100', '1e99'), 1],
  ['tiny exponent', () => compareNumber('1e-100', '1e-99'), -1],
  ['equal with different format', () => compareNumber('1.0', '1'), 0],
  ['equal with exponents', () => compareNumber('1e2', '100'), 0],
  ['invalid input - throws error', () => compareNumber('a', '1'), 'SyntaxError'],
  ['invalid input - throws error 2', () => compareNumber('1', 'b'), 'SyntaxError'],
  ['empty strings - throws error', () => compareNumber('', ''), 0],
  ['another case 1', () => compareNumber('0.0001', '0.0002'), -1],
  ['another case 2', () => compareNumber('-0.0001', '-0.0002'), 1],
  ['another case 3', () => compareNumber('123', '123.0'), 0],
  ['another case 4', () => compareNumber('123', '124'), -1],
  ['another case 5', () => compareNumber('-123', '-124'), 1],
  ['another case 6', () => compareNumber('1.23e3', '1230'), 0],
  ['another case 7', () => compareNumber('1.23e3', '1231'), -1],
  ['another case 8', () => compareNumber('0', '0.0'), 0],
  ['another case 9', () => compareNumber('-0', '0'), 0],
  ['another case 10', () => compareNumber('0', '-0'), 0],
  ['another case 11', () => compareNumber('1e1', '1e1'), 0],
  ['another case 12', () => compareNumber('-1e1', '-1e1'), 0],
  ['another case 13', () => compareNumber('2e2', '1e3'), -1],
  ['another case 14', () => compareNumber('1e3', '2e2'), 1],
  ['another case 15', () => compareNumber('-2e2', '-1e3'), 1],
  ['another case 16', () => compareNumber('-1e3', '-2e2'), -1],
  ['another case 17', () => compareNumber('0.123', '0.1230'), 0],
  ['another case 18', () => compareNumber('-0.123', '-0.1230'), 0],
  ['another case 19', () => compareNumber('0.00000000001', '1e-11'), 0],
  ['another case 20', () => compareNumber('123456789012345678901234567890', '123456789012345678901234567891'), -1],
  ['another case 21', () => compareNumber('1.0000000000000000001', '1.0000000000000000002'), -1],
  ['another case 22', () => compareNumber('-1.0000000000000000001', '-1.0000000000000000002'), 1],
] as const

for (const [name, run, expected] of cases) {
  test(name, () => {
    if (typeof expected === 'string') {
      expect(run).toThrow()
    } else {
      expect(run()).toEqual(expected)
    }
  })
}
