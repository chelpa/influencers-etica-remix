const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { pathToFileURL } = require('node:url');
const { chromium } = require(process.env.PLAYWRIGHT_MODULE || 'playwright');

const root = path.resolve(__dirname, '..');
const baseline = pathToFileURL(path.join(root, 'baseline/v0.1.html')).href;
const candidate = pathToFileURL(path.join(root, 'index.html')).href;
const reference = fs.readFileSync(path.join(root, 'baseline/v0.1.html'), 'utf8');
const source = reference.match(/<script>\n([\s\S]*?)<\/script>/)[1];
const engine = source.slice(0, source.indexOf('/* ============================ DADO VISUAL'));
const dice = source.slice(engine.length, source.indexOf('/* ============================ RENDER: CARTAS'));
assert.equal(fs.readFileSync(path.join(root, 'game.js'), 'utf8'), engine);
assert.ok(fs.readFileSync(path.join(root, 'view.js'), 'utf8').startsWith(dice));

async function offline(page, url) {
  const failures = [];
  page.on('pageerror', error => failures.push(error.message));
  await page.route(/^https?:/, route => route.abort());
  await page.goto(url);
  await page.locator('#name0').waitFor();
  return failures;
}

function installDeterminism() {
  let seed = 1;
  let draws = 0;
  let now = 0;
  let timerId = 0;
  const timers = new Map();
  Math.random = () => {
    seed = (Math.imul(1664525, seed) + 1013904223) >>> 0;
    draws++;
    return seed / 4294967296;
  };
  const schedule = (callback, delay, repeat) => {
    timers.set(++timerId, { callback, at: now + delay, delay, repeat });
    return timerId;
  };
  window.setTimeout = (callback, delay) => schedule(callback, delay, false);
  window.setInterval = (callback, delay) => schedule(callback, delay, true);
  window.clearInterval = window.clearTimeout = id => timers.delete(id);
  window.testClock = {
    reset(value) { seed = value; draws = 0; now = 0; timers.clear(); },
    flush(duration) {
      const end = now + duration;
      for (;;) {
        const first = [...timers].sort((a, b) => a[1].at - b[1].at)[0];
        if (!first || first[1].at > end) break;
        const [id, task] = first;
        now = task.at;
        if (task.repeat) task.at += task.delay;
        else timers.delete(id);
        task.callback();
      }
      now = end;
    },
    draws: () => draws
  };
}

async function parity(browser, url) {
  const page = await browser.newPage();
  await page.addInitScript(installDeterminism);
  const failures = await offline(page, url);
  const result = await page.evaluate(() => {
    const scenarios = [];
    const capture = (trace, label) => trace.push([label, testClock.draws(), JSON.stringify(state)]);
    function play(mode, seed) {
      showSetup();
      testClock.reset(seed);
      startMatch('Luz', mode);
      const trace = [];
      for (let i = 0; i < 150 && state.phase !== 'MATCH_END'; i++) {
        capture(trace, state.phase);
        if (state.phase === 'DEFENSE_PROMPT') resolveDefensePrompt(seed % 2 === 0);
        else if (state.wildcardPick) { adjustWildcardPick(seed % 2 === 0 ? 1 : -1); confirmWildcardPick(); }
        else if (state.termsChoicePending) resolveTermsChoice(seed % 2 ? 'etica' : 'seguidores');
        else if (state.phase === 'EVENT_REVEAL') continueAfterEvent();
        else if (state.phase === 'DICE_RESULT') {
          // Exercise both normal completion and dismissal before the first original animation tick.
          if (seed % 2 === 0) testClock.flush(850);
          closeDiceResult();
        } else if (state.phase === 'ROUND_RESULT') nextRound();
        else if (state.phase === 'HUMAN_TURN') {
          const human = state.players[0];
          const reserve = human.faceDown.findIndex(card => CARD_DEFS[card.key].cat !== 'defensa');
          const pick = human.hand.findIndex(card => !isCardBlocked(card.key));
          if (state.defenseInfoModal) closeDefenseInfo();
          else if (state.targetPick || state._activatingFaceDownCard) chooseTarget(activePlayers().find(p => p.id !== 0).id);
          else if (reserve >= 0) activateFaceDown(reserve);
          else if (state.turnActionsUsed < 3 && pick >= 0) {
            previewCard(pick);
            if (human.faceDown.length < 2 && (CARD_DEFS[human.hand[pick].key].cat === 'defensa' || (seed + state.turnActionsUsed) % 3 === 0)) placeFaceDown(pick);
            else if (CARD_DEFS[human.hand[pick].key].cat !== 'defensa') playFaceUp(pick);
            else { closePreview(); endHumanTurn(); }
          } else endHumanTurn();
        } else throw new Error('Fase inesperada ' + state.phase);
        testClock.flush(60);
      }
      if (state.phase !== 'MATCH_END') throw new Error('Partida sin término ' + mode + ' ' + seed);
      return [...trace, ['final', testClock.draws(), JSON.stringify(state)]];
    }
    Object.keys(MODES).forEach(mode => {
      for (let seed = 1; seed <= 12; seed++) scenarios.push({ name: mode + '-' + seed, trace: play(mode, seed) });
    });
    function fixture() {
      testClock.reset(300);
      startMatch('Luz', 'larga');
      state.wildcardPick = null;
      state.termsChoicePending = false;
      state.roundFlags = {};
      state.players.forEach(p => { p.seguidores = 9; p.etica = 9; });
      continueAfterEvent();
    }
    EVENTS.forEach(event => {
      fixture();
      state.activeEvent = event;
      state.phase = 'EVENT_REVEAL';
      applyEvent(event);
      render();
      const trace = [];
      capture(trace, 'event');
      if (state.wildcardPick) { adjustWildcardPick(1); confirmWildcardPick(); }
      if (state.termsChoicePending) resolveTermsChoice('etica');
      capture(trace, 'resolved');
      scenarios.push({ name: 'event-' + event.key, trace });
    });
    ['filtracion', 'funa', 'suplantacion'].forEach(key => {
      [true, false].forEach(useDefense => {
        fixture();
        const [human, ai] = state.players;
        human.faceDown = [{ key: CARD_DEFS[key].counterKey, uid: 'defense' }];
        ai.hand = [{ key, uid: 'attack' }];
        state.aiTurnQueue = [1];
        aiPickTarget = () => human;
        processNextAITurn();
        if (state.phase !== 'DEFENSE_PROMPT') throw new Error('Falta la defensa ' + key);
        const trace = [];
        capture(trace, 'prompt');
        resolveDefensePrompt(useDefense);
        testClock.flush(2700);
        capture(trace, 'resolved');
        scenarios.push({ name: key + '-defense-' + useDefense, trace });
      });
    });
    ['goal', 'lastStanding', 'rounds', 'manual'].forEach(reason => {
      fixture();
      const trace = [];
      if (reason === 'goal') {
        state.players[0].seguidores = state.mode.goal;
        checkWinLoss();
      } else if (reason === 'lastStanding') {
        state.players.slice(1).forEach(p => { p.etica = 0; p.seguidores = 0; });
        checkWinLoss();
      } else if (reason === 'rounds') {
        state.round = state.mode.rounds;
        state.players[1].etica = 10;
        state.players[1].seguidores = 8;
        startRound();
      } else endMatch('manual', null);
      if (state.winnerInfo.reason !== reason) throw new Error('Fin inesperado ' + reason);
      capture(trace, reason);
      trace.push(['ranking', 0, [...document.querySelectorAll('.final-row')].map(row => row.textContent).join('|')]);
      scenarios.push({ name: 'end-' + reason, trace });
    });
    return scenarios;
  });
  assert.deepEqual(failures, []);
  await page.close();
  return result;
}

