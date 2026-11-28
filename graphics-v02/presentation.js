/* Read-only bridge from the existing renderer to browser presentation. */
const presentation = (() => {
  const motion = matchMedia('(prefers-reduced-motion: reduce)');
  const metrics = ['seguidores', 'etica'];
  const rotations = [
    'rotateY(0deg)', 'rotateY(90deg)', 'rotateX(-90deg)',
    'rotateX(90deg)', 'rotateY(-90deg)', 'rotateY(180deg)'
  ];
  const pips = [[5], [1, 9], [1, 5, 9], [1, 3, 7, 9], [1, 3, 5, 7, 9], [1, 3, 4, 6, 7, 9]];
  const cues = {
    EVENT_REVEAL: [330, 494, 659],
    DEFENSE_PROMPT: [247, 185],
    DICE_RESULT: [294, 392, 523],
    ROUND_RESULT: [392, 523],
    MATCH_END: [392, 494, 587, 784]
  };

  const preferences = { sound: false, volume: 45, reduced: false };
  try {
    const saved = JSON.parse(localStorage.getItem('influencer-gfx-v02'));
    if (saved) {
      preferences.sound = saved.sound === true;
      preferences.reduced = saved.reduced === true;
      if (Number.isFinite(saved.volume)) preferences.volume = Math.max(0, Math.min(100, saved.volume));
    }
  } catch { /* The game also works when browser storage is unavailable. */ }

  let audio;
  let phase;
  let previousDice;
  let previousCards = [];
  let opener = '';

  function save() {
    document.documentElement.toggleAttribute('data-reduced-motion', preferences.reduced);
    try { localStorage.setItem('influencer-gfx-v02', JSON.stringify(preferences)); } catch {}
  }

  function unlockAudio() {
    const Context = window.AudioContext || window.webkitAudioContext;
    if (!preferences.sound || !Context) return;
    try {
      audio ||= new Context();
      if (audio.state === 'suspended') audio.resume().catch(() => {});
    } catch { /* Audio is optional on browsers that deny it. */ }
  }

  function playCue(frequencies) {
    if (!preferences.sound || !preferences.volume || audio?.state !== 'running' || !frequencies) return;
    frequencies.forEach((frequency, index) => {
      const start = audio.currentTime + index * 0.065;
      const voice = audio.createOscillator();
      const envelope = audio.createGain();
      voice.type = 'sine';
      voice.frequency.value = frequency;
      envelope.gain.setValueAtTime(0.001, start);
      envelope.gain.exponentialRampToValueAtTime(0.001 + preferences.volume * 0.0008, start + 0.02);
      envelope.gain.exponentialRampToValueAtTime(0.001, start + 0.22);
      voice.connect(envelope).connect(audio.destination);
      voice.start(start);
      voice.stop(start + 0.23);
      voice.onended = () => { voice.disconnect(); envelope.disconnect(); };
    });
  }

  function renderSettings(header, wasOpen) {
    const settings = document.createElement('details');
    settings.className = 'av-settings';
    settings.open = wasOpen;
    settings.innerHTML = '<summary class="info-btn">Ajustes</summary>'
      + '<div class="settings-panel"><label><input type="checkbox" name="sound"> Sonidos</label>'
      + '<label class="settings-volume">Volumen <output></output><input type="range" name="volume" min="0" max="100"></label>'
      + '<label><input type="checkbox" name="motion"> Reducir movimiento</label></div>';
    const sound = settings.querySelector('[name=sound]');
    const volume = settings.querySelector('[name=volume]');
    const output = settings.querySelector('output');
    const reduced = settings.querySelector('[name=motion]');
    sound.checked = preferences.sound;
    reduced.checked = preferences.reduced;
    volume.value = preferences.volume;
    output.value = preferences.volume + '%';
    sound.addEventListener('change', () => {
      preferences.sound = sound.checked;
      save();
      unlockAudio();
    });
    volume.addEventListener('input', () => {
      preferences.volume = Number(volume.value);
      output.value = volume.value + '%';
      save();
    });
    reduced.addEventListener('change', () => {
      preferences.reduced = reduced.checked;
      save();
    });
    (header.querySelector('.topbar-actions') || header).append(settings);
  }

  function drawDie(mesa, fresh) {
    const roll = Number(mesa.dataset.roll);
    const frame = document.createElement('div');
    frame.className = 'die-frame' + (fresh ? ' is-rolling' : '');
    frame.setAttribute('aria-hidden', 'true');
    frame.style.setProperty('--die-result', rotations[roll - 1]);
    const faces = pips.map((face, index) =>
      '<span class="pip-face face-' + (index + 1) + '" data-face="' + (index + 1) + '">' +
      face.map(pip => '<i style="grid-area:' + (Math.ceil(pip / 3)) + '/' + ((pip - 1) % 3 + 1) + '"></i>').join('') +
      '</span>'
    );
    frame.innerHTML = '<div class="die-tilt"><div class="die-cube">' + faces.join('') + '</div></div>';
    mesa.prepend(frame);
  }

  function capture(app) {
    const focused = document.activeElement;
    const overlays = app.querySelectorAll('.overlay');
    return {
      activeAction: focused?.getAttribute('onclick') || '',
      activeSetting: focused?.closest('.av-settings') ? focused.name || 'summary' : '',
      settingsOpen: Boolean(app.querySelector('.av-settings[open]')),
      modalKey: overlays[overlays.length - 1]?.dataset.modalKey,
      stats: Array.from(app.querySelectorAll('.metric'), metric => ({
        key: metric.closest('.seat').dataset.seat + metric.dataset.metric,
        value: Number(metric.querySelector('.led').textContent),
        width: metric.querySelector('.bar-fill').style.width
      }))
    };
  }

  function updateStats(app, game, previous) {
    const lookup = new Map(previous.map(stat => [stat.key, stat]));
    game?.players?.forEach((player, index) => {
      const seat = app.querySelector('[data-seat="' + index + '"]');
      if (!seat) return;
      metrics.forEach(key => {
        const old = lookup.get(index + key);
        if (!old || player[key] === old.value) return;
        const metric = seat.querySelector('[data-metric="' + key + '"]');
        const bar = metric.querySelector('.bar-fill');
        metric.dataset.change = player[key] > old.value ? 'gain' : 'loss';
        bar.style.setProperty('--bar-before', old.width);
      });
      if (player.lastPlayed && player.lastPlayed !== previousCards[index]) {
        seat.querySelector('.last-card')?.classList.add('played-now');
      }
    });
    previousCards = game?.players?.map(player => player.lastPlayed) || [];
  }

  function focusAction(root, action) {
    const control = Array.from(root.querySelectorAll('button[onclick]:not(:disabled)'))
      .find(button => button.getAttribute('onclick') === action);
    control?.focus({ preventScroll: true });
    return Boolean(control);
  }

  function updateDialogs(app, before) {
    const overlays = Array.from(app.querySelectorAll('.overlay'));
    const active = overlays[overlays.length - 1];
    if (!active) {
      if (before.modalKey) {
        if (!focusAction(app, opener)) app.querySelector('.seat.human button:not(:disabled), .end-turn-btn, .setup-wrap button.start-btn')?.focus({ preventScroll: true });
        opener = '';
      } else if (before.activeSetting) {
        app.querySelector(before.activeSetting === 'summary' ? '.av-settings summary' : '.av-settings [name="' + before.activeSetting + '"]')?.focus({ preventScroll: true });
      } else {
        focusAction(app, before.activeAction);
      }
      return;
    }
    if (!before.modalKey) opener = before.activeAction;
    const modal = active.querySelector('.modal');
    const heading = modal.querySelector('h2, h3') || modal.querySelector('.eyebrow');
    active.dataset.modalKey = modal.querySelector('.eyebrow').textContent;
    heading.id = 'dialog-title';
    modal.setAttribute('role', 'dialog');
    modal.setAttribute('aria-modal', 'true');
    modal.setAttribute('aria-labelledby', heading.id);
    modal.tabIndex = -1;
    Array.from(app.children).forEach(child => { child.inert = child !== active; });
    if (before.modalKey !== active.dataset.modalKey) active.classList.add('just-opened');
    if (before.modalKey !== active.dataset.modalKey || !focusAction(modal, before.activeAction)) {
      modal.focus({ preventScroll: true });
    }
    modal.addEventListener('keydown', event => {
      if (event.key !== 'Tab') return;
      const controls = [...modal.querySelectorAll('button:not(:disabled)')];
      const first = controls[0];
      const last = controls[controls.length - 1];
      if (!first) return;
      if ((event.shiftKey && (document.activeElement === first || document.activeElement === modal))
        || (!event.shiftKey && document.activeElement === last)) {
        event.preventDefault();
        (event.shiftKey ? last : first).focus();
      }
    });
  }

  function update(app, game, before) {
    const header = app.querySelector('.topbar');
    renderSettings(header, before.settingsOpen);
    updateStats(app, game, before.stats);
    updateDialogs(app, before);
    const dice = game?.diceResult?.dice;
    const mesa = app.querySelector('.mesa[data-roll]');
    if (mesa) drawDie(mesa, dice !== previousDice && !motion.matches && !preferences.reduced);
    previousDice = dice;
    if (game?.phase !== phase) playCue(cues[game?.phase]);
    phase = game?.phase;
  }

  save();
  document.addEventListener('pointerdown', unlockAudio, { passive: true });
  document.addEventListener('keydown', unlockAudio);
  return { capture, update };
})();
