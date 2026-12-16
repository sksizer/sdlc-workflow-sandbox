import { expect, test } from 'bun:test'
import { slugify } from '../src/slug.ts'

test('a title becomes lower case with dashes', () => {
  expect(slugify('Hello World')).toBe('hello-world')
})

test('a single word is only lowered', () => {
  expect(slugify('Hello')).toBe('hello')
})

test('a run of spaces becomes one dash', () => {
  expect(slugify('a  b')).toBe('a-b')
})
