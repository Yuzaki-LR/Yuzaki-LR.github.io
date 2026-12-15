import assert from 'node:assert/strict';
import test from 'node:test';
import { trackPageViews } from '../src/lib/matomo.mjs';

function browser(config) {
  const frames = new Map();
  const scripts = [];
  let id = 0;
  const win = Object.assign(new EventTarget(), {
    location: new URL('https://yuzaki-lr.github.io/zh/projects/?preview=1#top'),
    navigator: { doNotTrack: '1', globalPrivacyControl: true },
    document: {
      createElement: () => ({}),
      getElementById: key => scripts.find(script => script.id === key),
      head: { appendChild: script => scripts.push(script) },
    },
    requestAnimationFrame: fn => { frames.set(++id, fn); return id; },
    cancelAnimationFrame: key => frames.delete(key),
  });
  trackPageViews(win, config);
  return {
    win, scripts,
    fire: type => win.dispatchEvent(new Event(type)),
    tick() {
      const pending = [...frames.values()];
      frames.clear();
      for (const fn of pending) fn();
    },
  };
}

test('wait for a paint, then track every pageshow using one asynchronous script', () => {
  const { win, scripts, fire, tick } = browser();
  fire('load');
  fire('pageshow');
  tick();
  assert.equal(scripts.length, 0);
  tick();
  assert.equal(scripts.length, 1);
  assert.equal(scripts[0].async, true);
  assert.equal(scripts[0].referrerPolicy, 'no-referrer');
  assert.deepEqual(win._paq.slice(-2), [
    ['setCustomUrl', 'https://yuzaki-lr.github.io/zh/projects/'], ['trackPageView'],
  ]);

  // Matomo replaces the queue when the script loads. Restores must use the live dispatcher.
  win._paq = [];
  fire('pagehide');
  fire('pageshow');
  tick();
  tick();
  assert.equal(scripts.length, 1);
  assert.deepEqual(win._paq.map(([command]) => command), ['setCustomUrl', 'trackPageView']);
});

test('a pending frame cannot double-count a restored page', () => {
  const { win, fire, tick } = browser();
  fire('pageshow');
  tick();
  fire('pagehide');
  fire('pageshow');
  tick();
  tick();
  assert.equal(win._paq.filter(([command]) => command === 'trackPageView').length, 1);
});

test('a configured collector gets each view without forcing new visits or loading the script', t => {
  const endpoint = 'https://analytics.example.org/matomo.php';
  const request = t.mock.method(globalThis, 'fetch', async () => { throw new Error('offline'); });
  const { scripts, fire, tick } = browser({ endpoint, site: '9' });
  for (let i = 0; i < 2; i++) {
    fire('pageshow');
    tick();
    tick();
    fire('pagehide');
  }
  assert.equal(scripts.length, 0);
  assert.equal(request.mock.callCount(), 2);
  for (const { arguments: [url, { body }] } of request.mock.calls) {
    assert.equal(url, endpoint);
    assert.equal(body.get('idsite'), '9');
    assert.equal(body.get('url'), 'https://yuzaki-lr.github.io/zh/projects/');
    assert.equal(body.has('new_visit'), false);
  }
});
