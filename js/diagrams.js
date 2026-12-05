/* ==========================================================================
   未解決の境界 — 各難問の「構造と難しさ」を視覚化するオリジナルSVG図解（全24種）
   ========================================================================== */

window.UnsolvedDiagrams = (function () {
  'use strict';

  const C = {
    ink: 'var(--ink-primary)',
    muted: 'var(--ink-muted)',
    faint: 'var(--border-strong)',
    rule: 'var(--border-rule)',
    math: 'var(--accent-math)',
    mathSoft: 'var(--accent-math-soft)',
    phys: 'var(--accent-physics)',
    physSoft: 'var(--accent-physics-soft)',
    brass: 'var(--accent-brass)',
    brassSoft: 'var(--accent-brass-soft)',
    paper: 'var(--surface-card)',
    bg: 'var(--surface-elevated)'
  };

  function wrap(svgInner, caption) {
    return (
      '<figure class="diagram-figure">' +
      '<svg class="problem-diagram" viewBox="0 0 640 280" role="img" aria-label="' +
      escapeAttr(caption) +
      '">' +
      svgInner +
      '</svg>' +
      '<figcaption class="diagram-caption">' +
      escapeHtml(caption) +
      '</figcaption>' +
      '</figure>'
    );
  }

  function escapeHtml(s) {
    return String(s)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;');
  }

  function escapeAttr(s) {
    return escapeHtml(s).replace(/"/g, '&quot;');
  }

  const builders = {
    riemann: function () {
      const zerosY = [198, 165, 140, 114, 92, 68, 46];
      const zerosLabels = ['14.13i', '21.02i', '25.01i', '30.42i', '32.93i', '37.58i', '40.92i'];
      let dots = '';
      zerosY.forEach(function (y, idx) {
        dots +=
          '<circle cx="310" cy="' +
          y +
          '" r="4.5" fill="' +
          C.math +
          '"/>' +
          '<text x="322" y="' +
          (y + 4) +
          '" font-size="10.5" font-family="var(--font-mono)" fill="' +
          C.muted +
          '">1/2 + ' +
          zerosLabels[idx] +
          '</text>';
      });
      return wrap(
        '<rect x="210" y="24" width="200" height="218" fill="' + C.mathSoft + '"/>' +
          '<line x1="80" y1="242" x2="570" y2="242" stroke="' + C.ink + '" stroke-width="1.3"/>' +
          '<line x1="210" y1="20" x2="210" y2="252" stroke="' + C.ink + '" stroke-width="1.3"/>' +
          '<line x1="410" y1="24" x2="410" y2="248" stroke="' + C.faint + '" stroke-dasharray="4 4"/>' +
          '<line x1="310" y1="20" x2="310" y2="252" stroke="' + C.math + '" stroke-width="2" stroke-dasharray="6 4"/>' +
          dots +
          '<circle cx="255" cy="110" r="6" fill="none" stroke="' + C.phys + '" stroke-width="1.8" stroke-dasharray="2 2"/>' +
          '<text x="112" y="106" font-size="11.5" fill="' + C.phys + '" font-weight="600">臨界線外の零点は？</text>' +
          '<path d="M 218 110 L 243 110" stroke="' + C.phys + '" stroke-width="1.3"/>' +
          '<polygon points="242,106.5 249,110 242,113.5" fill="' + C.phys + '"/>' +
          '<text x="206" y="264" font-size="11" font-family="var(--font-mono)" fill="' + C.muted + '">0</text>' +
          '<text x="297" y="264" font-size="11.5" font-family="var(--font-mono)" fill="' + C.math + '" font-weight="700">1/2</text>' +
          '<text x="406" y="264" font-size="11" font-family="var(--font-mono)" fill="' + C.muted + '">1</text>' +
          '<text x="530" y="262" font-size="11" fill="' + C.muted + '">Re(s)</text>' +
          '<text x="166" y="34" font-size="11" fill="' + C.muted + '">Im(s)</text>' +
          '<text x="424" y="54" font-size="12" fill="' + C.ink + '" font-weight="600">臨界帯 0 &lt; Re(s) &lt; 1</text>' +
          '<text x="424" y="74" font-size="11" fill="' + C.muted + '">10兆個以上を確認済みでも</text>' +
          '<text x="424" y="90" font-size="11" fill="' + C.muted + '">「無限の先」に1個でも</text>' +
          '<text x="424" y="106" font-size="11" fill="' + C.muted + '">外れる可能性を否定できない</text>',
        '複素平面上の臨界帯と臨界線 Re(s) = 1/2 に並ぶ非自明な零点の構造'
      );
    },

    pvsnp: function () {
      return wrap(
        '<g transform="translate(20,16)">' +
          '<rect x="10" y="12" width="248" height="224" rx="10" fill="' + C.bg + '" stroke="' + C.rule + '"/>' +
          '<text x="134" y="36" text-anchor="middle" font-size="12" font-weight="700" fill="' + C.math + '">予想される世界：P ≠ NP</text>' +
          '<ellipse cx="134" cy="142" rx="92" ry="74" fill="' + C.mathSoft + '" stroke="' + C.math + '" stroke-width="1.5"/>' +
          '<text x="134" y="92" text-anchor="middle" font-size="11.5" font-weight="700" fill="' + C.math + '">NP（検証が速い）</text>' +
          '<ellipse cx="134" cy="172" rx="54" ry="30" fill="' + C.paper + '" stroke="' + C.math + '" stroke-width="1.6"/>' +
          '<text x="134" y="176" text-anchor="middle" font-size="12" font-weight="700" fill="' + C.ink + '">P（解くのも速い）</text>' +
          '<ellipse cx="134" cy="116" rx="58" ry="18" fill="' + C.physSoft + '" stroke="' + C.phys + '" stroke-width="1.3" stroke-dasharray="3 2"/>' +
          '<text x="134" y="120" text-anchor="middle" font-size="10.5" font-weight="600" fill="' + C.phys + '">NP完全（最難関群）</text>' +
          '<g transform="translate(278,12)">' +
          '<rect x="0" y="0" width="312" height="224" rx="10" fill="' + C.bg + '" stroke="' + C.rule + '"/>' +
          '<text x="156" y="28" text-anchor="middle" font-size="12" font-weight="700" fill="' + C.phys + '">既存証明法を封じる「三大メタ障壁」</text>' +
          '<rect x="20" y="46" width="272" height="44" rx="6" fill="' + C.paper + '" stroke="' + C.brass + '" stroke-width="1.3"/>' +
          '<text x="32" y="65" font-size="11.5" font-weight="700" fill="' + C.ink + '">① 相対化の壁（1975）</text>' +
          '<text x="32" y="81" font-size="10.5" fill="' + C.muted + '">対角線論法など古典的手法は原理的に無効</text>' +
          '<rect x="20" y="102" width="272" height="44" rx="6" fill="' + C.paper + '" stroke="' + C.phys + '" stroke-width="1.3"/>' +
          '<text x="32" y="121" font-size="11.5" font-weight="700" fill="' + C.ink + '">② 自然証明の壁（1994）</text>' +
          '<text x="32" y="137" font-size="10.5" fill="' + C.muted + '">素朴な組合せ下界が成立すると暗号が崩壊する矛盾</text>' +
          '<rect x="20" y="158" width="272" height="44" rx="6" fill="' + C.paper + '" stroke="' + C.math + '" stroke-width="1.3"/>' +
          '<text x="32" y="177" font-size="11.5" font-weight="700" fill="' + C.ink + '">③ 代数化の壁（2008）</text>' +
          '<text x="32" y="193" font-size="10.5" fill="' + C.muted + '">対話証明・多項式拡張の技法も突破できない</text>' +
          '</g></g>',
        'P と NP の構造と、なぜ既存の証明手法がことごとく通用しないかを示す三大メタ障壁'
      );
    },

    'navier-stokes': function () {
      return wrap(
        '<g>' +
          '<text x="34" y="34" font-size="12" font-weight="700" fill="' + C.ink + '">3次元特有の「渦の引き伸ばし」とエネルギー超臨界の壁</text>' +
          '<rect x="34" y="54" width="150" height="170" rx="8" fill="' + C.bg + '" stroke="' + C.rule + '"/>' +
          '<text x="109" y="76" text-anchor="middle" font-size="11.5" font-weight="600" fill="' + C.math + '">滑らかな初期状態</text>' +
          '<path d="M 55 110 Q 109 86 163 110 T 163 145 Q 109 168 55 145" fill="none" stroke="' + C.math + '" stroke-width="2"/>' +
          '<path d="M 55 168 Q 109 150 163 168" fill="none" stroke="' + C.math + '" stroke-width="1.5" opacity="0.65"/>' +
          '<text x="109" y="206" text-anchor="middle" font-size="10.5" fill="' + C.muted + '">全エネルギー E₀ 有限</text>' +
          '<path d="M 192 138 L 228 138" stroke="' + C.brass + '" stroke-width="2"/>' +
          '<polygon points="228,133 238,138 228,143" fill="' + C.brass + '"/>' +
          '<rect x="244" y="54" width="166" height="170" rx="8" fill="' + C.brassSoft + '" stroke="' + C.brass + '"/>' +
          '<text x="327" y="76" text-anchor="middle" font-size="11.5" font-weight="700" fill="' + C.ink + '">非線形項 (u·∇)u</text>' +
          '<ellipse cx="327" cy="126" rx="46" ry="20" fill="none" stroke="' + C.math + '" stroke-width="1.8"/>' +
          '<ellipse cx="327" cy="144" rx="28" ry="12" fill="none" stroke="' + C.brass + '" stroke-width="1.8"/>' +
          '<ellipse cx="327" cy="160" rx="14" ry="6" fill="none" stroke="' + C.phys + '" stroke-width="2"/>' +
          '<text x="327" y="192" text-anchor="middle" font-size="10.5" fill="' + C.ink + '">渦管が細く引き伸ばされ</text>' +
          '<text x="327" y="208" text-anchor="middle" font-size="10.5" fill="' + C.ink + '">回転速度が自己増幅</text>' +
          '<path d="M 418 138 L 450 138" stroke="' + C.phys + '" stroke-width="2"/>' +
          '<polygon points="450,133 460,138 450,143" fill="' + C.phys + '"/>' +
          '<rect x="464" y="54" width="144" height="170" rx="8" fill="' + C.physSoft + '" stroke="' + C.phys + '"/>' +
          '<text x="536" y="76" text-anchor="middle" font-size="11.5" font-weight="700" fill="' + C.phys + '">有限時間で爆発？</text>' +
          '<path d="M 482 186 Q 524 182 536 96 Q 548 182 590 186" fill="none" stroke="' + C.phys + '" stroke-width="2.2"/>' +
          '<circle cx="536" cy="96" r="4" fill="' + C.phys + '"/>' +
          '<text x="536" y="114" text-anchor="middle" font-size="10" font-family="var(--font-mono)" fill="' + C.phys + '">|u| → ∞ ?</text>' +
          '<text x="536" y="206" text-anchor="middle" font-size="10.2" fill="' + C.muted + '">粘性 νΔu が勝つか未証明</text>' +
          '<text x="320" y="254" text-anchor="middle" font-size="10.8" fill="' + C.muted + '">2次元では渦の引き伸ばしが起きないため滑らかさは証明済み。3次元でのみ制御不能となる。</text>' +
          '</g>',
        '3次元流体における渦の引き伸ばしと粘性散逸の綱引き（有限時間ブローアップ問題）'
      );
    },

    'yang-mills': function () {
      return wrap(
        '<g>' +
          '<line x1="76" y1="226" x2="290" y2="226" stroke="' + C.ink + '" stroke-width="1.5"/>' +
          '<line x1="76" y1="36" x2="76" y2="226" stroke="' + C.ink + '" stroke-width="1.5"/>' +
          '<text x="48" y="44" font-size="11" fill="' + C.muted + '">エネルギー</text>' +
          '<rect x="92" y="216" width="176" height="8" fill="' + C.math + '"/>' +
          '<text x="180" y="246" text-anchor="middle" font-size="11" font-weight="600" fill="' + C.ink + '">真空状態 |0⟩ (E = 0)</text>' +
          '<rect x="92" y="138" width="176" height="76" fill="' + C.physSoft + '" stroke="' + C.phys + '" stroke-dasharray="4 3"/>' +
          '<text x="180" y="172" text-anchor="middle" font-size="12" font-weight="700" fill="' + C.phys + '">質量ギャップ Δ &gt; 0</text>' +
          '<text x="180" y="190" text-anchor="middle" font-size="10" fill="' + C.muted + '">（状態が一切存在しない禁止帯）</text>' +
          '<rect x="92" y="54" width="176" height="82" fill="' + C.mathSoft + '" stroke="' + C.math + '"/>' +
          '<line x1="96" y1="126" x2="264" y2="126" stroke="' + C.math + '" stroke-width="2"/>' +
          '<line x1="96" y1="104" x2="264" y2="104" stroke="' + C.math + '" stroke-width="1.4"/>' +
          '<line x1="96" y1="86" x2="264" y2="86" stroke="' + C.math + '" stroke-width="1.2"/>' +
          '<text x="180" y="74" text-anchor="middle" font-size="11" font-weight="600" fill="' + C.math + '">グルーボール・粒子励起状態</text>' +
          '<g transform="translate(330,24)">' +
          '<rect x="0" y="0" width="280" height="224" rx="8" fill="' + C.bg + '" stroke="' + C.rule + '"/>' +
          '<text x="140" y="24" text-anchor="middle" font-size="11.5" font-weight="700" fill="' + C.ink + '">結合定数 α_s のスケール依存性</text>' +
          '<line x1="36" y1="186" x2="256" y2="186" stroke="' + C.ink + '" stroke-width="1.2"/>' +
          '<line x1="36" y1="42" x2="36" y2="186" stroke="' + C.ink + '" stroke-width="1.2"/>' +
          '<path d="M 48 56 Q 76 156 246 174" fill="none" stroke="' + C.phys + '" stroke-width="2.4"/>' +
          '<rect x="38" y="46" width="76" height="138" fill="' + C.physSoft + '" opacity="0.65"/>' +
          '<text x="76" y="74" text-anchor="middle" font-size="10.5" font-weight="700" fill="' + C.phys + '">強結合領域</text>' +
          '<text x="76" y="90" text-anchor="middle" font-size="9.5" fill="' + C.muted + '">摂動論が崩壊</text>' +
          '<text x="196" y="150" text-anchor="middle" font-size="10.5" font-weight="600" fill="' + C.math + '">漸近的自由性</text>' +
          '<text x="196" y="165" text-anchor="middle" font-size="9.5" fill="' + C.muted + '">高エネルギーは計算可能</text>' +
          '<text x="146" y="206" text-anchor="middle" font-size="10.5" fill="' + C.muted + '">エネルギー μ →</text>' +
          '</g></g>',
        '量子ヤン–ミルズ理論の質量ギャップ Δ > 0 と、低エネルギーでの強結合（摂動論破綻）の構造'
      );
    },

    bsd: function () {
      return wrap(
        '<g>' +
          '<rect x="26" y="26" width="214" height="222" rx="8" fill="' + C.bg + '" stroke="' + C.rule + '"/>' +
          '<text x="133" y="48" text-anchor="middle" font-size="11.5" font-weight="700" fill="' + C.math + '">代数の世界：楕円曲線 E(ℚ)</text>' +
          '<path d="M 102 140 C 102 104, 146 104, 152 140 C 146 176, 102 176, 102 140 Z" fill="none" stroke="' + C.math + '" stroke-width="2"/>' +
          '<path d="M 176 74 C 158 112, 158 168, 176 206" fill="none" stroke="' + C.math + '" stroke-width="2"/>' +
          '<circle cx="112" cy="118" r="4" fill="' + C.phys + '"/>' +
          '<circle cx="144" cy="126" r="4" fill="' + C.phys + '"/>' +
          '<circle cx="164" cy="134" r="4" fill="' + C.phys + '"/>' +
          '<line x1="94" y1="112" x2="188" y2="142" stroke="' + C.brass + '" stroke-width="1.2" stroke-dasharray="3 2"/>' +
          '<text x="133" y="228" text-anchor="middle" font-size="10.5" fill="' + C.muted + '">有理点群の階数 rank = r</text>' +
          '<g transform="translate(254,84)">' +
          '<rect x="0" y="0" width="132" height="106" rx="8" fill="' + C.brassSoft + '" stroke="' + C.brass + '"/>' +
          '<text x="66" y="28" text-anchor="middle" font-size="11" font-weight="700" fill="' + C.ink + '">BSD の架け橋</text>' +
          '<text x="66" y="52" text-anchor="middle" font-size="11" font-family="var(--font-mono)" fill="' + C.math + '">r = 0, 1 : 証明済</text>' +
          '<text x="66" y="74" text-anchor="middle" font-size="11" font-family="var(--font-mono)" fill="' + C.phys + '">r ≥ 2 : 未解決</text>' +
          '<text x="66" y="94" text-anchor="middle" font-size="9.5" fill="' + C.muted + '">シャー群 Ш の有限性も謎</text>' +
          '</g>' +
          '<rect x="400" y="26" width="214" height="222" rx="8" fill="' + C.bg + '" stroke="' + C.rule + '"/>' +
          '<text x="507" y="48" text-anchor="middle" font-size="11.5" font-weight="700" fill="' + C.phys + '">解析の世界：L関数 L(E, s)</text>' +
          '<line x1="424" y1="176" x2="594" y2="176" stroke="' + C.ink + '" stroke-width="1.2"/>' +
          '<line x1="507" y1="68" x2="507" y2="196" stroke="' + C.faint + '" stroke-dasharray="3 3"/>' +
          '<path d="M 432 96 Q 470 176 507 176 Q 544 176 584 96" fill="none" stroke="' + C.phys + '" stroke-width="2.2"/>' +
          '<circle cx="507" cy="176" r="4.5" fill="' + C.phys + '"/>' +
          '<text x="507" y="212" text-anchor="middle" font-size="10.5" font-family="var(--font-mono)" fill="' + C.ink + '">s = 1 での零点の位数</text>' +
          '<text x="507" y="230" text-anchor="middle" font-size="10.5" fill="' + C.muted + '">ord_{s=1} L(E, s) = r ?</text>' +
          '</g>',
        '楕円曲線の有理点の無限性（代数）と L 関数の s = 1 での零点の深さ（解析）を結ぶBSD予想の構造'
      );
    },

    hodge: function () {
      return wrap(
        '<g>' +
          '<rect x="28" y="34" width="224" height="208" rx="10" fill="' + C.mathSoft + '" stroke="' + C.math + '"/>' +
          '<text x="140" y="60" text-anchor="middle" font-size="12" font-weight="700" fill="' + C.math + '">位相・解析の影（ホッジ類）</text>' +
          '<ellipse cx="140" cy="132" rx="68" ry="40" fill="none" stroke="' + C.math + '" stroke-width="1.6"/>' +
          '<ellipse cx="140" cy="132" rx="28" ry="13" fill="' + C.paper + '" stroke="' + C.math + '" stroke-width="1.5"/>' +
          '<path d="M 88 122 Q 140 154 192 122" fill="none" stroke="' + C.brass + '" stroke-width="1.8" stroke-dasharray="4 3"/>' +
          '<text x="140" y="198" text-anchor="middle" font-size="10.5" fill="' + C.ink + '">H²ᵖ(X, ℚ) ∩ Hᵖ,ᵖ(X)</text>' +
          '<text x="140" y="216" text-anchor="middle" font-size="10" fill="' + C.muted + '">線形代数・微分形式で検出可能</text>' +
          '<path d="M 262 128 L 368 128" stroke="' + C.phys + '" stroke-width="2" stroke-dasharray="5 4"/>' +
          '<polygon points="368,123 378,128 368,133" fill="' + C.phys + '"/>' +
          '<text x="320" y="114" text-anchor="middle" font-size="11.5" font-weight="700" fill="' + C.phys + '">必ず実現できるか？</text>' +
          '<text x="320" y="152" text-anchor="middle" font-size="10" fill="' + C.muted + '">整数版・ケーラー版は反例あり</text>' +
          '<text x="320" y="168" text-anchor="middle" font-size="10" fill="' + C.muted + '">射影代数多様体だけが最後の砦</text>' +
          '<rect x="386" y="34" width="224" height="208" rx="10" fill="' + C.bg + '" stroke="' + C.brass + '"/>' +
          '<text x="498" y="60" text-anchor="middle" font-size="12" font-weight="700" fill="' + C.ink + '">多項式の部品（代数的サイクル）</text>' +
          '<polygon points="452,162 498,92 544,162" fill="' + C.brassSoft + '" stroke="' + C.brass + '" stroke-width="1.8"/>' +
          '<polygon points="484,174 530,114 568,174" fill="' + C.physSoft + '" stroke="' + C.phys + '" stroke-width="1.5"/>' +
          '<text x="498" y="198" text-anchor="middle" font-size="10.5" fill="' + C.ink + '">Σ cᵢ [Zᵢ] （多項式方程式の零点）</text>' +
          '<text x="498" y="216" text-anchor="middle" font-size="10" fill="' + C.muted + '">高次元で直接構成する手法がない</text>' +
          '</g>',
        '抽象的な位相不変量（ホッジ類）が、必ず具体的な多項式部分図形（代数的サイクル）で組み立てられるかという構図'
      );
    },

    collatz: function () {
      const seq = [27, 82, 41, 124, 62, 31, 94, 47, 142, 71, 214, 107, 322, 161, 484, 242, 121, 364, 182, 91, 274, 137, 412, 206, 103, 310, 155, 466, 233, 700, 350, 175, 526, 263, 790, 395, 1186, 593, 1780, 890, 445, 1336, 668, 334, 167, 502, 251, 754, 377, 1132, 566, 283, 850, 425, 1276, 638, 319, 958, 479, 1438, 719, 2158, 1079, 3238, 1619, 4858, 2429, 7288, 3644, 1822, 911, 2734, 1367, 4102, 2051, 6154, 3077, 9232, 4616, 2308, 1154, 577, 1732, 866, 433, 1300, 650, 325, 976, 488, 244, 122, 61, 184, 92, 46, 23, 70, 35, 106, 53, 160, 80, 40, 20, 10, 5, 16, 8, 4, 2, 1];
      const maxLog = Math.log10(9232);
      const pts = seq
        .map(function (v, i) {
          const x = 58 + (i / (seq.length - 1)) * 544;
          const y = 228 - (Math.log10(v) / maxLog) * 168;
          return x.toFixed(1) + ',' + y.toFixed(1);
        })
        .join(' ');
      const peakX = (58 + (77 / (seq.length - 1)) * 544).toFixed(1);
      return wrap(
        '<g>' +
          '<text x="58" y="30" font-size="12" font-weight="700" fill="' + C.ink + '">初期値 n = 27 のコラッツ軌道（対数スケール・全111ステップ）</text>' +
          '<line x1="58" y1="228" x2="606" y2="228" stroke="' + C.ink + '" stroke-width="1.2"/>' +
          '<line x1="58" y1="48" x2="58" y2="228" stroke="' + C.ink + '" stroke-width="1.2"/>' +
          '<polyline points="' + pts + '" fill="none" stroke="' + C.math + '" stroke-width="2"/>' +
          '<circle cx="' + peakX + '" cy="60" r="4.5" fill="' + C.phys + '"/>' +
          '<text x="' + (Number(peakX) - 10) + '" y="52" text-anchor="end" font-size="11" font-family="var(--font-mono)" font-weight="700" fill="' + C.phys + '">最高値 9,232 (77手目)</text>' +
          '<circle cx="58" cy="168" r="4" fill="' + C.brass + '"/>' +
          '<text x="66" y="164" font-size="10.5" font-family="var(--font-mono)" fill="' + C.brass + '">開始: 27</text>' +
          '<circle cx="602" cy="228" r="4" fill="' + C.math + '"/>' +
          '<text x="598" y="216" text-anchor="end" font-size="10.5" font-family="var(--font-mono)" fill="' + C.math + '">終点: 1</text>' +
          '<text x="330" y="254" text-anchor="middle" font-size="10.5" fill="' + C.muted + '">たった「27」からでも予測不能な乱高下を見せる。無限発散や別ループを否定する不変量がない。</text>' +
          '</g>',
        'n = 27 から始まるコラッツ軌道の激しい上下動（最大9,232まで上昇してから1へ収束）'
      );
    },

    goldbach: function () {
      let bars = '';
      const vals = [1, 1, 2, 2, 2, 3, 2, 4, 3, 4, 5, 4, 6, 4, 7, 5, 6, 8, 5, 9, 6, 10, 7, 9, 12];
      vals.forEach(function (v, i) {
        const x = 66 + i * 11;
        const h = v * 11;
        bars +=
          '<rect x="' +
          x +
          '" y="' +
          (210 - h) +
          '" width="7" height="' +
          h +
          '" rx="1.5" fill="' +
          (v >= 8 ? C.math : C.brass) +
          '" opacity="0.85"/>';
      });
      return wrap(
        '<g>' +
          '<rect x="28" y="24" width="322" height="226" rx="8" fill="' + C.bg + '" stroke="' + C.rule + '"/>' +
          '<text x="189" y="46" text-anchor="middle" font-size="11.5" font-weight="700" fill="' + C.ink + '">偶数が大きいほど素数ペアの数は増える</text>' +
          '<line x1="56" y1="210" x2="342" y2="210" stroke="' + C.ink + '" stroke-width="1.2"/>' +
          bars +
          '<text x="195" y="232" text-anchor="middle" font-size="10" fill="' + C.muted + '">偶数 2n の増大 →（ゴールドバッハ彗星）</text>' +
          '<rect x="366" y="24" width="246" height="226" rx="8" fill="' + C.physSoft + '" stroke="' + C.phys + '"/>' +
          '<text x="489" y="48" text-anchor="middle" font-size="11.5" font-weight="700" fill="' + C.phys + '">篩法を阻む「パリティの壁」</text>' +
          '<rect x="386" y="68" width="206" height="48" rx="6" fill="' + C.paper + '" stroke="' + C.math + '"/>' +
          '<text x="489" y="88" text-anchor="middle" font-size="11" font-weight="700" fill="' + C.math + '">2n = p₁ + p₂（素数＋素数）</text>' +
          '<text x="489" y="106" text-anchor="middle" font-size="10" fill="' + C.muted + '">素因数の個数が「奇数（1個）」</text>' +
          '<text x="489" y="138" text-anchor="middle" font-size="11" font-weight="700" fill="' + C.phys + '">⇅ 篩法には区別できない！</text>' +
          '<rect x="386" y="152" width="206" height="48" rx="6" fill="' + C.paper + '" stroke="' + C.phys + '" stroke-dasharray="3 2"/>' +
          '<text x="489" y="172" text-anchor="middle" font-size="11" font-weight="700" fill="' + C.phys + '">2n = p₁ + p₂p₃（陳の定理）</text>' +
          '<text x="489" y="190" text-anchor="middle" font-size="10" fill="' + C.muted + '">素因数の個数が「偶数（2個）」</text>' +
          '<text x="489" y="226" text-anchor="middle" font-size="10" fill="' + C.muted + '">最後の半素数 p₂p₃ を振るい落とせない</text>' +
          '</g>',
        '素数和の組合せ増大傾向と、篩（ふるい）理論の根本的限界であるパリティの壁'
      );
    },

    'twin-prime': function () {
      const steps = [
        { x: 64, label: '2013以前', val: '∞', sub: '有界すら未証明', color: C.muted },
        { x: 184, label: '2013.4 張益唐', val: '70,000,000', sub: '歴史的初突破', color: C.math },
        { x: 312, label: '2013.11 メイナード', val: '600', sub: '多次元篩', color: C.math },
        { x: 422, label: '2014 Polymath8', val: '246', sub: '無条件最良', color: C.brass },
        { x: 512, label: 'EH仮定下', val: '6', sub: '篩法の理論限界', color: C.phys },
        { x: 588, label: '目標', val: '2', sub: '双子素数', color: C.phys }
      ];
      let nodes = '';
      steps.forEach(function (s, idx) {
        nodes +=
          '<circle cx="' +
          s.x +
          '" cy="132" r="' +
          (idx === 5 ? 11 : 7) +
          '" fill="' +
          (idx === 5 ? C.physSoft : s.color) +
          '" stroke="' +
          s.color +
          '" stroke-width="2"/>' +
          '<text x="' +
          s.x +
          '" y="106" text-anchor="middle" font-size="12" font-family="var(--font-mono)" font-weight="700" fill="' +
          s.color +
          '">' +
          s.val +
          '</text>' +
          '<text x="' +
          s.x +
          '" y="164" text-anchor="middle" font-size="10.2" font-weight="600" fill="' +
          C.ink +
          '">' +
          s.label +
          '</text>' +
          '<text x="' +
          s.x +
          '" y="180" text-anchor="middle" font-size="9.5" fill="' +
          C.muted +
          '">' +
          s.sub +
          '</text>';
      });
      return wrap(
        '<g>' +
          '<text x="320" y="34" text-anchor="middle" font-size="12" font-weight="700" fill="' + C.ink + '">無限に現れる素数ギャップ上界の圧縮史と、最後の「パリティの鉄壁」</text>' +
          '<line x1="64" y1="132" x2="544" y2="132" stroke="' + C.math + '" stroke-width="2.2"/>' +
          '<rect x="545" y="70" width="8" height="124" rx="2" fill="' + C.phys + '"/>' +
          '<text x="549" y="62" text-anchor="middle" font-size="10" font-weight="700" fill="' + C.phys + '">パリティ障壁</text>' +
          nodes +
          '<text x="320" y="232" text-anchor="middle" font-size="10.5" fill="' + C.muted + '">7000万から246への劇的な圧縮後も、篩法の原理限界（6）と目標（2）の間を破る新手法が必要。</text>' +
          '</g>',
        '素数ギャップの有界性における驚異的進展（∞ → 246）と、差 6 と 2 の間に立つパリティ障壁'
      );
    },

    abc: function () {
      return wrap(
        '<g>' +
          '<text x="320" y="32" text-anchor="middle" font-size="12" font-weight="700" fill="' + C.ink + '">足し算（a + b = c）と掛け算（素因数の種類 rad）の緊張関係</text>' +
          '<rect x="44" y="54" width="244" height="142" rx="10" fill="' + C.mathSoft + '" stroke="' + C.math + '"/>' +
          '<text x="166" y="80" text-anchor="middle" font-size="11.5" font-weight="700" fill="' + C.math + '">強い素数べきの例</text>' +
          '<text x="166" y="108" text-anchor="middle" font-size="13" font-family="var(--font-mono)" fill="' + C.ink + '">a = 2,  b = 3¹⁰ × 109</text>' +
          '<text x="166" y="132" text-anchor="middle" font-size="13" font-family="var(--font-mono)" fill="' + C.phys + '">c = a + b = 23⁵ = 6,436,343</text>' +
          '<text x="166" y="160" text-anchor="middle" font-size="11" font-family="var(--font-mono)" fill="' + C.muted + '">rad(abc) = 2×3×109×23 = 15,042</text>' +
          '<text x="166" y="180" text-anchor="middle" font-size="10.5" font-weight="700" fill="' + C.phys + '">c &gt; rad(abc) となる極めて稀な「質の高い三つ組」</text>' +
          '<rect x="330" y="54" width="268" height="142" rx="10" fill="' + C.bg + '" stroke="' + C.brass + '"/>' +
          '<text x="464" y="80" text-anchor="middle" font-size="11.5" font-weight="700" fill="' + C.ink + '">なぜ証明・検証が難航するのか</text>' +
          '<text x="348" y="108" font-size="10.8" fill="' + C.ink + '">• 多項式版は「微分」で半ページ証明できる</text>' +
          '<text x="348" y="130" font-size="10.8" fill="' + C.ink + '">• 整数 ℤ には素直な微分が存在しない</text>' +
          '<text x="348" y="152" font-size="10.8" fill="' + C.ink + '">• IUT理論（望月氏）の600頁超の独自枠組みと</text>' +
          '<text x="358" y="170" font-size="10.8" fill="' + C.phys + '">ショルツェ＝スティクスの批判が平行線</text>' +
          '<text x="320" y="232" text-anchor="middle" font-size="10.5" fill="' + C.muted + '">任意の ε &gt; 0 に対し c &gt; rad(abc)^(1+ε) となる例外は有限個のみ——証明されればフェルマーの最終定理も即導出。</text>' +
          '</g>',
        'ABC予想の代表的極端例（c = 23⁵ ≫ rad(abc)）と、整数環における微分の不在・IUT検証の壁'
      );
    },

    langlands: function () {
      return wrap(
        '<g>' +
          '<text x="320" y="30" text-anchor="middle" font-size="12" font-weight="700" fill="' + C.ink + '">数学の3大陸を結ぶ「ロゼッタストーン」ラングランズ・プログラム</text>' +
          '<rect x="34" y="64" width="166" height="106" rx="10" fill="' + C.mathSoft + '" stroke="' + C.math + '" stroke-width="1.6"/>' +
          '<text x="117" y="92" text-anchor="middle" font-size="12" font-weight="700" fill="' + C.math + '">整数論</text>' +
          '<text x="117" y="114" text-anchor="middle" font-size="10.5" fill="' + C.ink + '">ガロア表現・方程式</text>' +
          '<text x="117" y="134" text-anchor="middle" font-size="10" fill="' + C.muted + '">（有理数体 ℚ が本丸）</text>' +
          '<rect x="237" y="148" width="166" height="96" rx="10" fill="' + C.brassSoft + '" stroke="' + C.brass + '" stroke-width="1.6"/>' +
          '<text x="320" y="176" text-anchor="middle" font-size="12" font-weight="700" fill="' + C.ink + '">調和解析</text>' +
          '<text x="320" y="198" text-anchor="middle" font-size="10.5" fill="' + C.ink + '">保型形式・表現論</text>' +
          '<text x="320" y="218" text-anchor="middle" font-size="10" fill="' + C.muted + '">L関数・跡公式</text>' +
          '<rect x="440" y="64" width="166" height="106" rx="10" fill="' + C.physSoft + '" stroke="' + C.phys + '" stroke-width="1.6"/>' +
          '<text x="523" y="92" text-anchor="middle" font-size="12" font-weight="700" fill="' + C.phys + '">幾何学・物理</text>' +
          '<text x="523" y="114" text-anchor="middle" font-size="10.5" fill="' + C.ink + '">リーマン面・層・S双対</text>' +
          '<text x="523" y="134" text-anchor="middle" font-size="10" fill="' + C.phys + '">2024年 幾何学的版を証明</text>' +
          '<path d="M 164 170 L 236 196" stroke="' + C.math + '" stroke-width="2" stroke-dasharray="5 3"/>' +
          '<text x="150" y="202" font-size="10" font-weight="700" fill="' + C.math + '">高次元は未解決</text>' +
          '<path d="M 476 170 L 404 196" stroke="' + C.phys + '" stroke-width="2.2"/>' +
          '<text x="488" y="202" text-anchor="middle" font-size="10" font-weight="700" fill="' + C.phys + '">大幅進展</text>' +
          '<path d="M 200 104 L 440 104" stroke="' + C.brass + '" stroke-width="1.5" stroke-dasharray="3 3"/>' +
          '<text x="320" y="94" text-anchor="middle" font-size="10.2" fill="' + C.muted + '">幾何の成功を数論 ℚ へ戻す橋が未完成</text>' +
          '</g>',
        '整数論・調和解析・幾何学の3領域を貫くラングランズ対応の全体図と未完成の橋'
      );
    },

    continuum: function () {
      return wrap(
        '<g>' +
          '<text x="320" y="30" text-anchor="middle" font-size="12" font-weight="700" fill="' + C.ink + '">ZFC公理系から分岐する2つの「無限の宇宙」</text>' +
          '<rect x="34" y="106" width="150" height="72" rx="8" fill="' + C.bg + '" stroke="' + C.ink + '" stroke-width="1.4"/>' +
          '<text x="109" y="134" text-anchor="middle" font-size="12" font-weight="700" fill="' + C.ink + '">標準公理系 ZFC</text>' +
          '<text x="109" y="154" text-anchor="middle" font-size="10.2" fill="' + C.muted + '">CH を証明も反証も不能</text>' +
          '<path d="M 184 128 C 234 128, 240 82, 294 82" fill="none" stroke="' + C.math + '" stroke-width="2"/>' +
          '<path d="M 184 156 C 234 156, 240 202, 294 202" fill="none" stroke="' + C.phys + '" stroke-width="2"/>' +
          '<rect x="294" y="48" width="312" height="74" rx="8" fill="' + C.mathSoft + '" stroke="' + C.math + '"/>' +
          '<text x="312" y="72" font-size="11.5" font-weight="700" fill="' + C.math + '">宇宙 A：CH は真（2^{ℵ₀} = ℵ₁）</text>' +
          '<text x="312" y="92" font-size="10.5" fill="' + C.ink + '">ゲーデルの L（1940）→ ウッディンの Ultimate-L 候補</text>' +
          '<text x="312" y="109" font-size="9.8" fill="' + C.muted + '">自然数と実数のあいだに「中間の無限」は存在しない</text>' +
          '<rect x="294" y="164" width="312" height="74" rx="8" fill="' + C.physSoft + '" stroke="' + C.phys + '"/>' +
          '<text x="312" y="188" font-size="11.5" font-weight="700" fill="' + C.phys + '">宇宙 B：CH は偽（2^{ℵ₀} = ℵ₂ など）</text>' +
          '<text x="312" y="208" font-size="10.5" fill="' + C.ink + '">コーエンの強制法（1963）→ 強制法公理 MM⁺⁺ 候補</text>' +
          '<text x="312" y="225" font-size="9.8" fill="' + C.muted + '">実数の集合はより豊かで、中間の無限が存在する</text>' +
          '</g>',
        'ZFC 公理系からの独立性と、真の無限の姿を巡って対立する2大公理プログラム'
      );
    },

    'quantum-gravity': function () {
      return wrap(
        '<g>' +
          '<rect x="16" y="34" width="188" height="148" rx="10" fill="' + C.mathSoft + '" stroke="' + C.math + '"/>' +
          '<text x="110" y="58" text-anchor="middle" font-size="11.5" font-weight="700" fill="' + C.math + '">量子力学 / 場の量子論</text>' +
          '<text x="30" y="84" font-size="10.2" fill="' + C.ink + '">• 離散的・確率的</text>' +
          '<text x="30" y="104" font-size="10.2" fill="' + C.ink + '">• 固定された絶対時間 t</text>' +
          '<text x="30" y="124" font-size="10.2" fill="' + C.ink + '">• 固定された背景時空</text>' +
          '<text x="30" y="148" font-size="9.8" fill="' + C.muted + '">ミクロ世界で12桁一致</text>' +
          '<rect x="436" y="34" width="188" height="148" rx="10" fill="' + C.physSoft + '" stroke="' + C.phys + '"/>' +
          '<text x="530" y="58" text-anchor="middle" font-size="11.5" font-weight="700" fill="' + C.phys + '">一般相対性理論</text>' +
          '<text x="450" y="84" font-size="10.2" fill="' + C.ink + '">• 滑らか・決定論的</text>' +
          '<text x="450" y="104" font-size="10.2" fill="' + C.ink + '">• 時間も空間も動的湾曲</text>' +
          '<text x="450" y="124" font-size="10.2" fill="' + C.ink + '">• 背景独立（舞台が場）</text>' +
          '<text x="450" y="148" font-size="9.8" fill="' + C.muted + '">宇宙・重力波で完全一致</text>' +
          '<line x1="204" y1="108" x2="226" y2="108" stroke="' + C.math + '" stroke-width="2"/>' +
          '<line x1="414" y1="108" x2="436" y2="108" stroke="' + C.phys + '" stroke-width="2"/>' +
          '<rect x="226" y="56" width="188" height="104" rx="12" fill="' + C.brassSoft + '" stroke="' + C.brass + '" stroke-width="1.8"/>' +
          '<text x="320" y="84" text-anchor="middle" font-size="11.5" font-weight="700" fill="' + C.ink + '">正面衝突領域</text>' +
          '<text x="320" y="108" text-anchor="middle" font-size="10.5" font-family="var(--font-mono)" font-weight="600" fill="' + C.phys + '">10⁻³⁵ m / 10¹⁹ GeV</text>' +
          '<text x="320" y="130" text-anchor="middle" font-size="10" fill="' + C.ink + '">繰り込み不能・時間消失</text>' +
          '<text x="320" y="147" text-anchor="middle" font-size="9.5" fill="' + C.muted + '">（プランクスケール）</text>' +
          '<rect x="44" y="204" width="552" height="46" rx="8" fill="' + C.bg + '" stroke="' + C.rule + '"/>' +
          '<text x="320" y="224" text-anchor="middle" font-size="10.6" font-weight="600" fill="' + C.ink + '">有力候補：超弦理論（10次元弦・ホログラフィー） vs. ループ量子重力（離散スピンネットワーク）</text>' +
          '<text x="320" y="241" text-anchor="middle" font-size="9.8" fill="' + C.muted + '">LHC 加速器エネルギーの 10¹⁵ 倍先にあるため直接実験で決着をつけられない</text>' +
          '</g>',
        '一般相対性理論と量子力学の前提の衝突と、プランクスケールにおける検証の絶壁'
      );
    },

    'dark-matter': function () {
      return wrap(
        '<g>' +
          '<text x="320" y="28" text-anchor="middle" font-size="12" font-weight="700" fill="' + C.ink + '">渦巻銀河の回転曲線：目に見える星だけでは外側の星が飛び散ってしまう</text>' +
          '<line x1="78" y1="224" x2="582" y2="224" stroke="' + C.ink + '" stroke-width="1.4"/>' +
          '<line x1="78" y1="48" x2="78" y2="224" stroke="' + C.ink + '" stroke-width="1.4"/>' +
          '<path d="M 78 224 Q 112 96 176 92 T 566 96" fill="none" stroke="' + C.phys + '" stroke-width="2.6"/>' +
          '<path d="M 78 224 Q 116 116 168 122 Q 250 156 566 196" fill="none" stroke="' + C.math + '" stroke-width="2.2" stroke-dasharray="6 4"/>' +
          '<path d="M 176 92 T 566 96 L 566 196 Q 250 156 168 122 Z" fill="' + C.physSoft + '" opacity="0.65"/>' +
          '<text x="410" y="82" font-size="11.5" font-weight="700" fill="' + C.phys + '">実際の観測速度（平坦なまま落ちない）</text>' +
          '<text x="372" y="146" font-size="11.5" font-weight="700" fill="' + C.ink + '">未知の暗黒物質ハローの重力</text>' +
          '<text x="356" y="206" font-size="11" font-weight="600" fill="' + C.math + '">見える星・ガスだけの理論予測（ケプラー減衰）</text>' +
          '<text x="330" y="248" text-anchor="middle" font-size="10.5" fill="' + C.muted + '">銀河中心からの距離 r →（光・電磁気とは反応せず直接検出器は未だゼロ）</text>' +
          '<text x="34" y="138" font-size="10.5" fill="' + C.muted + '" transform="rotate(-90 34 138)" text-anchor="middle">回転速度 v(r)</text>' +
          '</g>',
        '銀河外縁部の平坦な回転速度曲線と、目に見える物質のみの重力予測との決定的乖離'
      );
    },

    'dark-energy': function () {
      return wrap(
        '<g>' +
          '<text x="320" y="30" text-anchor="middle" font-size="12" font-weight="700" fill="' + C.ink + '">宇宙のエネルギー組成と「120桁の真空エネルギー問題」</text>' +
          '<rect x="44" y="54" width="374" height="44" rx="4" fill="' + C.phys + '"/>' +
          '<text x="231" y="81" text-anchor="middle" font-size="12" font-weight="700" fill="#ffffff">ダークエネルギー 68.3%（正体不明）</text>' +
          '<rect x="422" y="54" width="146" height="44" rx="4" fill="' + C.math + '"/>' +
          '<text x="495" y="81" text-anchor="middle" font-size="11" font-weight="700" fill="#ffffff">暗黒物質 26.8%</text>' +
          '<rect x="572" y="54" width="28" height="44" rx="4" fill="' + C.brass + '"/>' +
          '<text x="586" y="114" text-anchor="end" font-size="10" font-weight="700" fill="' + C.brass + '">通常物質 4.9%</text>' +
          '<rect x="44" y="132" width="556" height="118" rx="8" fill="' + C.bg + '" stroke="' + C.rule + '"/>' +
          '<text x="64" y="158" font-size="11.5" font-weight="700" fill="' + C.ink + '">物理学史上最悪の理論予測ギャップ（対数比較）</text>' +
          '<text x="64" y="186" font-size="10.5" font-family="var(--font-mono)" fill="' + C.math + '">観測値 ρ_obs</text>' +
          '<rect x="176" y="174" width="10" height="14" rx="2" fill="' + C.math + '"/>' +
          '<text x="194" y="186" font-size="10.5" font-family="var(--font-mono)" fill="' + C.muted + '">~ 10⁻⁴⁷ GeV⁴（極めて微弱な斥力）</text>' +
          '<text x="64" y="218" font-size="10.5" font-family="var(--font-mono)" fill="' + C.phys + '">QFT予測 ρ_QFT</text>' +
          '<rect x="176" y="206" width="398" height="14" rx="2" fill="' + C.phys + '"/>' +
          '<text x="375" y="238" text-anchor="middle" font-size="10.8" font-weight="700" fill="' + C.phys + '">差は実に 10¹²⁰ 倍 —— 120桁目まで奇跡的に打ち消し合う理由が不明</text>' +
          '</g>',
        '宇宙の約95%を占める暗黒成分と、場の量子論が予言する真空エネルギーの120桁の矛盾'
      );
    },

    measurement: function () {
      return wrap(
        '<g>' +
          '<rect x="26" y="58" width="160" height="144" rx="8" fill="' + C.mathSoft + '" stroke="' + C.math + '"/>' +
          '<text x="106" y="84" text-anchor="middle" font-size="11.5" font-weight="700" fill="' + C.math + '">ユニタリ時間発展</text>' +
          '<path d="M 46 130 Q 76 92 106 130 T 166 130" fill="none" stroke="' + C.math + '" stroke-width="2"/>' +
          '<path d="M 46 130 Q 76 168 106 130 T 166 130" fill="none" stroke="' + C.brass + '" stroke-width="1.6" stroke-dasharray="4 3"/>' +
          '<text x="106" y="182" text-anchor="middle" font-size="10.5" font-family="var(--font-mono)" fill="' + C.ink + '">α|↑⟩ + β|↓⟩</text>' +
          '<rect x="220" y="76" width="128" height="108" rx="8" fill="' + C.brassSoft + '" stroke="' + C.brass + '" stroke-width="1.8"/>' +
          '<text x="284" y="106" text-anchor="middle" font-size="12" font-weight="700" fill="' + C.ink + '">「測定」</text>' +
          '<text x="284" y="128" text-anchor="middle" font-size="10" fill="' + C.phys + '">どこからが測定器？</text>' +
          '<text x="284" y="146" text-anchor="middle" font-size="10" fill="' + C.muted + '">境界線が理論内に</text>' +
          '<text x="284" y="162" text-anchor="middle" font-size="10" fill="' + C.muted + '">定義されていない</text>' +
          '<path d="M 186 130 L 218 130" stroke="' + C.ink + '" stroke-width="1.8"/>' +
          '<path d="M 348 112 L 404 78" stroke="' + C.phys + '" stroke-width="1.8"/>' +
          '<path d="M 348 148 L 404 184" stroke="' + C.math + '" stroke-width="1.8"/>' +
          '<rect x="408" y="34" width="206" height="84" rx="8" fill="' + C.physSoft + '" stroke="' + C.phys + '"/>' +
          '<text x="511" y="58" text-anchor="middle" font-size="11.2" font-weight="700" fill="' + C.phys + '">波束の収縮（コペンハーゲン等）</text>' +
          '<text x="511" y="80" text-anchor="middle" font-size="10.2" fill="' + C.ink + '">1つだけ実在化：|↑⟩</text>' +
          '<text x="511" y="98" text-anchor="middle" font-size="9.5" fill="' + C.muted + '">方程式を破る不連続ジャンプ</text>' +
          '<rect x="408" y="144" width="206" height="84" rx="8" fill="' + C.bg + '" stroke="' + C.math + '"/>' +
          '<text x="511" y="168" text-anchor="middle" font-size="11.2" font-weight="700" fill="' + C.math + '">多世界解釈（エヴェレット）</text>' +
          '<text x="511" y="190" text-anchor="middle" font-size="10.2" fill="' + C.ink + '">観測者ごと分岐：|↑⟩ ⊕ |↓⟩</text>' +
          '<text x="511" y="208" text-anchor="middle" font-size="9.5" fill="' + C.muted + '">収縮不要だが確率の起源が難題</text>' +
          '<text x="320" y="258" text-anchor="middle" font-size="10.2" fill="' + C.muted + '">どの主要解釈も現在の実験予測が同一であるため、実験で選別できないのが最大の壁。</text>' +
          '</g>',
        'シュレーディンガー方程式の連続進化と、測定時の単一結果選択の間に横たわる測定問題の構図'
      );
    },

    'black-hole': function () {
      return wrap(
        '<g>' +
          '<text x="320" y="28" text-anchor="middle" font-size="12" font-weight="700" fill="' + C.ink + '">ブラックホール蒸発に伴う輻射エントロピー曲線（ペイジ曲線）</text>' +
          '<line x1="76" y1="224" x2="584" y2="224" stroke="' + C.ink + '" stroke-width="1.4"/>' +
          '<line x1="76" y1="52" x2="76" y2="224" stroke="' + C.ink + '" stroke-width="1.4"/>' +
          '<path d="M 76 224 L 548 64" fill="none" stroke="' + C.phys + '" stroke-width="2" stroke-dasharray="6 4"/>' +
          '<path d="M 76 224 L 312 114 L 548 224" fill="none" stroke="' + C.math + '" stroke-width="2.8"/>' +
          '<line x1="312" y1="74" x2="312" y2="224" stroke="' + C.brass + '" stroke-dasharray="3 3"/>' +
          '<circle cx="312" cy="114" r="5" fill="' + C.brass + '"/>' +
          '<text x="448" y="76" font-size="11" font-weight="700" fill="' + C.phys + '">ホーキング元の計算（情報消滅）</text>' +
          '<text x="312" y="64" text-anchor="middle" font-size="11" font-weight="700" fill="' + C.brass + '">ペイジ時間（島公式が発効）</text>' +
          '<text x="442" y="160" font-size="11" font-weight="700" fill="' + C.math + '">ペイジ曲線（情報保存・ユニタリ）</text>' +
          '<text x="548" y="244" text-anchor="middle" font-size="10.2" fill="' + C.muted + '">完全蒸発</text>' +
          '<text x="312" y="252" text-anchor="middle" font-size="10.5" fill="' + C.muted + '">蒸発の進行時間 t →（数値的帳尻は合ったが、情報が脱出する具体機構は未解明）</text>' +
          '<text x="34" y="138" font-size="10.5" fill="' + C.muted + '" transform="rotate(-90 34 138)" text-anchor="middle">輻射エントロピー S</text>' +
          '</g>',
        'ホーキングの情報喪失曲線と、ユニタリ性を守るペイジ曲線（2019年の島公式による再現）'
      );
    },

    baryon: function () {
      return wrap(
        '<g>' +
          '<text x="320" y="30" text-anchor="middle" font-size="12" font-weight="700" fill="' + C.ink + '">初期宇宙の対消滅：10億分の1の非対称性が宇宙のすべてを残した</text>' +
          '<rect x="34" y="58" width="212" height="122" rx="8" fill="' + C.bg + '" stroke="' + C.rule + '"/>' +
          '<text x="140" y="82" text-anchor="middle" font-size="11.5" font-weight="700" fill="' + C.ink + '">ビッグバン直後</text>' +
          '<circle cx="96" cy="116" r="14" fill="' + C.math + '"/>' +
          '<text x="96" y="120" text-anchor="middle" font-size="11" font-weight="700" fill="#fff">物質</text>' +
          '<text x="96" y="150" text-anchor="middle" font-size="10.5" font-family="var(--font-mono)" fill="' + C.math + '">1,000,000,001</text>' +
          '<circle cx="184" cy="116" r="14" fill="' + C.phys + '"/>' +
          '<text x="184" y="120" text-anchor="middle" font-size="10" font-weight="700" fill="#fff">反物質</text>' +
          '<text x="184" y="150" text-anchor="middle" font-size="10.5" font-family="var(--font-mono)" fill="' + C.phys + '">1,000,000,000</text>' +
          '<path d="M 254 118 L 292 118" stroke="' + C.brass + '" stroke-width="2.2"/>' +
          '<polygon points="292,113 302,118 292,123" fill="' + C.brass + '"/>' +
          '<text x="276" y="106" text-anchor="middle" font-size="10" font-weight="700" fill="' + C.brass + '">対消滅</text>' +
          '<rect x="310" y="58" width="296" height="122" rx="8" fill="' + C.mathSoft + '" stroke="' + C.math + '"/>' +
          '<text x="458" y="82" text-anchor="middle" font-size="11.5" font-weight="700" fill="' + C.ink + '">現在の宇宙に残ったもの</text>' +
          '<text x="458" y="110" text-anchor="middle" font-size="11" font-family="var(--font-mono)" fill="' + C.brass + '">光子（CMB）× 2,000,000,000</text>' +
          '<text x="458" y="136" text-anchor="middle" font-size="12" font-weight="700" fill="' + C.math + '">＋ 生き残った物質 × 1（星・銀河・生命）</text>' +
          '<text x="458" y="162" text-anchor="middle" font-size="10" fill="' + C.phys + '">標準模型の CP 破れでは 10⁻¹⁰ 倍しか作れない</text>' +
          '<rect x="34" y="198" width="572" height="52" rx="8" fill="' + C.physSoft + '" stroke="' + C.phys + '"/>' +
          '<text x="320" y="219" text-anchor="middle" font-size="11" font-weight="700" fill="' + C.ink + '">サハロフの3条件を満たす「未知のCP破れ」と「強い相転移」の正体が未発見</text>' +
          '<text x="320" y="238" text-anchor="middle" font-size="10" fill="' + C.muted + '">最有力候補「レプトジェネシス」の舞台は 10⁹–10¹⁴ GeV で直接生成が不可能</text>' +
          '</g>',
        '物質と反物質の10億分の1の非対称性と、標準模型の予測との10桁以上の不足'
      );
    },

    hierarchy: function () {
      return wrap(
        '<g>' +
          '<text x="320" y="28" text-anchor="middle" font-size="12" font-weight="700" fill="' + C.ink + '">電弱スケールとプランクスケールの17桁の崖（量子補正の圧力）</text>' +
          '<line x1="68" y1="168" x2="578" y2="168" stroke="' + C.ink + '" stroke-width="2"/>' +
          '<circle cx="130" cy="168" r="8" fill="' + C.math + '"/>' +
          '<text x="130" y="144" text-anchor="middle" font-size="11.5" font-weight="700" fill="' + C.math + '">ヒッグス質量</text>' +
          '<text x="130" y="194" text-anchor="middle" font-size="11" font-family="var(--font-mono)" fill="' + C.math + '">125 GeV (~10²)</text>' +
          '<circle cx="236" cy="168" r="6" fill="' + C.brass + '"/>' +
          '<text x="236" y="194" text-anchor="middle" font-size="10.5" font-family="var(--font-mono)" fill="' + C.brass + '">LHC ~10⁴ GeV</text>' +
          '<text x="236" y="210" text-anchor="middle" font-size="9.5" fill="' + C.muted + '">（新粒子未発見）</text>' +
          '<circle cx="540" cy="168" r="8" fill="' + C.phys + '"/>' +
          '<text x="540" y="144" text-anchor="middle" font-size="11.5" font-weight="700" fill="' + C.phys + '">プランク質量</text>' +
          '<text x="540" y="194" text-anchor="middle" font-size="11" font-family="var(--font-mono)" fill="' + C.phys + '">10¹⁹ GeV</text>' +
          '<path d="M 148 112 C 260 66, 420 66, 526 112" fill="none" stroke="' + C.phys + '" stroke-width="2.2" stroke-dasharray="5 3"/>' +
          '<polygon points="524,106 534,114 521,117" fill="' + C.phys + '"/>' +
          '<text x="336" y="74" text-anchor="middle" font-size="11.2" font-weight="700" fill="' + C.phys + '">量子補正 Δm_H² ∝ Λ_UV² が右端へ猛烈に引っ張る</text>' +
          '<text x="336" y="96" text-anchor="middle" font-size="10.2" fill="' + C.muted + '">17桁もの差を保ったまま左端に留まれる「対称性の盾」が見つからない</text>' +
          '<text x="320" y="246" text-anchor="middle" font-size="10.5" fill="' + C.muted + '">対数エネルギースケール（GeV）→ 右へ行くほど超高エネルギー・極小距離</text>' +
          '</g>',
        'ヒッグス質量（125 GeV）とプランクスケール（10¹⁹ GeV）の17桁の隔たりと量子補正の圧力'
      );
    },

    'strong-cp': function () {
      return wrap(
        '<g>' +
          '<rect x="30" y="28" width="268" height="220" rx="8" fill="' + C.bg + '" stroke="' + C.rule + '"/>' +
          '<text x="164" y="52" text-anchor="middle" font-size="11.5" font-weight="700" fill="' + C.phys + '">強いCP問題の異常な微調整</text>' +
          '<circle cx="164" cy="138" r="58" fill="' + C.paper + '" stroke="' + C.ink + '" stroke-width="1.5"/>' +
          '<line x1="164" y1="138" x2="164" y2="82" stroke="' + C.phys + '" stroke-width="2.6"/>' +
          '<circle cx="164" cy="138" r="4" fill="' + C.ink + '"/>' +
          '<text x="164" y="74" text-anchor="middle" font-size="10.5" font-family="var(--font-mono)" font-weight="700" fill="' + C.phys + '">|θ̄| &lt; 10⁻¹⁰</text>' +
          '<text x="234" y="142" font-size="10" font-family="var(--font-mono)" fill="' + C.muted + '">π/2</text>' +
          '<text x="164" y="216" text-anchor="middle" font-size="10" fill="' + C.muted + '">0〜2π のどこでもよいはずが真北に固定</text>' +
          '<rect x="318" y="28" width="292" height="220" rx="8" fill="' + C.mathSoft + '" stroke="' + C.math + '"/>' +
          '<text x="464" y="52" text-anchor="middle" font-size="11.5" font-weight="700" fill="' + C.math + '">最有力解：ペッチェイ＝クイン機構</text>' +
          '<path d="M 346 98 Q 464 216 582 98" fill="none" stroke="' + C.math + '" stroke-width="2.4"/>' +
          '<circle cx="464" cy="152" r="7" fill="' + C.brass + '"/>' +
          '<path d="M 382 122 Q 422 152 454 152" fill="none" stroke="' + C.brass + '" stroke-width="1.5" stroke-dasharray="3 2"/>' +
          '<text x="464" y="182" text-anchor="middle" font-size="11" font-weight="700" fill="' + C.ink + '">自動的に θ̄ = 0 の谷底へ転落</text>' +
          '<text x="464" y="202" text-anchor="middle" font-size="10.5" fill="' + C.math + '">谷底の振動＝未知粒子「アクシオン」</text>' +
          '<text x="464" y="222" text-anchor="middle" font-size="9.8" fill="' + C.muted + '">超微弱結合＆質量未知で広帯域スキャンが難航</text>' +
          '</g>',
        '角度パラメータ θ̄ の極端なゼロ張り付き問題と、アクシオンによる動的緩和メカニズム'
      );
    },

    hubble: function () {
      return wrap(
        '<g>' +
          '<text x="320" y="30" text-anchor="middle" font-size="12" font-weight="700" fill="' + C.ink + '">ハッブル定数 H₀ の精密測定比較（初期宇宙 vs 近傍宇宙：5σ超の乖離）</text>' +
          '<line x1="76" y1="212" x2="584" y2="212" stroke="' + C.ink + '" stroke-width="1.4"/>' +
          '<text x="116" y="234" text-anchor="middle" font-size="10.5" font-family="var(--font-mono)" fill="' + C.muted + '">65</text>' +
          '<text x="218" y="234" text-anchor="middle" font-size="10.5" font-family="var(--font-mono)" fill="' + C.muted + '">67.5</text>' +
          '<text x="320" y="234" text-anchor="middle" font-size="10.5" font-family="var(--font-mono)" fill="' + C.muted + '">70</text>' +
          '<text x="422" y="234" text-anchor="middle" font-size="10.5" font-family="var(--font-mono)" fill="' + C.muted + '">72.5</text>' +
          '<text x="524" y="234" text-anchor="middle" font-size="10.5" font-family="var(--font-mono)" fill="' + C.muted + '">75 km/s/Mpc</text>' +
          '<rect x="194" y="54" width="42" height="156" fill="' + C.mathSoft + '"/>' +
          '<rect x="400" y="54" width="82" height="156" fill="' + C.physSoft + '"/>' +
          '<line x1="194" y1="98" x2="236" y2="98" stroke="' + C.math + '" stroke-width="3"/>' +
          '<circle cx="215" cy="98" r="6" fill="' + C.math + '"/>' +
          '<text x="215" y="78" text-anchor="middle" font-size="11" font-weight="700" fill="' + C.math + '">プランク CMB: 67.4 ± 0.5</text>' +
          '<text x="215" y="122" text-anchor="middle" font-size="10" fill="' + C.muted + '">初期宇宙 + ΛCDMモデル</text>' +
          '<line x1="402" y1="158" x2="484" y2="158" stroke="' + C.phys + '" stroke-width="3"/>' +
          '<circle cx="443" cy="158" r="6" fill="' + C.phys + '"/>' +
          '<text x="443" y="140" text-anchor="middle" font-size="11" font-weight="700" fill="' + C.phys + '">SH0ES (JWST/HST): 73.0 ± 1.0</text>' +
          '<text x="443" y="182" text-anchor="middle" font-size="10" fill="' + C.muted + '">近傍セファイド＋超新星</text>' +
          '<path d="M 244 128 L 392 128" stroke="' + C.brass + '" stroke-width="2" stroke-dasharray="4 3"/>' +
          '<text x="318" y="118" text-anchor="middle" font-size="11.5" font-weight="700" fill="' + C.brass + '">約 5σ 超の溝</text>' +
          '</g>',
        '初期宇宙のCMB予測と近傍の距離はしご実測の間に横たわる 5σ 超のハッブル・テンション'
      );
    },

    superconductor: function () {
      return wrap(
        '<g>' +
          '<text x="320" y="28" text-anchor="middle" font-size="12" font-weight="700" fill="' + C.ink + '">銅酸化物高温超伝導体の複雑な相図（強相関と競合秩序のせめぎ合い）</text>' +
          '<line x1="78" y1="220" x2="578" y2="220" stroke="' + C.ink + '" stroke-width="1.4"/>' +
          '<line x1="78" y1="52" x2="78" y2="220" stroke="' + C.ink + '" stroke-width="1.4"/>' +
          '<path d="M 78 96 Q 154 116 184 220 L 78 220 Z" fill="' + C.brassSoft + '" stroke="' + C.brass + '" stroke-width="1.6"/>' +
          '<text x="122" y="168" text-anchor="middle" font-size="10.5" font-weight="700" fill="' + C.ink + '">反強磁性</text>' +
          '<text x="122" y="184" text-anchor="middle" font-size="9.5" fill="' + C.muted + '">モット絶縁体</text>' +
          '<path d="M 206 220 Q 326 98 446 220 Z" fill="' + C.mathSoft + '" stroke="' + C.math + '" stroke-width="2.2"/>' +
          '<text x="326" y="182" text-anchor="middle" font-size="11.5" font-weight="700" fill="' + C.math + '">高温超伝導ドーム</text>' +
          '<text x="326" y="200" text-anchor="middle" font-size="10" fill="' + C.muted + '">（d波クーパー対）</text>' +
          '<path d="M 160 72 Q 260 98 340 160" fill="none" stroke="' + C.phys + '" stroke-width="1.8" stroke-dasharray="5 4"/>' +
          '<text x="234" y="102" text-anchor="middle" font-size="10.5" font-weight="700" fill="' + C.phys + '">擬ギャップ相</text>' +
          '<text x="364" y="96" text-anchor="middle" font-size="10.5" font-weight="700" fill="' + C.ink + '">奇妙な金属相</text>' +
          '<text x="364" y="112" text-anchor="middle" font-size="9.5" fill="' + C.muted + '">（通常金属論が破綻）</text>' +
          '<text x="510" y="156" text-anchor="middle" font-size="10.5" fill="' + C.muted + '">通常のフェルミ液体</text>' +
          '<text x="328" y="246" text-anchor="middle" font-size="10.5" fill="' + C.muted + '">ホール濃度（キャリアドープ量 p）→　／　計算には「負符号問題」の壁</text>' +
          '<text x="36" y="138" font-size="10.5" fill="' + C.muted + '" transform="rotate(-90 36 138)" text-anchor="middle">温度 T</text>' +
          '</g>',
        '銅酸化物高温超伝導体の温度–ドープ濃度相図と、超伝導を取り巻く未知の異常金属相'
      );
    },

    'arrow-of-time': function () {
      return wrap(
        '<g>' +
          '<rect x="44" y="26" width="552" height="50" rx="8" fill="' + C.bg + '" stroke="' + C.rule + '"/>' +
          '<text x="320" y="48" text-anchor="middle" font-size="11.5" font-weight="700" fill="' + C.math + '">ミクロな基本物理法則：時間反転対称（過去 ←── t ──→ 未来 は完全に等価）</text>' +
          '<text x="320" y="66" text-anchor="middle" font-size="10" fill="' + C.muted + '">ニュートン・マクスウェル・相対論・シュレーディンガー方程式には「過去→未来」の区別がない</text>' +
          '<path d="M 76 206 C 180 202, 340 166, 566 108" fill="none" stroke="' + C.phys + '" stroke-width="2.8"/>' +
          '<polygon points="562,102 576,105 566,115" fill="' + C.phys + '"/>' +
          '<circle cx="76" cy="206" r="7" fill="' + C.math + '"/>' +
          '<text x="76" y="232" text-anchor="middle" font-size="11" font-weight="700" fill="' + C.math + '">ビッグバン</text>' +
          '<text x="76" y="248" text-anchor="middle" font-size="9.8" fill="' + C.phys + '">あり得ない超低エントロピー</text>' +
          '<circle cx="318" cy="174" r="6" fill="' + C.brass + '"/>' +
          '<text x="318" y="200" text-anchor="middle" font-size="11" font-weight="600" fill="' + C.ink + '">現在（星・生命・記憶）</text>' +
          '<text x="318" y="216" text-anchor="middle" font-size="9.8" fill="' + C.muted + '">エントロピー増大の坂道の途中</text>' +
          '<circle cx="556" cy="112" r="7" fill="' + C.phys + '"/>' +
          '<text x="540" y="142" text-anchor="middle" font-size="11" font-weight="700" fill="' + C.phys + '">ブラックホール・熱的死</text>' +
          '<text x="540" y="158" text-anchor="middle" font-size="9.8" fill="' + C.muted + '">超高エントロピー状態</text>' +
          '<text x="200" y="138" font-size="11" font-weight="700" fill="' + C.phys + '">謎の本質：なぜ始点がこれほど低いのか？</text>' +
          '<text x="200" y="156" font-size="10" font-family="var(--font-mono)" fill="' + C.muted + '">確率 ~ 1 / 10^(10¹²³)（ペンローズ推算）</text>' +
          '</g>',
        '時間対称な微視的法則と、初期宇宙の極端な低エントロピー（「過去仮説」）から生まれる時間の矢'
      );
    },

    turbulence: function () {
      return wrap(
        '<g>' +
          '<text x="320" y="28" text-anchor="middle" font-size="12" font-weight="700" fill="' + C.ink + '">乱流のエネルギーカスケード（コルモゴロフ -5/3 乗則）と無限閉包問題</text>' +
          '<line x1="74" y1="214" x2="386" y2="214" stroke="' + C.ink + '" stroke-width="1.4"/>' +
          '<line x1="74" y1="54" x2="74" y2="214" stroke="' + C.ink + '" stroke-width="1.4"/>' +
          '<path d="M 88 128 Q 112 72 146 84 L 302 162 Q 338 182 368 208" fill="none" stroke="' + C.math + '" stroke-width="2.6"/>' +
          '<line x1="146" y1="84" x2="302" y2="162" stroke="' + C.phys + '" stroke-width="1.4" stroke-dasharray="4 3"/>' +
          '<text x="112" y="68" text-anchor="middle" font-size="10" font-weight="600" fill="' + C.brass + '">大渦(注入)</text>' +
          '<text x="242" y="112" text-anchor="middle" font-size="11" font-family="var(--font-mono)" font-weight="700" fill="' + C.phys + '">E(k) ∝ k⁻⁵/³</text>' +
          '<text x="242" y="128" text-anchor="middle" font-size="9.5" fill="' + C.muted + '">慣性領域（渦の分裂連鎖）</text>' +
          '<text x="348" y="172" text-anchor="middle" font-size="10" fill="' + C.muted + '">粘性散逸</text>' +
          '<text x="230" y="238" text-anchor="middle" font-size="10" fill="' + C.muted + '">波数 k（対数：右ほど小さな渦）→</text>' +
          '<rect x="404" y="54" width="208" height="176" rx="8" fill="' + C.physSoft + '" stroke="' + C.phys + '"/>' +
          '<text x="508" y="78" text-anchor="middle" font-size="11.2" font-weight="700" fill="' + C.phys + '">閉包問題の無限連鎖</text>' +
          '<text x="508" y="106" text-anchor="middle" font-size="10.5" font-family="var(--font-mono)" fill="' + C.ink + '">2点相関 ⟨u₁ u₂⟩</text>' +
          '<text x="508" y="124" text-anchor="middle" font-size="10.5" fill="' + C.phys + '">↓ 決定に必要</text>' +
          '<text x="508" y="142" text-anchor="middle" font-size="10.5" font-family="var(--font-mono)" fill="' + C.ink + '">3点相関 ⟨u₁ u₂ u₃⟩</text>' +
          '<text x="508" y="160" text-anchor="middle" font-size="10.5" fill="' + C.phys + '">↓ 決定に必要</text>' +
          '<text x="508" y="178" text-anchor="middle" font-size="10.5" font-family="var(--font-mono)" fill="' + C.ink + '">4点 → 5点 → ∞ ...</text>' +
          '<text x="508" y="208" text-anchor="middle" font-size="9.8" fill="' + C.muted + '">高次統計の間欠性異常も未導出</text>' +
          '</g>',
        '大きな渦から小さな渦へ伝わるエネルギーカスケードと、乱流統計を阻む閉包問題の無限連鎖'
      );
    }
  };

  return {
    render: function (type) {
      const fn = builders[type];
      return fn ? fn() : '';
    }
  };
})();
