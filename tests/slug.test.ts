import { expect, test } from 'bun:test'
import { slugify } from '../src/slug.ts'

test('a title becomes lower case with dashes', () => {
  expect(slugify('Hello World')).toBe('hello-world')
})

test('a single word is only lowered', () => {
  expect(slugify('Hello')).toBe('hello')
})

test('a limit caps the length of the slug', () => {
  expect(slugify('Hello World', 8).length).toBeLessThanOrEqual(8)
})

test('a slug under the limit is unchanged', () => {
  expect(slugify('Hello World', 20)).toBe('hello-world')
})

test('a slug exactly at the limit is unchanged', () => {
  expect(slugify('Hello World', 11)).toBe('hello-world')
})

test('the cut is hard, even in the middle of a word', () => {
  expect(slugify('Hello World', 8)).toBe('hello-wo')
})

test('a cut that lands on a dash strips it', () => {
  expect(slugify('Hello World', 6)).toBe('hello')
})

test('all trailing dashes are stripped after the cut', () => {
  expect(slugify('Hello  World', 7)).toBe('hello')
})

test('a limit of 1 keeps the first character', () => {
  expect(slugify('Hello World', 1)).toBe('h')
})

test('a whole number limit of 1 or more changes nothing', () => {
  expect(slugify('Hello World', 5)).toBe('hello')
})

test('a limit of 0 is refused with a RangeError', () => {
  expect(() => slugify('Hello World', 0)).toThrow(RangeError)
})

test('a negative limit is refused with a RangeError', () => {
  expect(() => slugify('Hello World', -2)).toThrow(RangeError)
})

test('a fractional limit is refused with a RangeError', () => {
  expect(() => slugify('Hello World', 2.5)).toThrow(RangeError)
})

test('a NaN limit is refused with a RangeError', () => {
  expect(() => slugify('Hello World', NaN)).toThrow(RangeError)
})

test('the error for a negative limit names the value', () => {
  expect(() => slugify('Hello World', -2)).toThrow(/-2/)
})

test('the error for a fractional limit names the value', () => {
  expect(() => slugify('Hello World', 2.5)).toThrow(/2\.5/)
})

test('the error for a NaN limit names the value', () => {
  expect(() => slugify('Hello World', NaN)).toThrow(/NaN/)
})

test('a tab between words becomes a dash', () => {
  expect(slugify('Hello\tWorld')).toBe('hello-world')
})
