import { expect, test } from 'bun:test'
import { isSlug, slugify, unslugify } from '../src/slug.ts'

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

test('a single lower-case word is a slug', () => {
  expect(isSlug('hello')).toBe(true)
})

test('two words joined by a dash are a slug', () => {
  expect(isSlug('hello-world')).toBe(true)
})

test('words mixing letters and digits are a slug', () => {
  expect(isSlug('v2-notes')).toBe(true)
})

test('a single letter is a slug', () => {
  expect(isSlug('a')).toBe(true)
})

test('a single digit is a slug', () => {
  expect(isSlug('7')).toBe(true)
})

test('all-digit words are a slug', () => {
  expect(isSlug('123-456')).toBe(true)
})

test('an empty string is not a slug', () => {
  expect(isSlug('')).toBe(false)
})

test('a capital letter is not a slug', () => {
  expect(isSlug('Hello')).toBe(false)
})

test('a space is not a slug', () => {
  expect(isSlug('hello world')).toBe(false)
})

test('an underscore is not a slug', () => {
  expect(isSlug('hello_world')).toBe(false)
})

test('a dot is not a slug', () => {
  expect(isSlug('hello.world')).toBe(false)
})

test('a non-ASCII letter is not a slug', () => {
  expect(isSlug('héllo')).toBe(false)
})

test('a dash at the start is not a slug', () => {
  expect(isSlug('-hello')).toBe(false)
})

test('a dash at the end is not a slug', () => {
  expect(isSlug('hello-')).toBe(false)
})

test('a lone dash is not a slug', () => {
  expect(isSlug('-')).toBe(false)
})

test('two dashes in a row are not a slug', () => {
  expect(isSlug('hello--world')).toBe(false)
})

test('a trailing newline is not a slug', () => {
  expect(isSlug('hello\n')).toBe(false)
})

test('a slug becomes words with spaces', () => {
  expect(unslugify('hello-world')).toBe('hello world')
})

test('an empty slug gives an empty string', () => {
  expect(unslugify('')).toBe('')
})

test('a text with no dash is unchanged', () => {
  expect(unslugify('hello')).toBe('hello')
})

test('every dash is replaced, not only the first', () => {
  expect(unslugify('a-b-c')).toBe('a b c')
})

test('capitals are kept as given', () => {
  expect(unslugify('Hello-World')).toBe('Hello World')
})

test('no capital is added to a lower-case slug', () => {
  expect(unslugify('hello-world')).not.toMatch(/[A-Z]/)
})

test('repeated dashes give one space each', () => {
  expect(unslugify('a--b')).toBe('a  b')
})

test('dashes at either end become spaces and are not trimmed', () => {
  expect(unslugify('-a-')).toBe(' a ')
})
