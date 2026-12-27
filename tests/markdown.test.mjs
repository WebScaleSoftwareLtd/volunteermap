import assert from 'node:assert/strict';
import test from 'node:test';
import { renderMarkdown } from '../lib/utils/markdown.ts';

test('keeps shift details on separate lines', () => {
  const html = renderMarkdown('**Park cleanup**\nSaturday at 10');
  assert.match(html, /<strong>Park cleanup<\/strong><br>Saturday at 10/);
});

test('keeps local and section links in the same tab', () => {
  for (const href of ['/register', '#directions']) {
    const html = renderMarkdown(`[Details](${href})`);
    assert.ok(html.includes(`href="${href}"`));
    assert.doesNotMatch(html, /target=/);
  }
});

test('opens the external signup link in a separate tab', () => {
  const html = renderMarkdown('[**Join**](https://example.org/signup)');
  assert.match(html, /target="_blank"/);
  assert.match(html, /rel="nofollow noopener noreferrer"/);
  assert.match(html, /<strong>Join<\/strong><\/a>/);
});

test('preserves the label when a link scheme is unsupported', () => {
  assert.equal(renderMarkdown('[Contact](ftp://example.org)').trim(), '<p>Contact</p>');
});

test('includes alternative text on a location image', () => {
  const html = renderMarkdown('![North entrance](/map.png)');
  assert.match(html, /src="\/map.png"/);
  assert.match(html, /alt="North entrance"/);
});

test('renders raw HTML as visible text', () => {
  assert.equal(renderMarkdown('<b>Info</b>').trim(), '<p>&lt;b&gt;Info&lt;/b&gt;</p>');
});
