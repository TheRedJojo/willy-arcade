/**
 * RetroPlayer - Beta 1.0
 * Ottimizzato per iPad, iPhone, Android e PC.
 */
document.addEventListener('DOMContentLoaded', async () => {
    const consoleSelect = document.getElementById('console-select');
    const romFilterInput = document.getElementById('rom-filter-input');
    const romListSelect = document.getElementById('rom-list-select');
    const romInput = document.getElementById('rom-file-input');
    const launchBtn = document.getElementById('btn-launch-rom');
    const fsBtn = document.getElementById('btn-fullscreen-emu');
    const clearBtn = document.getElementById('btn-clear-emu');
    const viewport = document.getElementById('emulator-viewport');
    const placeholder = document.getElementById('emulator-placeholder');
    const infoEl = document.getElementById('rom-info-status');
    const hashEl = document.getElementById('rom-hash-status');

    if (!consoleSelect || !romListSelect || !romInput || !launchBtn || !clearBtn) return;

    const CDN_BASE = 'https://cdn.emulatorjs.org/stable/data/';
    const CATALOG_URL = './assets/roms/roms_catalog.json';

    const CORES = {
        gb: { label: 'GB/GBC', core: 'gambatte' },
        gba: { label: 'GBA', core: 'mgba' },
        nes: { label: 'NES', core: 'fceumm' },
        snes: { label: 'SNES', core: 'snes9x' },
        n64: { label: 'N64', core: 'mupen64plus_next' },
        segaMD: { label: 'Mega Drive', core: 'genesis_plus_gx' }
    };

    const KEY_TO_CODE = {
        ArrowUp: 'ArrowUp',
        ArrowDown: 'ArrowDown',
        ArrowLeft: 'ArrowLeft',
        ArrowRight: 'ArrowRight',
        Enter: 'Enter',
        Shift: 'ShiftLeft',
        z: 'KeyZ',
        x: 'KeyX'
    };

    const isTouchDevice = () =>
        (navigator.maxTouchPoints && navigator.maxTouchPoints > 0) ||
        ('ontouchstart' in window) ||
        /iPad|iPhone|iPod|Android|Tablet/i.test(navigator.userAgent);

    let items = [];
    let localFile = null;
    let localBytes = null;
    let catalogPick = null;
    let source = null;
    let blobUrl = null;
    let started = false;
    let sharedAudioCtx = null;

    function resumeAllAudio() {
        try {
            const AC = window.AudioContext || window.webkitAudioContext;
            if (AC && !sharedAudioCtx) {
                sharedAudioCtx = new AC();
            }
            if (sharedAudioCtx && sharedAudioCtx.state === 'suspended') {
                sharedAudioCtx.resume().catch(() => {});
            }
        } catch (_) {}

        try {
            const emu = window.EJS_emulator;
            if (emu) {
                const actx = emu.audioContext || emu.gameManager?.audioContext;
                if (actx && actx.state === 'suspended') {
                    actx.resume().catch(() => {});
                }
                if (typeof emu.setVolume === 'function') {
                    emu.setVolume(1);
                }
                if (typeof emu.mute === 'function' && emu.isMuted) {
                    emu.mute(false);
                }
            }
        } catch (_) {}

        try {
            document.querySelectorAll('audio, video').forEach(el => {
                el.muted = false;
                if (el.paused) el.play().catch(() => {});
            });
        } catch (_) {}
    }

    ['touchstart', 'pointerdown', 'click', 'keydown'].forEach(ev => {
        document.addEventListener(ev, resumeAllAudio, { passive: true });
    });

    function esc(s) {
        return String(s)
            .replaceAll('&', '&amp;')
            .replaceAll('<', '&lt;')
            .replaceAll('>', '&gt;')
            .replaceAll('"', '&quot;');
    }

    function detectConsole(name) {
        const l = name.toLowerCase();
        if (l.endsWith('.gb') || l.endsWith('.gbc')) return 'gb';
        if (l.endsWith('.gba')) return 'gba';
        if (l.endsWith('.nes')) return 'nes';
        if (l.endsWith('.sfc') || l.endsWith('.smc')) return 'snes';
        if (l.endsWith('.z64') || l.endsWith('.n64') || l.endsWith('.v64')) return 'n64';
        if (l.endsWith('.md') || l.endsWith('.gen')) return 'segaMD';
        return null;
    }

    async function sha256(buf) {
        if (window.crypto?.subtle && window.isSecureContext) {
            const h = await window.crypto.subtle.digest('SHA-256', buf);
            return Array.from(new Uint8Array(h)).map(b => b.toString(16).padStart(2, '0')).join('');
        }
        return 'non-disponibile';
    }

    function fillList() {
        const c = consoleSelect.value;
        const q = (romFilterInput?.value || '').trim().toLowerCase();
        const filtered = items.filter(x => x.console === c && (!q || x.title.toLowerCase().includes(q)));

        romListSelect.innerHTML = '';
        const opt0 = document.createElement('option');
        opt0.value = '';
        opt0.textContent = filtered.length ? `— Seleziona ROM (${filtered.length}) —` : '— Nessuna ROM in lista —';
        romListSelect.appendChild(opt0);

        filtered.forEach(x => {
            const o = document.createElement('option');
            o.value = x.id;
            o.textContent = `[${CORES[x.console]?.label || x.console.toUpperCase()}] ${x.title}`;
            romListSelect.appendChild(o);
        });
    }

    try {
        const r = await fetch(`${CATALOG_URL}?t=${Date.now()}`);
        if (r.ok) {
            const j = await r.json();
            items = Array.isArray(j.items) ? j.items.filter(x => x.console !== 'psx') : [];
        }
    } catch (_) {}
    fillList();

    consoleSelect.addEventListener('change', () => {
        fillList();
        if (consoleSelect.value === 'n64') {
            infoEl.innerHTML = '<span class="warn">⚠ N64 è molto pesante su telefono e tablet: consigliato su PC.</span>';
        }
    });
    romFilterInput?.addEventListener('input', fillList);

    romListSelect.addEventListener('change', async () => {
        const pick = items.find(x => x.id === romListSelect.value);
        if (!pick) {
            catalogPick = null;
            if (source === 'catalog') source = null;
            return;
        }
        catalogPick = pick;
        localFile = null;
        localBytes = null;
        romInput.value = '';
        source = 'catalog';
        infoEl.innerHTML = `<span class="ok">✔ Lista:</span> <strong>${esc(pick.title)}</strong>`;
        hashEl.innerHTML = 'SHA-256: <code>verifica...</code>';
        try {
            const resp = await fetch(pick.file);
            if (!resp.ok) throw new Error();
            const h = await sha256(await resp.arrayBuffer());
            hashEl.innerHTML = `SHA-256: <code title="${h}">${h.slice(0, 14)}...</code>`;
        } catch (_) {
            hashEl.innerHTML = 'SHA-256: <code>file mancante</code>';
        }
    });

    romInput.addEventListener('change', async (e) => {
        const f = e.target.files?.[0];
        if (!f) return;
        localFile = f;
        catalogPick = null;
        romListSelect.value = '';
        source = 'local';
        const det = detectConsole(f.name);
        if (det && CORES[det]) {
            consoleSelect.value = det;
            fillList();
        }
        infoEl.innerHTML = `<span class="ok">✔ File locale:</span> <strong>${esc(f.name)}</strong>`;
        hashEl.innerHTML = 'SHA-256: <code>calcolo...</code>';
        try {
            if (f.size <= 32 * 1024 * 1024) {
                localBytes = (await f.arrayBuffer()).slice(0);
                const h = await sha256(localBytes);
                hashEl.innerHTML = `SHA-256: <code title="${h}">${h.slice(0, 14)}...</code>`;
            } else {
                localBytes = null;
                hashEl.innerHTML = 'SHA-256: <code>file grande (salvato)</code>';
            }
        } catch (_) {
            hashEl.innerHTML = 'SHA-256: <code>errore</code>';
        }
    });

    document.querySelectorAll('[data-ekey]').forEach(btn => {
        const keyVal = btn.dataset.ekey;
        const codeVal = KEY_TO_CODE[keyVal] || keyVal;

        const dispatchKey = (type) => (e) => {
            if (e.cancelable) e.preventDefault();
            resumeAllAudio();
            btn.classList.toggle('down', type === 'keydown');

            const targets = [window, document];
            const emuCanvas = viewport?.querySelector('canvas');
            const emuIframe = viewport?.querySelector('iframe');
            if (emuCanvas) targets.push(emuCanvas);
            if (emuIframe?.contentWindow) targets.push(emuIframe.contentWindow);

            const init = { key: keyVal, code: codeVal, bubbles: true, cancelable: true };
            targets.forEach(t => {
                try { t.dispatchEvent(new KeyboardEvent(type, init)); } catch (_) {}
            });
        };

        btn.addEventListener('touchstart', dispatchKey('keydown'), { passive: false });
        btn.addEventListener('touchend', dispatchKey('keyup'), { passive: false });
        btn.addEventListener('touchcancel', dispatchKey('keyup'), { passive: false });
        btn.addEventListener('pointerdown', dispatchKey('keydown'));
        btn.addEventListener('pointerup', dispatchKey('keyup'));
        btn.addEventListener('pointercancel', dispatchKey('keyup'));
    });

    function launch() {
        resumeAllAudio();
        if (started) {
            window.location.reload();
            return;
        }
        const spec = CORES[consoleSelect.value] || CORES.gb;
        let url = '';
        let label = '';

        if (source === 'local' && localFile) {
            if (blobUrl) URL.revokeObjectURL(blobUrl);
            blobUrl = URL.createObjectURL(
                localBytes
                    ? new Blob([localBytes], { type: 'application/octet-stream' })
                    : localFile
            );
            url = blobUrl;
            label = localFile.name.replace(/\.[^/.]+$/, '');
        } else if (source === 'catalog' && catalogPick) {
            url = catalogPick.file;
            label = catalogPick.title;
        } else {
            infoEl.innerHTML = '<span class="warn">⚠ Seleziona una ROM dalla lista o carica un file.</span>';
            return;
        }

        started = true;
        const gameDiv = document.getElementById('game');
        if (placeholder) placeholder.style.display = 'none';
        if (gameDiv) {
            gameDiv.innerHTML = '';
            gameDiv.style.display = 'block';
            gameDiv.style.width = '100%';
            gameDiv.style.height = '100%';
        }

        const touchMode = isTouchDevice();

        window.EJS_player = '#game';
        window.EJS_core = spec.core;
        window.EJS_gameName = label;
        window.EJS_gameUrl = url;
        window.EJS_pathtodata = CDN_BASE;
        window.EJS_startOnLoaded = true;
        window.EJS_threads = false;
        window.EJS_language = 'en-US';
        window.EJS_volume = 1;
        window.EJS_virtualGamepadSettings = true;
        window.EJS_mobileControls = touchMode;
        window.EJS_onGameStart = () => {
            resumeAllAudio();
            setTimeout(resumeAllAudio, 250);
        };

        const sc = document.createElement('script');
        sc.src = `${CDN_BASE}loader.js`;
        sc.async = true;
        sc.onload = () => {
            infoEl.innerHTML = `<span class="ok">▶ In esecuzione:</span> <strong>${esc(label)}</strong> (${spec.label})`;
            setTimeout(resumeAllAudio, 500);
        };
        sc.onerror = () => {
            started = false;
            infoEl.innerHTML = '<span class="warn">✖ Errore caricamento emulatore dal CDN.</span>';
        };
        document.body.appendChild(sc);
    }

    launchBtn.addEventListener('click', launch);
    clearBtn.addEventListener('click', () => {
        if (started) {
            window.location.reload();
            return;
        }
        localFile = null;
        localBytes = null;
        catalogPick = null;
        source = null;
        romInput.value = '';
        romListSelect.value = '';
        if (blobUrl) {
            URL.revokeObjectURL(blobUrl);
            blobUrl = null;
        }
        infoEl.textContent = 'Pronto. Seleziona una ROM o carica un file locale.';
        hashEl.innerHTML = 'SHA-256: <code>---</code>';
    });

    const fsTarget = document.getElementById('emulator-shell') || viewport;
    let pseudoFsActive = false;

    function isAnyFullscreen() {
        return Boolean(document.fullscreenElement || document.webkitFullscreenElement || pseudoFsActive);
    }

    function setPseudoFullscreen(enable) {
        pseudoFsActive = enable;
        fsTarget?.classList.toggle('emu-pseudo-fs', enable);
        document.body.classList.toggle('emu-fs-lock', enable);
    }

    async function toggleEmulatorFullscreen() {
        if (!fsTarget) return;

        if (isAnyFullscreen()) {
            setPseudoFullscreen(false);
            try {
                if (document.fullscreenElement) await document.exitFullscreen();
                else if (document.webkitFullscreenElement) await document.webkitExitFullscreen();
            } catch (_) {}
            return;
        }

        try {
            if (typeof fsTarget.requestFullscreen === 'function') {
                await fsTarget.requestFullscreen();
                return;
            }
            if (typeof fsTarget.webkitRequestFullscreen === 'function') {
                await fsTarget.webkitRequestFullscreen();
                return;
            }
        } catch (_) {}

        setPseudoFullscreen(true);
    }

    fsBtn?.addEventListener('click', toggleEmulatorFullscreen);

    document.addEventListener('fullscreenchange', () => {
        if (!document.fullscreenElement && !document.webkitFullscreenElement) {
            setPseudoFullscreen(false);
        }
    });
});