/* ============================ DADO VISUAL ============================ */
function animateDie(){
  const el = document.getElementById('mesa-die');
  if(!el) return;
  let count=0;
  const iv = setInterval(()=>{
    el.textContent = DIE_FACES[Math.floor(Math.random()*6)];
    count++;
    if(count>10){ clearInterval(iv); const dr = state.diceResult && state.diceResult.dice; if(dr) el.textContent = DIE_FACES[dr.roll-1]; }
  }, 70);
}

/* ============================ RENDER: CARTAS ============================ */
function acardHtml(card, size, opts){
  opts = opts || {};
  const def = CARD_DEFS[card.key];
  const meta = CAT_META[def.cat];
  const cls = ['acard']; if(size) cls.push(size); if(opts.disabled) cls.push('disabled');
  const onclick = opts.onclick ? ' onclick="'+opts.onclick+'"' : '';
  const title = ' title="'+def.name+'"';
  const icon = CARD_ICON_SVG[card.key] || def.icon;
  const tag = opts.onclick || opts.disabled ? 'button' : 'div';
  return '<'+tag+' class="'+cls.join(' ')+'" style="--ac:'+meta.color+'"'+onclick+title+(opts.disabled?' disabled':'')+'>'
    + '<div class="acard-icon" aria-hidden="true">'+icon+'</div>'
    + '<div class="acard-name">'+def.name+'</div>'
    + '<div class="acard-cat">'+meta.label+'</div>'
    + '</'+tag+'>';
}
function abackHtml(mini, variant, opts){
  opts = opts || {};
  variant = variant || 'hand';
  const icon = variant==='facedown' ? '🔒' : '<span class="card-monogram">IF</span>';
  const onclick = opts.onclick ? ' onclick="'+opts.onclick+'"' : '';
  return '<div class="aback'+(mini?' mini':'')+' variant-'+variant+'" aria-hidden="true"'+onclick+'>'+icon+'</div>';
}

function renderSeat(p, idx){
  const isHuman = idx===HUMAN_INDEX;
  const cls = ['seat']; cls.push(isHuman?'human':'ai');
  if(p.bustedOut) cls.push('out');
  if(p.won) cls.push('won');
  const eticaPct = Math.max(0, Math.min(100, (p.etica/state.mode.goal)*100));
  const segPct = Math.max(0, Math.min(100, (p.seguidores/state.mode.goal)*100));

  let handHtml = '';
  if(isHuman && state.phase==='HUMAN_TURN'){
    handHtml += '<div class="hand-row">';
    p.hand.forEach((c,i)=>{ const blocked=isCardBlocked(c.key); handHtml += acardHtml(c,'xl',{disabled:blocked, onclick: blocked?'':'previewCard('+i+')'}); });
    handHtml += '</div>';
  } else if(!isHuman){
    handHtml += '<div class="hand-label">MANO ('+p.hand.length+')</div><div class="hand-row">';
    p.hand.forEach(()=>{ handHtml += abackHtml(true, 'hand'); });
    handHtml += '</div>';
  } else {
    handHtml += '<div class="hand-row">';
    p.hand.forEach((c)=>{ handHtml += acardHtml(c,'mini'); });
    handHtml += '</div>';
  }

  let fdHtml = '';
  if(p.faceDown.length){
    fdHtml = '<div class="facedown-label">BOCA ABAJO ('+p.faceDown.length+'/2)</div><div class="facedown-row">';
    p.faceDown.forEach((c,i)=>{
      if(isHuman){ fdHtml += acardHtml(c,'mini', { onclick: state.phase==='HUMAN_TURN' ? 'activateFaceDown('+i+')' : '' }); }
      else { fdHtml += abackHtml(true, 'facedown'); }
    });
    fdHtml += '</div>';
  }

  let lastPlayedHtml = '';
  if(p.lastPlayed){
    lastPlayedHtml = '<div class="last-card"><div class="facedown-label">Última carta</div><div class="facedown-row">'+acardHtml(p.lastPlayed,'mini')+'</div></div>';
  }

  const flags = [];
  if(p.flags.halfNextCard) flags.push('⚠️ Próxima carta a mitad de efecto');
  const flagsHtml = flags.length ? '<div class="flag-row">'+flags.map(f=>'<span class="flag-chip">'+f+'</span>').join('')+'</div>' : '';

  let statusTag = '';
  if(p.won) statusTag = ' 🏆';
  if(p.bustedOut) statusTag = ' ❌';

  return '<section class="'+cls.join(' ')+'" data-seat="'+idx+'" style="--seat:'+p.color+'">'
    + '<div class="seat-head"><span class="seat-emblem" aria-hidden="true">'+(idx+1)+'</span><h2 class="seat-name">'+p.name+statusTag+'</h2><span class="seat-tag">'+(isHuman?'Tú':'IA')+'</span></div>'
    + '<div class="seat-stats"><div class="metric metric-follow" data-metric="seguidores"><div class="stat-line"><span class="stat-label">Seguidores</span><span class="led">'+p.seguidores+'</span></div>'
    + '<div class="bar" aria-hidden="true"><div class="bar-fill" style="width:'+segPct+'%"></div></div></div>'
    + '<div class="metric metric-ethics" data-metric="etica"><div class="stat-line"><span class="stat-label">Ética '+(ETHICS_EMOJI[p.ethicsTier]||'😐')+'</span><span class="led">'+p.etica+'</span></div>'
    + '<div class="bar" aria-hidden="true"><div class="bar-fill" style="width:'+eticaPct+'%"></div></div></div></div>'
    + handHtml + fdHtml + lastPlayedHtml + flagsHtml
    + '</section>';
}

