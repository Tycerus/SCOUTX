<!DOCTYPE html>
<html lang="vi">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>ScoutX — Nền tảng Mô phỏng & Xếp hạng Tín nhiệm UEH</title>
  <script src="https://cdn.tailwindcss.com"></script>
  <style>
    body { background: #0b0f19; color: #f1f5f9; font-family: system-ui, -apple-system, sans-serif; }
    .glass { background: rgba(17, 24, 39, 0.85); border: 1px solid rgba(148, 163, 184, 0.16); backdrop-filter: blur(10px); }
    .bar-seg { transition: width 0.35s ease; }
  </style>
</head>
<body class="min-h-screen flex flex-col">

  <!-- Top Banner -->
  <div class="bg-amber-500/10 border-b border-amber-500/20 text-amber-200 text-xs py-2 px-4 text-center">
    Bản thử nghiệm cộng đồng sinh viên UEH (&lt; 1.000 người dùng) · 100% Credit mô phỏng · Không nạp/rút tiền thật · Không P2P · Không quy đổi hiện vật
  </div>

  <!-- Header -->
  <header class="sticky top-0 z-30 glass border-b border-slate-800">
    <div class="max-w-6xl mx-auto px-4 py-3 flex flex-wrap items-center justify-between gap-3">
      <div class="flex items-center gap-3">
        <div class="w-9 h-9 rounded-xl bg-gradient-to-br from-emerald-400 to-cyan-500 flex items-center justify-center font-black text-slate-950 text-lg">SX</div>
        <div>
          <div class="font-bold text-lg leading-tight tracking-tight">ScoutX <span class="text-xs font-medium text-emerald-400 ml-1">MVP v1</span></div>
          <div class="text-[11px] text-slate-400">Chốt bảng tuần: Chủ nhật 21:00</div>
        </div>
      </div>

      <!-- Account Switcher & Wallet -->
      <div class="flex flex-wrap items-center gap-3">
        <div class="flex items-center gap-2 bg-slate-900 border border-slate-700 rounded-lg px-2.5 py-1.5 text-xs">
          <span class="text-slate-400">Tài khoản test:</span>
          <select id="userSwitcher" class="bg-transparent font-semibold text-white outline-none cursor-pointer">
            <option value="student_ueh" class="bg-slate-900">SV UEH (Khách)</option>
            <option value="DTT" class="bg-slate-900">Chính chủ mã DTT</option>
            <option value="MNH" class="bg-slate-900">Chính chủ mã MNH</option>
          </select>
        </div>

        <div class="flex items-center gap-4 bg-slate-900 border border-slate-700 rounded-lg px-3 py-1.5 text-xs">
          <div>
            <div class="text-[10px] text-slate-400">Credit khả dụng</div>
            <div id="walletGold" class="font-bold text-amber-400 text-sm">100.00</div>
          </div>
          <div class="w-px h-6 bg-slate-700"></div>
          <div>
            <div class="text-[10px] text-slate-400">Tổng tài sản mô phỏng</div>
            <div id="totalEquity" class="font-bold text-emerald-400 text-sm">100.00</div>
          </div>
        </div>

        <button onclick="resetDemo()" class="text-xs px-3 py-2 rounded-lg border border-slate-700 hover:bg-slate-800 text-slate-300 transition">
          Reset Demo
        </button>
      </div>
    </div>

    <!-- Navigation Tabs -->
    <nav class="max-w-6xl mx-auto px-4 flex gap-1 overflow-x-auto text-sm">
      <button data-tab="market" class="tab-btn px-4 py-2.5 border-b-2 border-emerald-400 text-emerald-400 font-semibold whitespace-nowrap">Bảng xếp hạng & Hồ sơ</button>
      <button data-tab="portfolio" class="tab-btn px-4 py-2.5 border-b-2 border-transparent text-slate-400 hover:text-white whitespace-nowrap">Danh mục của tôi</button>
      <button data-tab="squad" class="tab-btn px-4 py-2.5 border-b-2 border-transparent text-slate-400 hover:text-white whitespace-nowrap">Squad thi đua</button>
      <button data-tab="share" class="tab-btn px-4 py-2.5 border-b-2 border-transparent text-slate-400 hover:text-white whitespace-nowrap">Share Card</button>
      <button data-tab="legal" class="tab-btn px-4 py-2.5 border-b-2 border-transparent text-slate-400 hover:text-white whitespace-nowrap">Opt-in & Pháp lý</button>
    </nav>
  </header>

  <!-- Main Content -->
  <main class="max-w-6xl w-full mx-auto px-4 py-6 flex-1 space-y-6">

    <!-- 1,000,000 Fixed Pie Bar -->
    <section class="glass rounded-2xl p-4 space-y-3">
      <div class="flex flex-wrap items-center justify-between gap-2">
        <div>
          <h2 class="font-semibold text-sm">Chiếc bánh xếp hạng toàn sàn (Khóa cứng 1.000.000 điểm)</h2>
          <p class="text-xs text-slate-400">Tổng quỹ dự trữ hiện tại: <span id="totalReserve" class="text-white font-semibold">0</span> credit mô phỏng · Điểm từng mã tự pha loãng khi dòng credit dịch chuyển.</p>
        </div>
        <div class="text-xs bg-emerald-500/10 text-emerald-300 border border-emerald-500/20 px-2.5 py-1 rounded-full">
          Bonding Curve: P(S) = 10 + 0.1 × S
        </div>
      </div>
      <div id="pieBar" class="w-full h-4 rounded-full overflow-hidden flex bg-slate-800"></div>
      <div id="pieLegend" class="flex flex-wrap gap-3 text-xs text-slate-300"></div>
    </section>

    <!-- TAB: MARKET / LEADERBOARD -->
    <section id="tab-market" class="tab-panel grid grid-cols-1 lg:grid-cols-3 gap-6">
      <div class="lg:col-span-2 space-y-3">
        <div class="flex items-center justify-between">
          <h3 class="font-bold text-base">Danh sách mã định danh / Hồ sơ UEH</h3>
          <span class="text-xs text-slate-400">Chạm vào một mã để đặt niềm tin</span>
        </div>
        <div id="profileList" class="space-y-3"></div>
      </div>

      <!-- Allocation Panel -->
      <aside class="lg:col-span-1">
        <div class="glass rounded-2xl p-5 sticky top-36 space-y-4">
          <div class="flex items-center justify-between">
            <div>
              <div id="selCode" class="text-xl font-black text-white">DTT</div>
              <div id="selName" class="text-xs text-slate-400">Đoàn Thanh Tùng</div>
            </div>
            <div class="text-right">
              <div class="text-[11px] text-slate-400">Giá hiện tại</div>
              <div id="selPrice" class="text-lg font-bold text-emerald-400">10.00</div>
            </div>
          </div>

          <div class="grid grid-cols-3 gap-2 text-center bg-slate-900/70 rounded-xl p-2.5 text-xs">
            <div>
              <div class="text-slate-400">Lưu hành (S)</div>
              <div id="selSupply" class="font-bold text-white mt-0.5">0</div>
            </div>
            <div>
              <div class="text-slate-400">Bạn đang giữ</div>
              <div id="selOwned" class="font-bold text-cyan-400 mt-0.5">0</div>
            </div>
            <div>
              <div class="text-slate-400">Điểm BXH</div>
              <div id="selPoints" class="font-bold text-amber-400 mt-0.5">0</div>
            </div>
          </div>

          <!-- Action Toggle -->
          <div class="grid grid-cols-2 bg-slate-900 p-1 rounded-xl text-sm">
            <button id="modeBuy" onclick="setTradeMode('buy')" class="py-1.5 rounded-lg font-semibold bg-emerald-500 text-slate-950 transition">Phân bổ (Mua)</button>
            <button id="modeSell" onclick="setTradeMode('sell')" class="py-1.5 rounded-lg font-semibold text-slate-400 hover:text-white transition">Rút phân bổ</button>
          </div>

          <div class="space-y-2">
            <label class="text-xs text-slate-300 flex justify-between">
              <span>Số đơn vị</span>
              <span id="maxHint" class="text-slate-400">Trần 40% ví</span>
            </label>
            <input id="tradeQty" type="number" min="1" step="1" value="1"
              class="w-full bg-slate-900 border border-slate-700 rounded-xl px-3 py-2.5 text-white font-semibold outline-none focus:border-emerald-400" />
            <div class="flex gap-2">
              <button onclick="setQty(1)" class="flex-1 text-xs py-1 rounded-lg bg-slate-800 hover:bg-slate-700">1</button>
              <button onclick="setQty(2)" class="flex-1 text-xs py-1 rounded-lg bg-slate-800 hover:bg-slate-700">2</button>
              <button onclick="setQty(3)" class="flex-1 text-xs py-1 rounded-lg bg-slate-800 hover:bg-slate-700">3</button>
            </div>
          </div>

          <div class="bg-slate-900/80 border border-slate-800 rounded-xl p-3 space-y-1.5 text-xs">
            <div class="flex justify-between">
              <span class="text-slate-400" id="estLabel">Tổng credit cần trả:</span>
              <span id="estTotal" class="font-bold text-white">0.00</span>
            </div>
            <div class="flex justify-between">
              <span class="text-slate-400">Tỷ trọng mã này / tài sản ví:</span>
              <span id="estRatio" class="font-semibold text-emerald-400">0%</span>
            </div>
            <div class="flex justify-between">
              <span class="text-slate-400">Chốt 40% ví tối đa:</span>
              <span id="estCap" class="font-semibold text-slate-300">40.00 credit</span>
            </div>
          </div>

          <div id="tradeWarning" class="hidden text-xs rounded-xl p-2.5 border border-rose-500/40 bg-rose-500/10 text-rose-300"></div>

          <button id="tradeBtn" onclick="executeTrade()" class="w-full py-2.5 rounded-xl font-bold bg-emerald-500 hover:bg-emerald-400 text-slate-950 transition">
            Xác nhận đặt niềm tin
          </button>

          <p class="text-[11px] text-slate-400 leading-relaxed">
            Luật MVP: <strong>Trần 40% mỗi ví / 1 mã</strong> để ngăn tất tay &amp; <strong>Cấm chính chủ tự bảo chứng (0%)</strong>. Giao dịch 100% giữa bạn và hệ thống.
          </p>
        </div>
      </aside>
    </section>

    <!-- TAB: PORTFOLIO -->
    <section id="tab-portfolio" class="tab-panel hidden space-y-4">
      <div class="glass rounded-2xl p-5">
        <h3 class="font-bold text-base mb-1">Danh mục phân bổ hiện tại</h3>
        <p class="text-xs text-slate-400 mb-4">Hiển thị các mã bạn đang đặt niềm tin và giá trị rút ước tính theo đường cong Bonding Curve.</p>
        <div id="portfolioTable" class="overflow-x-auto"></div>
      </div>

      <div class="glass rounded-2xl p-5">
        <h3 class="font-bold text-base mb-3">Lịch sử giao dịch gần đây</h3>
        <div id="txLog" class="space-y-2 text-xs text-slate-300"></div>
      </div>
    </section>

    <!-- TAB: SQUAD -->
    <section id="tab-squad" class="tab-panel hidden space-y-4">
      <div class="glass rounded-2xl p-5">
        <div class="flex flex-wrap items-center justify-between gap-2 mb-4">
          <div>
            <h3 class="font-bold text-base">Squad thi đua (5–10 thành viên)</h3>
            <p class="text-xs text-slate-400">Chỉ hiển thị bảng điểm tổng hiệu suất theo mùa — không có chat/comment trong ứng dụng.</p>
          </div>
          <span class="text-xs px-3 py-1 rounded-full bg-cyan-500/10 text-cyan-300 border border-cyan-500/20">Mùa Test UEH #01</span>
        </div>
        <div id="squadList" class="space-y-2.5"></div>
      </div>
    </section>

    <!-- TAB: SHARE CARD -->
    <section id="tab-share" class="tab-panel hidden grid grid-cols-1 md:grid-cols-2 gap-6 items-start">
      <div class="glass rounded-2xl p-5 space-y-4">
        <h3 class="font-bold text-base">Tạo Share Card — Early Believer</h3>
        <p class="text-xs text-slate-400">Xuất ảnh khoe mắt nhìn người sớm kèm watermark bắt buộc để chia sẻ lên Threads / Facebook.</p>

        <div class="space-y-2">
          <label class="text-xs text-slate-300">Chọn hồ sơ muốn xuất thẻ:</label>
          <select id="cardProfileSelect" onchange="renderShareCard()" class="w-full bg-slate-900 border border-slate-700 rounded-xl px-3 py-2 text-sm text-white outline-none"></select>
        </div>

        <label class="flex items-start gap-2.5 text-xs text-slate-300 bg-slate-900/70 p-3 rounded-xl border border-slate-800 cursor-pointer">
          <input id="cardConsentCheck" type="checkbox" checked onchange="renderShareCard()" class="mt-0.5 accent-emerald-400" />
          <span>Xác nhận hồ sơ đã bật quyền cho phép tạo Share Card (Opt-in theo Luật BVDLCN 91/2025).</span>
        </label>

        <button onclick="downloadShareCard()" class="w-full py-2.5 rounded-xl font-bold bg-cyan-500 hover:bg-cyan-400 text-slate-950 transition">
          Tải ảnh Share Card (.png)
        </button>
      </div>

      <div class="flex flex-col items-center">
        <canvas id="shareCanvas" width="600" height="360" class="w-full max-w-[600px] rounded-2xl border border-slate-700 shadow-2xl"></canvas>
      </div>
    </section>

    <!-- TAB: LEGAL / OPT-IN -->
    <section id="tab-legal" class="tab-panel hidden grid grid-cols-1 md:grid-cols-2 gap-6">
      <div class="glass rounded-2xl p-5 space-y-4">
        <h3 class="font-bold text-base">Đăng ký / Xác thực hồ sơ (Opt-in 100%)</h3>
        <p class="text-xs text-slate-400">Tuân thủ Luật BVDLCN 91/2025: tách riêng 2 checkbox đồng thuận và hỗ trợ rút hồ sơ, xóa dữ liệu bất cứ lúc nào.</p>

        <div class="space-y-2 text-xs">
          <label class="block text-slate-300">Email trường UEH (chống clone):</label>
          <div class="flex gap-2">
            <input id="uehEmail" type="email" placeholder="ten.mssv@st.ueh.edu.vn"
              class="flex-1 bg-slate-900 border border-slate-700 rounded-xl px-3 py-2 text-white outline-none focus:border-emerald-400" />
            <button onclick="verifyEmail()" class="px-4 py-2 rounded-xl bg-emerald-500 text-slate-950 font-semibold hover:bg-emerald-400">Xác thực</button>
          </div>
          <div id="emailStatus" class="text-[11px] text-slate-400">Chưa xác thực email trong phiên demo này.</div>
        </div>

        <div class="space-y-3 pt-2 border-t border-slate-800 text-xs text-slate-300">
          <label class="flex items-start gap-2.5 cursor-pointer">
            <input id="optInProfile" type="checkbox" checked class="mt-0.5 accent-emerald-400" />
            <span><strong>Checkbox 1:</strong> Tôi đồng ý hiển thị hồ sơ mã định danh của mình trên bảng xếp hạng mô phỏng ScoutX.</span>
          </label>
          <label class="flex items-start gap-2.5 cursor-pointer">
            <input id="optInCard" type="checkbox" checked class="mt-0.5 accent-emerald-400" />
            <span><strong>Checkbox 2:</strong> Tôi đồng ý cho phép hệ thống tạo <em>Share Card</em> từ thứ hạng mô phỏng của hồ sơ này.</span>
          </label>
        </div>

        <div class="pt-3 border-t border-slate-800 flex flex-wrap gap-3">
          <button onclick="deleteMyProfile()" class="px-4 py-2 rounded-xl border border-rose-500/40 bg-rose-500/10 text-rose-300 text-xs font-semibold hover:bg-rose-500/20">
            Rút hồ sơ &amp; xóa dữ liệu
          </button>
          <span id="legalToast" class="text-xs text-emerald-400 self-center"></span>
        </div>
      </div>

      <div class="glass rounded-2xl p-5 space-y-3 text-xs text-slate-300 leading-relaxed">
        <h3 class="font-bold text-base text-white">Nguyên tắc an toàn &amp; Từ vựng MVP</h3>
        <ul class="list-disc pl-5 space-y-1.5">
          <li><strong>100% không tiền thật:</strong> Không nạp, không rút tiền mặt, không đổi điểm ra voucher/hiện vật trực tiếp.</li>
          <li><strong>100% User ↔ Hệ thống:</strong> Không có sổ lệnh P2P, không chuyển/tặng credit hay mã giữa các tài khoản.</li>
          <li><strong>Không chat / comment trong app:</strong> Mọi thảo luận diễn ra ngoài đời thực (Threads, Facebook, Zalo).</li>
          <li><strong>Từ vựng chuẩn:</strong> Nền tảng mô phỏng tín nhiệm · Mã định danh/Hồ sơ · Credit mô phỏng · Phân bổ/Rút phân bổ · Biến động giảm/Thay đổi thứ hạng.</li>
        </ul>
      </div>
    </section>

  </main>

  <footer class="border-t border-slate-800 py-4 text-center text-[11px] text-slate-500">
    ScoutX MVP v1 · Xếp hạng cộng đồng mô phỏng — không quy đổi tiền mặt
  </footer>

  <script>
    const P0 = 10;
    const K = 0.1;
    const TOTAL_PIE = 1000000;
    const MAX_WALLET_RATIO = 0.40;
    const STORAGE_KEY = 'scoutx_ueh_mvp_v1';

    const DEFAULT_STATE = {
      currentUser: 'student_ueh',
      verifiedEmail: '',
      profiles: [
        { code: 'DTT', name: 'Đoàn Thanh Tùng', tag: 'CLB Khởi nghiệp UEH', color: '#10b981', supply: 8, reserve: 82.8, change: '+4.2%' },
        { code: 'MNH', name: 'Minh Nhật Hoàng', tag: 'Top 100 Startup Wheel', color: '#06b6d4', supply: 6, reserve: 61.5, change: '+2.8%' },
        { code: 'LVA', name: 'Lê Vân Anh', tag: 'Creator Threads UEH', color: '#f59e0b', supply: 5, reserve: 51.0, change: '+1.5%' },
        { code: 'QKT', name: 'Quang Khải Trần', tag: 'Case Competition', color: '#a855f7', supply: 4, reserve: 40.6, change: '-0.9%' },
        { code: 'TNP', name: 'Thảo Nguyên Phạm', tag: 'Media Ambassador', color: '#ec4899', supply: 3, reserve: 30.3, change: '+0.4%' }
      ],
      wallets: {
        student_ueh: { gold: 100, holdings: {} },
        DTT: { gold: 100, holdings: {} },
        MNH: { gold: 100, holdings: {} }
      },
      txLog: [
        { time: 'Khởi tạo', text: 'Hệ thống cấp sẵn 100 credit mô phỏng cho mỗi tài khoản thử nghiệm.' }
      ]
    };

    const SQUADS = [
      { rank: 1, name: 'UEH Early Scouts', members: 8, roi: '+14.6%' },
      { rank: 2, name: 'B1 Innovation Crew', members: 6, roi: '+11.2%' },
      { rank: 3, name: 'K49 Signal Hunters', members: 9, roi: '+8.9%' },
      { rank: 4, name: 'Campus Alpha', members: 5, roi: '+6.1%' }
    ];

    let state = loadState();
    let selectedCode = state.profiles[0]?.code || 'DTT';
    let tradeMode = 'buy';

    function loadState() {
      try {
        const raw = localStorage.getItem(STORAGE_KEY);
        return raw ? JSON.parse(raw) : structuredClone(DEFAULT_STATE);
      } catch {
        return structuredClone(DEFAULT_STATE);
      }
    }

    function saveState() {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    }

    function spotPrice(S) {
      return P0 + K * S;
    }

    // Buy n units starting from supply S
    function buyCost(S, n) {
      return n * P0 + K * n * S + K * (n * (n - 1)) / 2;
    }

    // Sell m units starting from supply S
    function sellPayout(S, m) {
      return m * P0 + K * m * S - K * (m * (m + 1)) / 2;
    }

    function getUserWallet() {
      if (!state.wallets[state.currentUser]) {
        state.wallets[state.currentUser] = { gold: 100, holdings: {} };
      }
      return state.wallets[state.currentUser];
    }

    function getHoldingValue(profile, qty) {
      if (!qty || qty <= 0) return 0;
      return sellPayout(profile.supply, Math.min(qty, profile.supply));
    }

    function getTotalEquity() {
      const w = getUserWallet();
      let holdingsVal = 0;
      for (const p of state.profiles) {
        holdingsVal += getHoldingValue(p, w.holdings[p.code] || 0);
      }
      return w.gold + holdingsVal;
    }

    function fmt(num) {
      return Number(num || 0).toFixed(2);
    }

    function renderAll() {
      const w = getUserWallet();
      const totalEquity = getTotalEquity();
      const totalRes = state.profiles.reduce((s, p) => s + p.reserve, 0);

      document.getElementById('userSwitcher').value = state.currentUser;
      document.getElementById('walletGold').textContent = fmt(w.gold);
      document.getElementById('totalEquity').textContent = fmt(totalEquity);
      document.getElementById('totalReserve').textContent = fmt(totalRes);

      renderPieBar(totalRes);
      renderProfileList(totalRes, w);
      renderTradePanel(totalRes, w, totalEquity);
      renderPortfolio(w);
      renderSquads();
      populateCardSelect();
      renderShareCard();
    }

    function renderPieBar(totalRes) {
      const bar = document.getElementById('pieBar');
      const legend = document.getElementById('pieLegend');
      bar.innerHTML = '';
      legend.innerHTML = '';

      state.profiles.forEach(p => {
        const pct = totalRes > 0 ? (p.reserve / totalRes) * 100 : 0;
        const pts = totalRes > 0 ? Math.round((p.reserve / totalRes) * TOTAL_PIE) : 0;

        const seg = document.createElement('div');
        seg.className = 'bar-seg h-full';
        seg.style.width = `${pct}%`;
        seg.style.background = p.color;
        seg.title = `${p.code}: ${pts.toLocaleString()} điểm (${pct.toFixed(1)}%)`;
        bar.appendChild(seg);

        const item = document.createElement('div');
        item.className = 'flex items-center gap-1.5';
        item.innerHTML = `<span class="w-2.5 h-2.5 rounded-full" style="background:${p.color}"></span>
          <span class="font-semibold text-white">${p.code}</span>
          <span class="text-slate-400">${pts.toLocaleString()} điểm (${pct.toFixed(1)}%)</span>`;
        legend.appendChild(item);
      });
    }

    function renderProfileList(totalRes, w) {
      const list = document.getElementById('profileList');
      const sorted = [...state.profiles].sort((a, b) => b.reserve - a.reserve);

      list.innerHTML = sorted.map((p, idx) => {
        const pts = totalRes > 0 ? Math.round((p.reserve / totalRes) * TOTAL_PIE) : 0;
        const pct = totalRes > 0 ? ((p.reserve / totalRes) * 100).toFixed(1) : '0.0';
        const price = spotPrice(p.supply);
        const owned = w.holdings[p.code] || 0;
        const isSel = p.code === selectedCode;
        const isSelf = state.currentUser === p.code;

        return `
          <div onclick="selectProfile('${p.code}')"
            class="glass rounded-2xl p-4 cursor-pointer transition border ${isSel ? 'border-emerald-400 bg-slate-800/80' : 'border-slate-800 hover:border-slate-600'}">
            <div class="flex flex-wrap items-center justify-between gap-3">
              <div class="flex items-center gap-3">
                <div class="w-8 h-8 rounded-full flex items-center justify-center font-bold text-xs text-slate-950" style="background:${p.color}">#${idx + 1}</div>
                <div>
                  <div class="flex items-center gap-2">
                    <span class="font-bold text-white">${p.code}</span>
                    <span class="text-sm text-slate-200">${p.name}</span>
                    ${isSelf ? '<span class="text-[10px] px-2 py-0.5 rounded-full bg-rose-500/20 text-rose-300 border border-rose-500/30">Chính chủ (0%)</span>' : ''}
                  </div>
                  <div class="text-xs text-slate-400">${p.tag} · Lưu hành: <strong class="text-slate-200">${p.supply}</strong> · Đang giữ: <strong class="text-cyan-400">${owned}</strong></div>
                </div>
              </div>
              <div class="text-right">
                <div class="font-bold text-emerald-400 text-base">${fmt(price)} <span class="text-[11px] font-normal text-slate-400">credit</span></div>
                <div class="text-xs text-amber-300 font-medium">${pts.toLocaleString()} điểm (${pct}%)</div>
              </div>
            </div>
          </div>`;
      }).join('');
    }

    function renderTradePanel(totalRes, w, totalEquity) {
      const p = state.profiles.find(x => x.code === selectedCode);
      if (!p) return;

      const pts = totalRes > 0 ? Math.round((p.reserve / totalRes) * TOTAL_PIE) : 0;
      const owned = w.holdings[p.code] || 0;
      const qty = Math.max(1, Math.floor(Number(document.getElementById('tradeQty').value) || 1));

      document.getElementById('selCode').textContent = p.code;
      document.getElementById('selName').textContent = p.name;
      document.getElementById('selPrice').textContent = fmt(spotPrice(p.supply));
      document.getElementById('selSupply').textContent = p.supply;
      document.getElementById('selOwned').textContent = owned;
      document.getElementById('selPoints').textContent = pts.toLocaleString();

      const estLabel = document.getElementById('estLabel');
      const estTotal = document.getElementById('estTotal');
      const estRatio = document.getElementById('estRatio');
      const estCap = document.getElementById('estCap');
      const warn = document.getElementById('tradeWarning');
      const btn = document.getElementById('tradeBtn');

      const capAmount = totalEquity * MAX_WALLET_RATIO;
      estCap.textContent = `${fmt(capAmount)} credit`;

      let warningMsg = '';

      if (tradeMode === 'buy') {
        estLabel.textContent = 'Tổng credit cần trả:';
        const cost = buyCost(p.supply, qty);
        estTotal.textContent = fmt(cost);

        const currentVal = getHoldingValue(p, owned);
        const projectedVal = currentVal + cost;
        const ratioPct = totalEquity > 0 ? (projectedVal / totalEquity) * 100 : 0;
        estRatio.textContent = `${ratioPct.toFixed(1)}%`;

        if (state.currentUser === p.code) {
          warningMsg = 'Bị chặn bởi luật MVP: Chính chủ không được tự phân bổ vào mã của chính mình (0%).';
        } else if (cost > w.gold) {
          warningMsg = `Không đủ credit khả dụng (Cần ${fmt(cost)}, hiện có ${fmt(w.gold)}).`;
        } else if (projectedVal > capAmount + 0.001) {
          warningMsg = `Vượt trần 40% mỗi ví / 1 mã (Tối đa ${fmt(capAmount)} credit cho hồ sơ ${p.code}).`;
        }
        btn.textContent = 'Xác nhận đặt niềm tin';
        btn.className = 'w-full py-2.5 rounded-xl font-bold bg-emerald-500 hover:bg-emerald-400 text-slate-950 transition disabled:opacity-40';
      } else {
        estLabel.textContent = 'Tổng credit nhận về:';
        const payout = qty <= owned && qty <= p.supply ? sellPayout(p.supply, qty) : 0;
        estTotal.textContent = fmt(payout);
        const remainingVal = qty < owned ? getHoldingValue(p, owned - qty) : 0;
        const ratioPct = totalEquity > 0 ? (remainingVal / totalEquity) * 100 : 0;
        estRatio.textContent = `${ratioPct.toFixed(1)}%`;

        if (qty > owned) {
          warningMsg = `Bạn chỉ đang giữ ${owned} đơn vị mã ${p.code}.`;
        }
        btn.textContent = 'Xác nhận rút phân bổ';
        btn.className = 'w-full py-2.5 rounded-xl font-bold bg-amber-400 hover:bg-amber-300 text-slate-950 transition disabled:opacity-40';
      }

      if (warningMsg) {
        warn.textContent = warningMsg;
        warn.classList.remove('hidden');
        btn.disabled = true;
      } else {
        warn.classList.add('hidden');
        btn.disabled = false;
      }
    }

    function executeTrade() {
      const p = state.profiles.find(x => x.code === selectedCode);
      const w = getUserWallet();
      const qty = Math.max(1, Math.floor(Number(document.getElementById('tradeQty').value) || 1));
      const now = new Date().toLocaleTimeString('vi-VN', { hour: '2-digit', minute: '2-digit' });

      if (tradeMode === 'buy') {
        if (state.currentUser === p.code) return;
        const cost = buyCost(p.supply, qty);
        if (cost > w.gold) return;
        const totalEquity = getTotalEquity();
        const projected = getHoldingValue(p, w.holdings[p.code] || 0) + cost;
        if (projected > totalEquity * MAX_WALLET_RATIO + 0.001) return;

        w.gold -= cost;
        w.holdings[p.code] = (w.holdings[p.code] || 0) + qty;
        p.supply += qty;
        p.reserve += cost;
        state.txLog.unshift({ time: now, text: `[${state.currentUser}] Phân bổ +${qty} đơn vị mã ${p.code} với ${fmt(cost)} credit.` });
      } else {
        const owned = w.holdings[p.code] || 0;
        if (qty > owned || qty > p.supply) return;
        const payout = sellPayout(p.supply, qty);

        w.gold += payout;
        w.holdings[p.code] = owned - qty;
        if (w.holdings[p.code] === 0) delete w.holdings[p.code];
        p.supply -= qty;
        p.reserve = Math.max(0, p.reserve - payout);
        state.txLog.unshift({ time: now, text: `[${state.currentUser}] Rút phân bổ -${qty} đơn vị mã ${p.code}, nhận ${fmt(payout)} credit.` });
      }

      saveState();
      renderAll();
    }

    function renderPortfolio(w) {
      const entries = Object.entries(w.holdings).filter(([, q]) => q > 0);
      const container = document.getElementById('portfolioTable');

      if (!entries.length) {
        container.innerHTML = `<div class="text-xs text-slate-400 py-6 text-center">Bạn chưa phân bổ vào hồ sơ nào. Hãy quay lại tab <strong>Bảng xếp hạng &amp; Hồ sơ</strong> để bắt đầu.</div>`;
      } else {
        const rows = entries.map(([code, qty]) => {
          const p = state.profiles.find(x => x.code === code);
          const val = p ? getHoldingValue(p, qty) : 0;
          return `<tr class="border-b border-slate-800 text-xs">
            <td class="py-2.5 font-bold text-white">${code}</td>
            <td class="py-2.5 text-slate-300">${p ? p.name : ''}</td>
            <td class="py-2.5 text-right text-cyan-400 font-semibold">${qty}</td>
            <td class="py-2.5 text-right text-emerald-400 font-semibold">${fmt(val)} credit</td>
          </tr>`;
        }).join('');
        container.innerHTML = `
          <table class="w-full text-left">
            <thead>
              <tr class="text-[11px] text-slate-400 border-b border-slate-800">
                <th class="py-2">Mã</th>
                <th class="py-2">Hồ sơ</th>
                <th class="py-2 text-right">Số đơn vị</th>
                <th class="py-2 text-right">Giá trị rút ước tính</th>
              </tr>
            </thead>
            <tbody>${rows}</tbody>
          </table>`;
      }

      const logEl = document.getElementById('txLog');
      logEl.innerHTML = state.txLog.slice(0, 12).map(item =>
        `<div class="flex gap-3 bg-slate-900/70 rounded-lg px-3 py-2 border border-slate-800">
          <span class="text-slate-500 font-mono">${item.time}</span>
          <span>${item.text}</span>
        </div>`
      ).join('');
    }

    function renderSquads() {
      document.getElementById('squadList').innerHTML = SQUADS.map(s => `
        <div class="flex items-center justify-between bg-slate-900/70 border border-slate-800 rounded-xl px-4 py-3 text-sm">
          <div class="flex items-center gap-3">
            <span class="w-7 h-7 rounded-full bg-slate-800 text-slate-300 flex items-center justify-center text-xs font-bold">#${s.rank}</span>
            <div>
              <div class="font-semibold text-white">${s.name}</div>
              <div class="text-xs text-slate-400">${s.members} thành viên</div>
            </div>
          </div>
          <div class="font-bold text-emerald-400">${s.roi}</div>
        </div>
      `).join('');
    }

    function populateCardSelect() {
      const sel = document.getElementById('cardProfileSelect');
      const prev = sel.value || selectedCode;
      sel.innerHTML = state.profiles.map(p => `<option value="${p.code}" class="bg-slate-900">${p.code} — ${p.name}</option>`).join('');
      if (state.profiles.some(p => p.code === prev)) sel.value = prev;
    }

    function renderShareCard() {
      const canvas = document.getElementById('shareCanvas');
      const ctx = canvas.getContext('2d');
      const code = document.getElementById('cardProfileSelect').value || selectedCode;
      const p = state.profiles.find(x => x.code === code) || state.profiles[0];
      const consent = document.getElementById('cardConsentCheck').checked;
      const totalRes = state.profiles.reduce((s, x) => s + x.reserve, 0);
      const pts = totalRes > 0 ? Math.round((p.reserve / totalRes) * TOTAL_PIE) : 0;

      // Background
      const grad = ctx.createLinearGradient(0, 0, 600, 360);
      grad.addColorStop(0, '#0f172a');
      grad.addColorStop(1, '#064e3b');
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, 600, 360);

      // Decorative border
      ctx.strokeStyle = 'rgba(16, 185, 129, 0.4)';
      ctx.lineWidth = 3;
      ctx.strokeRect(18, 18, 564, 324);

      if (!consent) {
        ctx.fillStyle = '#fca5a5';
        ctx.font = 'bold 20px system-ui, sans-serif';
        ctx.fillText('Hồ sơ chưa bật quyền tạo Share Card (Opt-in)', 85, 185);
        return;
      }

      ctx.fillStyle = '#34d399';
      ctx.font = 'bold 14px system-ui, sans-serif';
      ctx.fillText('SCOUTX · EARLY BELIEVER CARD', 44, 58);

      ctx.fillStyle = '#ffffff';
      ctx.font = 'bold 46px system-ui, sans-serif';
      ctx.fillText(p.code, 44, 125);

      ctx.fillStyle = '#e2e8f0';
      ctx.font = '600 22px system-ui, sans-serif';
      ctx.fillText(p.name, 44, 160);

      ctx.fillStyle = '#94a3b8';
      ctx.font = '15px system-ui, sans-serif';
      ctx.fillText(p.tag, 44, 188);

      // Stats box
      ctx.fillStyle = 'rgba(15, 23, 42, 0.65)';
      ctx.fillRect(44, 218, 512, 72);

      ctx.fillStyle = '#94a3b8';
      ctx.font = '12px system-ui, sans-serif';
      ctx.fillText('ĐIỂM XẾP HẠNG', 64, 244);
      ctx.fillText('GIÁ MÔ PHỎNG', 250, 244);
      ctx.fillText('TỔNG LƯU HÀNH', 420, 244);

      ctx.fillStyle = '#fbbf24';
      ctx.font = 'bold 22px system-ui, sans-serif';
      ctx.fillText(pts.toLocaleString(), 64, 274);

      ctx.fillStyle = '#34d399';
      ctx.fillText(`${fmt(spotPrice(p.supply))} credit`, 250, 274);

      ctx.fillStyle = '#ffffff';
      ctx.fillText(`${p.supply} đơn vị`, 420, 274);

      // Mandatory watermark
      ctx.fillStyle = 'rgba(226, 232, 240, 0.65)';
      ctx.font = '12px system-ui, sans-serif';
      ctx.fillText('Xếp hạng cộng đồng mô phỏng — không quy đổi tiền mặt', 44, 322);
    }

    function downloadShareCard() {
      const canvas = document.getElementById('shareCanvas');
      const link = document.createElement('a');
      link.download = `scoutx-${document.getElementById('cardProfileSelect').value || 'card'}.png`;
      link.href = canvas.toDataURL('image/png');
      link.click();
    }

    function selectProfile(code) {
      selectedCode = code;
      renderAll();
    }

    function setTradeMode(mode) {
      tradeMode = mode;
      document.getElementById('modeBuy').className = mode === 'buy'
        ? 'py-1.5 rounded-lg font-semibold bg-emerald-500 text-slate-950 transition'
        : 'py-1.5 rounded-lg font-semibold text-slate-400 hover:text-white transition';
      document.getElementById('modeSell').className = mode === 'sell'
        ? 'py-1.5 rounded-lg font-semibold bg-amber-400 text-slate-950 transition'
        : 'py-1.5 rounded-lg font-semibold text-slate-400 hover:text-white transition';
      renderAll();
    }

    function setQty(n) {
      document.getElementById('tradeQty').value = n;
      renderAll();
    }

    function verifyEmail() {
      const val = document.getElementById('uehEmail').value.trim();
      const status = document.getElementById('emailStatus');
      if (val.endsWith('@st.ueh.edu.vn') || val.endsWith('@ueh.edu.vn')) {
        state.verifiedEmail = val;
        saveState();
        status.textContent = `Đã xác thực mô phỏng: ${val}`;
        status.className = 'text-[11px] text-emerald-400';
      } else {
        status.textContent = 'Vui lòng nhập email trường UEH (@st.ueh.edu.vn hoặc @ueh.edu.vn).';
        status.className = 'text-[11px] text-rose-400';
      }
    }

    function deleteMyProfile() {
      const toast = document.getElementById('legalToast');
      state.wallets[state.currentUser] = { gold: 100, holdings: {} };
      state.verifiedEmail = '';
      saveState();
      renderAll();
      toast.textContent = 'Đã rút dữ liệu cá nhân & đặt lại tài khoản demo.';
      setTimeout(() => toast.textContent = '', 3000);
    }

    function resetDemo() {
      state = structuredClone(DEFAULT_STATE);
      selectedCode = state.profiles[0].code;
      saveState();
      renderAll();
    }

    // Event listeners
    document.getElementById('userSwitcher').addEventListener('change', (e) => {
      state.currentUser = e.target.value;
      saveState();
      renderAll();
    });

    document.getElementById('tradeQty').addEventListener('input', () => renderAll());

    document.querySelectorAll('.tab-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        const target = btn.dataset.tab;
        document.querySelectorAll('.tab-btn').forEach(b => {
          b.classList.remove('border-emerald-400', 'text-emerald-400', 'font-semibold');
          b.classList.add('border-transparent', 'text-slate-400');
        });
        btn.classList.add('border-emerald-400', 'text-emerald-400', 'font-semibold');
        btn.classList.remove('border-transparent', 'text-slate-400');

        document.querySelectorAll('.tab-panel').forEach(p => p.classList.add('hidden'));
        document.getElementById(`tab-${target}`).classList.remove('hidden');
        if (target === 'share') renderShareCard();
      });
    });

    renderAll();
  </script>
</body>
</html>
