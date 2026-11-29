/**
 * Willy's Arcade - Beta 1.0
 * Giochi Originali per PC (Single Player + Coop Stesso Schermo).
 * Partenza sempre in modalità FERMA ('READY') finché non si avvia.
 */
const RetroGamesCatalog = [
    // --- SINGLE PLAYER ---
    {
        id: 'neon_breakout',
        name: 'Neon Breakout',
        tag: 'SINGLE PLAYER',
        img: './assets/img/gioco1.jpeg',
        icon: '🧱 ⚡',
        bg: 'linear-gradient(135deg, #24164d, #9d174d)',
        genre: 'Brick Breaker',
        supports2P: false,
        howToPlay: 'Fai rimbalzare la sfera sulla barra in basso per rompere tutti i blocchi in alto senza farla cadere sotto.',
        desc: 'Rompi tutti i blocchi colorati con la barra.',
        controlsHint: 'Frecce / A-D per muovere la barra'
    },
    {
        id: 'sky_hopper',
        name: 'Sky Hopper',
        tag: 'SINGLE PLAYER',
        img: './assets/img/gioco2.jpeg',
        icon: '🦘 ☁️',
        bg: 'linear-gradient(135deg, #0c4a6e, #0369a1)',
        genre: 'Vertical Jump',
        supports2P: false,
        howToPlay: 'Il personaggio salta verso l’alto: spostalo a sinistra o destra per atterrare sulle piattaforme verdi e salire più in alto possibile.',
        desc: 'Salta sulle piattaforme salendo verso l’alto.',
        controlsHint: 'Frecce / A-D per spostarti • Spazio per salto extra'
    },
    {
        id: 'asteroid_dodger',
        name: 'Asteroid Dodger',
        tag: 'SINGLE PLAYER',
        img: './assets/img/gioco3.jpeg',
        icon: '☄️ 🛡️',
        bg: 'linear-gradient(135deg, #311042, #701a75)',
        genre: 'Survival Shooter',
        supports2P: false,
        howToPlay: 'Muoviti in tutte le direzioni per schivare gli asteroidi e spara col laser per distruggerli.',
        desc: 'Schiva gli asteroidi e usa il laser per aprirti la strada.',
        controlsHint: 'Frecce / WASD per muoverti • Spazio per sparare'
    },
    {
        id: 'turbo_drift',
        name: 'Turbo Drift',
        tag: 'SINGLE PLAYER',
        img: './assets/img/gioco4.jpeg',
        icon: '🏎️ 🛣️',
        bg: 'linear-gradient(135deg, #451a03, #b45309)',
        genre: 'Lane Racer',
        supports2P: false,
        howToPlay: 'Cambia corsia per evitare gli ostacoli rossi e tieni premuto Su o Spazio per il turbo (più punti).',
        desc: 'Cambia corsia evitando il traffico e usa il turbo.',
        controlsHint: 'Frecce Sinistra/Destra • Su o Spazio per turbo'
    },

    // --- COOP GAMES ---
    {
        id: 'space_defender',
        name: 'Space Defender Coop',
        tag: 'COOP • 1-2P',
        img: './assets/img/gioco5.jpeg',
        icon: '🚀 🚀',
        bg: 'linear-gradient(135deg, #0b1936, #1e40af)',
        genre: 'Coop Arcade Shooter',
        supports2P: true,
        howToPlay: 'Difendete insieme la base dalle ondate aliene! In 2P giocate in cooperativa sullo stesso schermo.',
        desc: '1P o 2P in cooperativa contro le ondate aliene.',
        controlsHint: '1P: Frecce + Spazio • 2P: P1 WASD+F, P2 Frecce+L'
    },
    {
        id: 'cyber_snake',
        name: 'Cyber Snake Coop',
        tag: 'COOP • 1-2P',
        img: './assets/img/gioco6.jpeg',
        icon: '🐍 🐍',
        bg: 'linear-gradient(135deg, #064e3b, #0f766e)',
        genre: 'Coop Arena',
        supports2P: true,
        howToPlay: 'Mangiate i cristalli nell’arena condivisa senza colpire bordi o serpenti.',
        desc: '1P classico oppure 2P insieme nell’arena condivisa.',
        controlsHint: '1P: Frecce/WASD • 2P: P1 WASD, P2 Frecce'
    },
    {
        id: 'pulse_pong',
        name: 'Pulse Pong Duo',
        tag: 'COOP / VS • 1-2P',
        img: './assets/img/gioco7.jpeg',
        icon: '🏓 ✨',
        bg: 'linear-gradient(135deg, #172554, #0e7490)',
        genre: 'Arcade Pong',
        supports2P: true,
        howToPlay: 'Respingi la pallina in 1P contro CPU oppure giocate in 2P sullo stesso schermo.',
        desc: '1P contro CPU o 2P sullo stesso schermo.',
        controlsHint: '1P: Su/Giù • 2P: P1 W/S, P2 Frecce Su/Giù'
    },
    {
        id: 'star_collector',
        name: 'Star Collector Coop',
        tag: 'COOP • 1-2P',
        img: './assets/img/gioco8.jpeg',
        icon: '⭐ 🤝',
        bg: 'linear-gradient(135deg, #1e293b, #4f46e5)',
        genre: 'Coop Arena Collector',
        supports2P: true,
        howToPlay: 'Raccogliete le stelle insieme evitando il drone rosso nell’arena.',
        desc: 'Raccogli le stelle in 1P o in 2P evitando il drone.',
        controlsHint: '1P: Frecce/WASD + Spazio • 2P: P1 WASD+F, P2 Frecce+L'
    }
];