function renderTurnBar(){
  if(state.phase!=='HUMAN_TURN') return '';
  return '<div class="turn-counter">Acciones esta ronda <strong>'+state.turnActionsUsed+' / 4</strong></div>'
    + '<button class="end-turn-btn" onclick="endHumanTurn()">Terminar mi turno →</button>';
}

function renderEventModal(){
  if(state.phase!=='EVENT_REVEAL' || !state.activeEvent) return '';
  const ev = state.activeEvent;
  return '<div class="overlay"><div class="modal">'
    + '<div class="eyebrow">EVENTO — RONDA '+state.round+'/'+state.mode.rounds+'</div>'
    + '<div class="ecard"><div class="eyebrow">EVENTO</div><div class="icon">'+(EVENT_ICON_SVG[ev.key]||ev.icon)+'</div><h3>'+ev.title+'</h3><p>'+ev.text+'</p></div>'
    + (state.roundLog.length ? '<div class="result-log">'+state.roundLog.join('<br>')+'</div>' : '')
    + (state.termsChoicePending ? '<div class="modal-actions"><button class="start-btn" onclick="resolveTermsChoice(\'seguidores\')">Perder 2 Seguidores</button><button class="start-btn" onclick="resolveTermsChoice(\'etica\')">Perder 2 Ética</button></div>'
       : '<button class="start-btn" onclick="continueAfterEvent()">Continuar →</button>')
    + '</div></div>';
}

function renderWildcardModal(){
  if(!state.wildcardPick) return '';
  const w = state.wildcardPick;
  return '<div class="overlay"><div class="modal">'
    + '<div class="eyebrow">FICHAS BLANCAS</div><h2>'+w.player.name+' ganó '+w.n+' fichas blancas</h2>'
    + '<p>Repártelas entre Seguidores y Ética.</p>'
    + '<div class="wc-row"><button class="wc-btn" onclick="adjustWildcardPick(-1)">−</button><div class="led" style="font-size:16px;">'+w.seg+' seguidores / '+(w.n-w.seg)+' ética</div><button class="wc-btn" onclick="adjustWildcardPick(1)">+</button></div>'
    + '<button class="start-btn" onclick="confirmWildcardPick()">Confirmar</button>'
    + '</div></div>';
}