async function smoke(browser, viewport, label, reducedMotion = 'no-preference') {
  const page = await browser.newPage({ viewport, reducedMotion });
  page.setDefaultTimeout(6000);
  await page.addInitScript(() => {
    window.cueCount = 0;
    const original = AudioContext.prototype.createOscillator;
    AudioContext.prototype.createOscillator = function () {
      window.cueCount++;
      return original.call(this);
    };
  });
  const failures = await offline(page, candidate);
  await page.screenshot({ path: path.join(root, 'evidence', 'inicio-' + label + '.png'), fullPage: true });
  await page.getByRole('button', { name: /Larga/ }).focus();
  await page.keyboard.press('Enter');
  assert.equal(await page.getByRole('button', { name: /Larga/ }).getAttribute('aria-pressed'), 'true');
  await page.getByLabel('Tu nombre', { exact: true }).fill('Luz');
  // Stabilize the real shuffle and first event for the visual fixtures.
  await page.evaluate(() => {
    let seq = 42;
    Math.random = () => { seq = (Math.imul(1664525, seq) + 1013904223) >>> 0; return seq / 4294967296; };
  });
  await page.getByRole('button', { name: 'Comenzar partida' }).click();
  const dialog = page.getByRole('dialog');
  assert.ok(await dialog.isVisible());
  assert.equal(await page.evaluate(() => document.activeElement.getAttribute('role')), 'dialog');
  if (label === 'escritorio') await page.screenshot({ path: path.join(root, 'evidence', 'evento.png'), animations: 'disabled' });
  const choice = dialog.getByRole('button', { name: /Perder 2 Ética/ });
  const split = dialog.getByRole('button', { name: 'Confirmar' });
  if (await choice.count()) await choice.click();
  if (await split.count()) await split.click();
  await dialog.getByRole('button', { name: /Continuar/ }).click();
  assert.equal(await page.locator('.seat').count(), 4);
  assert.ok(await page.getByRole('heading', { name: 'Luz', exact: true }).isVisible());
  assert.equal(await page.evaluate(() => document.documentElement.scrollWidth), viewport.width);
  assert.ok(await page.locator('.seat.human .hand-row button').count());
  await page.screenshot({ path: path.join(root, 'evidence', 'tablero-' + label + '.png'), fullPage: true, animations: 'disabled' });
  if (label === 'escritorio') {
    const first = page.locator('.seat.human .hand-row button:enabled').first();
    await first.focus();
    await page.keyboard.press('Enter');
    assert.ok(await dialog.locator('.acard.preview').isVisible());
    await page.screenshot({ path: path.join(root, 'evidence', 'carta.png'), animations: 'disabled' });
    await dialog.getByRole('button', { name: 'Cancelar' }).focus();
    await page.keyboard.press('Tab');
    assert.equal(await dialog.locator('button:enabled').first().evaluate(el => el === document.activeElement), true);
    await dialog.getByRole('button', { name: 'Cancelar' }).click();
    assert.equal(await first.evaluate(el => el === document.activeElement), true);

    await page.locator('.av-settings summary').click();
    assert.equal(await page.getByLabel('Sonidos').isChecked(), false);
    assert.equal(await page.evaluate(() => window.cueCount), 0);
    await page.getByLabel('Sonidos').check();
    await page.locator('[name=volume]').focus();
    await page.keyboard.press('End');
    assert.equal(await page.locator('.settings-volume output').textContent(), '100%');
    await page.getByLabel('Reducir movimiento').check();
    assert.equal(await page.locator('html').getAttribute('data-reduced-motion'), '');
    await page.getByLabel('Reducir movimiento').uncheck();
    await page.locator('.av-settings summary').click();
  }
  if (label !== 'tablet') {
    for (let roll = 1; roll <= 6; roll++) {
      await page.evaluate(value => {
        state.players[0].hand.unshift({ key: 'patrocinado', uid: 'dice-' + value });
        state.players[0].seguidores = 5;
        state.players[0].etica = 5;
        Math.random = () => (value - 0.5) / 6;
        render();
      }, roll);
      await page.locator('.seat.human .hand-row button').first().click();
      await dialog.getByRole('button', { name: /Jugar boca arriba/ }).click();
      assert.equal(await page.locator('.mesa').getAttribute('data-roll'), String(roll));
      assert.match(await page.locator('.mesa-die-label').textContent(), new RegExp('Dado ' + roll));
      assert.match(await page.locator('.mesa-die-label').textContent(), roll <= 3 ? /Mitad de efecto/ : /Efecto completo/);
      assert.equal(await page.locator('.pip-face[data-face="' + roll + '"] i').count(), roll);
      const cube = page.locator('.die-cube');
      assert.equal(await cube.evaluate(el => getComputedStyle(el).animationName), label === 'escritorio' ? 'die-roll' : 'none');
      await cube.evaluate(el => Promise.all(el.getAnimations().map(animation => animation.finished)));
      const facing = await cube.evaluate((cube, value) => {
        const cssMatrix = element => new DOMMatrix(getComputedStyle(element).transform);
        const face = cube.querySelector('[data-face="' + value + '"]');
        return cssMatrix(cube).multiply(cssMatrix(face)).m33;
      }, roll);
      assert.ok(Math.abs(1 - facing) < 0.00001, 'La cara del D6 mira al frente');
      if (label === 'escritorio' && roll === 4) {
        await page.screenshot({ path: path.join(root, 'evidence', 'dado.png'), animations: 'disabled' });
      }
      await dialog.getByRole('button', { name: /Continuar/ }).click();
      // In V0.1 a benefit can return to the previous hand index after dismissal.
      const cancel = dialog.getByRole('button', { name: 'Cancelar' });
      if (await cancel.count()) await cancel.click();
    }
  }
  if (label === 'escritorio') {
    assert.ok(await page.evaluate(() => window.cueCount) >= 3);
    await page.locator('.av-settings summary').click();
    await page.getByLabel('Reducir movimiento').check();
    await page.reload();
    await page.locator('.av-settings summary').click();
    assert.equal(await page.getByLabel('Sonidos').isChecked(), true);
    assert.equal(await page.getByLabel('Reducir movimiento').isChecked(), true);
    assert.equal(await page.locator('[name=volume]').inputValue(), '100');
  }
  if (label === 'movil') {
    await page.setViewportSize({ width: 320, height: 640 });
    assert.equal(await page.evaluate(() => document.documentElement.scrollWidth), 320);
  }
  assert.deepEqual(failures, []);
  await page.close();
}

(async () => {
  const browser = await chromium.launch();
  try {
    const original = await parity(browser, baseline);
    const upgraded = await parity(browser, candidate);
    assert.equal(upgraded.length, original.length);
    for (const [index, expected] of original.entries()) assert.deepEqual(upgraded[index], expected, expected.name);
    console.log('Motor, animación RNG y trazas equivalentes:', original.length, 'escenarios,', original.reduce((sum, test) => sum + test.trace.length, 0), 'estados observados');
    await smoke(browser, { width: 1440, height: 980 }, 'escritorio');
    await smoke(browser, { width: 834, height: 1112 }, 'tablet');
    await smoke(browser, { width: 390, height: 844 }, 'movil', 'reduce');
    console.log('Chromium', browser.version(), '· escritorio, tablet y móvil · D6 1–6, teclado, modal y ajustes verificados');
  } finally {
    await browser.close();
  }
})().catch(error => {
  console.error(error);
  process.exitCode = 1;
});
