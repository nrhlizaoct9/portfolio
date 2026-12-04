(function () {
    // ---- Pengaturan ----
    var WORD = 'Hello';             // teks besar
    var NAME = 'Welcome to My Portfolio';            // caption kiri
    var COLS = 8;                       // jumlah kolom tangga
    var COUNT_MS = 2000;                // durasi counter 0 → 100
    var ONCE_PER_SESSION = true;        // false = tampil setiap halaman dibuka

    var KEY = 'introSeen';
    var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    var seen = false;
    try { seen = ONCE_PER_SESSION && sessionStorage.getItem(KEY) === '1'; } catch (e) {}
    var deepLink = location.hash && location.hash !== '#home';
    if (reduce || seen || deepLink) return;

    function init() {
        var body = document.body;
        var left = false;

        var cols = '';
        for (var i = 0; i < COLS; i++) cols += '<span style="--i:' + i + '"></span>';

        var chars = '';
        WORD.split('').forEach(function (c, k) {
            chars += '<span class="ch"><i style="--k:' + k + '">' + c + '</i></span>';
        });

        var root = document.createElement('div');
        root.className = 'intro';
        root.setAttribute('role', 'status');
        root.setAttribute('aria-label', 'Memuat portofolio');
        root.innerHTML =
            '<div class="intro__cols intro__cols--accent">' + cols + '</div>' +
            '<div class="intro__cols intro__cols--dark">' + cols + '</div>' +
            '<div class="intro__inner">' +
                '<div class="intro__word" aria-hidden="true">' + chars + '</div>' +
                '<div class="intro__line"></div>' +
                '<div class="intro__meta"><span>' + NAME + '</span><span class="intro__count">000</span></div>' +
            '</div>' +
            '<button type="button" class="intro__skip">Lewati</button>';

        body.classList.add('is-intro', 'intro-lock');
        body.insertBefore(root, body.firstChild);

        var countEl = root.querySelector('.intro__count');

        function leave() {
            if (left) return;
            left = true;
            try { sessionStorage.setItem(KEY, '1'); } catch (e) {}
            root.classList.add('is-leaving');
            body.classList.add('intro-entering');
            body.classList.remove('is-intro');
            setTimeout(function () {
                root.remove();
                body.classList.remove('intro-lock', 'intro-entering');
            }, 2000);
        }

        root.querySelector('.intro__skip').addEventListener('click', leave);
        document.addEventListener('keydown', function (e) { if (e.key === 'Escape') leave(); });

        // Counter 000 → 100
        var start = null;
        function tick(t) {
            if (left) return;
            if (start === null) start = t;
            var p = Math.min((t - start) / COUNT_MS, 1);
            var eased = 1 - Math.pow(1 - p, 3);
            countEl.textContent = String(Math.round(eased * 100)).padStart(3, '0');
            if (p < 1) requestAnimationFrame(tick);
            else setTimeout(leave, 350);
        }
        setTimeout(function () { requestAnimationFrame(tick); }, 400);

        // Pengaman: jangan pernah menahan pengunjung
        setTimeout(leave, 7000);
    }

    if (document.body) init();
    else document.addEventListener('DOMContentLoaded', init);
})();