function renderPreviewModal(){
  if(state.previewCard===null || state.phase!=='HUMAN_TURN') return '';
  const human = state.players[HUMAN_INDEX];
  const idx = state.previewCard;
  const card = human.hand[idx];
  if(!card) return '';
  const def = CARD_DEFS[card.key];
  const canPlayUp = def.cat!=='defensa';
  const canGoDown = human.faceDown.length<2;
  let html = '<div class="overlay"><div class="modal"><div class="eyebrow">VISTA PREVIA</div>';
  html += acardHtml(card,'preview');
  html += '<p style="margin-top:10px;">'+def.desc+'</p>';
  html += '<div class="modal-actions">';
  if(canPlayUp) html += '<button class="start-btn" onclick="playFaceUp('+idx+')">▶️ Jugar boca arriba</button>';
  html += '</div><div class="modal-actions">';
  html += '<button class="start-btn down-btn" '+(canGoDown?'':'disabled')+' onclick="placeFaceDown('+idx+')">🔒 Dejar boca abajo ('+human.faceDown.length+'/2)</button>';
  html += '<button class="start-btn cancel-btn" onclick="closePreview()">Cancelar</button>';
  html += '</div></div></div>';
  return html;
}

function renderTargetModal(){
  if(!state.targetPick && !state._activatingFaceDownCard) return '';
  const human = state.players[HUMAN_INDEX];
  const card = state._activatingFaceDownCard ? state._activatingFaceDownCard : human.hand[state.targetPick.handIdx];
  if(!card) return '';
  const def = CARD_DEFS[card.key];
  let html = '<div class="overlay"><div class="modal"><div class="eyebrow">ELEGIR OBJETIVO</div><h2>'+def.icon+' '+def.name+'</h2><p>'+def.desc+'</p><div class="target-row">';
  state.players.forEach((pl,i)=>{ if(i!==HUMAN_INDEX && !pl.bustedOut && !pl.won) html += '<button class="target-btn" onclick="chooseTarget('+i+')">'+pl.name+'</button>'; });
  html += '</div></div></div>';
  return html;
}

function renderDiceResultModal(){
  if(state.phase!=='DICE_RESULT' || !state.diceResult) return '';
  const r = state.diceResult;
  let html = '<div class="overlay"><div class="modal"><div class="eyebrow">RESULTADO</div>';
  html += '<h2>'+r.def.icon+' '+r.def.name+'</h2>';
  if(r.dice){
    const outcomes = { rebound:'Rebote', half:'Mitad de efecto', full:'Efecto completo' };
    html += '<div class="mesa" data-roll="'+r.dice.roll+'"><span id="mesa-die" hidden aria-hidden="true">'+DIE_FACES[0]+'</span><div class="mesa-die-label">Dado '+r.dice.roll+' · '+outcomes[r.dice.outcome]+'</div></div>';
  }
  if(r.log.length) html += '<div class="result-log">'+r.log.join('<br>')+'</div>';
  html += '<button class="start-btn" onclick="closeDiceResult()">Continuar →</button></div></div>';
  return html;
}

function renderDefensePromptModal(){
  if(state.phase!=='DEFENSE_PROMPT' || !state.defensePrompt) return '';
  const dp = state.defensePrompt;
  const ai = state.players[dp.aiIdx];
  const attackDef = CARD_DEFS[dp.cardKey];
  const human = state.players[HUMAN_INDEX];
  const defCard = human.faceDown.find(c=>CARD_DEFS[c.key].counters===dp.cardKey);
  const defDef = CARD_DEFS[defCard.key];
  return '<div class="overlay"><div class="modal">'
    + '<div class="eyebrow">⚔️ ¡TE ATACARON!</div>'
    + '<h2>'+ai.name+' usó '+attackDef.icon+' '+attackDef.name+' contra ti</h2>'
    + '<p>'+attackDef.desc+'</p>'
    + '<p>Tienes <b>'+defDef.name+'</b> boca abajo. ¿La usas ahora mismo, antes de que se resuelva el resto de la ronda?</p>'
    + '<div class="modal-actions"><button class="start-btn" onclick="resolveDefensePrompt(true)">🛡️ Sí, defenderme ahora</button></div>'
    + '<div class="modal-actions"><button class="start-btn cancel-btn" onclick="resolveDefensePrompt(false)">No, dejar que me afecte</button></div>'
    + '</div></div>';
}

