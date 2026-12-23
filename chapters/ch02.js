/* 제2장 물 (2.1A, 2.1B, 2.2, 2.3, 2.4, 5개 레슨) - 2안: 핵심 생화학 용어 영문 우선 + 첫 등장 한글 병기 */
window.__BIOCHEM_REGISTER__(2, [
  /* ═════════ 2.1A 수소결합과 용매로서의 물 ═════════ */
  {
    id: "ch02-1a",
    code: "2.1A",
    title: "수소결합과 용매로서의 물",
    sub: "물 분자 쌍극자, 수소결합, 얼음 격자, 유전율, 기체 용해도",
    secs: [
      "물의 구조와 수소결합",
      "친수성 용질과 유전율",
      "엔트로피와 기체 용해도"
    ],
    cards: [
      {
        s: 0,
        cover: true,
        kw: ["물", "water", "hydrogen bond", "수소결합", "유전율", "dielectric constant", "용매"],
        h: `<div class="cover">
          <div class="badge">2.1A</div>
          <h2>수소결합과 용매로서의 물</h2>
          <p class="read">생명체 질량의 70% 이상을 차지하는 물이 어떻게 수소결합으로 독특한 성질을 만들고 극성·이온 용질을 녹이는지 살펴봐요.</p>
          <div class="kw"><span>Hydrogen Bond</span><span>Dipole</span><span>Directionality</span><span>Dielectric Constant</span><span>Entropy</span></div>
          <p class="read">카드 0장</p>
        </div>`
      },
      {
        s: 0,
        kw: ["녹는점", "끓는점", "기화열", "heat of vaporization", "내부 응집력", "용매 비교"],
        h: `<h2>물은 다른 용매보다 녹는점·끓는점·기화열이 유난히 높아요</h2>
          <p>물은 생물계에서 가장 풍부한 물질로 대부분 생물체 질량의 <b>70% 이상</b>을 차지해요. 분자량이 겨우 18인 작은 분자인데도 녹는점, 끓는점, 기화열이 비슷한 크기의 다른 용매보다 훨씬 높은 이유는 물 분자 사이의 강한 내부 응집력 때문이에요.</p>
          <table class="t">
            <tr><th>용매</th><th>녹는점(°C)</th><th>끓는점(°C)</th><th>기화열(J/g)</th></tr>
            <tr><td><b>물 (H<sub>2</sub>O)</b></td><td>0</td><td>100</td><td>2,260</td></tr>
            <tr><td>메탄올 (CH<sub>3</sub>OH)</td><td>−98</td><td>65</td><td>1,100</td></tr>
            <tr><td>에탄올 (CH<sub>3</sub>CH<sub>2</sub>OH)</td><td>−117</td><td>78</td><td>854</td></tr>
            <tr><td>아세톤 (CH<sub>3</sub>COCH<sub>3</sub>)</td><td>−95</td><td>56</td><td>523</td></tr>
            <tr><td>헥세인 (C<sub>6</sub>H<sub>14</sub>)</td><td>−98</td><td>69</td><td>423</td></tr>
            <tr><td>클로로폼 (CHCl<sub>3</sub>)</td><td>−63</td><td>61</td><td>247</td></tr>
          </table>`
      },
      {
        s: 0,
        kw: ["쌍극자", "dipole", "104.5", "hydrogen bond", "수소결합", "23 kJ/mol", "0.177 nm", "0.0965 nm", "피코초"],
        h: `<h2>물 분자의 쌍극자 구조와 hydrogen bond(수소결합)</h2>
          <p>산소 원자 주위의 전자쌍은 정사면체에 가까운 궤도를 이루며, 두 수소 원자 사이 결합각은 <b>104.5°</b>예요. 전기음성도가 큰 산소는 부분 음전하(<b>δ−</b>), 두 수소는 부분 양전하(<b>δ+</b>)를 띠어 강한 <b>dipole(쌍극자)</b>을 만들어요.</p>
          <div class="diagram">
            <svg viewBox="0 0 380 158" aria-label="물 분자 쌍극자와 공유결합·수소결합 길이 비교">
              <line x1="75" y1="44" x2="59" y2="33" stroke="var(--ink)" stroke-width="2.5"/>
              <line x1="101" y1="44" x2="117" y2="33" stroke="var(--ink)" stroke-width="2.5"/>
              <circle cx="88" cy="54" r="16" fill="var(--bad-soft)" stroke="var(--bad)" stroke-width="2"/>
              <text x="88" y="59" text-anchor="middle" fill="var(--bad)" font-size="13" font-weight="800">O</text>
              <circle cx="50" cy="26" r="11" fill="var(--brand-soft)" stroke="var(--brand)" stroke-width="1.8"/>
              <text x="50" y="30" text-anchor="middle" fill="var(--brand)" font-size="11" font-weight="800">H</text>
              <circle cx="126" cy="26" r="11" fill="var(--brand-soft)" stroke="var(--brand)" stroke-width="1.8"/>
              <text x="126" y="30" text-anchor="middle" fill="var(--brand)" font-size="11" font-weight="800">H</text>
              <text x="88" y="21" text-anchor="middle" fill="var(--sub)" font-size="10.5" font-weight="700">104.5°</text>
              <text x="26" y="30" text-anchor="middle" fill="var(--brand)" font-size="10.5" font-weight="700">δ+</text>
              <text x="150" y="30" text-anchor="middle" fill="var(--brand)" font-size="10.5" font-weight="700">δ+</text>
              <text x="58" y="64" text-anchor="end" fill="var(--bad)" font-size="10.5" font-weight="700">δ−</text>
              <line x1="88" y1="73" x2="88" y2="95" stroke="var(--brand)" stroke-width="3" stroke-dasharray="4 4"/>
              <circle cx="88" cy="109" r="11" fill="var(--brand-soft)" stroke="var(--brand)" stroke-width="1.8"/>
              <text x="88" y="113" text-anchor="middle" fill="var(--brand)" font-size="11" font-weight="800">H</text>
              <line x1="88" y1="121" x2="88" y2="128" stroke="var(--ink)" stroke-width="2.5"/>
              <circle cx="88" cy="142" r="12" fill="var(--bad-soft)" stroke="var(--bad)" stroke-width="2"/>
              <text x="88" y="146" text-anchor="middle" fill="var(--bad)" font-size="11" font-weight="800">O</text>
              <text x="64" y="113" text-anchor="end" fill="var(--brand)" font-size="10.5" font-weight="700">δ+</text>
              <rect x="178" y="18" width="188" height="54" rx="4" fill="var(--brand-soft)" stroke="var(--brand)"/>
              <text x="272" y="39" text-anchor="middle" fill="var(--brand)" font-size="12" font-weight="800">Hydrogen bond (수소결합)</text>
              <text x="272" y="59" text-anchor="middle" fill="var(--ink)" font-size="11">길이 0.177 nm · 약 23 kJ/mol</text>
              <rect x="178" y="88" width="188" height="54" rx="4" fill="var(--surf)" stroke="var(--line-strong)"/>
              <text x="272" y="109" text-anchor="middle" fill="var(--ink)" font-size="12" font-weight="800">O–H 공유결합</text>
              <text x="272" y="129" text-anchor="middle" fill="var(--sub)" font-size="11">길이 0.0965 nm · 약 470 kJ/mol</text>
            </svg>
          </div>
          <p class="read">액체 물에서 <span class="hl">hydrogen bond(수소결합)</span>의 수명은 1~20 피코초(10⁻¹²초)에 불과하지만, 끊어지면 0.1 피코초 이내에 곧바로 다른 수소결합이 생겨 "흔들거리는 집단"을 이뤄요.</p>`
      },
      {
        s: 0,
        kw: ["액체 물", "얼음", "3.4", "4개", "결정격자", "밀도"],
        h: `<h2>액체 물(평균 3.4개)과 얼음(고정 4개)의 결정적 차이</h2>
          <p>산소 주위 궤도가 사면체에 가까워 물 분자 1개는 이론상 이웃 물 분자 <b>최대 4개</b>와 수소결합을 만들 수 있어요. 온도에 따라 이 네트워크의 규칙성이 크게 달라져요.</p>
          <div class="two">
            <div class="box brand">
              <div class="lbl">실온 액체 물</div>
              <h3>평균 3.4개 수소결합</h3>
              <p>열운동으로 수소결합이 끊임없이 깨지고 재형성되며 분자들이 더 조밀하게 채워져요. 이 확장 네트워크는 몇 nm 떨어진 용질 분자 사이까지도 이어질 수 있어요.</p>
            </div>
            <div class="box">
              <div class="lbl">고체 얼음 (0°C 이하)</div>
              <h3>고정 4개 규칙 격자</h3>
              <p>모든 물 분자가 공간에 고정된 채 정확히 4개씩 결합해 빈 공간이 넓은 결정격자를 만들어요. 그래서 얼음은 액체 물보다 밀도가 낮아 물 위에 뜨며, 격자를 깨는 데 큰 열에너지가 필요해요.</p>
            </div>
          </div>`
      },
      {
        s: 0,
        kw: ["hydrogen donor", "수소 주개", "hydrogen acceptor", "수소 받개", "directionality", "방향성", "직선"],
        h: `<h2>수소결합의 donor·acceptor와 방향성(directionality)</h2>
          <p>수소결합은 물끼리만 일어나지 않아요. 비공유 전자쌍을 가진 전기음성 원자(<b>hydrogen acceptor, 수소 받개</b>: 보통 O, N)와 전기음성 원자에 공유결합한 수소(<b>hydrogen donor, 수소 주개</b>: –OH, –NH) 사이에 쉽게 형성돼요.</p>
          <div class="diagram">
            <svg viewBox="0 0 380 124" aria-label="직선 수소결합과 꺾인 수소결합의 강도 비교">
              <rect x="10" y="14" width="170" height="96" rx="4" fill="var(--brand-soft)" stroke="var(--brand)"/>
              <text x="95" y="34" text-anchor="middle" fill="var(--brand)" font-size="11.5" font-weight="800">직선 배치 (더 강함)</text>
              <text x="34" y="68" text-anchor="middle" fill="var(--ink)" font-size="13" font-weight="800">O</text>
              <line x1="44" y1="64" x2="66" y2="64" stroke="var(--ink)" stroke-width="2.2"/>
              <text x="76" y="68" text-anchor="middle" fill="var(--brand)" font-size="13" font-weight="800">H</text>
              <line x1="88" y1="64" x2="128" y2="64" stroke="var(--brand)" stroke-width="3" stroke-dasharray="4 4"/>
              <text x="142" y="68" text-anchor="middle" fill="var(--ink)" font-size="13" font-weight="800">O=C</text>
              <text x="95" y="96" text-anchor="middle" fill="var(--sub)" font-size="10.5">세 원자가 일직선 (인력 최대)</text>
              <rect x="200" y="14" width="170" height="96" rx="4" fill="var(--surf)" stroke="var(--line-strong)"/>
              <text x="285" y="34" text-anchor="middle" fill="var(--ink)" font-size="11.5" font-weight="800">꺾인 배치 (더 약함)</text>
              <text x="226" y="58" text-anchor="middle" fill="var(--ink)" font-size="13" font-weight="800">O</text>
              <line x1="236" y1="54" x2="258" y2="54" stroke="var(--ink)" stroke-width="2.2"/>
              <text x="268" y="58" text-anchor="middle" fill="var(--sub)" font-size="13" font-weight="800">H</text>
              <line x1="278" y1="58" x2="314" y2="74" stroke="var(--sub)" stroke-width="2.5" stroke-dasharray="4 4"/>
              <text x="334" y="80" text-anchor="middle" fill="var(--ink)" font-size="13" font-weight="800">O=C</text>
              <text x="285" y="98" text-anchor="middle" fill="var(--sub)" font-size="10.5">각도가 틀어져 인력 약화</text>
            </svg>
          </div>
          <p class="read">당의 –OH, 알코올, 알데하이드, 케톤, 펩타이드 결합, DNA의 상보적 염기쌍이 모두 이 규칙을 따르며, <b>방향성</b> 덕분에 단백질과 핵산이 정밀한 3차원 구조를 유지해요.</p>`
      },
      {
        s: 1,
        kw: ["hydrophilic", "친수성", "hydrophobic", "소수성", "hydration", "수화", "NaCl", "극성 용매"],
        h: `<h2>물은 친수성·하전 용질을 hydration(수화)해 녹여요</h2>
          <p>물에 쉽게 녹는 극성·하전 화합물을 <span class="hl">hydrophilic(친수성)</span>, 물과 수소결합을 못 해 잘 안 녹는 비극성 화합물을 <b>hydrophobic(소수성)</b>이라 불러요. 반면 클로로폼 같은 비극성 용매는 지질과 왁스를 잘 녹여요.</p>
          <div class="box brand">
            <div class="lbl">염(NaCl)과 하전 생체분자가 물에 녹는 원리</div>
            <p>물 분자는 부분 음전하 산소를 <b>Na⁺</b> 쪽으로, 부분 양전하 수소를 <b>Cl⁻</b> 쪽으로 향해 이온을 둘러싸는 <b>hydration(수화)</b> 껍질을 만들어요. 이온 전하가 부분적으로 중화되면서 결정격자를 묶던 정전기적 인력이 약해지고 염이 녹아 나와요.</p>
          </div>
          <p class="read">이온화된 카복실산(–COO⁻), 양성자화된 아민(–NH₃⁺), 인산 에스터·안하이드라이드 작용기를 가진 생체분자도 물이 용질–용질 결합을 용질–물 수소결합으로 치환해 쉽게 녹아요.</p>`
      },
      {
        s: 1,
        w: "coulombCalc",
        kw: ["dielectric constant", "유전율", "쿨롱", "정전기적 상호작용", "78.5", "4.6", "차폐"],
        h: `<h2>물의 높은 dielectric constant(유전율)가 이온 힘을 차폐해요</h2>
          <p>용매 속 두 전하 사이의 정전기 힘(<i>F</i>)은 전하량(<i>Q</i><sub>1</sub>, <i>Q</i><sub>2</sub>)에 비례하고, 거리 제곱(<i>r</i>²)과 용매의 <b>dielectric constant(유전율, ε)</b>에 반비례해요. 25°C 물의 ε은 <b>78.5</b>로 벤젠(<b>4.6</b>)보다 17배나 커요.</p>
          <div class="eq">
            F = Q<sub>1</sub>Q<sub>2</sub> / (εr²)
            <small>수용액에서 이온 상호작용의 유효 범위는 전해질 농도에 따라 약 10~40 nm예요</small>
          </div>
          <div class="wpanel" id="c02_eps_box">
            <div class="sl">
              <label><span>용매 유전율 ε</span><span id="c02_eps_v">78.5 (물 · 25°C)</span></label>
              <input id="c02_eps_in" type="range" min="4" max="80" step="1" value="78">
            </div>
            <div class="box brand" style="margin:6px 0 0;padding:10px 12px">
              <div class="lbl">같은 거리에서 수용액(ε=78.5) 대비 정전기 인력 배율</div>
              <p style="margin:2px 0 0"><b id="c02_eps_mult">1.0배</b> · <span id="c02_eps_msg" class="read">강한 쌍극자 차폐로 이온이 쉽게 해리돼요</span></p>
            </div>
          </div>`
      },
      {
        s: 2,
        kw: ["엔트로피", "entropy", "결정 용해", "ΔG", "ΔH", "TΔS", "자발적"],
        h: `<h2>NaCl 결정이 물에 녹는 진짜 추진력은 entropy 증가예요</h2>
          <p>결정격자 속 Na⁺와 Cl⁻을 떼어 내는 데는 에너지가 들기 때문에, 소금이 물에 녹을 때 엔탈피 변화(<b>ΔH</b>)는 사실 <b>작은 양수(+)</b>인 경우가 많아요. 그런데도 왜 자발적으로 잘 녹을까요?</p>
          <div class="eq">
            ΔG = ΔH − TΔS &lt; 0
            <small>작은 양의 ΔH를 훨씬 큰 양의 TΔS(엔트로피 증가)가 압도해 ΔG가 음수가 돼요</small>
          </div>
          <div class="box">
            <p>규칙적인 고체 결정격자에 묶여 있던 수많은 이온들이 수용액으로 풀려나면서 <b>운동 자유도(entropy, 무질서도)</b>가 폭발적으로 커지기 때문이에요.</p>
          </div>`
      },
      {
        s: 2,
        kw: ["기체 용해도", "O2", "CO2", "N2", "NH3", "H2S", "탄산수소이온", "HCO3-", "비극성 기체"],
        h: `<h2>비극성 기체(O<sub>2</sub>, CO<sub>2</sub>)는 물에 잘 녹지 않아요</h2>
          <p>O<sub>2</sub>와 N<sub>2</sub>는 전자를 균등 공유해 비극성이고, CO<sub>2</sub>는 두 C=O 극성 결합이 정확히 반대 방향이라 쌍극자가 서로 상쇄돼 비극성이에요. 반면 NH<sub>3</sub>와 H<sub>2</sub>S는 극성이라 물에 압도적으로 잘 녹아요.</p>
          <table class="t">
            <tr><th>기체</th><th>극성</th><th>물 용해도 (g/L)</th></tr>
            <tr><td>N<sub>2</sub> (질소)</td><td>비극성</td><td>0.018 (40°C)</td></tr>
            <tr><td>O<sub>2</sub> (산소)</td><td>비극성</td><td>0.035 (50°C)</td></tr>
            <tr><td>CO<sub>2</sub> (이산화탄소)</td><td>비극성</td><td>0.97 (45°C)</td></tr>
            <tr><td>NH<sub>3</sub> (암모니아)</td><td>극성</td><td>900 (10°C)</td></tr>
            <tr><td>H<sub>2</sub>S (황화수소)</td><td>극성</td><td>1,860 (40°C)</td></tr>
          </table>
          <p class="read">그래서 생물은 O<sub>2</sub>를 <b>hemoglobin·myoglobin</b>으로 운반하고, CO<sub>2</sub>는 수용성 <b>HCO<sub>3</sub>⁻(중탄산염, 25°C 약 100 g/L)</b>로 전환해 혈액으로 실어 날라요.</p>`
      },
      {
        s: 2,
        tag: "약학 연결",
        kw: ["유전율", "소수성 포켓", "약물 결합", "이온결합", "수용체", "친화도"],
        h: `<h2>수용체 소수성 포켓 내부에서는 이온결합이 수십 배 강해져요</h2>
          <div class="box pharm">
            <div class="lbl">의약화학·약리 연결</div>
            <p>수용액 표면에 노출된 약물과 단백질 사이의 이온결합은 물의 높은 유전율(ε ≈ 78.5)에 차폐되어 쉽게 떨어져요. 반면 물이 배제된 <b>효소·수용체 내부의 소수성 결합 포켓</b>은 국부 유전율이 매우 낮아(ε ≈ 4~10), 같은 거리에서도 <b>이온결합과 수소결합 강도가 수 배~십수 배 증폭</b>돼요.</p>
          </div>
          <p>신약 설계에서 하전된 작용기를 단백질 내부의 상보적 전하와 정확히 맞추는 <b>salt bridge(염다리)</b> 전략이 강력한 결합 친화도를 내는 물리적 배경이에요.</p>`
      }
    ],
    widgets: {
      coulombCalc(root) {
        const inp = root.querySelector("#c02_eps_in");
        const vEl = root.querySelector("#c02_eps_v");
        const mEl = root.querySelector("#c02_eps_mult");
        const msgEl = root.querySelector("#c02_eps_msg");
        if (!inp) return;
        const draw = () => {
          const eps = Number(inp.value);
          const mult = 78.5 / eps;
          const label = eps <= 6 ? "비극성 용매 · 단백질 내부(벤젠 수준)" : eps <= 28 ? "중간 극성(에탄올 수준)" : "고극성 수용액(물 수준)";
          vEl.textContent = `${eps} (${label})`;
          mEl.textContent = `${mult.toFixed(1)}배`;
          msgEl.textContent = eps <= 10
            ? "차폐가 약해 이온결합이 매우 강하게 유지돼요"
            : eps <= 35
              ? "중간 차폐: 정전기 인력이 수용액보다 2~5배 커요"
              : "강한 쌍극자 차폐로 이온이 쉽게 해리돼요";
        };
        inp.oninput = draw;
        draw();
      }
    }
  },

  /* ═════════ 2.1B 소수성 상호작용, 약한 결합과 삼투 ═════════ */
  {
    id: "ch02-1b",
    code: "2.1B",
    title: "소수성 상호작용, 약한 결합과 삼투",
    sub: "소수성 효과, 마이셀, 반데르발스, 결합수, 삼투압과 등장액",
    secs: [
      "소수성 효과와 마이셀",
      "4대 약한 결합과 결합수",
      "총괄성과 삼투압"
    ],
    cards: [
      {
        s: 0,
        cover: true,
        kw: ["hydrophobic interaction", "소수성 상호작용", "micelle", "마이셀", "van der Waals", "osmosis", "삼투"],
        h: `<div class="cover">
          <div class="badge">2.1B</div>
          <h2>소수성 상호작용, 약한 결합과 삼투</h2>
          <p class="read">비극성 분자가 물에서 뭉치는 열역학적 이유와 4대 비공유결합의 누적 힘, 그리고 세포의 삼투압 조절 원리를 살펴봐요.</p>
          <div class="kw"><span>Hydrophobic Effect</span><span>Micelle</span><span>van der Waals</span><span>Proton Hopping</span><span>Osmolarity</span></div>
          <p class="read">카드 0장</p>
        </div>`
      },
      {
        s: 0,
        kw: ["비극성 용질", "물 우리", "cage", "clathrate", "엔트로피 감소", "ΔG > 0"],
        h: `<h2>비극성 용질은 물 분자를 가둬 entropy를 떨어뜨려요</h2>
          <p>벤젠이나 헥세인 같은 소수성 물질을 물에 섞으면 두 층으로 갈라져요. 소수성 용질은 물–물 수소결합을 끊어 <b>ΔH &gt; 0</b>을 만들 뿐 보상할 새 수소결합을 만들지 못해요.</p>
          <div class="box brand">
            <div class="lbl">더 치명적인 요인: 질서정연한 "물 우리(cage)" 형성</div>
            <p>비극성 용질 바로 옆의 물 분자들은 수소결합을 유지하려고 가능한 방향이 크게 제한돼, 소수성 분자 주위에 규칙적인 <b>우리(cage)</b> 껍질을 이뤄요. 이 때문에 물의 무질서도가 줄어 <b>ΔS &lt; 0</b>이 돼요.</p>
          </div>
          <div class="eq">
            ΔG = ΔH(+) − TΔS(−) &gt; 0
            <small>소수성 용질의 표면적이 넓을수록 묶이는 물 분자가 늘어 용해가 더욱 비자발적이 돼요</small>
          </div>`
      },
      {
        s: 0,
        kw: ["amphipathic", "양친매성", "micelle", "마이셀", "hydrophobic interaction", "소수성 상호작용", "인지질", "페닐알라닌"],
        h: `<h2>amphipathic(양친매성) 분자와 micelle(마이셀) 형성</h2>
          <p>단백질, 막 인지질, 일부 아미노산처럼 한 분자 안에 <b>극성(친수성)</b>과 <b>비극성(소수성)</b> 영역을 모두 가진 화합물을 <span class="hl">amphipathic(양친매성)</span> 분자라 해요.</p>
          <div class="mol-grid">
            <div class="mol-wrap"><svg class="mol-svg" viewBox="0 0 250 155" xmlns="http://www.w3.org/2000/svg"> <path class='bond-0 atom-1 atom-0' d='M 97.0,72.4 L 98.9,59.5 L 101.6,60.2 Z' style='fill:currentColor;fill-rule:evenodd;fill-opacity:1;stroke:currentColor;stroke-width:0.5px;stroke-linecap:butt;stroke-linejoin:miter;stroke-miterlimit:10;stroke-opacity:1;' /> <path class='bond-0 atom-1 atom-0' d='M 106.2,48.0 L 100.8,46.6 L 98.9,59.5 L 101.6,60.2 Z' style='fill:#3b82f6;fill-rule:evenodd;fill-opacity:1;stroke:#3b82f6;stroke-width:0.5px;stroke-linecap:butt;stroke-linejoin:miter;stroke-miterlimit:10;stroke-opacity:1;' /> <path class='bond-1 atom-1 atom-2' d='M 97.0,72.4 L 123.2,98.3' style='fill:none;fill-rule:evenodd;stroke:currentColor;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' /> <path class='bond-2 atom-2 atom-3' d='M 123.2,98.3 L 158.8,88.6' style='fill:none;fill-rule:evenodd;stroke:currentColor;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' /> <path class='bond-3 atom-3 atom-4' d='M 158.8,88.6 L 185.1,114.5' style='fill:none;fill-rule:evenodd;stroke:currentColor;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' /> <path class='bond-3 atom-3 atom-4' d='M 165.0,86.9 L 186.7,108.3' style='fill:none;fill-rule:evenodd;stroke:currentColor;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' /> <path class='bond-4 atom-4 atom-5' d='M 185.1,114.5 L 220.7,104.7' style='fill:none;fill-rule:evenodd;stroke:currentColor;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' /> <path class='bond-5 atom-5 atom-6' d='M 220.7,104.7 L 230.0,69.0' style='fill:none;fill-rule:evenodd;stroke:currentColor;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' /> <path class='bond-5 atom-5 atom-6' d='M 216.1,100.2 L 223.8,70.7' style='fill:none;fill-rule:evenodd;stroke:currentColor;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' /> <path class='bond-6 atom-6 atom-7' d='M 230.0,69.0 L 203.7,43.1' style='fill:none;fill-rule:evenodd;stroke:currentColor;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' /> <path class='bond-7 atom-7 atom-8' d='M 203.7,43.1 L 168.2,52.9' style='fill:none;fill-rule:evenodd;stroke:currentColor;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' /> <path class='bond-7 atom-7 atom-8' d='M 202.1,49.3 L 172.7,57.4' style='fill:none;fill-rule:evenodd;stroke:currentColor;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' /> <path class='bond-8 atom-1 atom-9' d='M 97.0,72.4 L 61.4,82.2' style='fill:none;fill-rule:evenodd;stroke:currentColor;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' /> <path class='bond-9 atom-9 atom-10' d='M 59.1,79.9 L 55.5,93.8' style='fill:none;fill-rule:evenodd;stroke:currentColor;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' /> <path class='bond-9 atom-9 atom-10' d='M 55.5,93.8 L 51.8,107.7' style='fill:none;fill-rule:evenodd;stroke:#e05252;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' /> <path class='bond-9 atom-9 atom-10' d='M 64.5,81.3 L 60.8,95.2' style='fill:none;fill-rule:evenodd;stroke:currentColor;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' /> <path class='bond-9 atom-9 atom-10' d='M 60.8,95.2 L 57.2,109.1' style='fill:none;fill-rule:evenodd;stroke:#e05252;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' /> <path class='bond-10 atom-9 atom-11' d='M 61.4,82.2 L 52.7,73.6' style='fill:none;fill-rule:evenodd;stroke:currentColor;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' /> <path class='bond-10 atom-9 atom-11' d='M 52.7,73.6 L 44.1,65.1' style='fill:none;fill-rule:evenodd;stroke:#e05252;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' /> <path class='bond-11 atom-8 atom-3' d='M 168.2,52.9 L 158.8,88.6' style='fill:none;fill-rule:evenodd;stroke:currentColor;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' /> <path d='M 98.3,73.7 L 97.0,72.4 L 95.2,72.9' style='fill:none;stroke:currentColor;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-miterlimit:10;stroke-opacity:1;' /> <path d='M 121.9,97.0 L 123.2,98.3 L 125.0,97.9' style='fill:none;stroke:currentColor;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-miterlimit:10;stroke-opacity:1;' /> <path d='M 183.8,113.2 L 185.1,114.5 L 186.9,114.0' style='fill:none;stroke:currentColor;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-miterlimit:10;stroke-opacity:1;' /> <path d='M 218.9,105.2 L 220.7,104.7 L 221.1,102.9' style='fill:none;stroke:currentColor;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-miterlimit:10;stroke-opacity:1;' /> <path d='M 229.5,70.8 L 230.0,69.0 L 228.7,67.7' style='fill:none;stroke:currentColor;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-miterlimit:10;stroke-opacity:1;' /> <path d='M 205.1,44.4 L 203.7,43.1 L 202.0,43.6' style='fill:none;stroke:currentColor;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-miterlimit:10;stroke-opacity:1;' /> <path d='M 169.9,52.4 L 168.2,52.9 L 167.7,54.6' style='fill:none;stroke:currentColor;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-miterlimit:10;stroke-opacity:1;' /> <path d='M 63.2,81.7 L 61.4,82.2 L 60.9,81.7' style='fill:none;stroke:currentColor;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-miterlimit:10;stroke-opacity:1;' /> <path class='atom-0' d='M 104.0 31.5 L 107.4 37.0 Q 107.8 37.6, 108.3 38.5 Q 108.8 39.5, 108.9 39.6 L 108.9 31.5 L 110.3 31.5 L 110.3 41.9 L 108.8 41.9 L 105.2 35.9 Q 104.7 35.2, 104.3 34.3 Q 103.8 33.5, 103.7 33.3 L 103.7 41.9 L 102.3 41.9 L 102.3 31.5 L 104.0 31.5 ' fill='#3b82f6'/> <path class='atom-0' d='M 112.3 31.5 L 113.7 31.5 L 113.7 35.9 L 119.0 35.9 L 119.0 31.5 L 120.4 31.5 L 120.4 41.9 L 119.0 41.9 L 119.0 37.1 L 113.7 37.1 L 113.7 41.9 L 112.3 41.9 L 112.3 31.5 ' fill='#3b82f6'/> <path class='atom-0' d='M 122.5 41.6 Q 122.7 40.9, 123.3 40.5 Q 123.9 40.2, 124.8 40.2 Q 125.8 40.2, 126.4 40.7 Q 127.0 41.3, 127.0 42.3 Q 127.0 43.3, 126.2 44.3 Q 125.5 45.2, 123.9 46.4 L 127.1 46.4 L 127.1 47.1 L 122.5 47.1 L 122.5 46.5 Q 123.8 45.6, 124.5 44.9 Q 125.3 44.2, 125.7 43.6 Q 126.0 43.0, 126.0 42.4 Q 126.0 41.7, 125.7 41.3 Q 125.4 41.0, 124.8 41.0 Q 124.2 41.0, 123.9 41.2 Q 123.5 41.4, 123.2 41.9 L 122.5 41.6 ' fill='#3b82f6'/> <path class='atom-10' d='M 47.2 117.9 Q 47.2 115.4, 48.5 114.0 Q 49.7 112.6, 52.0 112.6 Q 54.4 112.6, 55.6 114.0 Q 56.8 115.4, 56.8 117.9 Q 56.8 120.5, 55.6 121.9 Q 54.3 123.3, 52.0 123.3 Q 49.7 123.3, 48.5 121.9 Q 47.2 120.5, 47.2 117.9 M 52.0 122.1 Q 53.6 122.1, 54.5 121.1 Q 55.4 120.0, 55.4 117.9 Q 55.4 115.9, 54.5 114.8 Q 53.6 113.8, 52.0 113.8 Q 50.5 113.8, 49.6 114.8 Q 48.7 115.8, 48.7 117.9 Q 48.7 120.0, 49.6 121.1 Q 50.5 122.1, 52.0 122.1 ' fill='#e05252'/> <path class='atom-11' d='M 20.0 51.1 L 21.4 51.1 L 21.4 55.5 L 26.8 55.5 L 26.8 51.1 L 28.2 51.1 L 28.2 61.5 L 26.8 61.5 L 26.8 56.7 L 21.4 56.7 L 21.4 61.5 L 20.0 61.5 L 20.0 51.1 ' fill='#e05252'/> <path class='atom-11' d='M 30.3 56.3 Q 30.3 53.8, 31.6 52.4 Q 32.8 51.0, 35.1 51.0 Q 37.4 51.0, 38.7 52.4 Q 39.9 53.8, 39.9 56.3 Q 39.9 58.8, 38.7 60.3 Q 37.4 61.7, 35.1 61.7 Q 32.8 61.7, 31.6 60.3 Q 30.3 58.8, 30.3 56.3 M 35.1 60.5 Q 36.7 60.5, 37.6 59.4 Q 38.4 58.4, 38.4 56.3 Q 38.4 54.2, 37.6 53.2 Q 36.7 52.1, 35.1 52.1 Q 33.5 52.1, 32.7 53.2 Q 31.8 54.2, 31.8 56.3 Q 31.8 58.4, 32.7 59.4 Q 33.5 60.5, 35.1 60.5 ' fill='#e05252'/> </svg><div class="mol-cap">L-Phenylalanine (양친매성)</div></div>
            <div class="mol-wrap"><svg class="mol-svg" viewBox="0 0 420 195" xmlns="http://www.w3.org/2000/svg"> <path class='bond-0 atom-0 atom-1' d='M 78.9,27.8 L 102.3,24.9' style='fill:none;fill-rule:evenodd;stroke:currentColor;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' /> <path class='bond-1 atom-1 atom-2' d='M 102.3,24.9 L 116.6,43.7' style='fill:none;fill-rule:evenodd;stroke:currentColor;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' /> <path class='bond-2 atom-2 atom-3' d='M 116.6,43.7 L 140.1,40.8' style='fill:none;fill-rule:evenodd;stroke:currentColor;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' /> <path class='bond-3 atom-3 atom-4' d='M 141.3,42.4 L 144.8,34.1' style='fill:none;fill-rule:evenodd;stroke:currentColor;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' /> <path class='bond-3 atom-3 atom-4' d='M 144.8,34.1 L 148.3,25.8' style='fill:none;fill-rule:evenodd;stroke:#e05252;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' /> <path class='bond-3 atom-3 atom-4' d='M 138.0,41.0 L 141.5,32.7' style='fill:none;fill-rule:evenodd;stroke:currentColor;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' /> <path class='bond-3 atom-3 atom-4' d='M 141.5,32.7 L 145.0,24.5' style='fill:none;fill-rule:evenodd;stroke:#e05252;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' /> <path class='bond-4 atom-3 atom-5' d='M 140.1,40.8 L 144.9,47.2' style='fill:none;fill-rule:evenodd;stroke:currentColor;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' /> <path class='bond-4 atom-3 atom-5' d='M 144.9,47.2 L 149.7,53.6' style='fill:none;fill-rule:evenodd;stroke:#e05252;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' /> <path class='bond-5 atom-5 atom-6' d='M 160.1,58.9 L 168.9,57.8' style='fill:none;fill-rule:evenodd;stroke:#e05252;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' /> <path class='bond-5 atom-5 atom-6' d='M 168.9,57.8 L 177.8,56.7' style='fill:none;fill-rule:evenodd;stroke:currentColor;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' /> <path class='bond-6 atom-7 atom-6' d='M 190.3,72.7 L 189.8,73.0' style='fill:none;fill-rule:evenodd;stroke:currentColor;stroke-width:1.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' /> <path class='bond-6 atom-7 atom-6' d='M 188.5,69.8 L 187.5,70.5' style='fill:none;fill-rule:evenodd;stroke:currentColor;stroke-width:1.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' /> <path class='bond-6 atom-7 atom-6' d='M 186.7,66.9 L 185.2,68.0' style='fill:none;fill-rule:evenodd;stroke:currentColor;stroke-width:1.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' /> <path class='bond-6 atom-7 atom-6' d='M 184.9,64.1 L 183.0,65.5' style='fill:none;fill-rule:evenodd;stroke:currentColor;stroke-width:1.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' /> <path class='bond-6 atom-7 atom-6' d='M 183.1,61.2 L 180.7,63.0' style='fill:none;fill-rule:evenodd;stroke:currentColor;stroke-width:1.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' /> <path class='bond-6 atom-7 atom-6' d='M 181.3,58.3 L 178.4,60.5' style='fill:none;fill-rule:evenodd;stroke:currentColor;stroke-width:1.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' /> <path class='bond-7 atom-7 atom-8' d='M 192.1,75.5 L 215.5,72.6' style='fill:none;fill-rule:evenodd;stroke:currentColor;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' /> <path class='bond-8 atom-8 atom-9' d='M 215.5,72.6 L 220.4,79.0' style='fill:none;fill-rule:evenodd;stroke:currentColor;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' /> <path class='bond-8 atom-8 atom-9' d='M 220.4,79.0 L 225.2,85.4' style='fill:none;fill-rule:evenodd;stroke:#e05252;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' /> <path class='bond-9 atom-9 atom-10' d='M 235.5,90.7 L 242.0,89.9' style='fill:none;fill-rule:evenodd;stroke:#e05252;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' /> <path class='bond-9 atom-9 atom-10' d='M 242.0,89.9 L 248.5,89.1' style='fill:none;fill-rule:evenodd;stroke:#e07b24;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' /> <path class='bond-10 atom-10 atom-11' d='M 252.3,94.8 L 253.0,100.4' style='fill:none;fill-rule:evenodd;stroke:#e07b24;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' /> <path class='bond-10 atom-10 atom-11' d='M 253.0,100.4 L 253.7,106.1' style='fill:none;fill-rule:evenodd;stroke:#e05252;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' /> <path class='bond-10 atom-10 atom-11' d='M 255.8,94.3 L 256.5,100.0' style='fill:none;fill-rule:evenodd;stroke:#e07b24;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' /> <path class='bond-10 atom-10 atom-11' d='M 256.5,100.0 L 257.2,105.7' style='fill:none;fill-rule:evenodd;stroke:#e05252;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' /> <path class='bond-11 atom-10 atom-12' d='M 252.5,82.5 L 251.8,76.9' style='fill:none;fill-rule:evenodd;stroke:#e07b24;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' /> <path class='bond-11 atom-10 atom-12' d='M 251.8,76.9 L 251.1,71.2' style='fill:none;fill-rule:evenodd;stroke:#e05252;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' /> <path class='bond-12 atom-10 atom-13' d='M 258.1,87.9 L 264.5,87.1' style='fill:none;fill-rule:evenodd;stroke:#e07b24;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' /> <path class='bond-12 atom-10 atom-13' d='M 264.5,87.1 L 271.0,86.3' style='fill:none;fill-rule:evenodd;stroke:#e05252;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' /> <path class='bond-13 atom-13 atom-14' d='M 279.3,79.5 L 282.6,71.7' style='fill:none;fill-rule:evenodd;stroke:#e05252;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' /> <path class='bond-13 atom-13 atom-14' d='M 282.6,71.7 L 285.9,63.8' style='fill:none;fill-rule:evenodd;stroke:currentColor;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' /> <path class='bond-14 atom-14 atom-15' d='M 285.9,63.8 L 309.4,60.9' style='fill:none;fill-rule:evenodd;stroke:currentColor;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' /> <path class='bond-15 atom-15 atom-16' d='M 309.4,60.9 L 312.7,53.0' style='fill:none;fill-rule:evenodd;stroke:currentColor;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' /> <path class='bond-15 atom-15 atom-16' d='M 312.7,53.0 L 316.0,45.1' style='fill:none;fill-rule:evenodd;stroke:#3b82f6;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' /> <path class='bond-16 atom-16 atom-17' d='M 323.8,41.3 L 332.1,44.8' style='fill:none;fill-rule:evenodd;stroke:#3b82f6;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' /> <path class='bond-16 atom-16 atom-17' d='M 332.1,44.8 L 340.3,48.3' style='fill:none;fill-rule:evenodd;stroke:currentColor;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' /> <path class='bond-17 atom-16 atom-18' d='M 313.3,36.9 L 305.1,33.4' style='fill:none;fill-rule:evenodd;stroke:#3b82f6;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' /> <path class='bond-17 atom-16 atom-18' d='M 305.1,33.4 L 296.8,29.9' style='fill:none;fill-rule:evenodd;stroke:currentColor;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' /> <path class='bond-18 atom-16 atom-19' d='M 321.1,33.0 L 324.4,25.1' style='fill:none;fill-rule:evenodd;stroke:#3b82f6;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' /> <path class='bond-18 atom-16 atom-19' d='M 324.4,25.1 L 327.7,17.3' style='fill:none;fill-rule:evenodd;stroke:currentColor;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' /> <path class='bond-19 atom-7 atom-20' d='M 192.1,75.5 L 188.7,83.4' style='fill:none;fill-rule:evenodd;stroke:currentColor;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' /> <path class='bond-19 atom-7 atom-20' d='M 188.7,83.4 L 185.4,91.3' style='fill:none;fill-rule:evenodd;stroke:#e05252;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' /> <path class='bond-20 atom-20 atom-21' d='M 187.5,103.5 L 192.3,109.8' style='fill:none;fill-rule:evenodd;stroke:#e05252;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' /> <path class='bond-20 atom-20 atom-21' d='M 192.3,109.8 L 197.1,116.2' style='fill:none;fill-rule:evenodd;stroke:currentColor;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' /> <path class='bond-21 atom-21 atom-22' d='M 196.4,118.1 L 205.7,116.9' style='fill:none;fill-rule:evenodd;stroke:currentColor;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' /> <path class='bond-21 atom-21 atom-22' d='M 205.7,116.9 L 215.1,115.7' style='fill:none;fill-rule:evenodd;stroke:#e05252;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' /> <path class='bond-21 atom-21 atom-22' d='M 195.9,114.5 L 205.3,113.4' style='fill:none;fill-rule:evenodd;stroke:currentColor;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' /> <path class='bond-21 atom-21 atom-22' d='M 205.3,113.4 L 214.6,112.2' style='fill:none;fill-rule:evenodd;stroke:#e05252;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' /> <path class='bond-22 atom-21 atom-23' d='M 197.1,116.2 L 188.0,138.0' style='fill:none;fill-rule:evenodd;stroke:currentColor;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' /> <path class='bond-23 atom-23 atom-24' d='M 188.0,138.0 L 202.2,156.8' style='fill:none;fill-rule:evenodd;stroke:currentColor;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' /> <path class='bond-24 atom-24 atom-25' d='M 202.2,156.8 L 193.0,178.6' style='fill:none;fill-rule:evenodd;stroke:currentColor;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' /> <path d='M 101.1,25.0 L 102.3,24.9 L 103.0,25.8' style='fill:none;stroke:currentColor;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-miterlimit:10;stroke-opacity:1;' /> <path d='M 115.9,42.8 L 116.6,43.7 L 117.8,43.6' style='fill:none;stroke:currentColor;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-miterlimit:10;stroke-opacity:1;' /> <path d='M 138.9,40.9 L 140.1,40.8 L 140.3,41.1' style='fill:none;stroke:currentColor;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-miterlimit:10;stroke-opacity:1;' /> <path d='M 193.2,75.4 L 192.1,75.5 L 191.9,75.9' style='fill:none;stroke:currentColor;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-miterlimit:10;stroke-opacity:1;' /> <path d='M 214.4,72.7 L 215.5,72.6 L 215.8,72.9' style='fill:none;stroke:currentColor;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-miterlimit:10;stroke-opacity:1;' /> <path d='M 285.7,64.2 L 285.9,63.8 L 287.1,63.6' style='fill:none;stroke:currentColor;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-miterlimit:10;stroke-opacity:1;' /> <path d='M 308.2,61.0 L 309.4,60.9 L 309.5,60.5' style='fill:none;stroke:currentColor;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-miterlimit:10;stroke-opacity:1;' /> <path d='M 196.9,115.9 L 197.1,116.2 L 196.7,117.3' style='fill:none;stroke:currentColor;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-miterlimit:10;stroke-opacity:1;' /> <path d='M 188.4,136.9 L 188.0,138.0 L 188.7,138.9' style='fill:none;stroke:currentColor;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-miterlimit:10;stroke-opacity:1;' /> <path d='M 201.5,155.9 L 202.2,156.8 L 201.8,157.9' style='fill:none;stroke:currentColor;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-miterlimit:10;stroke-opacity:1;' /> <path class='atom-4' d='M 146.2 19.0 Q 146.2 17.4, 147.0 16.5 Q 147.8 15.6, 149.2 15.6 Q 150.7 15.6, 151.5 16.5 Q 152.3 17.4, 152.3 19.0 Q 152.3 20.6, 151.5 21.6 Q 150.7 22.5, 149.2 22.5 Q 147.8 22.5, 147.0 21.6 Q 146.2 20.6, 146.2 19.0 M 149.2 21.7 Q 150.3 21.7, 150.8 21.0 Q 151.4 20.3, 151.4 19.0 Q 151.4 17.7, 150.8 17.0 Q 150.3 16.4, 149.2 16.4 Q 148.2 16.4, 147.7 17.0 Q 147.1 17.7, 147.1 19.0 Q 147.1 20.4, 147.7 21.0 Q 148.2 21.7, 149.2 21.7 ' fill='#e05252'/> <path class='atom-5' d='M 151.3 59.6 Q 151.3 58.0, 152.0 57.1 Q 152.8 56.2, 154.3 56.2 Q 155.8 56.2, 156.6 57.1 Q 157.4 58.0, 157.4 59.6 Q 157.4 61.3, 156.6 62.2 Q 155.8 63.1, 154.3 63.1 Q 152.8 63.1, 152.0 62.2 Q 151.3 61.3, 151.3 59.6 M 154.3 62.4 Q 155.3 62.4, 155.9 61.7 Q 156.5 61.0, 156.5 59.6 Q 156.5 58.3, 155.9 57.7 Q 155.3 57.0, 154.3 57.0 Q 153.3 57.0, 152.7 57.7 Q 152.2 58.3, 152.2 59.6 Q 152.2 61.0, 152.7 61.7 Q 153.3 62.4, 154.3 62.4 ' fill='#e05252'/> <path class='atom-9' d='M 226.7 91.5 Q 226.7 89.9, 227.5 89.0 Q 228.3 88.1, 229.8 88.1 Q 231.3 88.1, 232.1 89.0 Q 232.9 89.9, 232.9 91.5 Q 232.9 93.1, 232.1 94.0 Q 231.3 94.9, 229.8 94.9 Q 228.3 94.9, 227.5 94.0 Q 226.7 93.1, 226.7 91.5 M 229.8 94.2 Q 230.8 94.2, 231.4 93.5 Q 231.9 92.8, 231.9 91.5 Q 231.9 90.2, 231.4 89.5 Q 230.8 88.8, 229.8 88.8 Q 228.8 88.8, 228.2 89.5 Q 227.7 90.1, 227.7 91.5 Q 227.7 92.8, 228.2 93.5 Q 228.8 94.2, 229.8 94.2 ' fill='#e05252'/> <path class='atom-10' d='M 253.1 85.2 Q 254.2 85.2, 254.8 85.7 Q 255.4 86.2, 255.4 87.1 Q 255.4 88.1, 254.8 88.6 Q 254.2 89.1, 253.1 89.1 L 252.0 89.1 L 252.0 91.9 L 251.1 91.9 L 251.1 85.2 L 253.1 85.2 M 253.1 88.4 Q 253.8 88.4, 254.1 88.0 Q 254.5 87.7, 254.5 87.1 Q 254.5 86.5, 254.1 86.2 Q 253.8 85.9, 253.1 85.9 L 252.0 85.9 L 252.0 88.4 L 253.1 88.4 ' fill='#e07b24'/> <path class='atom-11' d='M 253.1 112.0 Q 253.1 110.4, 253.9 109.5 Q 254.7 108.6, 256.2 108.6 Q 257.7 108.6, 258.5 109.5 Q 259.3 110.4, 259.3 112.0 Q 259.3 113.6, 258.5 114.5 Q 257.7 115.5, 256.2 115.5 Q 254.7 115.5, 253.9 114.5 Q 253.1 113.6, 253.1 112.0 M 256.2 114.7 Q 257.2 114.7, 257.8 114.0 Q 258.3 113.3, 258.3 112.0 Q 258.3 110.7, 257.8 110.0 Q 257.2 109.3, 256.2 109.3 Q 255.2 109.3, 254.6 110.0 Q 254.1 110.7, 254.1 112.0 Q 254.1 113.3, 254.6 114.0 Q 255.2 114.7, 256.2 114.7 ' fill='#e05252'/> <path class='atom-12' d='M 247.3 65.1 Q 247.3 63.5, 248.0 62.6 Q 248.8 61.7, 250.3 61.7 Q 251.8 61.7, 252.6 62.6 Q 253.4 63.5, 253.4 65.1 Q 253.4 66.7, 252.6 67.6 Q 251.8 68.5, 250.3 68.5 Q 248.8 68.5, 248.0 67.6 Q 247.3 66.7, 247.3 65.1 M 250.3 67.8 Q 251.3 67.8, 251.9 67.1 Q 252.5 66.4, 252.5 65.1 Q 252.5 63.8, 251.9 63.1 Q 251.3 62.4, 250.3 62.4 Q 249.3 62.4, 248.7 63.1 Q 248.2 63.7, 248.2 65.1 Q 248.2 66.4, 248.7 67.1 Q 249.3 67.8, 250.3 67.8 ' fill='#e05252'/> <path class='atom-12' d='M 254.4 62.8 L 256.6 62.8 L 256.6 63.3 L 254.4 63.3 L 254.4 62.8 ' fill='#e05252'/> <path class='atom-13' d='M 273.6 85.6 Q 273.6 84.0, 274.4 83.1 Q 275.2 82.2, 276.7 82.2 Q 278.2 82.2, 279.0 83.1 Q 279.8 84.0, 279.8 85.6 Q 279.8 87.2, 279.0 88.1 Q 278.2 89.1, 276.7 89.1 Q 275.2 89.1, 274.4 88.1 Q 273.6 87.2, 273.6 85.6 M 276.7 88.3 Q 277.7 88.3, 278.3 87.6 Q 278.9 86.9, 278.9 85.6 Q 278.9 84.3, 278.3 83.6 Q 277.7 82.9, 276.7 82.9 Q 275.7 82.9, 275.1 83.6 Q 274.6 84.3, 274.6 85.6 Q 274.6 86.9, 275.1 87.6 Q 275.7 88.3, 276.7 88.3 ' fill='#e05252'/> <path class='atom-16' d='M 317.1 35.7 L 319.3 39.3 Q 319.5 39.6, 319.8 40.2 Q 320.2 40.9, 320.2 40.9 L 320.2 35.7 L 321.1 35.7 L 321.1 42.4 L 320.2 42.4 L 317.8 38.5 Q 317.6 38.1, 317.3 37.6 Q 317.0 37.0, 316.9 36.9 L 316.9 42.4 L 316.0 42.4 L 316.0 35.7 L 317.1 35.7 ' fill='#3b82f6'/> <path class='atom-16' d='M 322.4 36.9 L 323.5 36.9 L 323.5 35.7 L 324.1 35.7 L 324.1 36.9 L 325.3 36.9 L 325.3 37.4 L 324.1 37.4 L 324.1 38.6 L 323.5 38.6 L 323.5 37.4 L 322.4 37.4 L 322.4 36.9 ' fill='#3b82f6'/> <path class='atom-20' d='M 179.8 97.3 Q 179.8 95.7, 180.6 94.8 Q 181.4 93.9, 182.9 93.9 Q 184.4 93.9, 185.2 94.8 Q 185.9 95.7, 185.9 97.3 Q 185.9 99.0, 185.1 99.9 Q 184.3 100.8, 182.9 100.8 Q 181.4 100.8, 180.6 99.9 Q 179.8 99.0, 179.8 97.3 M 182.9 100.1 Q 183.9 100.1, 184.4 99.4 Q 185.0 98.7, 185.0 97.3 Q 185.0 96.0, 184.4 95.4 Q 183.9 94.7, 182.9 94.7 Q 181.9 94.7, 181.3 95.4 Q 180.7 96.0, 180.7 97.3 Q 180.7 98.7, 181.3 99.4 Q 181.9 100.1, 182.9 100.1 ' fill='#e05252'/> <path class='atom-22' d='M 217.5 113.3 Q 217.5 111.6, 218.3 110.8 Q 219.1 109.9, 220.6 109.9 Q 222.1 109.9, 222.9 110.8 Q 223.7 111.6, 223.7 113.3 Q 223.7 114.9, 222.9 115.8 Q 222.1 116.7, 220.6 116.7 Q 219.1 116.7, 218.3 115.8 Q 217.5 114.9, 217.5 113.3 M 220.6 116.0 Q 221.6 116.0, 222.2 115.3 Q 222.7 114.6, 222.7 113.3 Q 222.7 111.9, 222.2 111.3 Q 221.6 110.6, 220.6 110.6 Q 219.6 110.6, 219.0 111.3 Q 218.5 111.9, 218.5 113.3 Q 218.5 114.6, 219.0 115.3 Q 219.6 116.0, 220.6 116.0 ' fill='#e05252'/> </svg><div class="mol-cap">Phosphatidylcholine (막 인지질)</div></div>
          </div>
          <div class="steps" id="c02_mic_st">
            <div class="stp"><b>1단계 · 분산 상태</b><br>지질 꼬리 하나하나가 규칙적인 물 우리로 둘러싸여 계의 entropy가 크게 낮아요.</div>
            <div class="stp"><b>2단계 · 지질 뭉침</b><br>비극성 꼬리들이 서로 모이면 물과 닿는 소수성 표면적이 줄고, 묶여 있던 물 분자들이 자유롭게 풀려나요.</div>
            <div class="stp"><b>3단계 · micelle(마이셀) 완성</b><br>수백~수천 분자가 소수성 꼬리를 안쪽에 숨기고 친수성 머리를 바깥 물에 노출해 <b>물의 entropy를 최대화</b>하며 안정화돼요.</div>
          </div>
          <p class="read">즉 <b>hydrophobic interaction(소수성 상호작용)</b>은 비극성 기끼리의 고유한 인력이 아니라, <b>물 분자의 entropy 증가</b>가 밀어붙이는 열역학적 효과예요.</p>`
      },
      {
        s: 1,
        kw: ["van der Waals", "반데르발스", "반지름", "공유 반지름", "4 kJ/mol", "일시적 쌍극자"],
        h: `<h2>van der Waals interaction(반데르발스 상호작용)과 반지름</h2>
          <p>전하가 없는 두 원자가 아주 가까이 접근하면 전자구름의 순간적 요동이 이웃 원자에 반대 방향의 일시적 쌍극자를 유도해 약한 인력(약 <b>4 kJ/mol</b>)이 생겨요. 너무 가까워지면 전자구름 반발이 커지며, 그 한계 거리가 각 원자의 <b>van der Waals 반지름</b>이에요.</p>
          <table class="t">
            <tr><th>원소</th><th>van der Waals (nm)</th><th>공유 단일결합 (nm)</th></tr>
            <tr><td>수소 (H)</td><td>0.11</td><td>0.030</td></tr>
            <tr><td>산소 (O)</td><td>0.15</td><td>0.066</td></tr>
            <tr><td>질소 (N)</td><td>0.15</td><td>0.070</td></tr>
            <tr><td>탄소 (C)</td><td>0.17</td><td>0.077</td></tr>
            <tr><td>황 (S)</td><td>0.18</td><td>0.104</td></tr>
            <tr><td>인 (P)</td><td>0.19</td><td>0.110</td></tr>
          </table>
          <p class="read">공유결합 시에는 전자쌍 공유로 두 핵이 더 가까이 당겨져 반지름이 작아져요(예: C–C 결합길이 ≈ 0.077 + 0.077 = 0.154 nm).</p>`
      },
      {
        s: 1,
        kw: ["비공유 상호작용", "누적 효과", "효소 기질", "단백질 접힘", "항체", "물 방출"],
        h: `<h2>4대 약한 상호작용의 누적 힘이 거대분자 구조를 고정해요</h2>
          <p>C–C 공유결합(348 kJ/mol)이나 C–H 공유결합(410 kJ/mol)에 비하면 비공유결합은 하나하나가 매우 약해요. 하지만 단백질·DNA·효소–기질 복합체는 수십 개의 약한 결합이 <b>동시에 끊어져야 해리</b>되므로 누적 안정성이 엄청나게 커져요.</p>
          <div class="wpanel seq-panel" data-seq-label="다음 약한 결합" id="c02_w4_box">
            <div class="seq-head">
              <div class="seq-count">01<span>/04</span></div>
              <div class="seq-nav"></div>
            </div>
            <div class="wpanel-stack">
              <div class="wpanel-state seq-item" aria-hidden="false">
                <div class="seq-title">Hydrogen bond (수소결합)</div>
                <div class="seq-meta">~23 kJ/mol · 높은 방향성</div>
                <p style="margin:0">펩타이드 골격 사이, DNA 상보 염기쌍, 효소–기질 특이적 인식에서 정밀한 기하 구조를 결정해요.</p>
              </div>
              <div class="wpanel-state seq-item" aria-hidden="true">
                <div class="seq-title">Ionic interaction (이온 상호작용)</div>
                <div class="seq-meta">유전율 의존 · 인력과 반발력</div>
                <p style="margin:0">–NH₃⁺와 –COO⁻ 같은 반대 전하 사이 인력(또는 같은 전하 반발)으로 단백질 접힘과 기질 인식을 도와요.</p>
              </div>
              <div class="wpanel-state seq-item" aria-hidden="true">
                <div class="seq-title">Hydrophobic interaction (소수성 상호작용)</div>
                <div class="seq-meta">엔트로피 구동 · 3차원 접힘의 주동력</div>
                <p style="margin:0">비극성 아미노산 곁사슬이 단백질 내부로 모이고 막 지질이 이중층을 이루는 핵심 원동력이에요.</p>
              </div>
              <div class="wpanel-state seq-item" aria-hidden="true">
                <div class="seq-title">van der Waals interaction (반데르발스)</div>
                <div class="seq-meta">~4 kJ/mol · 표면 상보성</div>
                <p style="margin:0">효소·항체·수용체처럼 넓은 표면이 꼭 맞게 맞물릴 때 수많은 원자 쌍의 미약한 인력이 합쳐져 큰 힘을 내요.</p>
              </div>
            </div>
          </div>
          <p class="read">또한 기질이 효소 활성자리에 결합할 때 표면에 정렬돼 있던 물 분자가 방출되며 <b>entropy가 증가</b>해 복합체 형성을 강하게 밀어 줘요.</p>`
      },
      {
        s: 1,
        kw: ["결합된 물", "proton hopping", "양성자 건너뛰기", "cytochrome f", "bacteriorhodopsin", "arabinose"],
        h: `<h2>단백질 내부의 결합된 물 분자와 proton hopping</h2>
          <p>X선 결정구조나 NMR로 hemoglobin, RNA, DNA를 보면, 용매 속 자유로운 물과 달리 단백질 구조 일부처럼 <b>단단히 결합한 물 분자</b>(삼투압 비활성)가 존재해요. 이 물 분자들은 종종 필수 기능을 수행해요.</p>
          <ul>
            <li><b>proton hopping(양성자 건너뛰기)</b>: 광합성 막단백질 <b>cytochrome <i>f</i></b>(5개 물 사슬)와 광-추진 양성자 펌프 <b>bacteriorhodopsin</b>은 수소결합으로 이어진 물 사슬을 따라 양성자를 막 너머로 고속 전달해요.</li>
            <li><b>리간드 결합 다리</b>: 세균의 <b>arabinose 결합 단백질</b>에서는 5개의 물 분자가 당과 아미노산 잔기 사이를 잇는 필수 수소결합 그물망의 일부로 작동해요.</li>
          </ul>`
      },
      {
        s: 2,
        kw: ["colligative property", "총괄성", "osmotic pressure", "삼투압", "osmolarity", "오스몰농도", "van't Hoff", "반트호프"],
        h: `<h2>용질 입자 수가 결정하는 colligative property(총괄성)와 삼투압</h2>
          <p>용질은 물의 증기압, 끓는점, 어는점, 삼투압을 바꿔요. 이 네 성질은 용질의 화학적 종류가 아니라 오로지 <b>용해된 입자(분자·이온)의 수</b>에만 의존하므로 <span class="hl">colligative property(총괄성)</span>라 불러요.</p>
          <div class="eq">
            Π = icRT &nbsp;|&nbsp; Π = RT(i<sub>1</sub>c<sub>1</sub> + i<sub>2</sub>c<sub>2</sub> + …)
            <small>Π: 삼투압 · i: 반트호프 계수(비전해질 1, NaCl ≈ 2) · ic: osmolarity(오스몰농도)</small>
          </div>
          <p class="read">따라서 같은 몰농도라도 Na⁺와 Cl⁻로 해리되는 <b>NaCl은 포도당보다 삼투압이 2배</b> 커요. 반투과성 막을 사이에 두면 물은 물 농도가 높은 쪽(용질 적은 쪽)에서 낮은 쪽(용질 많은 쪽)으로 이동하는 <b>osmosis(삼투)</b>를 일으켜요.</p>`
      },
      {
        s: 2,
        w: "osmSim",
        kw: ["isotonic", "등장액", "hypertonic", "고장액", "hypotonic", "저장액", "aquaporin", "아쿠아포린", "삼투성 용해"],
        h: `<h2>세포 밖 오스몰농도에 따른 세포의 운명</h2>
          <p>형질막은 지질 이중층 단순 확산과 물 전용 통로인 <b>aquaporin(아쿠아포린)</b> 덕분에 용질보다 물에 훨씬 잘 투과해요. 외부 용액의 오스몰농도에 따라 세포가 어떻게 변하는지 차례로 확인해 보세요.</p>
          <div class="wpanel seq-panel" data-seq-label="다음 용액 조건" id="c02_osm_box">
            <div class="seq-head">
              <div class="seq-count">01<span>/03</span></div>
              <div class="seq-nav"></div>
            </div>
            <svg viewBox="0 0 380 134" aria-label="등장액 고장액 저장액에서의 세포 형태와 물 이동">
              <rect x="12" y="10" width="356" height="114" rx="6" fill="var(--card)" stroke="var(--line)"/>
              <ellipse id="c02_osm_cell" cx="190" cy="67" rx="56" ry="23" fill="var(--brand-soft)" stroke="var(--brand)" stroke-width="2.5"/>
              <text id="c02_osm_in" x="190" y="71" text-anchor="middle" fill="var(--brand)" font-size="12" font-weight="800">정상 부피</text>
              <line id="c02_osm_al" x1="82" y1="67" x2="122" y2="67" stroke="var(--ok)" stroke-width="2.5"/>
              <polygon id="c02_osm_pl" points="124,67 115,62 115,72" fill="var(--ok)"/>
              <line id="c02_osm_ar" x1="258" y1="67" x2="298" y2="67" stroke="var(--ok)" stroke-width="2.5"/>
              <polygon id="c02_osm_pr" points="256,67 265,62 265,72" fill="var(--ok)"/>
              <text id="c02_osm_lbl" x="190" y="28" text-anchor="middle" fill="var(--ink)" font-size="11.5" font-weight="700">물 유입 = 물 유출 (순이동 0)</text>
              <text id="c02_osm_out" x="190" y="112" text-anchor="middle" fill="var(--sub)" font-size="10.5">외부 오스몰농도 = 세포액</text>
            </svg>
            <div class="wpanel-stack" style="margin-top:6px">
              <div class="wpanel-state seq-item" aria-hidden="false">
                <p class="read" style="margin:0"><b>01 · isotonic(등장액)</b>: 세포 안팎의 오스몰농도가 같아 물의 순이동이 없고 세포 형태가 유지돼요.</p>
              </div>
              <div class="wpanel-state seq-item" aria-hidden="true">
                <p class="read" style="margin:0"><b>02 · hypertonic(고장액)</b>: 바깥 용질 농도가 더 높아 물이 세포 밖으로 빠져나가며 세포가 쪼그라들어요.</p>
              </div>
              <div class="wpanel-state seq-item" aria-hidden="true">
                <p class="read" style="margin:0"><b>03 · hypotonic(저장액)</b>: 바깥 용질 농도가 낮아 물이 안으로 쏟아져 들어오며 세포가 부풀어 결국 터져요(삼투성 용해).</p>
              </div>
            </div>
          </div>`
      },
      {
        s: 2,
        kw: ["세포벽", "팽압", "수축 액포", "알부민", "글리코겐", "녹말", "다당류 저장", "등장성 설탕"],
        h: `<h2>세포가 삼투성 용해를 막고 다당류로 연료를 저장하는 이유</h2>
          <p>세포 안은 생체분자와 이온 농도가 높아 늘 물이 들어오려는 삼투압에 노출돼 있어요. 생명체는 이를 네 가지 전략으로 해결해요.</p>
          <ul>
            <li><b>단단한 세포벽</b>: 세균과 식물은 팽창을 버티는 세포벽으로 파열을 막고, 식물은 이 내압(<b>팽압</b>)으로 줄기와 잎을 꼿꼿이 세워요(시든 상추는 팽압 손실).</li>
            <li><b>수축 액포와 능동 펌프</b>: 담수 원생생물은 수축 액포로 물을 퍼내고, 동물은 혈장 <b>albumin(알부민)</b>과 Na⁺ 능동 펌프로 세포외액 오스몰농도를 맞춰요.</li>
            <li><b>다당류(glycogen·녹말) 저장</b>: 삼투압은 질량이 아니라 <b>입자 수</b>에 비례해요. 포도당 1,000개를 묶은 다당류 1 g은 유리 포도당 1 mg과 같은 오스몰농도만 내므로 삼투압 폭증을 막아요.</li>
          </ul>
          <p class="read">실험실에서 mitochondria나 lysosome을 분리할 때도 삼투성 용해를 막기 위해 반드시 <b>등장성 설탕 완충액</b>을 써요.</p>`
      },
      {
        s: 2,
        tag: "약학 연결",
        kw: ["생리식염수", "0.9% NaCl", "5% 포도당", "등장성 수액", "mannitol", "만니톨", "삼투성 이뇨제", "용혈"],
        h: `<h2>정맥 수액의 등장성 설계와 삼투성 이뇨제</h2>
          <div class="box pharm">
            <div class="lbl">임상·약제학 연결</div>
            <p>혈장의 오스몰농도는 약 <b>290~300 mOsm/L</b>예요. 정맥주사 수액이나 점안액이 저장액이면 적혈구가 터지는 <b>hemolysis(용혈)</b>가, 고장액이면 혈관 통증과 세포 위축이 일어나므로 <b>0.9% 생리식염수(NaCl)</b>나 <b>5% 포도당 수액</b> 같은 등장액이 기본이에요.</p>
          </div>
          <p>반대로 삼투압 차이를 치료에 역이용하기도 해요. 뇌부종이나 급성 녹내장에서는 막을 잘 통과하지 않는 고장성 <b>mannitol(만니톨)</b>을 정맥 투여해, 조직 안의 과잉 수분을 혈관 쪽으로 끌어내려 압력을 낮춰요.</p>`
      }
    ],
    widgets: {
      osmSim(root) {
        const box = root.querySelector("#c02_osm_box");
        const cell = root.querySelector("#c02_osm_cell");
        const inTxt = root.querySelector("#c02_osm_in");
        const lbl = root.querySelector("#c02_osm_lbl");
        const outTxt = root.querySelector("#c02_osm_out");
        const al = root.querySelector("#c02_osm_al");
        const ar = root.querySelector("#c02_osm_ar");
        const pl = root.querySelector("#c02_osm_pl");
        const pr = root.querySelector("#c02_osm_pr");
        if (!box || !cell) return;
        const states = [
          { rx: 56, ry: 23, fill: "var(--brand-soft)", stroke: "var(--brand)", inT: "정상 부피", lbl: "물 유입 = 물 유출 (순이동 0)", outT: "외부 오스몰농도 = 세포액", ac: "var(--ok)", lx1: 82, lx2: 122, rx1: 258, rx2: 298, lp: "124,67 115,62 115,72", rp: "256,67 265,62 265,72" },
          { rx: 36, ry: 17, fill: "var(--gold-soft)", stroke: "var(--gold)", inT: "위축", lbl: "물이 세포 밖으로 빠져나감 (← · →)", outT: "외부 오스몰농도 > 세포액", ac: "var(--gold)", lx1: 142, lx2: 94, rx1: 238, rx2: 286, lp: "90,67 99,62 99,72", rp: "290,67 281,62 281,72" },
          { rx: 74, ry: 27, fill: "var(--bad-soft)", stroke: "var(--bad)", inT: "팽창 · 용해 위험", lbl: "물이 세포 안으로 유입됨 (→ · ←)", outT: "외부 오스몰농도 < 세포액", ac: "var(--bad)", lx1: 62, lx2: 102, rx1: 318, rx2: 278, lp: "106,67 97,62 97,72", rp: "274,67 283,62 283,72" }
        ];
        const apply = i => {
          const s = states[i] || states[0];
          cell.setAttribute("rx", s.rx);
          cell.setAttribute("ry", s.ry);
          cell.setAttribute("fill", s.fill);
          cell.setAttribute("stroke", s.stroke);
          inTxt.textContent = s.inT;
          inTxt.setAttribute("fill", s.stroke);
          lbl.textContent = s.lbl;
          outTxt.textContent = s.outT;
          al.setAttribute("stroke", s.ac); al.setAttribute("x1", s.lx1); al.setAttribute("x2", s.lx2);
          ar.setAttribute("stroke", s.ac); ar.setAttribute("x1", s.rx1); ar.setAttribute("x2", s.rx2);
          if (pl) { pl.setAttribute("points", s.lp); pl.setAttribute("fill", s.ac); }
          if (pr) { pr.setAttribute("points", s.rp); pr.setAttribute("fill", s.ac); }
        };
        box.addEventListener("seqchange", e => apply(e.detail.index));
        apply(0);
      }
    }
  },

  /* ═════════ 2.2 생물계의 pH 변화에 대한 완충 작용 ═════════ */
  {
    id: "ch02-2",
    code: "2.2",
    title: "생물계의 pH 변화에 대한 완충 작용",
    sub: "Henderson-Hasselbalch, 히스티딘, 인산염·중탄산염 완충계, 산증과 알칼리증",
    secs: [
      "pH와 Henderson-Hasselbalch",
      "세포와 혈장의 완충계",
      "효소 최적 pH와 산증·약학"
    ],
    cards: [
      {
        s: 0,
        cover: true,
        kw: ["pH", "pKa", "buffer", "완충액", "Henderson-Hasselbalch", "인산염 완충계", "중탄산염 완충계", "산증", "알칼리증"],
        h: `<div class="cover">
          <div class="badge">2.2</div>
          <h2>생물계의 pH 변화에 대한 완충 작용</h2>
          <p class="read">세포와 혈액이 어떻게 좁은 pH 범위를 지켜 내는지, 그리고 완충 균형이 깨질 때 어떤 임상 질환이 생기는지 살펴봐요.</p>
          <div class="kw"><span>Henderson-Hasselbalch</span><span>Histidine</span><span>Phosphate</span><span>Bicarbonate</span><span>Acidosis</span></div>
          <p class="read">카드 0장</p>
        </div>`
      },
      {
        s: 0,
        kw: ["pH 항상성", "이온화 상태", "pKa", "완충계", "6.9", "7.4", "7.35", "7.45"],
        h: `<h2>거의 모든 생화학 반응은 pH에 극도로 민감해요</h2>
          <p>H<sup>+</sup>가 반응에 직접 참여하지 않더라도, 효소와 기질의 해리기(아미노산의 –COOH, –NH<sub>3</sub><sup>+</sup>, 뉴클레오타이드 인산기)는 저마다 고유한 <b>pK<sub>a</sub></b>를 가져요. pH가 조금만 흔들려도 이온화 상태가 바뀌어 단백질 안정성과 효소 촉매 활성이 급변해요.</p>
          <div class="box brand">
            <div class="lbl">포유류의 pH 항상성과 첫 번째 방어선</div>
            <p>대부분 세포액과 세포외액은 <b>pH 6.9~7.4</b>, 사람 혈장은 <b>pH 7.35~7.45</b>로 엄격히 유지돼요. 이 1차 방어선이 바로 약산과 그 짝염기의 혼합물인 <span class="hl">buffer system(완충계)</span>이에요.</p>
          </div>`
      },
      {
        s: 0,
        kw: ["Henderson-Hasselbalch", "헨더슨-하셀발흐식", "짝염기", "완충 범위", "pKa ± 1"],
        h: `<h2>Henderson-Hasselbalch equation(헨더슨-하셀발흐식)</h2>
          <p>약산(HA)과 그 짝염기(A⁻)가 공존하는 용액의 pH는 산 해리 상수(pK<sub>a</sub>)와 짝염기 대 약산의 농도 비로 정확히 계산돼요.</p>
          <div class="eq">
            pH = pK<sub>a</sub> + log([A⁻] / [HA])
            <small>pH = pK<sub>a</sub>일 때 [A⁻] = [HA] (정확히 50% 이온화, 최대 완충능)</small>
          </div>
          <ul>
            <li><b>유효 완충 범위</b>: 보통 <b>pK<sub>a</sub> ± 1</b> 구간에서 산·염기 첨가에 따른 pH 변화에 가장 잘 저항해요.</li>
            <li><b>이온화 구간</b>: pK<sub>a</sub>보다 2 낮은 pH에서는 약 1%만 이온화되고, pK<sub>a</sub>보다 2 높은 pH에서는 약 99%가 이온화돼요.</li>
          </ul>`
      },
      {
        s: 0,
        kw: ["histidine", "히스티딘", "imidazole", "이미다졸", "pKa 6.0", "단백질 완충"],
        h: `<h2>단백질의 histidine(히스티딘) 곁사슬이 중성 부근을 완충해요</h2>
          <p>세포질에는 고농도의 단백질이 들어 있으며, 특히 아미노산 <b>histidine</b>의 <b>imidazole(이미다졸)</b> 곁사슬은 <b>pK<sub>a</sub> = 6.0</b>(pK<sub>1</sub> 1.8, pK<sub>3</sub> 9.2)을 가져 생리적 중성 pH 부근에서 완충 작용에 크게 기여해요.</p>
          <div class="mol-wrap"><svg class="mol-svg" viewBox="0 0 250 155" xmlns="http://www.w3.org/2000/svg"> <path class='bond-0 atom-1 atom-0' d='M 96.0,72.3 L 97.8,59.5 L 100.5,60.2 Z' style='fill:currentColor;fill-rule:evenodd;fill-opacity:1;stroke:currentColor;stroke-width:0.5px;stroke-linecap:butt;stroke-linejoin:miter;stroke-miterlimit:10;stroke-opacity:1;' /> <path class='bond-0 atom-1 atom-0' d='M 104.9,48.1 L 99.6,46.8 L 97.8,59.5 L 100.5,60.2 Z' style='fill:#3b82f6;fill-rule:evenodd;fill-opacity:1;stroke:#3b82f6;stroke-width:0.5px;stroke-linecap:butt;stroke-linejoin:miter;stroke-miterlimit:10;stroke-opacity:1;' /> <path class='bond-1 atom-1 atom-2' d='M 96.0,72.3 L 122.2,97.6' style='fill:none;fill-rule:evenodd;stroke:currentColor;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' /> <path class='bond-2 atom-2 atom-3' d='M 122.2,97.6 L 157.2,87.6' style='fill:none;fill-rule:evenodd;stroke:currentColor;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' /> <path class='bond-3 atom-3 atom-4' d='M 157.2,87.6 L 185.8,110.0' style='fill:none;fill-rule:evenodd;stroke:currentColor;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' /> <path class='bond-3 atom-3 atom-4' d='M 163.7,85.7 L 186.1,103.3' style='fill:none;fill-rule:evenodd;stroke:currentColor;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' /> <path class='bond-4 atom-4 atom-5' d='M 185.8,110.0 L 196.9,102.5' style='fill:none;fill-rule:evenodd;stroke:currentColor;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' /> <path class='bond-4 atom-4 atom-5' d='M 196.9,102.5 L 208.0,95.1' style='fill:none;fill-rule:evenodd;stroke:#3b82f6;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' /> <path class='bond-5 atom-5 atom-6' d='M 213.4,80.4 L 209.7,67.5' style='fill:none;fill-rule:evenodd;stroke:#3b82f6;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' /> <path class='bond-5 atom-5 atom-6' d='M 209.7,67.5 L 206.0,54.7' style='fill:none;fill-rule:evenodd;stroke:currentColor;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' /> <path class='bond-6 atom-6 atom-7' d='M 206.0,54.7 L 191.8,54.2' style='fill:none;fill-rule:evenodd;stroke:currentColor;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' /> <path class='bond-6 atom-6 atom-7' d='M 191.8,54.2 L 177.7,53.7' style='fill:none;fill-rule:evenodd;stroke:#3b82f6;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' /> <path class='bond-6 atom-6 atom-7' d='M 201.9,60.0 L 189.7,59.6' style='fill:none;fill-rule:evenodd;stroke:currentColor;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' /> <path class='bond-6 atom-6 atom-7' d='M 189.7,59.6 L 177.5,59.1' style='fill:none;fill-rule:evenodd;stroke:#3b82f6;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' /> <path class='bond-7 atom-1 atom-8' d='M 96.0,72.3 L 61.1,82.3' style='fill:none;fill-rule:evenodd;stroke:currentColor;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' /> <path class='bond-8 atom-8 atom-9' d='M 58.8,80.1 L 55.4,93.9' style='fill:none;fill-rule:evenodd;stroke:currentColor;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' /> <path class='bond-8 atom-8 atom-9' d='M 55.4,93.9 L 51.9,107.6' style='fill:none;fill-rule:evenodd;stroke:#e05252;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' /> <path class='bond-8 atom-8 atom-9' d='M 64.1,81.4 L 60.7,95.2' style='fill:none;fill-rule:evenodd;stroke:currentColor;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' /> <path class='bond-8 atom-8 atom-9' d='M 60.7,95.2 L 57.2,108.9' style='fill:none;fill-rule:evenodd;stroke:#e05252;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' /> <path class='bond-9 atom-8 atom-10' d='M 61.1,82.3 L 52.4,73.9' style='fill:none;fill-rule:evenodd;stroke:currentColor;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' /> <path class='bond-9 atom-8 atom-10' d='M 52.4,73.9 L 43.7,65.5' style='fill:none;fill-rule:evenodd;stroke:#e05252;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' /> <path class='bond-10 atom-7 atom-3' d='M 166.3,62.7 L 161.7,75.1' style='fill:none;fill-rule:evenodd;stroke:#3b82f6;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' /> <path class='bond-10 atom-7 atom-3' d='M 161.7,75.1 L 157.2,87.6' style='fill:none;fill-rule:evenodd;stroke:currentColor;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' /> <path d='M 97.4,73.6 L 96.0,72.3 L 94.3,72.8' style='fill:none;stroke:currentColor;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-miterlimit:10;stroke-opacity:1;' /> <path d='M 120.9,96.3 L 122.2,97.6 L 124.0,97.1' style='fill:none;stroke:currentColor;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-miterlimit:10;stroke-opacity:1;' /> <path d='M 184.4,108.9 L 185.8,110.0 L 186.4,109.6' style='fill:none;stroke:currentColor;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-miterlimit:10;stroke-opacity:1;' /> <path d='M 206.2,55.3 L 206.0,54.7 L 205.3,54.7' style='fill:none;stroke:currentColor;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-miterlimit:10;stroke-opacity:1;' /> <path d='M 62.8,81.8 L 61.1,82.3 L 60.6,81.9' style='fill:none;stroke:currentColor;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-miterlimit:10;stroke-opacity:1;' /> <path class='atom-0' d='M 102.6 31.8 L 106.0 37.3 Q 106.3 37.8, 106.8 38.8 Q 107.4 39.8, 107.4 39.8 L 107.4 31.8 L 108.8 31.8 L 108.8 42.1 L 107.4 42.1 L 103.7 36.2 Q 103.3 35.5, 102.9 34.7 Q 102.4 33.9, 102.3 33.6 L 102.3 42.1 L 101.0 42.1 L 101.0 31.8 L 102.6 31.8 ' fill='#3b82f6'/> <path class='atom-0' d='M 110.8 31.8 L 112.1 31.8 L 112.1 36.2 L 117.4 36.2 L 117.4 31.8 L 118.8 31.8 L 118.8 42.1 L 117.4 42.1 L 117.4 37.4 L 112.1 37.4 L 112.1 42.1 L 110.8 42.1 L 110.8 31.8 ' fill='#3b82f6'/> <path class='atom-0' d='M 120.8 41.8 Q 121.1 41.1, 121.7 40.8 Q 122.3 40.4, 123.1 40.4 Q 124.1 40.4, 124.7 41.0 Q 125.3 41.5, 125.3 42.5 Q 125.3 43.5, 124.5 44.5 Q 123.8 45.4, 122.3 46.5 L 125.4 46.5 L 125.4 47.3 L 120.8 47.3 L 120.8 46.6 Q 122.1 45.7, 122.8 45.1 Q 123.6 44.4, 124.0 43.8 Q 124.3 43.2, 124.3 42.6 Q 124.3 41.9, 124.0 41.5 Q 123.7 41.2, 123.1 41.2 Q 122.6 41.2, 122.2 41.4 Q 121.8 41.6, 121.6 42.1 L 120.8 41.8 ' fill='#3b82f6'/> <path class='atom-5' d='M 213.7 84.5 L 217.1 90.0 Q 217.5 90.5, 218.0 91.5 Q 218.5 92.5, 218.6 92.5 L 218.6 84.5 L 219.9 84.5 L 219.9 94.8 L 218.5 94.8 L 214.9 88.9 Q 214.5 88.2, 214.0 87.4 Q 213.6 86.6, 213.5 86.3 L 213.5 94.8 L 212.1 94.8 L 212.1 84.5 L 213.7 84.5 ' fill='#3b82f6'/> <path class='atom-5' d='M 221.9 84.5 L 223.3 84.5 L 223.3 88.9 L 228.6 88.9 L 228.6 84.5 L 230.0 84.5 L 230.0 94.8 L 228.6 94.8 L 228.6 90.1 L 223.3 90.1 L 223.3 94.8 L 221.9 94.8 L 221.9 84.5 ' fill='#3b82f6'/> <path class='atom-7' d='M 167.4 48.2 L 170.8 53.7 Q 171.1 54.2, 171.6 55.2 Q 172.2 56.2, 172.2 56.2 L 172.2 48.2 L 173.6 48.2 L 173.6 58.5 L 172.2 58.5 L 168.5 52.6 Q 168.1 51.9, 167.7 51.1 Q 167.2 50.3, 167.1 50.0 L 167.1 58.5 L 165.7 58.5 L 165.7 48.2 L 167.4 48.2 ' fill='#3b82f6'/> <path class='atom-9' d='M 47.5 117.6 Q 47.5 115.1, 48.7 113.8 Q 50.0 112.4, 52.2 112.4 Q 54.5 112.4, 55.7 113.8 Q 57.0 115.1, 57.0 117.6 Q 57.0 120.1, 55.7 121.6 Q 54.5 123.0, 52.2 123.0 Q 50.0 123.0, 48.7 121.6 Q 47.5 120.1, 47.5 117.6 M 52.2 121.8 Q 53.8 121.8, 54.7 120.8 Q 55.5 119.7, 55.5 117.6 Q 55.5 115.6, 54.7 114.6 Q 53.8 113.5, 52.2 113.5 Q 50.7 113.5, 49.8 114.6 Q 49.0 115.6, 49.0 117.6 Q 49.0 119.7, 49.8 120.8 Q 50.7 121.8, 52.2 121.8 ' fill='#e05252'/> <path class='atom-10' d='M 20.0 51.9 L 21.4 51.9 L 21.4 56.3 L 26.7 56.3 L 26.7 51.9 L 28.1 51.9 L 28.1 62.2 L 26.7 62.2 L 26.7 57.4 L 21.4 57.4 L 21.4 62.2 L 20.0 62.2 L 20.0 51.9 ' fill='#e05252'/> <path class='atom-10' d='M 30.2 57.0 Q 30.2 54.6, 31.4 53.2 Q 32.6 51.8, 34.9 51.8 Q 37.2 51.8, 38.4 53.2 Q 39.6 54.6, 39.6 57.0 Q 39.6 59.5, 38.4 61.0 Q 37.2 62.4, 34.9 62.4 Q 32.6 62.4, 31.4 61.0 Q 30.2 59.5, 30.2 57.0 M 34.9 61.2 Q 36.5 61.2, 37.3 60.2 Q 38.2 59.1, 38.2 57.0 Q 38.2 55.0, 37.3 54.0 Q 36.5 53.0, 34.9 53.0 Q 33.3 53.0, 32.5 54.0 Q 31.6 55.0, 31.6 57.0 Q 31.6 59.1, 32.5 60.2 Q 33.3 61.2, 34.9 61.2 ' fill='#e05252'/> </svg><div class="mol-cap">L-Histidine: imidazole 고리(pKₐ 6.0)가 H⁺를 주고받으며 완충 작용을 해요</div></div>
          <div class="box">
            <div class="lbl">pH 7.3에서 히스티딘 이미다졸기의 이온화 계산</div>
            <p>7.3 = 6.0 + log([His]/[HisH⁺]) → log 비 = 1.3 → <b>[His] : [HisH⁺] ≈ 20 : 1</b>. 즉 약 <b>95.2%</b>는 탈양성자형(His), 약 <b>4.8%</b>는 양성자화형(HisH⁺)으로 존재해요.</p>
          </div>
          <p class="read">이 밖에도 세포액의 ATP·뉴클레오타이드, 식물 액포의 유기산, 소변(요)의 암모니아가 각 구획의 완충제로 일해요.</p>`
      },
      {
        s: 1,
        w: "bufCalc",
        kw: ["phosphate buffer", "인산염 완충계", "H2PO4-", "HPO4 2-", "6.86", "세포질 완충"],
        h: `<h2>세포질의 핵심 방어선: phosphate buffer system(인산염 완충계)</h2>
          <p>모든 세포의 세포질에서는 양성자 주개 <b>H<sub>2</sub>PO<sub>4</sub>⁻</b>와 양성자 받개 <b>HPO<sub>4</sub>²⁻</b> 쌍(<b>pK<sub>a</sub> = 6.86</b>)이 핵심 완충계로 작동해요. 유효 완충 범위가 <b>pH 5.9~7.9</b>로 세포질 pH(6.9~7.4)에 정확히 들어맞아요.</p>
          <div class="wpanel" id="c02_buf_box">
            <div class="sl">
              <label><span>강산(−) / 강염기(+) 첨가량 (1 L당)</span><span id="c02_buf_add">+10.0 mmol OH⁻</span></label>
              <input id="c02_buf_in" type="range" min="-20" max="20" step="2" value="10">
            </div>
            <div class="two keep" style="margin-top:8px">
              <div class="box brand">
                <div class="lbl">0.10 M 인산염 완충액 (초기 pH 7.0)</div>
                <h3 id="c02_buf_p">pH 7.20</h3>
                <p id="c02_buf_r">비율 [HPO₄²⁻]/[H₂PO₄⁻] = 2.13</p>
              </div>
              <div class="box gold">
                <div class="lbl">순수한 물 (초기 pH 7.0)</div>
                <h3 id="c02_wat_p">pH 12.00</h3>
                <p id="c02_wat_d">완충제 없어 pH가 극단적으로 폭변해요</p>
              </div>
            </div>
          </div>
          <p class="read">10 mmol의 NaOH를 넣었을 때 순수한 물은 pH 7에서 <b>12</b>로 치솟지만, 인산염 완충액은 <b>7.0에서 7.2</b>로 단 0.2만 변해요.</p>`
      },
      {
        s: 1,
        kw: ["bicarbonate buffer", "중탄산염 완충계", "H2CO3", "HCO3-", "CO2", "폐", "3단계 평형"],
        h: `<h2>혈장의 주력 완충계: bicarbonate buffer system(중탄산염 완충계)</h2>
          <p>혈장에서는 탄산(<b>H<sub>2</sub>CO<sub>3</sub></b>)과 중탄산염(<b>HCO<sub>3</sub>⁻</b>)이 완충계를 이뤄요. 특이한 점은 H<sub>2</sub>CO<sub>3</sub>가 혈액에 녹은 <b>CO<sub>2</sub>(d)</b>와, 그리고 다시 폐 공기 공간의 기체 <b>CO<sub>2</sub>(g)</b>와 <b>3단계 가역 평형</b>으로 연결된다는 거예요.</p>
          <div class="diagram">
            <svg viewBox="0 0 400 130" aria-label="혈장 중탄산염 완충계와 폐 이산화탄소 3단계 평형">
              <rect x="10" y="16" width="110" height="62" rx="4" fill="var(--surf)" stroke="var(--line-strong)"/>
              <text x="65" y="42" text-anchor="middle" fill="var(--ink)" font-size="12" font-weight="800">CO₂(g)</text>
              <text x="65" y="61" text-anchor="middle" fill="var(--sub)" font-size="10.5">폐 공기 공간</text>
              <line x1="126" y1="47" x2="154" y2="47" stroke="var(--brand)" stroke-width="2.2"/>
              <text x="140" y="36" text-anchor="middle" fill="var(--brand)" font-size="10" font-weight="700">⇄</text>
              <rect x="160" y="16" width="102" height="62" rx="4" fill="var(--brand-soft)" stroke="var(--brand)"/>
              <text x="211" y="42" text-anchor="middle" fill="var(--brand)" font-size="12" font-weight="800">CO₂(d)+H₂O</text>
              <text x="211" y="61" text-anchor="middle" fill="var(--ink)" font-size="10.5">⇄ H₂CO₃</text>
              <line x1="268" y1="47" x2="296" y2="47" stroke="var(--brand)" stroke-width="2.2"/>
              <text x="282" y="36" text-anchor="middle" fill="var(--brand)" font-size="10" font-weight="700">⇄</text>
              <rect x="302" y="16" width="88" height="62" rx="4" fill="var(--ok-soft)" stroke="var(--ok)"/>
              <text x="346" y="42" text-anchor="middle" fill="var(--ok)" font-size="12" font-weight="800">H⁺ + HCO₃⁻</text>
              <text x="346" y="61" text-anchor="middle" fill="var(--ink)" font-size="10.5">혈장 완충</text>
              <text x="200" y="106" text-anchor="middle" fill="var(--sub)" font-size="11" font-weight="700">혈장 pH는 액체 [HCO₃⁻]와 폐 기체 pCO₂의 균형으로 결정돼요</text>
            </svg>
          </div>`
      },
      {
        s: 1,
        kw: ["pKcombined", "6.1", "3.57", "24 mM", "1.2 mM", "20:1", "pCO2", "4.8 kPa"],
        h: `<h2>pK<sub>a</sub>가 3.57인 탄산이 왜 혈장 pH 7.4를 지킬 수 있을까요?</h2>
          <p>순수 H<sub>2</sub>CO<sub>3</sub>의 pK<sub>a</sub>는 3.57로 pH 7.4와 너무 멀어 보여요. 이 역설의 해답은 혈액에 훨씬 많이 녹아 있는 <b>CO<sub>2</sub>(d) 저장고</b>가 H<sub>2</sub>CO<sub>3</sub>와 빠르게 평형을 이루기 때문이에요.</p>
          <div class="eq">
            K<sub>combined</sub> = K<sub>h</sub> · K<sub>a</sub> = 8.1 × 10⁻⁷ &nbsp;→&nbsp; pK<sub>combined</sub> = 6.1
            <small>K<sub>h</sub> = [H₂CO₃]/[CO₂(d)] = 3.0 × 10⁻³, K<sub>a</sub> = 2.7 × 10⁻⁴</small>
          </div>
          <div class="box brand">
            <div class="lbl">정상 동맥혈 pH 7.4 계산 (폐 pCO₂ = 4.8 kPa)</div>
            <p>임상에서는 CO<sub>2</sub>(d)를 짝산으로 보고 pK<sub>a</sub> = <b>6.1</b>을 써요. 정상 혈장에서 [HCO<sub>3</sub>⁻] ≈ <b>24 mM</b>, 용존 CO<sub>2</sub>(d) ≈ <b>1.2 mM</b>이므로 비율이 <b>20 : 1</b>이 되고, <b>pH = 6.1 + log 20 ≈ 7.4</b>가 유지돼요.</p>
          </div>`
      },
      {
        s: 1,
        kw: ["호흡 조절", "뇌간", "과호흡", "hyperventilation", "alkalosis", "알칼리증", "종이봉투"],
        h: `<h2>호흡이 혈액 pH를 초 단위로 조절해요: alkalosis(알칼리증)</h2>
          <p>격렬한 운동으로 근육에서 젖산(H⁺)이 쏟아지면, H⁺가 HCO<sub>3</sub>⁻와 만나 H<sub>2</sub>CO<sub>3</sub> → CO<sub>2</sub>(d)로 바뀌고 폐 호흡으로 빠져나가요. 뇌간은 혈중 pCO<sub>2</sub> 상승이나 pH 저하를 감지해 깊고 빠른 호흡을 촉진해요.</p>
          <div class="box gold">
            <div class="lbl">과호흡과 alkalosis(알칼리증)</div>
            <p>스트레스·불안으로 급격히 숨을 쉬면 CO<sub>2</sub>가 과도하게 빠져나가 혈장 pH가 <b>7.45 이상</b>으로 올라가는 <span class="hl">alkalosis(알칼리증)</span>가 생겨요(현기증, 두통, 무력감, 졸도). 가벼운 경우 종이봉투에 잠시 숨을 내쉬어 CO<sub>2</sub>가 풍부한 공기를 다시 들이마시면 혈액 pH가 정상으로 내려와요.</p>
          </div>`
      },
      {
        s: 2,
        kw: ["optimal pH", "최적 pH", "pepsin", "펩신", "trypsin", "트립신", "alkaline phosphatase", "알칼리성 인산염분해효소"],
        h: `<h2>효소마다 최대 활성을 내는 optimal pH(최적 pH)가 달라요</h2>
          <p>효소는 각자 일하는 생체 구획의 pH에 맞춰 진화했어요. 고유한 <b>optimal pH(최적 pH)</b>에서 조금만 벗어나도 활성자리 아미노산의 이온화 상태가 바뀌어 촉매 활성이 급격히 떨어져요.</p>
          <div class="diagram">
            <svg viewBox="0 0 390 164" aria-label="펩신 트립신 알칼리성 인산염분해효소의 최적 pH 곡선">
              <line x1="42" y1="126" x2="368" y2="126" stroke="var(--sub)" stroke-width="1.5"/>
              <line x1="42" y1="30" x2="42" y2="126" stroke="var(--sub)" stroke-width="1.5"/>
              <path d="M 48,50 Q 66,34 86,52 Q 116,90 156,124" fill="none" stroke="var(--bad)" stroke-width="2.6"/>
              <path d="M 104,124 Q 182,38 226,40 Q 270,42 314,122" fill="none" stroke="var(--brand)" stroke-width="2.6"/>
              <path d="M 182,124 Q 260,52 302,40 Q 338,34 360,66" fill="none" stroke="var(--ok)" stroke-width="2.6"/>
              <text x="12" y="19" text-anchor="start" fill="var(--sub)" font-size="10" font-weight="700">활성(%)</text>
              <text x="108" y="19" text-anchor="middle" fill="var(--bad)" font-size="11" font-weight="800">Pepsin (~1.5)</text>
              <text x="224" y="19" text-anchor="middle" fill="var(--brand)" font-size="11" font-weight="800">Trypsin (~6.5)</text>
              <text x="332" y="19" text-anchor="middle" fill="var(--ok)" font-size="11" font-weight="800">ALP (~8.5)</text>
              <text x="48" y="142" text-anchor="middle" fill="var(--sub)" font-size="10">1</text>
              <text x="122" y="142" text-anchor="middle" fill="var(--sub)" font-size="10">3</text>
              <text x="196" y="142" text-anchor="middle" fill="var(--sub)" font-size="10">5</text>
              <text x="270" y="142" text-anchor="middle" fill="var(--sub)" font-size="10">7</text>
              <text x="344" y="142" text-anchor="middle" fill="var(--sub)" font-size="10">9</text>
              <text x="206" y="157" text-anchor="middle" fill="var(--ink)" font-size="10.5" font-weight="700">pH</text>
            </svg>
          </div>
          <p class="read">위액의 <b>pepsin</b>은 pH 1.5 이하, 소장의 <b>trypsin</b>은 중성 부근, 뼈 광물침착을 돕는 <b>alkaline phosphatase(ALP)</b>는 약알칼리에서 최대 활성을 보여요.</p>`
      },
      {
        s: 2,
        kw: ["acidosis", "산증", "ketoacidosis", "케톤산증", "당뇨병", "beta-hydroxybutyrate", "acetoacetate", "중탄산염 정맥주사"],
        h: `<h2>당뇨병 방치와 치명적인 acidosis(산증)</h2>
          <p>인슐린 부족·저항성으로 포도당을 못 쓰게 된 당뇨병 환자는 저장 지방산을 과다 분해하면서 두 카복실산인 <b>β-hydroxybutyrate</b>와 <b>acetoacetate</b>를 대량 축적해요(혈장 90 mg/100 mL, 요 5 g/24h; 정상은 각각 3 mg/100 mL, 125 mg/24h 이하).</p>
          <div class="mol-grid">
            <div class="mol-wrap"><svg class="mol-svg" viewBox="0 0 240 145" xmlns="http://www.w3.org/2000/svg"> <path class='bond-0 atom-1 atom-0' d='M 81.4,81.8 L 49.1,103.8 L 46.2,98.7 Z' style='fill:currentColor;fill-rule:evenodd;fill-opacity:1;stroke:currentColor;stroke-width:0.5px;stroke-linecap:butt;stroke-linejoin:miter;stroke-miterlimit:10;stroke-opacity:1;' /> <path class='bond-1 atom-1 atom-2' d='M 81.4,81.8 L 81.4,67.3' style='fill:none;fill-rule:evenodd;stroke:currentColor;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' /> <path class='bond-1 atom-1 atom-2' d='M 81.4,67.3 L 81.4,52.9' style='fill:none;fill-rule:evenodd;stroke:#e05252;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' /> <path class='bond-2 atom-1 atom-3' d='M 81.4,81.8 L 115.2,101.3' style='fill:none;fill-rule:evenodd;stroke:currentColor;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' /> <path class='bond-3 atom-3 atom-4' d='M 115.2,101.3 L 149.0,81.8' style='fill:none;fill-rule:evenodd;stroke:currentColor;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' /> <path class='bond-4 atom-4 atom-5' d='M 151.9,83.5 L 151.9,68.2' style='fill:none;fill-rule:evenodd;stroke:currentColor;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' /> <path class='bond-4 atom-4 atom-5' d='M 151.9,68.2 L 151.9,52.9' style='fill:none;fill-rule:evenodd;stroke:#e05252;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' /> <path class='bond-4 atom-4 atom-5' d='M 146.1,83.5 L 146.1,68.2' style='fill:none;fill-rule:evenodd;stroke:currentColor;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' /> <path class='bond-4 atom-4 atom-5' d='M 146.1,68.2 L 146.1,52.9' style='fill:none;fill-rule:evenodd;stroke:#e05252;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' /> <path class='bond-5 atom-4 atom-6' d='M 149.0,81.8 L 161.1,88.8' style='fill:none;fill-rule:evenodd;stroke:currentColor;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' /> <path class='bond-5 atom-4 atom-6' d='M 161.1,88.8 L 173.3,95.8' style='fill:none;fill-rule:evenodd;stroke:#e05252;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' /> <path d='M 81.4,81.0 L 81.4,81.8 L 83.1,82.7' style='fill:none;stroke:currentColor;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-miterlimit:10;stroke-opacity:1;' /> <path d='M 113.5,100.3 L 115.2,101.3 L 116.9,100.3' style='fill:none;stroke:currentColor;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-miterlimit:10;stroke-opacity:1;' /> <path d='M 147.3,82.7 L 149.0,81.8 L 149.6,82.1' style='fill:none;stroke:currentColor;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-miterlimit:10;stroke-opacity:1;' /> <path class='atom-2' d='M 76.4 42.8 Q 76.4 40.1, 77.7 38.7 Q 79.0 37.2, 81.4 37.2 Q 83.9 37.2, 85.2 38.7 Q 86.5 40.1, 86.5 42.8 Q 86.5 45.5, 85.2 47.0 Q 83.9 48.5, 81.4 48.5 Q 79.0 48.5, 77.7 47.0 Q 76.4 45.5, 76.4 42.8 M 81.4 47.3 Q 83.1 47.3, 84.0 46.1 Q 85.0 45.0, 85.0 42.8 Q 85.0 40.6, 84.0 39.5 Q 83.1 38.4, 81.4 38.4 Q 79.8 38.4, 78.8 39.5 Q 77.9 40.6, 77.9 42.8 Q 77.9 45.0, 78.8 46.1 Q 79.8 47.3, 81.4 47.3 ' fill='#e05252'/> <path class='atom-2' d='M 88.2 37.3 L 89.7 37.3 L 89.7 42.0 L 95.4 42.0 L 95.4 37.3 L 96.9 37.3 L 96.9 48.3 L 95.4 48.3 L 95.4 43.2 L 89.7 43.2 L 89.7 48.3 L 88.2 48.3 L 88.2 37.3 ' fill='#e05252'/> <path class='atom-5' d='M 143.9 42.8 Q 143.9 40.1, 145.2 38.7 Q 146.5 37.2, 149.0 37.2 Q 151.4 37.2, 152.8 38.7 Q 154.1 40.1, 154.1 42.8 Q 154.1 45.5, 152.7 47.0 Q 151.4 48.5, 149.0 48.5 Q 146.6 48.5, 145.2 47.0 Q 143.9 45.5, 143.9 42.8 M 149.0 47.3 Q 150.7 47.3, 151.6 46.1 Q 152.5 45.0, 152.5 42.8 Q 152.5 40.6, 151.6 39.5 Q 150.7 38.4, 149.0 38.4 Q 147.3 38.4, 146.4 39.5 Q 145.5 40.6, 145.5 42.8 Q 145.5 45.0, 146.4 46.1 Q 147.3 47.3, 149.0 47.3 ' fill='#e05252'/> <path class='atom-6' d='M 177.7 101.3 Q 177.7 98.6, 179.0 97.2 Q 180.3 95.7, 182.8 95.7 Q 185.2 95.7, 186.5 97.2 Q 187.8 98.6, 187.8 101.3 Q 187.8 104.0, 186.5 105.5 Q 185.2 107.0, 182.8 107.0 Q 180.3 107.0, 179.0 105.5 Q 177.7 104.0, 177.7 101.3 M 182.8 105.8 Q 184.5 105.8, 185.4 104.6 Q 186.3 103.5, 186.3 101.3 Q 186.3 99.1, 185.4 98.0 Q 184.5 96.9, 182.8 96.9 Q 181.1 96.9, 180.2 98.0 Q 179.3 99.1, 179.3 101.3 Q 179.3 103.5, 180.2 104.6 Q 181.1 105.8, 182.8 105.8 ' fill='#e05252'/> <path class='atom-6' d='M 189.4 97.5 L 193.2 97.5 L 193.2 98.3 L 189.4 98.3 L 189.4 97.5 ' fill='#e05252'/> </svg><div class="mol-cap">β-Hydroxybutyrate</div></div>
            <div class="mol-wrap"><svg class="mol-svg" viewBox="0 0 240 145" xmlns="http://www.w3.org/2000/svg"> <path class='bond-0 atom-0 atom-1' d='M 46.9,101.3 L 80.7,81.8' style='fill:none;fill-rule:evenodd;stroke:currentColor;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' /> <path class='bond-1 atom-1 atom-2' d='M 83.6,83.5 L 83.6,68.2' style='fill:none;fill-rule:evenodd;stroke:currentColor;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' /> <path class='bond-1 atom-1 atom-2' d='M 83.6,68.2 L 83.6,52.9' style='fill:none;fill-rule:evenodd;stroke:#e05252;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' /> <path class='bond-1 atom-1 atom-2' d='M 77.8,83.5 L 77.8,68.2' style='fill:none;fill-rule:evenodd;stroke:currentColor;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' /> <path class='bond-1 atom-1 atom-2' d='M 77.8,68.2 L 77.8,52.9' style='fill:none;fill-rule:evenodd;stroke:#e05252;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' /> <path class='bond-2 atom-1 atom-3' d='M 80.7,81.8 L 114.5,101.3' style='fill:none;fill-rule:evenodd;stroke:currentColor;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' /> <path class='bond-3 atom-3 atom-4' d='M 114.5,101.3 L 148.3,81.8' style='fill:none;fill-rule:evenodd;stroke:currentColor;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' /> <path class='bond-4 atom-4 atom-5' d='M 151.2,83.5 L 151.2,68.2' style='fill:none;fill-rule:evenodd;stroke:currentColor;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' /> <path class='bond-4 atom-4 atom-5' d='M 151.2,68.2 L 151.2,52.9' style='fill:none;fill-rule:evenodd;stroke:#e05252;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' /> <path class='bond-4 atom-4 atom-5' d='M 145.3,83.5 L 145.3,68.2' style='fill:none;fill-rule:evenodd;stroke:currentColor;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' /> <path class='bond-4 atom-4 atom-5' d='M 145.3,68.2 L 145.3,52.9' style='fill:none;fill-rule:evenodd;stroke:#e05252;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' /> <path class='bond-5 atom-4 atom-6' d='M 148.3,81.8 L 160.4,88.8' style='fill:none;fill-rule:evenodd;stroke:currentColor;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' /> <path class='bond-5 atom-4 atom-6' d='M 160.4,88.8 L 172.6,95.8' style='fill:none;fill-rule:evenodd;stroke:#e05252;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' /> <path d='M 79.0,82.7 L 80.7,81.8 L 82.4,82.7' style='fill:none;stroke:currentColor;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-miterlimit:10;stroke-opacity:1;' /> <path d='M 112.8,100.3 L 114.5,101.3 L 116.2,100.3' style='fill:none;stroke:currentColor;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-miterlimit:10;stroke-opacity:1;' /> <path d='M 146.6,82.7 L 148.3,81.8 L 148.9,82.1' style='fill:none;stroke:currentColor;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-miterlimit:10;stroke-opacity:1;' /> <path class='atom-2' d='M 75.6 42.8 Q 75.6 40.1, 77.0 38.7 Q 78.3 37.2, 80.7 37.2 Q 83.2 37.2, 84.5 38.7 Q 85.8 40.1, 85.8 42.8 Q 85.8 45.5, 84.5 47.0 Q 83.1 48.5, 80.7 48.5 Q 78.3 48.5, 77.0 47.0 Q 75.6 45.5, 75.6 42.8 M 80.7 47.3 Q 82.4 47.3, 83.3 46.1 Q 84.2 45.0, 84.2 42.8 Q 84.2 40.6, 83.3 39.5 Q 82.4 38.4, 80.7 38.4 Q 79.0 38.4, 78.1 39.5 Q 77.2 40.6, 77.2 42.8 Q 77.2 45.0, 78.1 46.1 Q 79.0 47.3, 80.7 47.3 ' fill='#e05252'/> <path class='atom-5' d='M 143.2 42.8 Q 143.2 40.1, 144.5 38.7 Q 145.8 37.2, 148.3 37.2 Q 150.7 37.2, 152.0 38.7 Q 153.3 40.1, 153.3 42.8 Q 153.3 45.5, 152.0 47.0 Q 150.7 48.5, 148.3 48.5 Q 145.8 48.5, 144.5 47.0 Q 143.2 45.5, 143.2 42.8 M 148.3 47.3 Q 149.9 47.3, 150.9 46.1 Q 151.8 45.0, 151.8 42.8 Q 151.8 40.6, 150.9 39.5 Q 149.9 38.4, 148.3 38.4 Q 146.6 38.4, 145.7 39.5 Q 144.8 40.6, 144.8 42.8 Q 144.8 45.0, 145.7 46.1 Q 146.6 47.3, 148.3 47.3 ' fill='#e05252'/> <path class='atom-6' d='M 177.0 101.3 Q 177.0 98.6, 178.3 97.2 Q 179.6 95.7, 182.0 95.7 Q 184.5 95.7, 185.8 97.2 Q 187.1 98.6, 187.1 101.3 Q 187.1 104.0, 185.8 105.5 Q 184.5 107.0, 182.0 107.0 Q 179.6 107.0, 178.3 105.5 Q 177.0 104.0, 177.0 101.3 M 182.0 105.8 Q 183.7 105.8, 184.6 104.6 Q 185.5 103.5, 185.5 101.3 Q 185.5 99.1, 184.6 98.0 Q 183.7 96.9, 182.0 96.9 Q 180.4 96.9, 179.4 98.0 Q 178.5 99.1, 178.5 101.3 Q 178.5 103.5, 179.4 104.6 Q 180.4 105.8, 182.0 105.8 ' fill='#e05252'/> <path class='atom-6' d='M 188.7 97.5 L 192.5 97.5 L 192.5 98.3 L 188.7 98.3 L 188.7 97.5 ' fill='#e05252'/> </svg><div class="mol-cap">Acetoacetate</div></div>
          </div>
          <p>이 산들의 해리로 혈장 pH가 <b>7.35 미만</b>으로 떨어지면 <span class="hl">acidosis(산증)</span>가 발생해 오심·구토·혼수·경련에 이르러요. 기아, 심한 운동(젖산), 신부전(HCO<sub>3</sub>⁻ 조절 저하), 폐질환(CO<sub>2</sub> 배출 저하)도 산증을 일으켜요.</p>
          <p class="read">치료는 원인 교정(인슐린, 항생제·스테로이드)이 기본이며, 심한 산증에는 <b>중탄산염(NaHCO<sub>3</sub>) 정맥주사</b>로 pCO<sub>2</sub> 변동 없이 [HCO<sub>3</sub>⁻]를 높여 pH를 올려요.</p>`
      },
      {
        s: 2,
        tag: "약학 연결",
        kw: ["aspirin", "아스피린", "pKa 3.5", "약물 흡수", "이온 포획", "ion trapping", "지용성"],
        h: `<h2>Henderson-Hasselbalch 식이 약물의 흡수(이온 포획)를 예측해요</h2>
          <div class="mol-wrap"><svg class="mol-svg" viewBox="0 0 250 165" xmlns="http://www.w3.org/2000/svg"> <path class='bond-0 atom-0 atom-1' d='M 216.2,111.8 L 188.9,87.1' style='fill:none;fill-rule:evenodd;stroke:currentColor;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' /> <path class='bond-1 atom-1 atom-2' d='M 191.2,89.3 L 194.2,75.3' style='fill:none;fill-rule:evenodd;stroke:currentColor;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' /> <path class='bond-1 atom-1 atom-2' d='M 194.2,75.3 L 197.2,61.3' style='fill:none;fill-rule:evenodd;stroke:#e05252;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' /> <path class='bond-1 atom-1 atom-2' d='M 185.8,88.1 L 188.8,74.1' style='fill:none;fill-rule:evenodd;stroke:currentColor;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' /> <path class='bond-1 atom-1 atom-2' d='M 188.8,74.1 L 191.8,60.2' style='fill:none;fill-rule:evenodd;stroke:#e05252;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' /> <path class='bond-2 atom-1 atom-3' d='M 188.9,87.1 L 175.8,91.4' style='fill:none;fill-rule:evenodd;stroke:currentColor;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' /> <path class='bond-2 atom-1 atom-3' d='M 175.8,91.4 L 162.8,95.6' style='fill:none;fill-rule:evenodd;stroke:#e05252;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' /> <path class='bond-3 atom-3 atom-4' d='M 144.9,90.4 L 135.8,82.1' style='fill:none;fill-rule:evenodd;stroke:#e05252;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' /> <path class='bond-3 atom-3 atom-4' d='M 135.8,82.1 L 126.6,73.8' style='fill:none;fill-rule:evenodd;stroke:currentColor;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' /> <path class='bond-4 atom-4 atom-5' d='M 126.6,73.8 L 134.3,37.8' style='fill:none;fill-rule:evenodd;stroke:currentColor;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' /> <path class='bond-4 atom-4 atom-5' d='M 121.8,69.6 L 128.2,39.8' style='fill:none;fill-rule:evenodd;stroke:currentColor;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' /> <path class='bond-5 atom-5 atom-6' d='M 134.3,37.8 L 106.9,13.2' style='fill:none;fill-rule:evenodd;stroke:currentColor;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' /> <path class='bond-6 atom-6 atom-7' d='M 106.9,13.2 L 71.9,24.5' style='fill:none;fill-rule:evenodd;stroke:currentColor;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' /> <path class='bond-6 atom-6 atom-7' d='M 105.6,19.4 L 76.7,28.8' style='fill:none;fill-rule:evenodd;stroke:currentColor;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' /> <path class='bond-7 atom-7 atom-8' d='M 71.9,24.5 L 64.3,60.5' style='fill:none;fill-rule:evenodd;stroke:currentColor;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' /> <path class='bond-8 atom-8 atom-9' d='M 64.3,60.5 L 91.6,85.1' style='fill:none;fill-rule:evenodd;stroke:currentColor;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' /> <path class='bond-8 atom-8 atom-9' d='M 70.3,58.5 L 92.9,78.9' style='fill:none;fill-rule:evenodd;stroke:currentColor;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' /> <path class='bond-9 atom-9 atom-10' d='M 91.6,85.1 L 83.9,121.1' style='fill:none;fill-rule:evenodd;stroke:currentColor;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' /> <path class='bond-10 atom-10 atom-11' d='M 80.8,122.1 L 90.6,130.9' style='fill:none;fill-rule:evenodd;stroke:currentColor;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' /> <path class='bond-10 atom-10 atom-11' d='M 90.6,130.9 L 100.4,139.8' style='fill:none;fill-rule:evenodd;stroke:#e05252;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' /> <path class='bond-10 atom-10 atom-11' d='M 84.5,118.0 L 94.3,126.8' style='fill:none;fill-rule:evenodd;stroke:currentColor;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' /> <path class='bond-10 atom-10 atom-11' d='M 94.3,126.8 L 104.1,135.7' style='fill:none;fill-rule:evenodd;stroke:#e05252;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' /> <path class='bond-11 atom-10 atom-12' d='M 83.9,121.1 L 70.9,125.3' style='fill:none;fill-rule:evenodd;stroke:currentColor;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' /> <path class='bond-11 atom-10 atom-12' d='M 70.9,125.3 L 57.8,129.6' style='fill:none;fill-rule:evenodd;stroke:#e05252;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' /> <path class='bond-12 atom-9 atom-4' d='M 91.6,85.1 L 126.6,73.8' style='fill:none;fill-rule:evenodd;stroke:currentColor;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' /> <path d='M 190.2,88.4 L 188.9,87.1 L 188.2,87.3' style='fill:none;stroke:currentColor;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-miterlimit:10;stroke-opacity:1;' /> <path d='M 133.9,39.6 L 134.3,37.8 L 132.9,36.6' style='fill:none;stroke:currentColor;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-miterlimit:10;stroke-opacity:1;' /> <path d='M 108.3,14.4 L 106.9,13.2 L 105.2,13.8' style='fill:none;stroke:currentColor;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-miterlimit:10;stroke-opacity:1;' /> <path d='M 73.7,24.0 L 71.9,24.5 L 71.6,26.3' style='fill:none;stroke:currentColor;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-miterlimit:10;stroke-opacity:1;' /> <path d='M 64.6,58.7 L 64.3,60.5 L 65.6,61.7' style='fill:none;stroke:currentColor;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-miterlimit:10;stroke-opacity:1;' /> <path d='M 84.3,119.3 L 83.9,121.1 L 83.2,121.3' style='fill:none;stroke:currentColor;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-miterlimit:10;stroke-opacity:1;' /> <path class='atom-2' d='M 191.8 51.2 Q 191.8 48.7, 193.0 47.3 Q 194.3 45.9, 196.6 45.9 Q 198.9 45.9, 200.1 47.3 Q 201.4 48.7, 201.4 51.2 Q 201.4 53.7, 200.1 55.2 Q 198.8 56.6, 196.6 56.6 Q 194.3 56.6, 193.0 55.2 Q 191.8 53.7, 191.8 51.2 M 196.6 55.4 Q 198.2 55.4, 199.0 54.4 Q 199.9 53.3, 199.9 51.2 Q 199.9 49.1, 199.0 48.1 Q 198.2 47.1, 196.6 47.1 Q 195.0 47.1, 194.1 48.1 Q 193.3 49.1, 193.3 51.2 Q 193.3 53.3, 194.1 54.4 Q 195.0 55.4, 196.6 55.4 ' fill='#e05252'/> <path class='atom-3' d='M 149.1 98.5 Q 149.1 96.0, 150.3 94.6 Q 151.6 93.2, 153.9 93.2 Q 156.2 93.2, 157.4 94.6 Q 158.7 96.0, 158.7 98.5 Q 158.7 101.0, 157.4 102.5 Q 156.2 103.9, 153.9 103.9 Q 151.6 103.9, 150.3 102.5 Q 149.1 101.0, 149.1 98.5 M 153.9 102.7 Q 155.5 102.7, 156.3 101.7 Q 157.2 100.6, 157.2 98.5 Q 157.2 96.5, 156.3 95.4 Q 155.5 94.4, 153.9 94.4 Q 152.3 94.4, 151.4 95.4 Q 150.6 96.4, 150.6 98.5 Q 150.6 100.6, 151.4 101.7 Q 152.3 102.7, 153.9 102.7 ' fill='#e05252'/> <path class='atom-11' d='M 106.4 145.8 Q 106.4 143.3, 107.6 141.9 Q 108.9 140.5, 111.2 140.5 Q 113.5 140.5, 114.7 141.9 Q 116.0 143.3, 116.0 145.8 Q 116.0 148.3, 114.7 149.8 Q 113.5 151.2, 111.2 151.2 Q 108.9 151.2, 107.6 149.8 Q 106.4 148.3, 106.4 145.8 M 111.2 150.0 Q 112.8 150.0, 113.6 149.0 Q 114.5 147.9, 114.5 145.8 Q 114.5 143.8, 113.6 142.7 Q 112.8 141.7, 111.2 141.7 Q 109.6 141.7, 108.7 142.7 Q 107.9 143.7, 107.9 145.8 Q 107.9 147.9, 108.7 149.0 Q 109.6 150.0, 111.2 150.0 ' fill='#e05252'/> <path class='atom-12' d='M 33.8 127.3 L 35.2 127.3 L 35.2 131.7 L 40.5 131.7 L 40.5 127.3 L 42.0 127.3 L 42.0 137.7 L 40.5 137.7 L 40.5 132.9 L 35.2 132.9 L 35.2 137.7 L 33.8 137.7 L 33.8 127.3 ' fill='#e05252'/> <path class='atom-12' d='M 44.1 132.5 Q 44.1 130.0, 45.3 128.6 Q 46.6 127.2, 48.9 127.2 Q 51.2 127.2, 52.4 128.6 Q 53.7 130.0, 53.7 132.5 Q 53.7 135.0, 52.4 136.5 Q 51.2 137.9, 48.9 137.9 Q 46.6 137.9, 45.3 136.5 Q 44.1 135.0, 44.1 132.5 M 48.9 136.7 Q 50.5 136.7, 51.3 135.6 Q 52.2 134.6, 52.2 132.5 Q 52.2 130.4, 51.3 129.4 Q 50.5 128.4, 48.9 128.4 Q 47.3 128.4, 46.4 129.4 Q 45.6 130.4, 45.6 132.5 Q 45.6 134.6, 46.4 135.6 Q 47.3 136.7, 48.9 136.7 ' fill='#e05252'/> </svg><div class="mol-cap">Aspirin (약산 · pKₐ ≈ 3.5)</div></div>
          <div class="box pharm">
            <div class="lbl">약동학·약제학 연결</div>
            <p>소수성 지질 이중층인 세포막은 전하가 없는 <b>비이온화형(HA)</b>이 이온화형(A⁻)보다 훨씬 빠르게 통과해요. 약산성 약물인 <b>aspirin(pK<sub>a</sub> 3.5)</b>은 산성 위액(pH ~1.5)에서 99% 이상 비이온화형으로 존재해 위 점막을 잘 투과해요.</p>
          </div>
          <p>일단 중성 혈장(pH 7.4)에 도달하면 99.9% 이상 이온화형(A⁻)으로 바뀌어 위로 되돌아가지 못하는 <b>ion trapping(이온 포획)</b>이 일어나요. (실제 임상에서는 소장의 막대한 표면적도 전체 흡수량에 크게 기여해요.)</p>`
      }
    ],
    widgets: {
      bufCalc(root) {
        const inp = root.querySelector("#c02_buf_in");
        const addEl = root.querySelector("#c02_buf_add");
        const bpEl = root.querySelector("#c02_buf_p");
        const brEl = root.querySelector("#c02_buf_r");
        const wpEl = root.querySelector("#c02_wat_p");
        const wdEl = root.querySelector("#c02_wat_d");
        if (!inp) return;
        const draw = () => {
          const d = Number(inp.value); // mmol/L (+: OH-, -: H+)
          const acid = 0.042 - d * 0.001;
          const base = 0.058 + d * 0.001;
          const ratio = base / acid;
          const pH = 6.86 + Math.log10(ratio);
          if (d === 0) {
            addEl.textContent = "0 mmol (첨가 없음)";
            wpEl.textContent = "pH 7.00";
            wdEl.textContent = "중성 순수한 물 기준점이에요";
          } else if (d > 0) {
            addEl.textContent = `+${d.toFixed(1)} mmol OH⁻`;
            const wp = 14 + Math.log10(d * 0.001);
            wpEl.textContent = `pH ${wp.toFixed(2)}`;
            wdEl.textContent = `물 pH가 ${(wp - 7).toFixed(2)}만큼 급상승했어요`;
          } else {
            addEl.textContent = `+${Math.abs(d).toFixed(1)} mmol H⁺`;
            const wp = -Math.log10(Math.abs(d) * 0.001);
            wpEl.textContent = `pH ${wp.toFixed(2)}`;
            wdEl.textContent = `물 pH가 ${(7 - wp).toFixed(2)}만큼 급락했어요`;
          }
          bpEl.textContent = `pH ${pH.toFixed(2)}`;
          brEl.textContent = `비율 [HPO₄²⁻]/[H₂PO₄⁻] = ${ratio.toFixed(2)}`;
        };
        inp.oninput = draw;
        draw();
      }
    }
  },

  /* ═════════ 2.3 반응물로 작용하는 물 ═════════ */
  {
    id: "ch02-3",
    code: "2.3",
    title: "반응물로 작용하는 물",
    sub: "축합·가수분해 반응, 대사수, 탄산 탈수효소, 광합성 물 분해",
    secs: [
      "축합과 가수분해",
      "대사수·탄산탈수효소·광합성"
    ],
    cards: [
      {
        s: 0,
        cover: true,
        kw: ["축합 반응", "condensation", "가수분해", "hydrolysis", "대사수", "carbonic anhydrase"],
        h: `<div class="cover">
          <div class="badge">2.3</div>
          <h2>반응물로 작용하는 물</h2>
          <p class="read">물이 수동적 배경 용매를 넘어 화학 반응의 기질과 생성물로 직접 참여하는 네 가지 생화학 장면을 살펴봐요.</p>
          <div class="kw"><span>Condensation</span><span>Hydrolysis</span><span>Metabolic Water</span><span>Carbonic Anhydrase</span><span>Photosynthesis</span></div>
          <p class="read">카드 0장</p>
        </div>`
      },
      {
        s: 0,
        kw: ["condensation reaction", "축합 반응", "hydrolysis reaction", "가수분해 반응", "hydrolase", "가수분해효소"],
        h: `<h2>생체 고분자의 조립과 분해: 축합과 가수분해</h2>
          <p>세포에서 일어나는 가장 흔한 화학 반응 쌍은 물이 빠져나가며 결합을 만드는 <span class="hl">condensation reaction(축합 반응)</span>과, 물이 들어가며 결합을 끊는 <span class="hl">hydrolysis reaction(가수분해 반응)</span>이에요.</p>
          <div class="two">
            <div class="box">
              <div class="lbl">H₂O 방출 · 합성</div>
              <h3>condensation(축합)</h3>
              <p>ADP와 P<sub>i</sub>가 만나 ATP가 되거나, 아미노산·단당·뉴클레오타이드가 중합체를 이룰 때 물 1분자가 빠져나가요.</p>
            </div>
            <div class="box brand">
              <div class="lbl">H₂O 첨가 · 분해</div>
              <h3>hydrolysis(가수분해)</h3>
              <p><b>hydrolase(가수분해효소)</b>가 촉매해 단백질·다당류·핵산·ATP에 물을 첨가해 소단위로 분해해요.</p>
            </div>
          </div>`
      },
      {
        s: 0,
        kw: ["ATP 가수분해", "인산무수결합", "자유에너지 감소", "자유에너지 증가", "에너지 짝짓기"],
        h: `<h2>가수분해는 자발적이고, 축합은 에너지 짝짓기가 필요해요</h2>
          <p>hydrolase가 촉매하는 가수분해 반응은 거의 항상 <b>exergonic(ΔG &lt; 0)</b>이에요. 따라서 단순 역반응인 축합 반응은 <b>endergonic(ΔG &gt; 0)</b>이라 세포 안에서 저절로 일어나지 않아요.</p>
          <div class="diagram">
            <svg viewBox="0 0 410 128" aria-label="ADP와 무기인산의 축합과 ATP 가수분해 양방향 반응">
              <rect x="8" y="34" width="100" height="58" rx="4" fill="var(--surf)" stroke="var(--line-strong)"/>
              <text x="58" y="59" text-anchor="middle" fill="var(--ink)" font-size="12" font-weight="800">ADP + Pᵢ</text>
              <text x="58" y="77" text-anchor="middle" fill="var(--sub)" font-size="10">저에너지</text>
              <line x1="118" y1="50" x2="288" y2="50" stroke="var(--gold)" stroke-width="2.4"/>
              <polygon points="292,50 282,45 282,55" fill="var(--gold)"/>
              <text x="205" y="36" text-anchor="middle" fill="var(--gold)" font-size="10.5" font-weight="800">축합 (−H₂O · 에너지 투입)</text>
              <line x1="292" y1="76" x2="122" y2="76" stroke="var(--brand)" stroke-width="2.4"/>
              <polygon points="118,76 128,71 128,81" fill="var(--brand)"/>
              <text x="205" y="100" text-anchor="middle" fill="var(--brand)" font-size="10.5" font-weight="800">가수분해 (+H₂O · 에너지 방출)</text>
              <rect x="302" y="34" width="100" height="58" rx="4" fill="var(--brand-soft)" stroke="var(--brand)"/>
              <text x="352" y="59" text-anchor="middle" fill="var(--brand)" font-size="12" font-weight="800">ATP + H₂O</text>
              <text x="352" y="77" text-anchor="middle" fill="var(--ink)" font-size="10">인산무수결합</text>
            </svg>
          </div>
          <p class="read">그래서 세포는 단백질·핵산·다당류를 합성할 때 endergonic 축합 반응을 ATP 가수분해 같은 강한 exergonic 반응과 짝지어 열역학적 장벽을 넘어요.</p>`
      },
      {
        s: 1,
        kw: ["대사수", "metabolic water", "포도당 산화", "낙타", "캥거루쥐"],
        h: `<h2>연료 산화의 산물: metabolic water(대사수)</h2>
          <p>포도당이나 지방 같은 연료가 세포 호흡으로 완전 산화되면 CO<sub>2</sub>와 함께 물이 생성돼요. 이렇게 고체 먹이와 저장 연료의 산화로 몸 안에서 만들어지는 물을 <b>metabolic water(대사수)</b>라 불러요.</p>
          <div class="eq">
            C<sub>6</sub>H<sub>12</sub>O<sub>6</sub> + 6O<sub>2</sub> → 6CO<sub>2</sub> + 6H<sub>2</sub>O
            <small>사막 동물(저빌, 캥거루쥐, 낙타)은 물을 마시지 않고도 대사수만으로 장기간 생존해요</small>
          </div>`
      },
      {
        s: 1,
        kw: ["carbonic anhydrase", "탄산 탈수효소", "적혈구", "HCO3-", "proton hopping"],
        h: `<h2>적혈구 carbonic anhydrase(탄산 탈수효소)와 물의 이중 역할</h2>
          <p>조직에서 포도당 산화로 생성된 비극성 CO<sub>2</sub>가 적혈구로 들어오면, <b>carbonic anhydrase(탄산 탈수효소)</b>가 물과 결합시켜 잘 녹는 HCO<sub>3</sub>⁻로 빠르게 전환해요.</p>
          <div class="eq">
            CO<sub>2</sub> + H<sub>2</sub>O ⇄ HCO<sub>3</sub>⁻ + H<sup>+</sup>
            <small>혈액의 CO₂ 운반과 산-염기 평형을 동시에 연결하는 초고속 효소 반응이에요</small>
          </div>
          <p class="read">이 반응에서 물은 직접 반응하는 <b>기질</b>일 뿐 아니라, 효소 활성자리 안에서 수소결합 물 네트워크를 이루어 <b>proton hopping</b>으로 H⁺를 밖으로 실어 나르는 통로 역할까지 맡아요.</p>`
      },
      {
        s: 1,
        kw: ["광합성", "photosynthesis", "전자 주개", "물 분해", "O2", "산화환원"],
        h: `<h2>광합성에서 물은 지구 생태계의 전자 공여체예요</h2>
          <p>녹색식물과 조류(algae)는 태양빛 에너지를 이용해 물 분자를 쪼개 전자를 뽑아내고 산소(O<sub>2</sub>)를 방출해요.</p>
          <div class="eq">
            2H<sub>2</sub>O + 2A → O<sub>2</sub> + 2AH<sub>2</sub> &nbsp;(빛 에너지)
            <small>A는 광합성 생물의 전자 받개 분자종이며, 물은 모든 생명계 산화-환원 흐름의 전자 주개예요</small>
          </div>`
      },
      {
        s: 1,
        tag: "약학 연결",
        kw: ["가수분해", "의약품 안정성", "prodrug", "전구약물", "esterase", "에스터"],
        h: `<h2>가수분해 반응은 제제 안정성의 적이자 prodrug 설계의 무기예요</h2>
          <div class="box pharm">
            <div class="lbl">약제학·의약화학 연결</div>
            <p>에스터(ester)나 β-lactam 고리를 가진 약물은 수용액에서 물과 만나 <b>가수분해(hydrolysis)</b>되면 약효를 잃어요. 그래서 액제 대신 건조 시럽이나 동결건조 주사제로 보관하고 사용 직전에 물에 녹이는 제제 설계가 쓰여요.</p>
          </div>
          <p>반대로 이 반응을 적극 활용해, 흡수가 잘되는 지용성 <b>ester prodrug(전구약물, 예: enalapril, oseltamivir)</b> 형태로 복용한 뒤 체내 <b>esterase(가수분해효소)</b>가 물을 첨가해 활성 약물을 방출하도록 설계하기도 해요.</p>`
      }
    ],
    widgets: {}
  },

  /* ═════════ 2.4 생물을 위한 물 환경의 적합성 ═════════ */
  {
    id: "ch02-4",
    code: "2.4",
    title: "생물을 위한 물 환경의 적합성",
    sub: "높은 비열, 기화열, 응집력과 증산, 얼음 밀도, 생체분자와 물",
    secs: [
      "열 완충과 증산·얼음",
      "생체분자 기능과 물의 불가결성"
    ],
    cards: [
      {
        s: 0,
        cover: true,
        kw: ["비열", "specific heat", "기화열", "응집력", "증산작용", "얼음 밀도", "적합성"],
        h: `<div class="cover">
          <div class="badge">2.4</div>
          <h2>생물을 위한 물 환경의 적합성</h2>
          <p class="read">생명체가 물의 특이한 물리·화학적 성질을 어떻게 생존 도구로 활용하며 물에 의존하는지 정리해요.</p>
          <div class="kw"><span>Specific Heat</span><span>Vaporization</span><span>Cohesion</span><span>Ice Density</span><span>Macromolecules</span></div>
          <p class="read">카드 0장</p>
        </div>`
      },
      {
        s: 0,
        kw: ["specific heat", "비열", "열 완충액", "기화열", "땀", "cohesion", "응집력", "증산", "얼음 단열"],
        h: `<h2>생명체가 활용하는 물의 4가지 물리적 특혜</h2>
          <p>생물은 수성 환경에 적응했을 뿐 아니라 물의 특이한 성질 네 가지를 적극적인 생존 장치로 이용해요. 하나씩 확인해 봐요.</p>
          <div class="wpanel seq-panel" data-seq-label="다음 물의 성질" id="c02_fit_box">
            <div class="seq-head">
              <div class="seq-count">01<span>/04</span></div>
              <div class="seq-nav"></div>
            </div>
            <div class="wpanel-stack">
              <div class="wpanel-state seq-item" aria-hidden="false">
                <div class="seq-title">높은 specific heat (비열)</div>
                <div class="seq-meta">THERMAL BUFFER · 체온 유지</div>
                <p style="margin:0">물 1 g의 온도를 1°C 올리는 데 큰 열에너지가 필요해 물은 세포와 조직의 <b>"열 완충액"</b> 역할을 해요. 기온이 변하거나 대사열이 쏟아져도 체온을 안정적으로 지켜 줘요.</p>
              </div>
              <div class="wpanel-state seq-item" aria-hidden="true">
                <div class="seq-title">높은 heat of vaporization (기화열)</div>
                <div class="seq-meta">2,260 J/g · 땀을 통한 열 방출</div>
                <p style="margin:0">수소결합을 끊고 증발하는 데 막대한 열을 흡수하므로, 척추동물은 적은 양의 <b>땀 증발</b>만으로도 과잉 체열을 효율적으로 식힐 수 있어요.</p>
              </div>
              <div class="wpanel-state seq-item" aria-hidden="true">
                <div class="seq-title">높은 내부 cohesion (응집력)</div>
                <div class="seq-meta">TRANSPIRATION · 식물의 수분 수송</div>
                <p style="margin:0">수소결합 네트워크로 이어진 물의 강한 응집력 덕분에, 식물은 <b>증산작용(transpiration)</b>으로 용해된 영양분을 뿌리에서 높은 잎 끝까지 끊김 없이 끌어올려요.</p>
              </div>
              <div class="wpanel-state seq-item" aria-hidden="true">
                <div class="seq-title">액체보다 낮은 얼음의 밀도</div>
                <div class="seq-meta">INSULATION · 수생 생태계 보호</div>
                <p style="margin:0">얼음이 물 위에 뜨므로 연못은 위에서부터 얼고, 위의 얼음층이 찬 외기를 차단해 아래쪽 물과 수생생물이 얼어붙지 않도록 지켜 줘요.</p>
              </div>
            </div>
          </div>`
      },
      {
        s: 0,
        kw: ["물 비교", "에탄올", "헥세인", "열 완충", "극성 용매"],
        h: `<h2>수치로 다시 보는 물의 독보적 균형</h2>
          <p>다른 흔한 액체와 나란히 놓아 보면, 물이 왜 생명 유지용 매질로 대체 불가능한지 분명해져요.</p>
          <table class="t">
            <tr><th>성질</th><th>물</th><th>에탄올</th><th>헥세인</th></tr>
            <tr><td>액체 범위(°C)</td><td>0~100</td><td>−117~78</td><td>−98~69</td></tr>
            <tr><td>기화열(J/g)</td><td>2,260</td><td>854</td><td>423</td></tr>
            <tr><td>유전율(25°C)</td><td>78.5</td><td>24.3</td><td>1.9</td></tr>
            <tr><td>고체 부력</td><td>액체에 뜸</td><td>가라앉음</td><td>가라앉음</td></tr>
          </table>`
      },
      {
        s: 1,
        kw: ["거대분자", "단백질 접힘", "핵산", "수성 매질", "상호작용"],
        h: `<h2>거대분자의 기능은 물과의 상호작용에서 태어나요</h2>
          <p>물의 열적·물리적 성질보다 더 근본적인 사실이 있어요. 세포 속 단백질과 핵산, 생체막이 나타내는 물리화학적·생물학적 성질은 분자 혼자만의 속성이 아니라, <b>주위 매질인 물 분자와의 상호작용에서 파생</b>된다는 점이에요.</p>
          <div class="box brand">
            <p>물이 없으면 소수성 효과도, 수소결합 경쟁도, 이온 차폐도 사라져 단백질은 고유한 3차원 구조로 접히지 못하고 생체막도 이중층을 이루지 못해요.</p>
          </div>`
      },
      {
        s: 1,
        kw: ["외계 생명체", "물 환경", "결정적 영향"],
        h: `<h2>생명에 미치는 물의 영향은 결정적이에요</h2>
          <p>지구의 첫 생명체가 수용액에서 탄생한 뒤 수십억 년의 진화는 모두 물의 성질 위에서 전개되었어요. 용매, 완충 매질, 반응물, 열 완충액 역할을 동시에 수행하는 물질은 물 외에 찾기 어려워요.</p>
          <p class="read">그래서 외계에 생명체가 존재하더라도 물이 풍부한 환경이 아니라면, 지구 생명체와 같은 단백질·핵산·막 기반 생화학을 갖추기는 매우 어려워요.</p>`
      },
      {
        s: 1,
        kw: ["2장 요약", "수소결합", "삼투", "완충계", "가수분해"],
        h: `<h2>제2장 핵심 4가지 기둥 한눈에 정리</h2>
          <div class="box">
            <ul>
              <li><b>약한 상호작용</b>: 수소결합·이온·소수성·반데르발스 결합이 모여 단백질·핵산·막의 3차원 구조를 안정화한다.</li>
              <li><b>삼투와 총괄성</b>: 삼투압(Π = icRT)은 용질 입자 수에 비례하며, 세포는 세포벽·펌프·다당류 저장으로 삼투 균형을 지킨다.</li>
              <li><b>pH 완충계</b>: Henderson-Hasselbalch 식에 따라 인산염(세포질, pK<sub>a</sub> 6.86)과 중탄산염(혈장, pK<sub>combined</sub> 6.1)이 생리적 pH를 지킨다.</li>
              <li><b>반응물과 환경 적합성</b>: 물은 축합·가수분해·광합성에 직접 참여하며 높은 비열·기화열·응집력과 낮은 얼음 밀도로 생명을 보호한다.</li>
            </ul>
          </div>`
      }
    ],
    widgets: {}
  }
]);