document.addEventListener('DOMContentLoaded', async () => {
    const canvas = document.getElementById('game-canvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d', { alpha: false });

    const switcherEl = document.getElementById('game-switcher');
    const hudGame = document.getElementById('hud-game');
    const hudScore = document.getElementById('hud-score');
    const hudBest = document.getElementById('hud-best');
    const hudMode = document.getElementById('hud-mode');
    const saveStatusEl = document.getElementById('game-save-status');
    const restartBtn = document.getElementById('btn-restart-game');

    const guidePanel = document.getElementById('guide-panel');
    const guideTitle = document.getElementById('guide-title');
    const guideText = document.getElementById('guide-text');
    const guideControls = document.getElementById('guide-controls');
    const btnToggleGuide = document.getElementById('btn-toggle-guide');
    const btnCloseGuide = document.getElementById('btn-close-guide');

    const DIFFICULTIES = {
        easy: { label: 'FACILE', speedMul: 0.8, enemyMul: 0.75, scoreMul: 0.85 },
        normal: { label: 'NORMALE', speedMul: 1.0, enemyMul: 1.0, scoreMul: 1.0 },
        hard: { label: 'DIFFICILE', speedMul: 1.25, enemyMul: 1.3, scoreMul: 1.35 }
    };

    const params = new URLSearchParams(window.location.search);
    let currentGameId = params.get('game');
    if (!RetroGamesCatalog.some(g => g.id === currentGameId)) currentGameId = 'neon_breakout';

    let difficulty = 'normal';
    let playerMode = '1p';
    let pausedByGuide = false;

    const p1 = { up: false, down: false, left: false, right: false, action: false, secondary: false };
    const p2 = { up: false, down: false, left: false, right: false, action: false, secondary: false };
    const justPressed = {
        p1Action: false, p1Secondary: false,
        p2Action: false, p2Secondary: false,
        pause: false, restart: false
    };

    let audioCtx = null;
    function beep(freq = 440, type = 'square', dur = 0.045, vol = 0.03) {
        try {
            if (!audioCtx) {
                const AC = window.AudioContext || window.webkitAudioContext;
                if (AC) audioCtx = new AC();
            }
            if (!audioCtx) return;
            if (audioCtx.state === 'suspended') audioCtx.resume().catch(() => {});
            const osc = audioCtx.createOscillator();
            const gain = audioCtx.createGain();
            osc.type = type;
            osc.frequency.setValueAtTime(freq, audioCtx.currentTime);
            gain.gain.setValueAtTime(vol, audioCtx.currentTime);
            gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + dur);
            osc.connect(gain);
            gain.connect(audioCtx.destination);
            osc.start();
            osc.stop(audioCtx.currentTime + dur);
        } catch (_) {}
    }

    let score = 0;
    let bestScore = 0;
    let mode = 'READY'; // 'READY' | 'PLAYING' | 'PAUSED' | 'GAMEOVER'
    let scoreSaved = false;
    let engine = null;
    let lastTs = 0;

    function startActiveMatch() {
        if (mode === 'READY') {
            mode = 'PLAYING';
            lastTs = performance.now();
            syncHud();
            beep(580, 'sine', 0.06, 0.03);
        }
    }

    function getMeta() {
        return RetroGamesCatalog.find(g => g.id === currentGameId) || RetroGamesCatalog[0];
    }

    function diffSpec() {
        return DIFFICULTIES[difficulty] || DIFFICULTIES.normal;
    }

    function syncHud() {
        const meta = getMeta();
        const d = diffSpec();
        const pTag = playerMode === '2p_local' ? '2P COOP' : '1P';
        if (hudGame) hudGame.textContent = meta.name;
        if (hudScore) hudScore.textContent = score.toLocaleString('it-IT');
        if (hudBest) hudBest.textContent = bestScore.toLocaleString('it-IT');
        if (hudMode) {
            const st = mode === 'READY'
                ? ' • FERMO'
                : mode === 'PAUSED'
                    ? ' • PAUSA'
                    : mode === 'GAMEOVER'
                        ? ' • GAME OVER'
                        : '';
            hudMode.textContent = `${pTag} • ${d.label}${st}`;
        }
    }

    function openGuideWithPause() {
        const meta = getMeta();
        if (guideTitle) guideTitle.textContent = `Come si gioca — ${meta.name}`;
        if (guideText) guideText.textContent = meta.howToPlay;
        if (guideControls) guideControls.innerHTML = `<strong>Comandi:</strong> ${meta.controlsHint}`;
        if (guidePanel) guidePanel.classList.add('open');

        if (mode === 'PLAYING') {
            mode = 'PAUSED';
            pausedByGuide = true;
            syncHud();
        }
    }

    function closeGuideAndResume() {
        if (guidePanel) guidePanel.classList.remove('open');
        if (pausedByGuide && mode === 'PAUSED') {
            mode = 'PLAYING';
            pausedByGuide = false;
            lastTs = performance.now();
            syncHud();
        }
    }

    btnToggleGuide?.addEventListener('click', () => {
        if (guidePanel?.classList.contains('open')) closeGuideAndResume();
        else openGuideWithPause();
    });
    btnCloseGuide?.addEventListener('click', closeGuideAndResume);

    function addPoints(pts) {
        const gained = Math.max(5, Math.round(pts * diffSpec().scoreMul));
        score += gained;
        if (score > bestScore) bestScore = score;
        syncHud();
    }

    async function finishGame() {
        if (mode === 'GAMEOVER') return;
        mode = 'GAMEOVER';
        beep(145, 'sawtooth', 0.25, 0.045);
        syncHud();

        const meta = getMeta();
        if (!scoreSaved && typeof RetroStorage !== 'undefined' && score > 0) {
            scoreSaved = true;
            const res = await RetroStorage.recordScore(meta.id, meta.name, score);
            bestScore = res.bestScore;
            syncHud();
            if (saveStatusEl) {
                saveStatusEl.innerHTML = `<span class="ok">✔ Record salvato: ${score.toLocaleString('it-IT')} pt</span> • Premi <strong>Spazio</strong> o <strong>Nuova Partita</strong> per rigiocare.`;
            }
        }
    }

    function clearScreen() {
        ctx.fillStyle = '#070d1c';
        ctx.fillRect(0, 0, canvas.width, canvas.height);
    }

    function createSpaceDefender() {
        const d = diffSpec();
        const isTwoPlayers = playerMode === '2p_local';
        const p1Ship = { x: isTwoPlayers ? canvas.width * 0.35 - 22 : canvas.width / 2 - 22, y: canvas.height - 48, w: 44, h: 22, speed: 420 * d.speedMul, color: '#22d3ee' };
        const p2Ship = { x: canvas.width * 0.65 - 22, y: canvas.height - 48, w: 44, h: 22, speed: 420 * d.speedMul, color: '#34d399' };
        let bullets = [], eBullets = [], enemies = [], dir = 1, fireCd1 = 0, fireCd2 = 0, eFireCd = 0.9 / d.enemyMul, wave = 1, lives = isTwoPlayers ? 4 : 3;

        const spawnWave = () => {
            enemies = [];
            for (let r = 0; r < 4; r++) {
                for (let c = 0; c < 9; c++) {
                    enemies.push({ x: 95 + c * 76, y: 52 + r * 40, w: 38, h: 22, pts: (4 - r) * 100, color: ['#fb7185', '#fbbf24', '#c084fc', '#34d399'][r] });
                }
            }
        };
        spawnWave();

        let currentDt = 0;
        const moveShip = (ship, inp) => {
            if (inp.left) ship.x -= ship.speed * currentDt;
            if (inp.right) ship.x += ship.speed * currentDt;
            ship.x = Math.max(12, Math.min(canvas.width - ship.w - 12, ship.x));
        };

        return {
            update(dt) {
                currentDt = dt;
                moveShip(p1Ship, p1);
                if (isTwoPlayers) moveShip(p2Ship, p2);

                fireCd1 -= dt;
                if (p1.action && fireCd1 <= 0) {
                    bullets.push({ x: p1Ship.x + p1Ship.w / 2 - 2.5, y: p1Ship.y - 12, w: 5, h: 13, color: '#22d3ee' });
                    fireCd1 = 0.21;
                    beep(760, 'square', 0.04, 0.025);
                }
                if (isTwoPlayers) {
                    fireCd2 -= dt;
                    if (p2.action && fireCd2 <= 0) {
                        bullets.push({ x: p2Ship.x + p2Ship.w / 2 - 2.5, y: p2Ship.y - 12, w: 5, h: 13, color: '#34d399' });
                        fireCd2 = 0.21;
                        beep(840, 'square', 0.04, 0.025);
                    }
                }

                for (let i = bullets.length - 1; i >= 0; i--) {
                    bullets[i].y -= 560 * dt;
                    if (bullets[i].y < 0) { bullets.splice(i, 1); continue; }
                    for (let j = enemies.length - 1; j >= 0; j--) {
                        const b = bullets[i], e = enemies[j];
                        if (b && b.x < e.x + e.w && b.x + b.w > e.x && b.y < e.y + e.h && b.y + b.h > e.y) {
                            bullets.splice(i, 1);
                            addPoints(e.pts);
                            enemies.splice(j, 1);
                            beep(290, 'triangle', 0.05, 0.03);
                            break;
                        }
                    }
                }

                let edge = false;
                const spd = (68 + wave * 15) * d.enemyMul * dir;
                enemies.forEach(e => { e.x += spd * dt; if (e.x < 14 || e.x + e.w > canvas.width - 14) edge = true; });
                if (edge) {
                    dir *= -1;
                    enemies.forEach(e => { e.y += 18; if (e.y + e.h >= p1Ship.y) finishGame(); });
                }

                eFireCd -= dt;
                if (eFireCd <= 0 && enemies.length) {
                    const s = enemies[Math.floor(Math.random() * enemies.length)];
                    eBullets.push({ x: s.x + s.w / 2 - 3, y: s.y + s.h, w: 6, h: 12 });
                    eFireCd = Math.max(0.38, (1.15 - wave * 0.07) / d.enemyMul);
                }

                const targets = isTwoPlayers ? [p1Ship, p2Ship] : [p1Ship];
                for (let i = eBullets.length - 1; i >= 0; i--) {
                    const eb = eBullets[i];
                    eb.y += 265 * d.enemyMul * dt;
                    if (eb.y > canvas.height) { eBullets.splice(i, 1); continue; }
                    const hitShip = targets.find(t => eb.x < t.x + t.w && eb.x + eb.w > t.x && eb.y < t.y + t.h && eb.y + eb.h > t.y);
                    if (hitShip) {
                        eBullets.splice(i, 1);
                        lives--;
                        beep(130, 'sawtooth', 0.18, 0.04);
                        if (lives <= 0) finishGame();
                    }
                }
                if (!enemies.length) { wave++; addPoints(400); spawnWave(); }
            },
            draw() {
                clearScreen();
                ctx.fillStyle = p1Ship.color;
                ctx.fillRect(p1Ship.x, p1Ship.y, p1Ship.w, p1Ship.h);
                if (isTwoPlayers) {
                    ctx.fillStyle = p2Ship.color;
                    ctx.fillRect(p2Ship.x, p2Ship.y, p2Ship.w, p2Ship.h);
                }
                enemies.forEach(e => {
                    ctx.fillStyle = e.color;
                    ctx.fillRect(e.x, e.y, e.w, e.h);
                });
                bullets.forEach(b => {
                    ctx.fillStyle = b.color;
                    ctx.fillRect(b.x, b.y, b.w, b.h);
                });
                ctx.fillStyle = '#fb7185';
                eBullets.forEach(b => ctx.fillRect(b.x, b.y, b.w, b.h));

                ctx.fillStyle = '#f8fafc';
                ctx.font = '14px Inter, sans-serif';
                ctx.textAlign = 'left';
                ctx.fillText(`Vite: ${lives} • Ondata: ${wave}`, 16, 24);
            }
        };
    }

    function createNeonBreakout() {
        const d = diffSpec();
        const paddle = { x: canvas.width / 2 - 60, y: canvas.height - 34, w: 120, h: 15, speed: 470 * d.speedMul };
        const ball = { x: canvas.width / 2, y: canvas.height - 60, r: 9, vx: 265 * d.enemyMul, vy: -305 * d.enemyMul };
        let bricks = [];
        const colors = ['#22d3ee', '#fb7185', '#34d399', '#fbbf24', '#c084fc'];
        const makeBricks = () => {
            bricks = [];
            for (let r = 0; r < 5; r++) {
                for (let c = 0; c < 10; c++) {
                    bricks.push({ x: 38 + c * 80, y: 48 + r * 28, w: 72, h: 19, alive: true, color: colors[r] });
                }
            }
        };
        makeBricks();
        return {
            update(dt) {
                if (p1.left) paddle.x -= paddle.speed * dt;
                if (p1.right) paddle.x += paddle.speed * dt;
                paddle.x = Math.max(10, Math.min(canvas.width - paddle.w - 10, paddle.x));

                ball.x += ball.vx * dt;
                ball.y += ball.vy * dt;
                if (ball.x - ball.r < 0 || ball.x + ball.r > canvas.width) { ball.vx *= -1; beep(420, 'sine', 0.04); }
                if (ball.y - ball.r < 0) { ball.vy *= -1; beep(420, 'sine', 0.04); }
                if (ball.y + ball.r > canvas.height) { finishGame(); return; }

                if (ball.vy > 0 && ball.y + ball.r >= paddle.y && ball.y - ball.r <= paddle.y + paddle.h && ball.x >= paddle.x && ball.x <= paddle.x + paddle.w) {
                    const hit = (ball.x - (paddle.x + paddle.w / 2)) / (paddle.w / 2);
                    ball.vx = hit * 350 * d.enemyMul;
                    ball.vy = -Math.abs(ball.vy);
                    beep(560, 'square', 0.04, 0.025);
                }
                for (const b of bricks) {
                    if (!b.alive) continue;
                    if (ball.x + ball.r > b.x && ball.x - ball.r < b.x + b.w && ball.y + ball.r > b.y && ball.y - ball.r < b.y + b.h) {
                        b.alive = false;
                        ball.vy *= -1;
                        addPoints(120);
                        beep(660, 'triangle', 0.045, 0.03);
                        break;
                    }
                }
                if (bricks.every(b => !b.alive)) { addPoints(500); makeBricks(); }
            },
            draw() {
                clearScreen();
                bricks.forEach(b => { if (b.alive) { ctx.fillStyle = b.color; ctx.fillRect(b.x, b.y, b.w, b.h); } });
                ctx.fillStyle = '#22d3ee';
                ctx.fillRect(paddle.x, paddle.y, paddle.w, paddle.h);
                ctx.fillStyle = '#f8fafc';
                ctx.beginPath(); ctx.arc(ball.x, ball.y, ball.r, 0, Math.PI * 2); ctx.fill();
            }
        };
    }

    function createCyberSnake() {
        const d = diffSpec();
        const isTwoPlayers = playerMode === '2p_local';
        const cell = 18, cols = Math.floor(canvas.width / cell), rows = Math.floor(canvas.height / cell);
        let s1 = [{ x: 10, y: 12 }, { x: 9, y: 12 }, { x: 8, y: 12 }];
        let dir1 = { x: 1, y: 0 }, nextDir1 = { x: 1, y: 0 };
        let s2 = [{ x: cols - 11, y: 12 }, { x: cols - 10, y: 12 }, { x: cols - 9, y: 12 }];
        let dir2 = { x: -1, y: 0 }, nextDir2 = { x: -1, y: 0 };
        let timer = 0, step = 0.11 / d.enemyMul;
        const spawnFood = () => ({ x: Math.floor(Math.random() * cols), y: Math.floor(Math.random() * rows) });
        let foods = Array.from({ length: isTwoPlayers ? 5 : 2 }, spawnFood);

        const queueDir = (curDir, prevNext, inp) => {
            if (inp.up && curDir.y !== 1) return { x: 0, y: -1 };
            if (inp.down && curDir.y !== -1) return { x: 0, y: 1 };
            if (inp.left && curDir.x !== 1) return { x: -1, y: 0 };
            if (inp.right && curDir.x !== -1) return { x: 1, y: 0 };
            return prevNext;
        };

        const stepSnake = (snake, dir, otherSnake) => {
            const head = { x: snake[0].x + dir.x, y: snake[0].y + dir.y };
            const hitWall = head.x < 0 || head.x >= cols || head.y < 0 || head.y >= rows;
            const hitSelf = snake.some(s => s.x === head.x && s.y === head.y);
            const hitOther = otherSnake && otherSnake.some(s => s.x === head.x && s.y === head.y);
            if (hitWall || hitSelf || hitOther) return { dead: true };

            snake.unshift(head);
            const fIdx = foods.findIndex(f => f.x === head.x && f.y === head.y);
            if (fIdx !== -1) {
                foods[fIdx] = spawnFood();
                addPoints(150);
                beep(700, 'square', 0.05, 0.03);
            } else {
                snake.pop();
            }
            return { dead: false };
        };

        return {
            update(dt) {
                nextDir1 = queueDir(dir1, nextDir1, p1);
                if (isTwoPlayers) nextDir2 = queueDir(dir2, nextDir2, p2);

                timer += dt;
                if (timer < step) return;
                timer = 0;

                dir1 = { ...nextDir1 };
                if (isTwoPlayers) dir2 = { ...nextDir2 };

                if (stepSnake(s1, dir1, isTwoPlayers ? s2 : null).dead) { finishGame(); return; }
                if (isTwoPlayers && stepSnake(s2, dir2, s1).dead) { finishGame(); }
            },
            draw() {
                clearScreen();
                ctx.fillStyle = '#fbbf24';
                foods.forEach(f => ctx.fillRect(f.x * cell + 3, f.y * cell + 3, cell - 6, cell - 6));
                s1.forEach((s, i) => {
                    ctx.fillStyle = i === 0 ? '#22d3ee' : '#34d399';
                    ctx.fillRect(s.x * cell + 2, s.y * cell + 2, cell - 4, cell - 4);
                });
                if (isTwoPlayers) {
                    s2.forEach((s, i) => {
                        ctx.fillStyle = i === 0 ? '#fb7185' : '#c084fc';
                        ctx.fillRect(s.x * cell + 2, s.y * cell + 2, cell - 4, cell - 4);
                    });
                }
            }
        };
    }

    function createSkyHopper() {
        const d = diffSpec();
        const player = { x: canvas.width / 2 - 16, y: canvas.height - 85, w: 32, h: 32, vy: -460 };
        const plats = Array.from({ length: 8 }, (_, i) => ({ x: 80 + ((i * 100) % (canvas.width - 180)), y: 80 + i * 52, w: 100, h: 13 }));
        return {
            update(dt) {
                const vx = (p1.right ? 1 : 0) - (p1.left ? 1 : 0);
                player.x += vx * 400 * d.speedMul * dt;
                if (player.x < -player.w) player.x = canvas.width;
                if (player.x > canvas.width) player.x = -player.w;

                player.vy += 980 * dt;
                player.y += player.vy * dt;

                if (player.vy > 0) {
                    for (const pl of plats) {
                        if (player.x + player.w > pl.x && player.x < pl.x + pl.w && player.y + player.h >= pl.y && player.y + player.h <= pl.y + pl.h + 12) {
                            player.vy = (justPressed.p1Action || p1.action) ? -555 : -460;
                            beep(520, 'sine', 0.05, 0.03);
                        }
                    }
                }
                if (player.y < canvas.height * 0.42) {
                    const diff = canvas.height * 0.42 - player.y;
                    player.y = canvas.height * 0.42;
                    addPoints(Math.floor(diff));
                    plats.forEach(pl => {
                        pl.y += diff;
                        if (pl.y > canvas.height) {
                            pl.y = 10;
                            pl.x = 30 + Math.random() * (canvas.width - 130);
                        }
                    });
                }
                if (player.y > canvas.height + 20) finishGame();
            },
            draw() {
                clearScreen();
                ctx.fillStyle = '#34d399';
                plats.forEach(pl => ctx.fillRect(pl.x, pl.y, pl.w, pl.h));
                ctx.fillStyle = '#22d3ee';
                ctx.fillRect(player.x, player.y, player.w, player.h);
            }
        };
    }

    function createAsteroidDodger() {
        const d = diffSpec();
        const ship = { x: canvas.width / 2, y: canvas.height / 2, r: 15, spd: 325 * d.speedMul };
        let rocks = [], lasers = [], spawnTimer = 0.55 / d.enemyMul, fireCd = 0;
        return {
            update(dt) {
                if (p1.left) ship.x -= ship.spd * dt;
                if (p1.right) ship.x += ship.spd * dt;
                if (p1.up) ship.y -= ship.spd * dt;
                if (p1.down) ship.y += ship.spd * dt;
                ship.x = Math.max(18, Math.min(canvas.width - 18, ship.x));
                ship.y = Math.max(18, Math.min(canvas.height - 18, ship.y));

                fireCd -= dt;
                if (p1.action && fireCd <= 0) {
                    lasers.push({ x: ship.x, y: ship.y - 18, vy: -520 });
                    fireCd = 0.24;
                    beep(780, 'square', 0.04, 0.025);
                }
                lasers.forEach(l => l.y += l.vy * dt);
                lasers = lasers.filter(l => l.y > -10);

                spawnTimer -= dt;
                if (spawnTimer <= 0) {
                    rocks.push({ x: Math.random() * canvas.width, y: -24, r: 16 + Math.random() * 14, vx: (Math.random() - 0.5) * 95, vy: (125 + Math.random() * 120) * d.enemyMul });
                    spawnTimer = 0.55 / d.enemyMul;
                }
                for (let i = rocks.length - 1; i >= 0; i--) {
                    const rk = rocks[i];
                    rk.x += rk.vx * dt; rk.y += rk.vy * dt;
                    if (Math.hypot(rk.x - ship.x, rk.y - ship.y) < rk.r + ship.r - 3) { finishGame(); return; }
                    for (let j = lasers.length - 1; j >= 0; j--) {
                        if (Math.hypot(rk.x - lasers[j].x, rk.y - lasers[j].y) < rk.r + 6) {
                            lasers.splice(j, 1);
                            rocks.splice(i, 1);
                            addPoints(100);
                            beep(240, 'triangle', 0.05, 0.03);
                            break;
                        }
                    }
                    if (rocks[i] && rocks[i].y > canvas.height + 40) { rocks.splice(i, 1); addPoints(20); }
                }
            },
            draw() {
                clearScreen();
                ctx.fillStyle = '#22d3ee';
                ctx.beginPath(); ctx.arc(ship.x, ship.y, ship.r, 0, Math.PI * 2); ctx.fill();
                ctx.fillStyle = '#34d399';
                lasers.forEach(l => ctx.fillRect(l.x - 2, l.y, 4, 13));
                ctx.strokeStyle = '#fbbf24';
                ctx.lineWidth = 2.5;
                rocks.forEach(rk => { ctx.beginPath(); ctx.arc(rk.x, rk.y, rk.r, 0, Math.PI * 2); ctx.stroke(); });
            }
        };
    }

    function createTurboDrift() {
        const d = diffSpec();
        const lanes = [canvas.width * 0.28, canvas.width * 0.5, canvas.width * 0.72];
        let lane = 1, moveLock = 0, obstacles = [], timer = 0.75 / d.enemyMul, ptsTimer = 0;
        const car = { w: 44, h: 64, y: canvas.height - 90 };
        return {
            update(dt) {
                moveLock -= dt;
                if (moveLock <= 0) {
                    if (p1.left && lane > 0) { lane--; moveLock = 0.16; }
                    else if (p1.right && lane < 2) { lane++; moveLock = 0.16; }
                }
                const boost = (p1.up || p1.action) ? 1.65 : 1;
                ptsTimer += dt;
                if (ptsTimer >= 0.25) { ptsTimer = 0; addPoints(Math.round(15 * boost)); }

                timer -= dt * boost;
                if (timer <= 0) {
                    obstacles.push({ lane: Math.floor(Math.random() * 3), y: -70, w: 44, h: 64 });
                    timer = 0.75 / d.enemyMul;
                }
                const cx = lanes[lane];
                for (let i = obstacles.length - 1; i >= 0; i--) {
                    const ob = obstacles[i];
                    ob.y += 315 * boost * d.enemyMul * dt;
                    const ox = lanes[ob.lane];
                    if (Math.abs(cx - ox) < 36 && Math.abs(car.y - ob.y) < 54) { finishGame(); return; }
                    if (ob.y > canvas.height + 80) obstacles.splice(i, 1);
                }
            },
            draw() {
                clearScreen();
                ctx.fillStyle = '#141d30';
                ctx.fillRect(canvas.width * 0.18, 0, canvas.width * 0.64, canvas.height);
                ctx.fillStyle = '#fb7185';
                obstacles.forEach(ob => ctx.fillRect(lanes[ob.lane] - ob.w / 2, ob.y, ob.w, ob.h));
                ctx.fillStyle = '#22d3ee';
                ctx.fillRect(lanes[lane] - car.w / 2, car.y, car.w, car.h);
            }
        };
    }

    function createPulsePong() {
        const d = diffSpec();
        const isTwoPlayers = playerMode === '2p_local';
        const pLeft = { x: 26, y: canvas.height / 2 - 42, w: 14, h: 84, spd: 430 * d.speedMul };
        const pRight = { x: canvas.width - 40, y: canvas.height / 2 - 42, w: 14, h: 84, spd: (isTwoPlayers ? 430 : 285 * d.enemyMul) };
        const ball = { x: canvas.width / 2, y: canvas.height / 2, r: 9, vx: 320 * d.enemyMul, vy: 220 * d.enemyMul };
        let ptsP2 = 0;

        return {
            update(dt) {
                if (p1.up) pLeft.y -= pLeft.spd * dt;
                if (p1.down) pLeft.y += pLeft.spd * dt;
                pLeft.y = Math.max(8, Math.min(canvas.height - pLeft.h - 8, pLeft.y));

                if (isTwoPlayers) {
                    if (p2.up) pRight.y -= pRight.spd * dt;
                    if (p2.down) pRight.y += pRight.spd * dt;
                } else {
                    if (pRight.y + pRight.h / 2 < ball.y - 10) pRight.y += pRight.spd * dt;
                    else if (pRight.y + pRight.h / 2 > ball.y + 10) pRight.y -= pRight.spd * dt;
                }
                pRight.y = Math.max(8, Math.min(canvas.height - pRight.h - 8, pRight.y));

                ball.x += ball.vx * dt; ball.y += ball.vy * dt;
                if (ball.y - ball.r < 0 || ball.y + ball.r > canvas.height) ball.vy *= -1;

                if (ball.vx < 0 && ball.x - ball.r <= pLeft.x + pLeft.w && ball.y >= pLeft.y && ball.y <= pLeft.y + pLeft.h) {
                    ball.vx = Math.abs(ball.vx) * 1.04;
                    addPoints(100);
                    beep(620, 'square', 0.04, 0.025);
                }
                if (ball.vx > 0 && ball.x + ball.r >= pRight.x && ball.y >= pRight.y && ball.y <= pRight.y + pRight.h) {
                    ball.vx = -Math.abs(ball.vx) * 1.03;
                    if (isTwoPlayers) ptsP2 += 100;
                    beep(440, 'square', 0.04, 0.025);
                }

                if (ball.x < -20) {
                    if (isTwoPlayers) {
                        ptsP2 += 200;
                        if (ptsP2 >= 1000) { finishGame(); return; }
                        ball.x = canvas.width / 2; ball.y = canvas.height / 2; ball.vx = 320 * d.enemyMul;
                    } else {
                        finishGame(); return;
                    }
                }
                if (ball.x > canvas.width + 20) {
                    addPoints(250);
                    ball.x = canvas.width / 2; ball.y = canvas.height / 2; ball.vx = -320 * d.enemyMul;
                }
            },
            draw() {
                clearScreen();
                ctx.fillStyle = '#22d3ee';
                ctx.fillRect(pLeft.x, pLeft.y, pLeft.w, pLeft.h);
                ctx.fillStyle = '#fb7185';
                ctx.fillRect(pRight.x, pRight.y, pRight.w, pRight.h);
                ctx.fillStyle = '#f8fafc';
                ctx.beginPath(); ctx.arc(ball.x, ball.y, ball.r, 0, Math.PI * 2); ctx.fill();
                if (isTwoPlayers) {
                    ctx.fillStyle = '#cbd5e1';
                    ctx.font = '14px Inter, sans-serif';
                    ctx.textAlign = 'left';
                    ctx.fillText(`P1: ${score}  |  P2: ${ptsP2} (vince a 1000)`, 16, 24);
                }
            }
        };
    }

    function createStarCollector() {
        const d = diffSpec();
        const isTwoPlayers = playerMode === '2p_local';
        const hero1 = { x: canvas.width * 0.35, y: canvas.height / 2, r: 15, spd: 315 * d.speedMul };
        const hero2 = { x: canvas.width * 0.65, y: canvas.height / 2, r: 15, spd: 315 * d.speedMul };
        const drone = { x: 70, y: 70, r: 16, spd: 145 * d.enemyMul };
        const makeStars = () => Array.from({ length: 6 }, () => ({ x: 50 + Math.random() * (canvas.width - 100), y: 50 + Math.random() * (canvas.height - 100), r: 10 }));
        let stars = makeStars();
        return {
            update(dt) {
                const dash1 = justPressed.p1Action ? 65 : 0;
                if (p1.left) hero1.x -= hero1.spd * dt + dash1;
                if (p1.right) hero1.x += hero1.spd * dt + dash1;
                if (p1.up) hero1.y -= hero1.spd * dt + dash1;
                if (p1.down) hero1.y += hero1.spd * dt + dash1;
                hero1.x = Math.max(18, Math.min(canvas.width - 18, hero1.x));
                hero1.y = Math.max(18, Math.min(canvas.height - 18, hero1.y));

                if (isTwoPlayers) {
                    const dash2 = justPressed.p2Action ? 65 : 0;
                    if (p2.left) hero2.x -= hero2.spd * dt + dash2;
                    if (p2.right) hero2.x += hero2.spd * dt + dash2;
                    if (p2.up) hero2.y -= hero2.spd * dt + dash2;
                    if (p2.down) hero2.y += hero2.spd * dt + dash2;
                    hero2.x = Math.max(18, Math.min(canvas.width - 18, hero2.x));
                    hero2.y = Math.max(18, Math.min(canvas.height - 18, hero2.y));
                }

                const target = (!isTwoPlayers || Math.hypot(hero1.x - drone.x, hero1.y - drone.y) <= Math.hypot(hero2.x - drone.x, hero2.y - drone.y)) ? hero1 : hero2;
                const ang = Math.atan2(target.y - drone.y, target.x - drone.x);
                drone.x += Math.cos(ang) * drone.spd * dt;
                drone.y += Math.sin(ang) * drone.spd * dt;

                if (Math.hypot(hero1.x - drone.x, hero1.y - drone.y) < hero1.r + drone.r - 3) { finishGame(); return; }
                if (isTwoPlayers && Math.hypot(hero2.x - drone.x, hero2.y - drone.y) < hero2.r + drone.r - 3) { finishGame(); return; }

                for (let i = stars.length - 1; i >= 0; i--) {
                    const hit1 = Math.hypot(hero1.x - stars[i].x, hero1.y - stars[i].y) < hero1.r + stars[i].r;
                    const hit2 = isTwoPlayers && Math.hypot(hero2.x - stars[i].x, hero2.y - stars[i].y) < hero2.r + stars[i].r;
                    if (hit1 || hit2) {
                        stars.splice(i, 1);
                        addPoints(150);
                        drone.spd = Math.min(270, drone.spd + 6);
                        beep(820, 'sine', 0.05, 0.03);
                    }
                }
                if (!stars.length) { addPoints(300); stars = makeStars(); }
            },
            draw() {
                clearScreen();
                ctx.fillStyle = '#fbbf24';
                stars.forEach(s => { ctx.beginPath(); ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2); ctx.fill(); });
                ctx.fillStyle = '#fb7185';
                ctx.beginPath(); ctx.arc(drone.x, drone.y, drone.r, 0, Math.PI * 2); ctx.fill();
                ctx.fillStyle = '#22d3ee';
                ctx.beginPath(); ctx.arc(hero1.x, hero1.y, hero1.r, 0, Math.PI * 2); ctx.fill();
                if (isTwoPlayers) {
                    ctx.fillStyle = '#34d399';
                    ctx.beginPath(); ctx.arc(hero2.x, hero2.y, hero2.r, 0, Math.PI * 2); ctx.fill();
                }
            }
        };
    }

    const FACTORIES = {
        space_defender: createSpaceDefender,
        neon_breakout: createNeonBreakout,
        cyber_snake: createCyberSnake,
        sky_hopper: createSkyHopper,
        asteroid_dodger: createAsteroidDodger,
        turbo_drift: createTurboDrift,
        pulse_pong: createPulsePong,
        star_collector: createStarCollector
    };

    function refreshModeAvailability() {
        const meta = getMeta();
        const btn2p = document.getElementById('btn-mode-2p');
        if (!meta.supports2P && playerMode !== '1p') playerMode = '1p';
        if (btn2p) btn2p.disabled = !meta.supports2P;
        document.querySelectorAll('[data-pmode]').forEach(b => b.classList.toggle('active', b.dataset.pmode === playerMode));
    }

    async function loadGame(gameId) {
        currentGameId = FACTORIES[gameId] ? gameId : 'neon_breakout';
        pausedByGuide = false;
        guidePanel?.classList.remove('open');
        refreshModeAvailability();

        score = 0;
        scoreSaved = false;
        mode = 'READY';
        bestScore = typeof RetroStorage !== 'undefined' ? await RetroStorage.getBestScore(currentGameId) : 0;
        engine = FACTORIES[currentGameId]();

        document.querySelectorAll('.picker-btn').forEach(b => b.classList.toggle('active', b.dataset.game === currentGameId));
        syncHud();
    }

    if (switcherEl) {
        switcherEl.innerHTML = RetroGamesCatalog.map(g =>
            `<button type="button" class="picker-btn ${g.id === currentGameId ? 'active' : ''}" data-game="${g.id}">${g.name}</button>`
        ).join('');
        switcherEl.querySelectorAll('.picker-btn').forEach(btn => {
            btn.addEventListener('click', () => loadGame(btn.dataset.game));
        });
    }

    document.querySelectorAll('[data-diff]').forEach(btn => {
        btn.addEventListener('click', () => {
            difficulty = btn.dataset.diff;
            document.querySelectorAll('[data-diff]').forEach(b => b.classList.toggle('active', b.dataset.diff === difficulty));
            loadGame(currentGameId);
        });
    });

    document.querySelectorAll('[data-pmode]').forEach(btn => {
        btn.addEventListener('click', () => {
            if (btn.disabled) return;
            playerMode = btn.dataset.pmode;
            refreshModeAvailability();
            loadGame(currentGameId);
        });
    });

    window.addEventListener('keydown', (e) => {
        if (['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', ' '].includes(e.key)) e.preventDefault();
        const k = e.key.toLowerCase();
        const twoLocal = playerMode === '2p_local';

        if (mode === 'READY' && (k === ' ' || k === 'z' || k === 'enter' || k === 'f' || k === 'l')) {
            startActiveMatch();
        }

        if (twoLocal) {
            if (k === 'w') p1.up = true;
            if (k === 's') p1.down = true;
            if (k === 'a') p1.left = true;
            if (k === 'd') p1.right = true;
            if (k === 'f') { if (!p1.action) justPressed.p1Action = true; p1.action = true; }

            if (k === 'arrowup') p2.up = true;
            if (k === 'arrowdown') p2.down = true;
            if (k === 'arrowleft') p2.left = true;
            if (k === 'arrowright') p2.right = true;
            if (k === 'l') { if (!p2.action) justPressed.p2Action = true; p2.action = true; }
        } else {
            if (k === 'arrowup' || k === 'w') p1.up = true;
            if (k === 'arrowdown' || k === 's') p1.down = true;
            if (k === 'arrowleft' || k === 'a') p1.left = true;
            if (k === 'arrowright' || k === 'd') p1.right = true;
            if (k === ' ' || k === 'z' || k === 'enter') {
                if (!p1.action) justPressed.p1Action = true;
                p1.action = true;
                if (mode === 'GAMEOVER') loadGame(currentGameId);
            }
        }

        if (k === 'x' || k === 'b') { if (!p1.secondary) justPressed.p1Secondary = true; p1.secondary = true; }
        if (k === 'p') justPressed.pause = true;
        if (k === 'r') justPressed.restart = true;
    });

    window.addEventListener('keyup', (e) => {
        const k = e.key.toLowerCase();
        const twoLocal = playerMode === '2p_local';

        if (twoLocal) {
            if (k === 'w') p1.up = false;
            if (k === 's') p1.down = false;
            if (k === 'a') p1.left = false;
            if (k === 'd') p1.right = false;
            if (k === 'f') p1.action = false;

            if (k === 'arrowup') p2.up = false;
            if (k === 'arrowdown') p2.down = false;
            if (k === 'arrowleft') p2.left = false;
            if (k === 'arrowright') p2.right = false;
            if (k === 'l') p2.action = false;
        } else {
            if (k === 'arrowup' || k === 'w') p1.up = false;
            if (k === 'arrowdown' || k === 's') p1.down = false;
            if (k === 'arrowleft' || k === 'a') p1.left = false;
            if (k === 'arrowright' || k === 'd') p1.right = false;
            if (k === ' ' || k === 'z' || k === 'enter') p1.action = false;
        }
        if (k === 'x' || k === 'b') p1.secondary = false;
    });

    function pollGamepad() {
        if (!navigator.getGamepads) return;
        const pads = navigator.getGamepads();
        const gp = pads && Array.from(pads).find(Boolean);
        if (!gp) return;

        const dz = 0.35;
        const axX = gp.axes[0] || 0;
        const axY = gp.axes[1] || 0;
        const b = gp.buttons || [];

        p1.left = axX < -dz || Boolean(b[14]?.pressed);
        p1.right = axX > dz || Boolean(b[15]?.pressed);
        p1.up = axY < -dz || Boolean(b[12]?.pressed);
        p1.down = axY > dz || Boolean(b[13]?.pressed);

        const aPressed = Boolean(b[0]?.pressed || b[2]?.pressed);
        if (aPressed && !p1.action) justPressed.p1Action = true;
        p1.action = aPressed;
        if (aPressed && mode === 'READY') startActiveMatch();
        if (aPressed && mode === 'GAMEOVER') loadGame(currentGameId);

        if (b[9]?.pressed) justPressed.pause = true;
    }

    restartBtn?.addEventListener('click', () => loadGame(currentGameId));

    function loop(ts) {
        if (!lastTs) lastTs = ts;
        const dt = Math.min(0.05, (ts - lastTs) / 1000);
        lastTs = ts;

        pollGamepad();

        if (justPressed.restart) { justPressed.restart = false; loadGame(currentGameId); }
        if (justPressed.pause) {
            justPressed.pause = false;
            if (mode === 'PLAYING') { mode = 'PAUSED'; syncHud(); }
            else if (mode === 'PAUSED') { mode = 'PLAYING'; pausedByGuide = false; guidePanel?.classList.remove('open'); lastTs = performance.now(); syncHud(); }
        }

        if (mode === 'PLAYING' && engine) engine.update(dt);
        if (engine) engine.draw();

        ctx.textAlign = 'center';
        if (mode === 'READY') {
            ctx.fillStyle = 'rgba(5, 8, 17, 0.72)';
            ctx.fillRect(0, 0, canvas.width, canvas.height);
            ctx.fillStyle = '#22d3ee';
            ctx.font = '20px "Press Start 2P", monospace';
            ctx.fillText('PRONTO', canvas.width / 2, canvas.height / 2 - 14);
            ctx.fillStyle = '#f8fafc';
            ctx.font = '15px Inter, sans-serif';
            ctx.fillText('Premi Spazio o Invio per iniziare', canvas.width / 2, canvas.height / 2 + 22);
        } else if (mode === 'PAUSED') {
            ctx.fillStyle = 'rgba(5, 8, 17, 0.78)';
            ctx.fillRect(0, 0, canvas.width, canvas.height);
            ctx.fillStyle = '#fbbf24';
            ctx.font = '20px "Press Start 2P", monospace';
            ctx.fillText('PAUSA', canvas.width / 2, canvas.height / 2);
        } else if (mode === 'GAMEOVER') {
            ctx.fillStyle = 'rgba(5, 8, 17, 0.82)';
            ctx.fillRect(0, 0, canvas.width, canvas.height);
            ctx.fillStyle = '#fb7185';
            ctx.font = '20px "Press Start 2P", monospace';
            ctx.fillText('GAME OVER', canvas.width / 2, canvas.height / 2 - 14);
            ctx.fillStyle = '#f8fafc';
            ctx.font = '15px Inter, sans-serif';
            ctx.fillText(`Punteggio: ${score} — Premi Spazio per rigiocare`, canvas.width / 2, canvas.height / 2 + 22);
        }

        justPressed.p1Action = false;
        justPressed.p1Secondary = false;
        justPressed.p2Action = false;
        justPressed.p2Secondary = false;
        requestAnimationFrame(loop);
    }

    await loadGame(currentGameId);
    requestAnimationFrame(loop);
});