function renderDefenseInfoModal(){
  if(!state.defenseInfoModal) return '';
  const d = state.defenseInfoModal;
  return '<div class="overlay"><div class="modal">'
    + '<div class="eyebrow">🔒 CARTA DE DEFENSA LISTA</div>'
    + '<h2>'+d.cardName+'</h2>'
    + '<p>No hagas nada más con ella por ahora. Se activa <b>sola, automáticamente</b>, en el instante exacto en que alguien intente usar <b>'+d.attackName+'</b> contra ti — el juego se detendrá y te preguntará ahí mismo si quieres usarla. Si nadie te ataca con esa carta, se queda guardada esperando.</p>'
    + '<button class="start-btn" onclick="closeDefenseInfo()">Entendido →</button>'
    + '</div></div>';
}

function renderHowToPlayModal(){
  if(!state.howToPlay) return '';
  return '<div class="overlay"><div class="modal">'
    + '<div class="eyebrow">¿CÓMO SE JUEGA?</div><h2>El ciclo de cada ronda</h2>'
    + '<div class="result-log" style="text-align:left;">'
    + '1️⃣ Se revela un <b>Evento</b> (te afecta a ti y a las IA por igual, cada 2 rondas).<br>'
    + '2️⃣ Si tienes <b>Cartas Estrella</b>, puedes usarlas antes de jugar.<br>'
    + '3️⃣ Tocas una carta de tu mano → eliges <b>jugarla boca arriba</b> (efecto inmediato, con dado si aplica) o <b>dejarla boca abajo</b> (la guardas, máx. 2).<br>'
    + '4️⃣ Repites hasta 4 veces, o presionas "Terminar mi turno".<br>'
    + '5️⃣ Las 3 IA juegan sus cartas boca arriba, una por una. Si te atacan y tienes la Defensa exacta boca abajo, el juego te pregunta al instante si quieres usarla.<br>'
    + '6️⃣ Fin de ronda: todos reponen su mano a 5 cartas y empieza la siguiente.<br><br>'
    + '<b>La meta:</b> llegar a '+(state.mode?state.mode.goal:45)+' fichas (Seguidores + Ética juntos) antes que los demás, sin quedarte nunca en 0 y 0 a la vez.'
    + '</div>'
    + '<button class="start-btn" onclick="closeHowToPlay()">Entendido →</button>'
    + '</div></div>';
}
function toggleHowToPlay(){ state.howToPlay = !state.howToPlay; render(); }
function closeHowToPlay(){ state.howToPlay = false; render(); }

function renderRoundResult(){
  if(state.phase!=='ROUND_RESULT' || !state.roundResult) return '';
  const r = state.roundResult;
  let html = '<div class="overlay"><div class="modal"><div class="eyebrow">FIN DE LA RONDA '+r.round+'/'+state.mode.rounds+'</div><h2>Resumen</h2>';
  html += r.log.length ? '<div class="result-log">'+r.log.join('<br>')+'</div>' : '<p>Ronda tranquila, sin eventos ni ataques registrados.</p>';
  html += '<button class="start-btn" onclick="nextRound()">'+(state.round>=state.mode.rounds?'Ver resultados finales →':'Siguiente ronda →')+'</button></div></div>';
  return html;
}

function renderEndScreen(){
  const w = state.winnerInfo;
  const ranked = [...state.players].sort((a,b)=> (b.seguidores+b.etica) - (a.seguidores+a.etica) || (b.etica-a.etica));
  const medals = ['🥇','🥈','🥉','🎗️'];
  let reasonText = '';
  if(w.reason==='goal') reasonText = w.winner.name+' alcanzó la meta de '+state.mode.goal+' fichas combinadas.';
  else if(w.reason==='lastStanding') reasonText = 'Todos los demás se quedaron sin fichas — '+ (w.winner?w.winner.name:'nadie') +' gana por ser el último en pie.';
  else reasonText = 'Se jugaron las '+state.mode.rounds+' rondas de la modalidad '+state.mode.label+'. Gana quien tenga más fichas combinadas (empate: más ética).';
  let html = '<div class="setup-wrap"><div class="setup-card">';
  html += '<h1>El costo de la <span class="g">fama</span></h1>';
  html += '<div class="setup-sub">'+reasonText+'</div>';
  html += '<div class="final-list">';
  ranked.forEach((p,i)=>{
    const total = p.seguidores + p.etica;
    html += '<div class="final-row '+(i===0?'rank1':'')+'"><div><span class="medal">'+(medals[i]||'')+'</span><b>'+p.name+'</b>'+(p.bustedOut?' <span class="mono" style="color:var(--neg); font-size:10px;">(sin fichas)</span>':'')+'</div><div class="led" style="color:var(--gold)">'+total+' fichas</div></div>';
  });
  html += '</div><button class="start-btn" onclick="showSetup()">Jugar otra partida</button></div></div>';
  return html;
}

