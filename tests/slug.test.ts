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
  expect(slugify('Hello - World', 8)).toBe('hello')
})

test('a run of spaces becomes one dash', () => {
  expect(slugify('Hello  World')).toBe('hello-world')
})