function brandHtml(){
  return '<div class="brand"><span class="brand-badge" aria-hidden="true">IF</span><span class="brand-title">INFLUENCER<small>El costo de la fama</small></span></div>';
}

function stageTitle(){
  if(state.phase==='HUMAN_TURN') return 'Tu turno';
  if(state.phase==='EVENT_REVEAL') return 'Evento de ronda';
  if(state.phase==='DEFENSE_PROMPT') return 'Defensa';
  if(state.phase==='DICE_RESULT') return 'Resultado de acción';
  if(state.phase==='ROUND_RESULT') return 'Fin de ronda';
  return 'Mesa de juego';
}

function renderTable(){
  let html = '<header class="topbar">'+brandHtml()
    + '<span class="round-badge">Ronda '+state.round+' / '+state.mode.rounds+'<span aria-hidden="true"> / </span>'+state.mode.label+'</span>'
    + '<div class="topbar-actions"><button class="info-btn" onclick="toggleHowToPlay()">Cómo jugar</button>'
    + '<button class="info-btn" onclick="endMatch(\'manual\', null)">Terminar partida</button></div></header>';
  html += '<div class="table-wrap"><div class="grid">';
  html += '<section class="stage"><div class="table-insignia" aria-hidden="true"><span>IF</span></div><h1>'+stageTitle()+'</h1>'
    + '<p class="stage-goal">Meta <strong>'+state.mode.goal+'</strong> fichas combinadas</p>';
  if(state.activeEvent && state.phase!=='EVENT_REVEAL'){ html += '<div class="event-banner"><div class="event-banner-icon">'+(EVENT_ICON_SVG[state.activeEvent.key]||state.activeEvent.icon)+'</div><span><b>'+state.activeEvent.title+'</b> — '+state.activeEvent.text+'</span></div>'; }
  html += renderTurnBar();
  html += '</section>';
  html += '<div class="seat-bottom">'+renderSeat(state.players[0],0)+'</div>';
  html += '<div class="seat-left">'+renderSeat(state.players[1],1)+'</div>';
  html += '<div class="seat-top">'+renderSeat(state.players[2],2)+'</div>';
  html += '<div class="seat-right">'+renderSeat(state.players[3],3)+'</div>';
  html += '</div></div>';
  html += renderEventModal();
  html += renderWildcardModal();
  html += renderPreviewModal();
  html += renderTargetModal();
  html += renderDiceResultModal();
  html += renderDefensePromptModal();
  html += renderDefenseInfoModal();
  html += renderHowToPlayModal();
  html += renderRoundResult();
  if(state.toast) html += '<div class="toast">'+state.toast+'</div>';
  return html;
}

function renderSetup(){
  let selectedMode = (state && state._pendingMode) || 'larga';
  let html = '<header class="topbar">'+brandHtml()+'</header>';
  html += '<div class="setup-wrap setup-lobby"><div class="setup-card">';
  html += '<h1>El costo de <span class="g">la fama</span></h1>';
  html += '<div class="setup-sub">Compite contra tres rivales de IA por Seguidores y Ética.</div>';
  html += '<label class="name-label" for="name0">Tu nombre</label><div class="name-row"><span class="seat-swatch" style="background:'+SEAT_COLORS[0]+'" aria-hidden="true"></span><input id="name0" placeholder="Tu nombre" maxlength="16"></div>';
  html += '<div class="mode-row">';
  Object.keys(MODES).forEach(k=>{
    const m = MODES[k];
    html += '<button class="mode-btn '+(k===selectedMode?'selected':'')+'" aria-pressed="'+(k===selectedMode)+'" onclick="selectMode(\''+k+'\')"><b>'+m.label+'</b><span>'+m.rounds+' rondas · meta '+m.goal+' fichas</span></button>';
  });
  html += '</div>';
  html += '<button class="start-btn" onclick="onStart()">Comenzar partida</button>';
  html += '<details class="rules-disclosure"><summary>Reglas de la partida</summary><div class="rules-box">'
    + '<b>Free for all:</b> cada jugador elige libremente a quién afecta su carta, con resolución inmediata (no es por turnos rígidos).<br>'
    + '<span class="sec">CARTAS BOCA ARRIBA / ABAJO</span>Boca arriba = efecto inmediato. Boca abajo = la activas cuando quieras (máx. 2 a la vez); las de Defensa SOLO funcionan boca abajo, y se activan solas como reacción instantánea si te atacan con la carta que anulan. <b>Ejemplo:</b> dejas "Cuenta Verificada" boca abajo; en cualquier momento posterior que un rival juegue "Suplantación de Identidad" contra ti, el juego se detiene y te pregunta ahí mismo si quieres usarla — no hace falta que hagas nada mientras tanto.'
    + '<span class="sec">DADO (D6)</span>Ataque: 1-2 rebota hacia ti, 3-4 mitad de efecto, 5-6 efecto completo. Beneficio: 1-3 mitad, 4-6 completo. El efecto secundario (si existe) siempre se aplica completo.'
    + '<span class="sec">REPUTACIÓN</span>Tu ética no es solo un número: si baja a 2 o menos (😠), tus cartas de Beneficio rinden menos (los patrocinadores desconfían). Si sube a 10 o más (😇), tus cartas de Comunidad rinden más. El juego te avisa apenas cruzas esos umbrales.'
    + '<span class="sec">GANAR / PERDER</span>Te quedas sin Seguidores Y sin Ética a la vez → quedas eliminado. Llegas a la meta de fichas combinadas de la modalidad → ganas al instante. Si nadie llega, gana quien tenga más al final (empate: más ética).'
    + '<span class="sec">IA</span>Las IA siempre juegan boca arriba (nunca se defienden con cartas boca abajo) — son simples y algo explotables.'
    + '</div></details>';
  html += '</div></div>';
  return html;
}
function selectMode(k){
  if(!state) state = { screen:'setup' };
  state._pendingMode = k;
  render();
}

function render(){
  const app = document.getElementById('app');
  const before = presentation.capture(app);
  if(!state || state.screen==='setup') app.innerHTML = renderSetup();
  else if(state.phase==='MATCH_END') app.innerHTML = '<header class="topbar">'+brandHtml()+'</header>' + renderEndScreen();
  else app.innerHTML = renderTable();
  presentation.update(app, state, before);
}

/* ============================ UI HOOKS ============================ */
function showSetup(){ state = { screen:'setup', _pendingMode:'larga' }; render(); }
function onStart(){
  const name = document.getElementById('name0').value.trim();
  const modeKey = (state && state._pendingMode) || 'larga';
  startMatch(name, modeKey);
}

window.showSetup = showSetup;
window.onStart = onStart;
window.selectMode = selectMode;
window.continueAfterEvent = continueAfterEvent;
window.resolveTermsChoice = resolveTermsChoice;
window.adjustWildcardPick = adjustWildcardPick;
window.confirmWildcardPick = confirmWildcardPick;
window.previewCard = previewCard;
window.closePreview = closePreview;
window.playFaceUp = playFaceUp;
window.placeFaceDown = placeFaceDown;
window.chooseTarget = chooseTarget;
window.activateFaceDown = activateFaceDown;
window.closeDiceResult = closeDiceResult;
window.endHumanTurn = endHumanTurn;
window.resolveDefensePrompt = resolveDefensePrompt;
window.closeDefenseInfo = closeDefenseInfo;
window.toggleHowToPlay = toggleHowToPlay;
window.closeHowToPlay = closeHowToPlay;
window.nextRound = nextRound;
window.endMatch = endMatch;

showSetup();
