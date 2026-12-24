/* 제3장 아미노산, 펩타이드, 단백질 (3.1A, 3.1B, 3.2, 3.3, 3.4A, 3.4B, 6개 레슨) - 2안: 핵심 생화학 용어 영문 우선 + 첫 등장 한글 병기 */
window.__BIOCHEM_REGISTER__(3, [
  /* ═════════ 3.1A 아미노산의 구조와 5가지 분류 ═════════ */
  {
    id: "ch03-1a",
    code: "3.1A",
    title: "아미노산의 구조와 5가지 분류",
    sub: "α-아미노산, L-이성질체, 20종 R기 분류, 280 nm 흡광, 이황결합, 특수 아미노산",
    secs: [
      "공통 구조와 입체화학",
      "20종 표준 아미노산 5개 군",
      "특수 아미노산과 변형"
    ],
    cards: [
      {
        s: 0,
        cover: true,
        kw: ["아미노산", "amino acid", "R기", "R group", "L-아미노산", "이황결합", "280 nm"],
        h: `<div class="cover">
          <div class="badge">3.1A</div>
          <h2>아미노산의 구조와 5가지 분류</h2>
          <p class="read">모든 생물 단백질의 공통 벽돌인 20종 표준 아미노산의 기본 구조와 R기 성질, 특수 변형 잔기를 살펴봐요.</p>
          <div class="kw"><span>α-Carbon</span><span>L-Isomer</span><span>5 R-Group Classes</span><span>Disulfide Bond</span><span>280 nm UV</span></div>
          <p class="read">카드 0장</p>
        </div>`
      },
      {
        s: 0,
        kw: ["α-탄소", "residue", "잔기", "R group", "곁사슬", "탄소 번호", "그리스 문자"],
        h: `<h2>20종 표준 아미노산은 모두 α-아미노산이에요</h2>
          <p>단백질은 아미노산들이 공유결합으로 이어진 중합체이며, 결합할 때 물 1분자가 빠져나가 남은 각 단위를 <b>amino acid residue(아미노산 잔기)</b>라 불러요. 20종 표준 아미노산은 모두 중심 <b>α-탄소</b>에 카복실기(–COO⁻), 아미노기(–NH<sub>3</sub><sup>+</sup>), 수소(–H), 그리고 고유한 <b>R group(곁사슬)</b>이 붙은 공통 구조를 가져요.</p>
          <div class="box brand">
            <div class="lbl">탄소 번호를 매기는 두 가지 관례</div>
            <ul>
              <li><b>그리스 문자 체계</b>: 카복실기 다음 탄소를 <b>α</b>로 두고 곁사슬을 따라 <b>β, γ, δ, ε</b> 순으로 불러요(가지는 δ1, δ2처럼 숫자 추가).</li>
              <li><b>숫자 체계</b>: 카복실기 탄소를 <b>C-1</b>, α-탄소를 <b>C-2</b>로 매겨요(이형고리 R기인 히스티딘 등에서 모호함을 피할 때 사용).</li>
            </ul>
          </div>`
      },
      {
        s: 0,
        kw: ["L-아미노산", "D-아미노산", "chiral center", "손대칭 중심", "글라이신", "enantiomer"],
        h: `<h2>단백질의 아미노산 잔기는 오로지 L-입체이성질체예요</h2>
          <p>R기가 수소 원자인 <b>glycine(글라이신)</b>을 제외한 나머지 19종 표준 아미노산은 α-탄소에 서로 다른 4개의 기가 붙어 <b>chiral center(손대칭 중심)</b>와 광학 활성을 가져요. L-glyceraldehyde의 절대위치배열을 기준으로 아미노기가 왼쪽이면 <b>L형</b>, 오른쪽이면 <b>D형</b>이에요.</p>
          <div class="mol-grid">
            <div class="mol-wrap"><svg class="mol-svg" viewBox="0 0 240 150" xmlns="http://www.w3.org/2000/svg"> <path class='bond-0 atom-1 atom-0' d='M 137.7,69.1 L 138.2,69.3' style='fill:none;fill-rule:evenodd;stroke:currentColor;stroke-width:1.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' /> <path class='bond-0 atom-1 atom-0' d='M 139.3,65.9 L 140.2,66.4' style='fill:none;fill-rule:evenodd;stroke:currentColor;stroke-width:1.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' /> <path class='bond-0 atom-1 atom-0' d='M 140.8,62.7 L 142.2,63.5' style='fill:none;fill-rule:evenodd;stroke:currentColor;stroke-width:1.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' /> <path class='bond-0 atom-1 atom-0' d='M 142.4,59.5 L 144.2,60.5' style='fill:none;fill-rule:evenodd;stroke:currentColor;stroke-width:1.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' /> <path class='bond-0 atom-1 atom-0' d='M 143.9,56.3 L 146.2,57.6' style='fill:none;fill-rule:evenodd;stroke:currentColor;stroke-width:1.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' /> <path class='bond-0 atom-1 atom-0' d='M 145.4,53.0 L 148.2,54.6' style='fill:none;fill-rule:evenodd;stroke:currentColor;stroke-width:1.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' /> <path class='bond-0 atom-1 atom-0' d='M 147.0,49.8 L 150.2,51.7' style='fill:none;fill-rule:evenodd;stroke:currentColor;stroke-width:1.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' /> <path class='bond-0 atom-1 atom-0' d='M 148.5,46.6 L 152.2,48.8' style='fill:none;fill-rule:evenodd;stroke:currentColor;stroke-width:1.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' /> <path class='bond-0 atom-1 atom-0' d='M 150.1,43.4 L 154.2,45.8' style='fill:none;fill-rule:evenodd;stroke:currentColor;stroke-width:1.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' /> <path class='bond-0 atom-1 atom-0' d='M 151.6,40.2 L 156.2,42.9' style='fill:none;fill-rule:evenodd;stroke:currentColor;stroke-width:1.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' /> <path class='bond-0 atom-1 atom-0' d='M 153.2,37.0 L 158.2,40.0' style='fill:none;fill-rule:evenodd;stroke:currentColor;stroke-width:1.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' /> <path class='bond-1 atom-1 atom-2' d='M 136.2,72.3 L 143.1,84.2' style='fill:none;fill-rule:evenodd;stroke:currentColor;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' /> <path class='bond-1 atom-1 atom-2' d='M 143.1,84.2 L 150.0,96.1' style='fill:none;fill-rule:evenodd;stroke:#3b82f6;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' /> <path class='bond-2 atom-1 atom-3' d='M 136.2,72.3 L 97.2,72.3' style='fill:none;fill-rule:evenodd;stroke:currentColor;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' /> <path class='bond-3 atom-3 atom-4' d='M 100.6,72.3 L 93.3,59.7' style='fill:none;fill-rule:evenodd;stroke:currentColor;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' /> <path class='bond-3 atom-3 atom-4' d='M 93.3,59.7 L 86.1,47.2' style='fill:none;fill-rule:evenodd;stroke:#e05252;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' /> <path class='bond-3 atom-3 atom-4' d='M 95.5,75.2 L 88.3,62.7' style='fill:none;fill-rule:evenodd;stroke:currentColor;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' /> <path class='bond-3 atom-3 atom-4' d='M 88.3,62.7 L 81.0,50.1' style='fill:none;fill-rule:evenodd;stroke:#e05252;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' /> <path class='bond-4 atom-3 atom-5' d='M 97.2,72.3 L 90.3,84.2' style='fill:none;fill-rule:evenodd;stroke:currentColor;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' /> <path class='bond-4 atom-3 atom-5' d='M 90.3,84.2 L 83.5,96.1' style='fill:none;fill-rule:evenodd;stroke:#e05252;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' /> <path d='M 136.5,72.9 L 136.2,72.3 L 134.2,72.3' style='fill:none;stroke:currentColor;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-miterlimit:10;stroke-opacity:1;' /> <path d='M 99.1,72.3 L 97.2,72.3 L 96.8,72.9' style='fill:none;stroke:currentColor;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-miterlimit:10;stroke-opacity:1;' /> <path class='atom-2' d='M 153.3 100.5 L 156.9 106.4 Q 157.2 106.9, 157.8 108.0 Q 158.4 109.0, 158.4 109.1 L 158.4 100.5 L 159.9 100.5 L 159.9 111.6 L 158.4 111.6 L 154.5 105.2 Q 154.0 104.4, 153.5 103.6 Q 153.1 102.7, 152.9 102.4 L 152.9 111.6 L 151.5 111.6 L 151.5 100.5 L 153.3 100.5 ' fill='#3b82f6'/> <path class='atom-2' d='M 162.0 100.5 L 163.5 100.5 L 163.5 105.2 L 169.1 105.2 L 169.1 100.5 L 170.6 100.5 L 170.6 111.6 L 169.1 111.6 L 169.1 106.5 L 163.5 106.5 L 163.5 111.6 L 162.0 111.6 L 162.0 100.5 ' fill='#3b82f6'/> <path class='atom-2' d='M 172.8 111.2 Q 173.1 110.5, 173.7 110.1 Q 174.3 109.7, 175.2 109.7 Q 176.3 109.7, 176.9 110.3 Q 177.6 110.9, 177.6 112.0 Q 177.6 113.1, 176.8 114.1 Q 176.0 115.1, 174.3 116.3 L 177.7 116.3 L 177.7 117.1 L 172.8 117.1 L 172.8 116.4 Q 174.1 115.4, 174.9 114.7 Q 175.7 114.0, 176.1 113.3 Q 176.5 112.7, 176.5 112.0 Q 176.5 111.3, 176.2 110.9 Q 175.8 110.5, 175.2 110.5 Q 174.6 110.5, 174.2 110.8 Q 173.9 111.0, 173.6 111.5 L 172.8 111.2 ' fill='#3b82f6'/> <path class='atom-4' d='M 72.6 38.5 Q 72.6 35.9, 73.9 34.4 Q 75.2 32.9, 77.7 32.9 Q 80.1 32.9, 81.5 34.4 Q 82.8 35.9, 82.8 38.5 Q 82.8 41.2, 81.4 42.7 Q 80.1 44.3, 77.7 44.3 Q 75.3 44.3, 73.9 42.7 Q 72.6 41.2, 72.6 38.5 M 77.7 43.0 Q 79.4 43.0, 80.3 41.9 Q 81.2 40.7, 81.2 38.5 Q 81.2 36.4, 80.3 35.3 Q 79.4 34.2, 77.7 34.2 Q 76.0 34.2, 75.1 35.3 Q 74.2 36.3, 74.2 38.5 Q 74.2 40.8, 75.1 41.9 Q 76.0 43.0, 77.7 43.0 ' fill='#e05252'/> <path class='atom-5' d='M 61.7 100.6 L 63.2 100.6 L 63.2 105.3 L 68.9 105.3 L 68.9 100.6 L 70.4 100.6 L 70.4 111.6 L 68.9 111.6 L 68.9 106.5 L 63.2 106.5 L 63.2 111.6 L 61.7 111.6 L 61.7 100.6 ' fill='#e05252'/> <path class='atom-5' d='M 72.6 106.1 Q 72.6 103.4, 73.9 101.9 Q 75.2 100.5, 77.7 100.5 Q 80.1 100.5, 81.5 101.9 Q 82.8 103.4, 82.8 106.1 Q 82.8 108.8, 81.4 110.3 Q 80.1 111.8, 77.7 111.8 Q 75.3 111.8, 73.9 110.3 Q 72.6 108.8, 72.6 106.1 M 77.7 110.6 Q 79.4 110.6, 80.3 109.4 Q 81.2 108.3, 81.2 106.1 Q 81.2 103.9, 80.3 102.8 Q 79.4 101.7, 77.7 101.7 Q 76.0 101.7, 75.1 102.8 Q 74.2 103.9, 74.2 106.1 Q 74.2 108.3, 75.1 109.4 Q 76.0 110.6, 77.7 110.6 ' fill='#e05252'/> </svg><div class="mol-cap">L-Alanine (단백질 구성)</div></div>
            <div class="mol-wrap"><svg class="mol-svg" viewBox="0 0 240 150" xmlns="http://www.w3.org/2000/svg"> <path class='bond-0 atom-1 atom-0' d='M 136.2,72.3 L 153.2,37.0 L 158.2,40.0 Z' style='fill:currentColor;fill-rule:evenodd;fill-opacity:1;stroke:currentColor;stroke-width:0.5px;stroke-linecap:butt;stroke-linejoin:miter;stroke-miterlimit:10;stroke-opacity:1;' /> <path class='bond-1 atom-1 atom-2' d='M 136.2,72.3 L 143.1,84.2' style='fill:none;fill-rule:evenodd;stroke:currentColor;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' /> <path class='bond-1 atom-1 atom-2' d='M 143.1,84.2 L 150.0,96.1' style='fill:none;fill-rule:evenodd;stroke:#3b82f6;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' /> <path class='bond-2 atom-1 atom-3' d='M 136.2,72.3 L 97.2,72.3' style='fill:none;fill-rule:evenodd;stroke:currentColor;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' /> <path class='bond-3 atom-3 atom-4' d='M 100.6,72.3 L 93.3,59.7' style='fill:none;fill-rule:evenodd;stroke:currentColor;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' /> <path class='bond-3 atom-3 atom-4' d='M 93.3,59.7 L 86.1,47.2' style='fill:none;fill-rule:evenodd;stroke:#e05252;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' /> <path class='bond-3 atom-3 atom-4' d='M 95.5,75.2 L 88.3,62.7' style='fill:none;fill-rule:evenodd;stroke:currentColor;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' /> <path class='bond-3 atom-3 atom-4' d='M 88.3,62.7 L 81.0,50.1' style='fill:none;fill-rule:evenodd;stroke:#e05252;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' /> <path class='bond-4 atom-3 atom-5' d='M 97.2,72.3 L 90.3,84.2' style='fill:none;fill-rule:evenodd;stroke:currentColor;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' /> <path class='bond-4 atom-3 atom-5' d='M 90.3,84.2 L 83.5,96.1' style='fill:none;fill-rule:evenodd;stroke:#e05252;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' /> <path d='M 136.5,72.9 L 136.2,72.3 L 134.2,72.3' style='fill:none;stroke:currentColor;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-miterlimit:10;stroke-opacity:1;' /> <path d='M 99.1,72.3 L 97.2,72.3 L 96.8,72.9' style='fill:none;stroke:currentColor;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-miterlimit:10;stroke-opacity:1;' /> <path class='atom-2' d='M 153.3 100.5 L 156.9 106.4 Q 157.2 106.9, 157.8 108.0 Q 158.4 109.0, 158.4 109.1 L 158.4 100.5 L 159.9 100.5 L 159.9 111.6 L 158.4 111.6 L 154.5 105.2 Q 154.0 104.4, 153.5 103.6 Q 153.1 102.7, 152.9 102.4 L 152.9 111.6 L 151.5 111.6 L 151.5 100.5 L 153.3 100.5 ' fill='#3b82f6'/> <path class='atom-2' d='M 162.0 100.5 L 163.5 100.5 L 163.5 105.2 L 169.1 105.2 L 169.1 100.5 L 170.6 100.5 L 170.6 111.6 L 169.1 111.6 L 169.1 106.5 L 163.5 106.5 L 163.5 111.6 L 162.0 111.6 L 162.0 100.5 ' fill='#3b82f6'/> <path class='atom-2' d='M 172.8 111.2 Q 173.1 110.5, 173.7 110.1 Q 174.3 109.7, 175.2 109.7 Q 176.3 109.7, 176.9 110.3 Q 177.6 110.9, 177.6 112.0 Q 177.6 113.1, 176.8 114.1 Q 176.0 115.1, 174.3 116.3 L 177.7 116.3 L 177.7 117.1 L 172.8 117.1 L 172.8 116.4 Q 174.1 115.4, 174.9 114.7 Q 175.7 114.0, 176.1 113.3 Q 176.5 112.7, 176.5 112.0 Q 176.5 111.3, 176.2 110.9 Q 175.8 110.5, 175.2 110.5 Q 174.6 110.5, 174.2 110.8 Q 173.9 111.0, 173.6 111.5 L 172.8 111.2 ' fill='#3b82f6'/> <path class='atom-4' d='M 72.6 38.5 Q 72.6 35.9, 73.9 34.4 Q 75.2 32.9, 77.7 32.9 Q 80.1 32.9, 81.5 34.4 Q 82.8 35.9, 82.8 38.5 Q 82.8 41.2, 81.4 42.7 Q 80.1 44.3, 77.7 44.3 Q 75.3 44.3, 73.9 42.7 Q 72.6 41.2, 72.6 38.5 M 77.7 43.0 Q 79.4 43.0, 80.3 41.9 Q 81.2 40.7, 81.2 38.5 Q 81.2 36.4, 80.3 35.3 Q 79.4 34.2, 77.7 34.2 Q 76.0 34.2, 75.1 35.3 Q 74.2 36.3, 74.2 38.5 Q 74.2 40.8, 75.1 41.9 Q 76.0 43.0, 77.7 43.0 ' fill='#e05252'/> <path class='atom-5' d='M 61.7 100.6 L 63.2 100.6 L 63.2 105.3 L 68.9 105.3 L 68.9 100.6 L 70.4 100.6 L 70.4 111.6 L 68.9 111.6 L 68.9 106.5 L 63.2 106.5 L 63.2 111.6 L 61.7 111.6 L 61.7 100.6 ' fill='#e05252'/> <path class='atom-5' d='M 72.6 106.1 Q 72.6 103.4, 73.9 101.9 Q 75.2 100.5, 77.7 100.5 Q 80.1 100.5, 81.5 101.9 Q 82.8 103.4, 82.8 106.1 Q 82.8 108.8, 81.4 110.3 Q 80.1 111.8, 77.7 111.8 Q 75.3 111.8, 73.9 110.3 Q 72.6 108.8, 72.6 106.1 M 77.7 110.6 Q 79.4 110.6, 80.3 109.4 Q 81.2 108.3, 81.2 106.1 Q 81.2 103.9, 80.3 102.8 Q 79.4 101.7, 77.7 101.7 Q 76.0 101.7, 75.1 102.8 Q 74.2 103.9, 74.2 106.1 Q 74.2 108.3, 75.1 109.4 Q 76.0 110.6, 77.7 110.6 ' fill='#e05252'/> </svg><div class="mol-cap">D-Alanine (세균 세포벽 등)</div></div>
          </div>
          <p class="read">안정된 반복 2차 구조를 이루려면 하나의 입체화학적 연속체가 필요해요. 효소 활성자리가 비대칭적이라 세포는 L형만 합성하며, D-아미노산은 <b>세균 세포벽 펩타이드와 일부 펩타이드 항생제</b>에서만 드물게 발견돼요.</p>`
      },
      {
        s: 0,
        kw: ["3문자 약어", "1문자 기호", "CHIMSV", "AGLPT", "RFYW", "DNEQ", "라이신 K"],
        h: `<h2>3문자 약어와 1문자 기호를 빠르게 익히는 규칙</h2>
          <p>긴 단백질 서열을 간결하게 적기 위해 3문자 약어(예: Ala, Gly)와 1문자 기호(예: A, G)를 써요. 1문자 기호의 배정 논리를 알면 20종을 쉽게 외울 수 있어요.</p>
          <table class="t">
            <tr><th>배정 기준</th><th>1문자 기호와 해당 아미노산</th></tr>
            <tr><td><b>고유 첫 글자 (6종)</b></td><td><b>C</b>ys, <b>H</b>is, <b>I</b>le, <b>M</b>et, <b>S</b>er, <b>V</b>al</td></tr>
            <tr><td><b>가장 흔한 첫 글자 (5종)</b></td><td><b>A</b>la, <b>G</b>ly, <b>L</b>eu, <b>P</b>ro, <b>T</b>hr</td></tr>
            <tr><td><b>발음 연상 (4종)</b></td><td>a<b>R</b>ginine, <b>F</b>enylalanine(Phe), t<b>Y</b>rosine, t<b>W</b>iptophan(Trp)</td></tr>
            <tr><td><b>철자 연상 · 기타 (5종)</b></td><td>aspar<b>D</b>ic(Asp), asparagi<b>N</b>e(Asn), glutam<b>E</b>ke(Glu), <b>Q</b>-tamine(Gln), 남은 알파벳 <b>K</b>(Lys)</td></tr>
          </table>`
      },
      {
        s: 1,
        kw: ["아미노산 분류", "비극성 지방족", "방향족", "극성 비전하", "양전하", "음전하", "R기"],
        h: `<h2>20종 표준 아미노산은 R기 성질에 따라 5개 군으로 나뉘어요</h2>
          <p>생리적 pH 7.0에서 물과 상호작용하는 극성과 전하에 따라 20종 아미노산을 5가지 군으로 분류해요. 하단 버튼으로 다섯 군을 차례대로 살펴보세요.</p>
          <div class="wpanel seq-panel" data-seq-label="다음 아미노산 군" id="c03_aa5_box">
            <div class="seq-head">
              <div class="seq-count">01<span>/05</span></div>
              <div class="seq-nav"></div>
            </div>
            <div class="wpanel-stack">
              <div class="wpanel-state seq-item" aria-hidden="false">
                <div class="seq-title">01 · 비극성, 지방족 R기 (7종)</div>
                <div class="seq-meta">Gly(G) · Ala(A) · Pro(P) · Val(V) · Leu(L) · Ile(I) · Met(M)</div>
                <p style="margin:0">Ala, Val, Leu, Ile는 단백질 내부에 소수성 뭉치(cluster)를 이뤄 구조를 안정화해요. <b>Gly</b>은 R기가 H라 너무 작고, <b>Met</b>은 비극성 thioether(–S–)를 가지며, <b>Pro</b>는 고리형 2차 아미노기(이미노기)로 사슬의 유연성을 줄여요.</p>
              </div>
              <div class="wpanel-state seq-item" aria-hidden="true">
                <div class="seq-title">02 · 방향족 R기 (3종)</div>
                <div class="seq-meta">Phe(F) · Tyr(Y) · Trp(W)</div>
                <p style="margin:0">상대적으로 비극성이어 소수성 상호작용에 참여해요. <b>Tyr</b>의 페놀성 –OH와 <b>Trp</b>의 인돌 고리 질소 덕분에 둘은 Phe보다 극성이 높고 수소결합을 만들 수 있어요.</p>
              </div>
              <div class="wpanel-state seq-item" aria-hidden="true">
                <div class="seq-title">03 · 극성, 비전하 R기 (5종)</div>
                <div class="seq-meta">Ser(S) · Thr(T) · Cys(C) · Asn(N) · Gln(Q)</div>
                <p style="margin:0">물과 수소결합을 이뤄 친수성이에요. <b>Ser·Thr</b>은 –OH, <b>Asn·Gln</b>은 아마이드기(Asp·Glu의 유도체, 산·염기에 쉽게 가수분해) 때문이에요. <b>Cys</b>은 약산성 –SH를 가져 극성이 약해요.</p>
              </div>
              <div class="wpanel-state seq-item" aria-hidden="true">
                <div class="seq-title">04 · 양전하(염기성) R기 (3종)</div>
                <div class="seq-meta">Lys(K) · Arg(R) · His(H)</div>
                <p style="margin:0">pH 7.0에서 양전하를 띠는 친수성 군이에요. <b>Lys</b>은 ε-아미노기, <b>Arg</b>은 양전하 guanidino group(구아니디노기), <b>His</b>은 중성 부근 pK<sub>R</sub>(6.00)을 가진 이미다졸기로 효소 촉매에 핵심이에요.</p>
              </div>
              <div class="wpanel-state seq-item" aria-hidden="true">
                <div class="seq-title">05 · 음전하(산성) R기 (2종)</div>
                <div class="seq-meta">Asp(D) · Glu(E)</div>
                <p style="margin:0">제2의 카복실기를 가져 pH 7.0에서 완전히 탈양성자화되어 음전하(–COO⁻)를 띠어요(pK<sub>R</sub>: Asp 3.65, Glu 4.25).</p>
              </div>
            </div>
          </div>`
      },
      {
        s: 1,
        kw: ["proline", "프롤린", "arginine", "아르지닌", "glutamate", "글루탐산", "고리형", "구아니디노"],
        h: `<h2>구조가 독특한 대표 아미노산: Pro, Arg, Glu</h2>
          <p>곁사슬의 모양과 전하가 단백질 접힘과 활성자리에 뚜렷한 개성을 부여하는 대표 아미노산들이에요.</p>
          <div class="mol-grid">
            <div class="mol-wrap"><svg class="mol-svg" viewBox="0 0 230 145" xmlns="http://www.w3.org/2000/svg"> <path class='bond-0 atom-0 atom-1' d='M 163.1,45.0 L 155.9,57.6' style='fill:none;fill-rule:evenodd;stroke:#e05252;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' /> <path class='bond-0 atom-0 atom-1' d='M 155.9,57.6 L 148.6,70.1' style='fill:none;fill-rule:evenodd;stroke:currentColor;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' /> <path class='bond-0 atom-0 atom-1' d='M 158.0,42.1 L 150.8,54.6' style='fill:none;fill-rule:evenodd;stroke:#e05252;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' /> <path class='bond-0 atom-0 atom-1' d='M 150.8,54.6 L 143.6,67.2' style='fill:none;fill-rule:evenodd;stroke:currentColor;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' /> <path class='bond-1 atom-1 atom-2' d='M 146.9,67.2 L 153.8,79.1' style='fill:none;fill-rule:evenodd;stroke:currentColor;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' /> <path class='bond-1 atom-1 atom-2' d='M 153.8,79.1 L 160.7,91.0' style='fill:none;fill-rule:evenodd;stroke:#e05252;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' /> <path class='bond-2 atom-3 atom-1' d='M 107.9,67.2 L 145.3,64.4 L 148.7,70.2 Z' style='fill:currentColor;fill-rule:evenodd;fill-opacity:1;stroke:currentColor;stroke-width:0.5px;stroke-linecap:butt;stroke-linejoin:miter;stroke-miterlimit:10;stroke-opacity:1;' /> <path class='bond-3 atom-3 atom-4' d='M 107.9,67.2 L 85.0,35.6' style='fill:none;fill-rule:evenodd;stroke:currentColor;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' /> <path class='bond-4 atom-4 atom-5' d='M 85.0,35.6 L 47.9,47.7' style='fill:none;fill-rule:evenodd;stroke:currentColor;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' /> <path class='bond-5 atom-5 atom-6' d='M 47.9,47.7 L 47.9,86.7' style='fill:none;fill-rule:evenodd;stroke:currentColor;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' /> <path class='bond-6 atom-6 atom-7' d='M 47.9,86.7 L 62.2,91.3' style='fill:none;fill-rule:evenodd;stroke:currentColor;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' /> <path class='bond-6 atom-6 atom-7' d='M 62.2,91.3 L 76.4,95.9' style='fill:none;fill-rule:evenodd;stroke:#3b82f6;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' /> <path class='bond-7 atom-7 atom-3' d='M 92.2,88.8 L 100.1,78.0' style='fill:none;fill-rule:evenodd;stroke:#3b82f6;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' /> <path class='bond-7 atom-7 atom-3' d='M 100.1,78.0 L 107.9,67.2' style='fill:none;fill-rule:evenodd;stroke:currentColor;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' /> <path d='M 106.8,65.6 L 107.9,67.2 L 107.5,67.7' style='fill:none;stroke:currentColor;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-miterlimit:10;stroke-opacity:1;' /> <path d='M 86.2,37.2 L 85.0,35.6 L 83.2,36.2' style='fill:none;stroke:currentColor;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-miterlimit:10;stroke-opacity:1;' /> <path d='M 49.8,47.1 L 47.9,47.7 L 47.9,49.6' style='fill:none;stroke:currentColor;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-miterlimit:10;stroke-opacity:1;' /> <path d='M 47.9,84.7 L 47.9,86.7 L 48.6,86.9' style='fill:none;stroke:currentColor;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-miterlimit:10;stroke-opacity:1;' /> <path class='atom-0' d='M 161.4 33.4 Q 161.4 30.8, 162.7 29.3 Q 164.0 27.8, 166.4 27.8 Q 168.9 27.8, 170.2 29.3 Q 171.5 30.8, 171.5 33.4 Q 171.5 36.1, 170.2 37.6 Q 168.9 39.1, 166.4 39.1 Q 164.0 39.1, 162.7 37.6 Q 161.4 36.1, 161.4 33.4 M 166.4 37.9 Q 168.1 37.9, 169.0 36.8 Q 170.0 35.6, 170.0 33.4 Q 170.0 31.3, 169.0 30.2 Q 168.1 29.1, 166.4 29.1 Q 164.8 29.1, 163.8 30.1 Q 162.9 31.2, 162.9 33.4 Q 162.9 35.7, 163.8 36.8 Q 164.8 37.9, 166.4 37.9 ' fill='#e05252'/> <path class='atom-2' d='M 161.4 101.0 Q 161.4 98.3, 162.7 96.8 Q 164.0 95.4, 166.4 95.4 Q 168.9 95.4, 170.2 96.8 Q 171.5 98.3, 171.5 101.0 Q 171.5 103.7, 170.2 105.2 Q 168.9 106.7, 166.4 106.7 Q 164.0 106.7, 162.7 105.2 Q 161.4 103.7, 161.4 101.0 M 166.4 105.5 Q 168.1 105.5, 169.0 104.3 Q 170.0 103.2, 170.0 101.0 Q 170.0 98.8, 169.0 97.7 Q 168.1 96.6, 166.4 96.6 Q 164.8 96.6, 163.8 97.7 Q 162.9 98.8, 162.9 101.0 Q 162.9 103.2, 163.8 104.3 Q 164.8 105.5, 166.4 105.5 ' fill='#e05252'/> <path class='atom-2' d='M 173.2 95.5 L 174.7 95.5 L 174.7 100.2 L 180.4 100.2 L 180.4 95.5 L 181.9 95.5 L 181.9 106.5 L 180.4 106.5 L 180.4 101.4 L 174.7 101.4 L 174.7 106.5 L 173.2 106.5 L 173.2 95.5 ' fill='#e05252'/> <path class='atom-7' d='M 82.6 93.2 L 86.2 99.0 Q 86.6 99.6, 87.1 100.7 Q 87.7 101.7, 87.7 101.8 L 87.7 93.2 L 89.2 93.2 L 89.2 104.2 L 87.7 104.2 L 83.8 97.8 Q 83.4 97.1, 82.9 96.2 Q 82.4 95.4, 82.3 95.1 L 82.3 104.2 L 80.8 104.2 L 80.8 93.2 L 82.6 93.2 ' fill='#3b82f6'/> <path class='atom-7' d='M 80.7 105.3 L 82.2 105.3 L 82.2 110.0 L 87.8 110.0 L 87.8 105.3 L 89.3 105.3 L 89.3 116.4 L 87.8 116.4 L 87.8 111.3 L 82.2 111.3 L 82.2 116.4 L 80.7 116.4 L 80.7 105.3 ' fill='#3b82f6'/> </svg><div class="mol-cap">L-Proline (고리형 2차 아미노기)</div></div>
            <div class="mol-wrap"><svg class="mol-svg" viewBox="0 0 280 150" xmlns="http://www.w3.org/2000/svg"> <path class='bond-0 atom-1 atom-0' d='M 196.7,81.0 L 198.3,91.8 L 196.0,91.9 Z' style='fill:currentColor;fill-rule:evenodd;fill-opacity:1;stroke:currentColor;stroke-width:0.5px;stroke-linecap:butt;stroke-linejoin:miter;stroke-miterlimit:10;stroke-opacity:1;' /> <path class='bond-0 atom-1 atom-0' d='M 195.3,102.7 L 199.9,102.5 L 198.3,91.8 L 196.0,91.9 Z' style='fill:#3b82f6;fill-rule:evenodd;fill-opacity:1;stroke:#3b82f6;stroke-width:0.5px;stroke-linecap:butt;stroke-linejoin:miter;stroke-miterlimit:10;stroke-opacity:1;' /> <path class='bond-1 atom-1 atom-2' d='M 196.7,81.0 L 169.8,66.9' style='fill:none;fill-rule:evenodd;stroke:currentColor;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' /> <path class='bond-2 atom-2 atom-3' d='M 169.8,66.9 L 144.1,83.2' style='fill:none;fill-rule:evenodd;stroke:currentColor;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' /> <path class='bond-3 atom-3 atom-4' d='M 144.1,83.2 L 117.2,69.1' style='fill:none;fill-rule:evenodd;stroke:currentColor;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' /> <path class='bond-4 atom-4 atom-5' d='M 117.2,69.1 L 107.8,75.1' style='fill:none;fill-rule:evenodd;stroke:currentColor;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' /> <path class='bond-4 atom-4 atom-5' d='M 107.8,75.1 L 98.3,81.1' style='fill:none;fill-rule:evenodd;stroke:#3b82f6;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' /> <path class='bond-5 atom-5 atom-6' d='M 84.9,81.8 L 74.8,76.5' style='fill:none;fill-rule:evenodd;stroke:#3b82f6;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' /> <path class='bond-5 atom-5 atom-6' d='M 74.8,76.5 L 64.7,71.2' style='fill:none;fill-rule:evenodd;stroke:currentColor;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' /> <path class='bond-6 atom-6 atom-7' d='M 67.0,72.4 L 66.5,60.5' style='fill:none;fill-rule:evenodd;stroke:currentColor;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' /> <path class='bond-6 atom-6 atom-7' d='M 66.5,60.5 L 66.0,48.5' style='fill:none;fill-rule:evenodd;stroke:#3b82f6;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' /> <path class='bond-6 atom-6 atom-7' d='M 62.4,72.6 L 62.0,60.7' style='fill:none;fill-rule:evenodd;stroke:currentColor;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' /> <path class='bond-6 atom-6 atom-7' d='M 62.0,60.7 L 61.5,48.7' style='fill:none;fill-rule:evenodd;stroke:#3b82f6;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' /> <path class='bond-7 atom-6 atom-8' d='M 64.7,71.2 L 55.2,77.2' style='fill:none;fill-rule:evenodd;stroke:currentColor;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' /> <path class='bond-7 atom-6 atom-8' d='M 55.2,77.2 L 45.7,83.2' style='fill:none;fill-rule:evenodd;stroke:#3b82f6;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' /> <path class='bond-8 atom-1 atom-9' d='M 196.7,81.0 L 222.4,64.7' style='fill:none;fill-rule:evenodd;stroke:currentColor;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' /> <path class='bond-9 atom-9 atom-10' d='M 224.7,66.0 L 224.2,54.1' style='fill:none;fill-rule:evenodd;stroke:currentColor;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' /> <path class='bond-9 atom-9 atom-10' d='M 224.2,54.1 L 223.7,42.2' style='fill:none;fill-rule:evenodd;stroke:#e05252;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' /> <path class='bond-9 atom-9 atom-10' d='M 220.2,66.2 L 219.7,54.3' style='fill:none;fill-rule:evenodd;stroke:currentColor;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' /> <path class='bond-9 atom-9 atom-10' d='M 219.7,54.3 L 219.2,42.4' style='fill:none;fill-rule:evenodd;stroke:#e05252;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' /> <path class='bond-10 atom-9 atom-11' d='M 222.4,64.7 L 232.1,69.9' style='fill:none;fill-rule:evenodd;stroke:currentColor;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' /> <path class='bond-10 atom-9 atom-11' d='M 232.1,69.9 L 241.9,75.0' style='fill:none;fill-rule:evenodd;stroke:#e05252;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' /> <path d='M 195.4,80.3 L 196.7,81.0 L 198.0,80.2' style='fill:none;stroke:currentColor;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-miterlimit:10;stroke-opacity:1;' /> <path d='M 171.1,67.6 L 169.8,66.9 L 168.5,67.7' style='fill:none;stroke:currentColor;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-miterlimit:10;stroke-opacity:1;' /> <path d='M 145.4,82.3 L 144.1,83.2 L 142.8,82.5' style='fill:none;stroke:currentColor;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-miterlimit:10;stroke-opacity:1;' /> <path d='M 118.6,69.8 L 117.2,69.1 L 116.8,69.4' style='fill:none;stroke:currentColor;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-miterlimit:10;stroke-opacity:1;' /> <path d='M 65.2,71.5 L 64.7,71.2 L 64.2,71.5' style='fill:none;stroke:currentColor;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-miterlimit:10;stroke-opacity:1;' /> <path d='M 221.1,65.6 L 222.4,64.7 L 222.9,65.0' style='fill:none;stroke:currentColor;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-miterlimit:10;stroke-opacity:1;' /> <path class='atom-0' d='M 196.1 107.1 L 198.9 111.6 Q 199.2 112.1, 199.6 112.9 Q 200.1 113.7, 200.1 113.7 L 200.1 107.1 L 201.2 107.1 L 201.2 115.7 L 200.0 115.7 L 197.0 110.7 Q 196.7 110.1, 196.3 109.4 Q 195.9 108.8, 195.8 108.5 L 195.8 115.7 L 194.7 115.7 L 194.7 107.1 L 196.1 107.1 ' fill='#3b82f6'/> <path class='atom-0' d='M 202.9 107.1 L 204.0 107.1 L 204.0 110.7 L 208.4 110.7 L 208.4 107.1 L 209.6 107.1 L 209.6 115.7 L 208.4 115.7 L 208.4 111.7 L 204.0 111.7 L 204.0 115.7 L 202.9 115.7 L 202.9 107.1 ' fill='#3b82f6'/> <path class='atom-0' d='M 211.3 115.4 Q 211.5 114.8, 212.0 114.5 Q 212.5 114.2, 213.2 114.2 Q 214.0 114.2, 214.5 114.7 Q 215.0 115.1, 215.0 116.0 Q 215.0 116.8, 214.4 117.6 Q 213.8 118.4, 212.5 119.3 L 215.1 119.3 L 215.1 120.0 L 211.3 120.0 L 211.3 119.4 Q 212.3 118.7, 212.9 118.1 Q 213.6 117.5, 213.9 117.0 Q 214.2 116.5, 214.2 116.0 Q 214.2 115.5, 213.9 115.2 Q 213.6 114.9, 213.2 114.9 Q 212.7 114.9, 212.4 115.0 Q 212.1 115.2, 211.9 115.6 L 211.3 115.4 ' fill='#3b82f6'/> <path class='atom-5' d='M 89.7 81.0 L 92.5 85.6 Q 92.8 86.0, 93.2 86.8 Q 93.7 87.7, 93.7 87.7 L 93.7 81.0 L 94.8 81.0 L 94.8 89.6 L 93.7 89.6 L 90.6 84.6 Q 90.3 84.1, 89.9 83.4 Q 89.5 82.7, 89.4 82.5 L 89.4 89.6 L 88.3 89.6 L 88.3 81.0 L 89.7 81.0 ' fill='#3b82f6'/> <path class='atom-5' d='M 88.2 90.5 L 89.4 90.5 L 89.4 94.1 L 93.8 94.1 L 93.8 90.5 L 94.9 90.5 L 94.9 99.1 L 93.8 99.1 L 93.8 95.1 L 89.4 95.1 L 89.4 99.1 L 88.2 99.1 L 88.2 90.5 ' fill='#3b82f6'/> <path class='atom-7' d='M 61.5 36.6 L 64.3 41.1 Q 64.6 41.6, 65.1 42.4 Q 65.5 43.2, 65.5 43.3 L 65.5 36.6 L 66.7 36.6 L 66.7 45.2 L 65.5 45.2 L 62.5 40.2 Q 62.1 39.6, 61.7 38.9 Q 61.4 38.3, 61.3 38.1 L 61.3 45.2 L 60.2 45.2 L 60.2 36.6 L 61.5 36.6 ' fill='#3b82f6'/> <path class='atom-7' d='M 68.3 36.6 L 69.5 36.6 L 69.5 40.2 L 73.9 40.2 L 73.9 36.6 L 75.0 36.6 L 75.0 45.2 L 73.9 45.2 L 73.9 41.2 L 69.5 41.2 L 69.5 45.2 L 68.3 45.2 L 68.3 36.6 ' fill='#3b82f6'/> <path class='atom-7' d='M 76.7 44.9 Q 76.9 44.3, 77.4 44.0 Q 77.9 43.7, 78.6 43.7 Q 79.5 43.7, 79.9 44.2 Q 80.4 44.7, 80.4 45.5 Q 80.4 46.3, 79.8 47.1 Q 79.2 47.9, 77.9 48.8 L 80.5 48.8 L 80.5 49.5 L 76.7 49.5 L 76.7 48.9 Q 77.7 48.2, 78.4 47.6 Q 79.0 47.1, 79.3 46.6 Q 79.6 46.1, 79.6 45.5 Q 79.6 45.0, 79.3 44.7 Q 79.1 44.4, 78.6 44.4 Q 78.1 44.4, 77.8 44.6 Q 77.5 44.7, 77.3 45.2 L 76.7 44.9 ' fill='#3b82f6'/> <path class='atom-7' d='M 76.7 38.1 L 78.2 38.1 L 78.2 36.5 L 78.9 36.5 L 78.9 38.1 L 80.5 38.1 L 80.5 38.7 L 78.9 38.7 L 78.9 40.3 L 78.2 40.3 L 78.2 38.7 L 76.7 38.7 L 76.7 38.1 ' fill='#3b82f6'/> <path class='atom-8' d='M 22.4 83.2 L 23.6 83.2 L 23.6 86.8 L 28.0 86.8 L 28.0 83.2 L 29.1 83.2 L 29.1 91.8 L 28.0 91.8 L 28.0 87.8 L 23.6 87.8 L 23.6 91.8 L 22.4 91.8 L 22.4 83.2 ' fill='#3b82f6'/> <path class='atom-8' d='M 30.8 91.5 Q 31.0 90.9, 31.5 90.7 Q 32.0 90.3, 32.7 90.3 Q 33.6 90.3, 34.0 90.8 Q 34.5 91.3, 34.5 92.1 Q 34.5 92.9, 33.9 93.7 Q 33.3 94.5, 32.0 95.4 L 34.6 95.4 L 34.6 96.1 L 30.8 96.1 L 30.8 95.6 Q 31.9 94.8, 32.5 94.2 Q 33.1 93.7, 33.4 93.2 Q 33.7 92.7, 33.7 92.1 Q 33.7 91.6, 33.5 91.3 Q 33.2 91.0, 32.7 91.0 Q 32.3 91.0, 31.9 91.2 Q 31.6 91.4, 31.4 91.8 L 30.8 91.5 ' fill='#3b82f6'/> <path class='atom-8' d='M 37.1 83.2 L 39.9 87.7 Q 40.2 88.2, 40.6 89.0 Q 41.1 89.8, 41.1 89.9 L 41.1 83.2 L 42.3 83.2 L 42.3 91.8 L 41.1 91.8 L 38.1 86.8 Q 37.7 86.2, 37.3 85.6 Q 37.0 84.9, 36.9 84.7 L 36.9 91.8 L 35.7 91.8 L 35.7 83.2 L 37.1 83.2 ' fill='#3b82f6'/> <path class='atom-10' d='M 217.2 34.4 Q 217.2 32.4, 218.2 31.2 Q 219.2 30.0, 221.1 30.0 Q 223.0 30.0, 224.1 31.2 Q 225.1 32.4, 225.1 34.4 Q 225.1 36.5, 224.0 37.7 Q 223.0 38.9, 221.1 38.9 Q 219.2 38.9, 218.2 37.7 Q 217.2 36.5, 217.2 34.4 M 221.1 37.9 Q 222.4 37.9, 223.1 37.0 Q 223.9 36.1, 223.9 34.4 Q 223.9 32.7, 223.1 31.9 Q 222.4 31.0, 221.1 31.0 Q 219.8 31.0, 219.1 31.9 Q 218.4 32.7, 218.4 34.4 Q 218.4 36.2, 219.1 37.0 Q 219.8 37.9, 221.1 37.9 ' fill='#e05252'/> <path class='atom-11' d='M 245.3 78.9 Q 245.3 76.8, 246.4 75.6 Q 247.4 74.5, 249.3 74.5 Q 251.2 74.5, 252.2 75.6 Q 253.2 76.8, 253.2 78.9 Q 253.2 81.0, 252.2 82.1 Q 251.2 83.3, 249.3 83.3 Q 247.4 83.3, 246.4 82.1 Q 245.3 81.0, 245.3 78.9 M 249.3 82.4 Q 250.6 82.4, 251.3 81.5 Q 252.0 80.6, 252.0 78.9 Q 252.0 77.2, 251.3 76.3 Q 250.6 75.5, 249.3 75.5 Q 248.0 75.5, 247.3 76.3 Q 246.5 77.2, 246.5 78.9 Q 246.5 80.6, 247.3 81.5 Q 248.0 82.4, 249.3 82.4 ' fill='#e05252'/> <path class='atom-11' d='M 254.5 75.9 L 257.4 75.9 L 257.4 76.5 L 254.5 76.5 L 254.5 75.9 ' fill='#e05252'/> </svg><div class="mol-cap">L-Arginine (구아니디노 양전하)</div></div>
          </div>
          <div class="mol-wrap"><svg class="mol-svg" viewBox="0 0 250 150" xmlns="http://www.w3.org/2000/svg"> <path class='bond-0 atom-1 atom-0' d='M 154.9,82.6 L 157.0,95.9 L 154.2,96.0 Z' style='fill:currentColor;fill-rule:evenodd;fill-opacity:1;stroke:currentColor;stroke-width:0.5px;stroke-linecap:butt;stroke-linejoin:miter;stroke-miterlimit:10;stroke-opacity:1;' /> <path class='bond-0 atom-1 atom-0' d='M 153.5,109.5 L 159.1,109.2 L 157.0,95.9 L 154.2,96.0 Z' style='fill:#3b82f6;fill-rule:evenodd;fill-opacity:1;stroke:#3b82f6;stroke-width:0.5px;stroke-linecap:butt;stroke-linejoin:miter;stroke-miterlimit:10;stroke-opacity:1;' /> <path class='bond-1 atom-1 atom-2' d='M 154.9,82.6 L 121.5,65.5' style='fill:none;fill-rule:evenodd;stroke:currentColor;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' /> <path class='bond-2 atom-2 atom-3' d='M 121.5,65.5 L 89.9,85.9' style='fill:none;fill-rule:evenodd;stroke:currentColor;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' /> <path class='bond-3 atom-3 atom-4' d='M 89.9,85.9 L 56.4,68.8' style='fill:none;fill-rule:evenodd;stroke:currentColor;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' /> <path class='bond-4 atom-4 atom-5' d='M 59.3,70.3 L 58.6,55.6' style='fill:none;fill-rule:evenodd;stroke:currentColor;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' /> <path class='bond-4 atom-4 atom-5' d='M 58.6,55.6 L 57.8,41.0' style='fill:none;fill-rule:evenodd;stroke:#e05252;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' /> <path class='bond-4 atom-4 atom-5' d='M 53.7,70.6 L 52.9,55.9' style='fill:none;fill-rule:evenodd;stroke:currentColor;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' /> <path class='bond-4 atom-4 atom-5' d='M 52.9,55.9 L 52.2,41.2' style='fill:none;fill-rule:evenodd;stroke:#e05252;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' /> <path class='bond-5 atom-4 atom-6' d='M 56.4,68.8 L 46.7,75.1' style='fill:none;fill-rule:evenodd;stroke:currentColor;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' /> <path class='bond-5 atom-4 atom-6' d='M 46.7,75.1 L 37.1,81.4' style='fill:none;fill-rule:evenodd;stroke:#e05252;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' /> <path class='bond-6 atom-1 atom-7' d='M 154.9,82.6 L 186.5,62.1' style='fill:none;fill-rule:evenodd;stroke:currentColor;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' /> <path class='bond-7 atom-7 atom-8' d='M 189.4,63.6 L 188.6,48.9' style='fill:none;fill-rule:evenodd;stroke:currentColor;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' /> <path class='bond-7 atom-7 atom-8' d='M 188.6,48.9 L 187.9,34.3' style='fill:none;fill-rule:evenodd;stroke:#e05252;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' /> <path class='bond-7 atom-7 atom-8' d='M 183.7,63.9 L 183.0,49.2' style='fill:none;fill-rule:evenodd;stroke:currentColor;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' /> <path class='bond-7 atom-7 atom-8' d='M 183.0,49.2 L 182.2,34.5' style='fill:none;fill-rule:evenodd;stroke:#e05252;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' /> <path class='bond-8 atom-7 atom-9' d='M 186.5,62.1 L 198.6,68.4' style='fill:none;fill-rule:evenodd;stroke:currentColor;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' /> <path class='bond-8 atom-7 atom-9' d='M 198.6,68.4 L 210.8,74.6' style='fill:none;fill-rule:evenodd;stroke:#e05252;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' /> <path d='M 153.3,81.7 L 154.9,82.6 L 156.5,81.6' style='fill:none;stroke:currentColor;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-miterlimit:10;stroke-opacity:1;' /> <path d='M 123.1,66.3 L 121.5,65.5 L 119.9,66.5' style='fill:none;stroke:currentColor;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-miterlimit:10;stroke-opacity:1;' /> <path d='M 91.5,84.9 L 89.9,85.9 L 88.2,85.1' style='fill:none;stroke:currentColor;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-miterlimit:10;stroke-opacity:1;' /> <path d='M 58.1,69.7 L 56.4,68.8 L 55.9,69.2' style='fill:none;stroke:currentColor;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-miterlimit:10;stroke-opacity:1;' /> <path d='M 184.9,63.2 L 186.5,62.1 L 187.1,62.5' style='fill:none;stroke:currentColor;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-miterlimit:10;stroke-opacity:1;' /> <path class='atom-0' d='M 154.5 114.8 L 158.0 120.4 Q 158.3 121.0, 158.9 122.0 Q 159.5 123.0, 159.5 123.1 L 159.5 114.8 L 160.9 114.8 L 160.9 125.5 L 159.4 125.5 L 155.7 119.3 Q 155.3 118.6, 154.8 117.7 Q 154.3 116.9, 154.2 116.7 L 154.2 125.5 L 152.8 125.5 L 152.8 114.8 L 154.5 114.8 ' fill='#3b82f6'/> <path class='atom-0' d='M 162.9 114.8 L 164.4 114.8 L 164.4 119.3 L 169.8 119.3 L 169.8 114.8 L 171.3 114.8 L 171.3 125.5 L 169.8 125.5 L 169.8 120.5 L 164.4 120.5 L 164.4 125.5 L 162.9 125.5 L 162.9 114.8 ' fill='#3b82f6'/> <path class='atom-0' d='M 173.3 125.1 Q 173.6 124.4, 174.2 124.0 Q 174.8 123.7, 175.7 123.7 Q 176.8 123.7, 177.3 124.2 Q 177.9 124.8, 177.9 125.8 Q 177.9 126.9, 177.2 127.9 Q 176.4 128.8, 174.8 130.0 L 178.1 130.0 L 178.1 130.8 L 173.3 130.8 L 173.3 130.1 Q 174.6 129.2, 175.4 128.5 Q 176.2 127.8, 176.6 127.2 Q 177.0 126.5, 177.0 125.9 Q 177.0 125.2, 176.6 124.8 Q 176.3 124.5, 175.7 124.5 Q 175.1 124.5, 174.7 124.7 Q 174.4 124.9, 174.1 125.4 L 173.3 125.1 ' fill='#3b82f6'/> <path class='atom-5' d='M 49.6 31.3 Q 49.6 28.8, 50.9 27.3 Q 52.1 25.9, 54.5 25.9 Q 56.9 25.9, 58.1 27.3 Q 59.4 28.8, 59.4 31.3 Q 59.4 33.9, 58.1 35.4 Q 56.8 36.8, 54.5 36.8 Q 52.2 36.8, 50.9 35.4 Q 49.6 33.9, 49.6 31.3 M 54.5 35.6 Q 56.1 35.6, 57.0 34.6 Q 57.9 33.5, 57.9 31.3 Q 57.9 29.2, 57.0 28.2 Q 56.1 27.1, 54.5 27.1 Q 52.9 27.1, 52.0 28.2 Q 51.1 29.2, 51.1 31.3 Q 51.1 33.5, 52.0 34.6 Q 52.9 35.6, 54.5 35.6 ' fill='#e05252'/> <path class='atom-6' d='M 20.0 89.3 Q 20.0 86.8, 21.3 85.3 Q 22.5 83.9, 24.9 83.9 Q 27.2 83.9, 28.5 85.3 Q 29.8 86.8, 29.8 89.3 Q 29.8 91.9, 28.5 93.4 Q 27.2 94.8, 24.9 94.8 Q 22.5 94.8, 21.3 93.4 Q 20.0 91.9, 20.0 89.3 M 24.9 93.6 Q 26.5 93.6, 27.4 92.5 Q 28.3 91.5, 28.3 89.3 Q 28.3 87.2, 27.4 86.2 Q 26.5 85.1, 24.9 85.1 Q 23.3 85.1, 22.4 86.2 Q 21.5 87.2, 21.5 89.3 Q 21.5 91.5, 22.4 92.5 Q 23.3 93.6, 24.9 93.6 ' fill='#e05252'/> <path class='atom-6' d='M 31.3 85.6 L 34.9 85.6 L 34.9 86.4 L 31.3 86.4 L 31.3 85.6 ' fill='#e05252'/> <path class='atom-8' d='M 179.7 24.6 Q 179.7 22.1, 180.9 20.7 Q 182.2 19.2, 184.5 19.2 Q 186.9 19.2, 188.2 20.7 Q 189.4 22.1, 189.4 24.6 Q 189.4 27.2, 188.2 28.7 Q 186.9 30.2, 184.5 30.2 Q 182.2 30.2, 180.9 28.7 Q 179.7 27.2, 179.7 24.6 M 184.5 29.0 Q 186.2 29.0, 187.0 27.9 Q 187.9 26.8, 187.9 24.6 Q 187.9 22.5, 187.0 21.5 Q 186.2 20.4, 184.5 20.4 Q 182.9 20.4, 182.0 21.5 Q 181.2 22.5, 181.2 24.6 Q 181.2 26.8, 182.0 27.9 Q 182.9 29.0, 184.5 29.0 ' fill='#e05252'/> <path class='atom-9' d='M 215.1 79.3 Q 215.1 76.7, 216.3 75.3 Q 217.6 73.9, 220.0 73.9 Q 222.3 73.9, 223.6 75.3 Q 224.8 76.7, 224.8 79.3 Q 224.8 81.9, 223.6 83.3 Q 222.3 84.8, 220.0 84.8 Q 217.6 84.8, 216.3 83.3 Q 215.1 81.9, 215.1 79.3 M 220.0 83.6 Q 221.6 83.6, 222.5 82.5 Q 223.3 81.4, 223.3 79.3 Q 223.3 77.2, 222.5 76.1 Q 221.6 75.1, 220.0 75.1 Q 218.3 75.1, 217.4 76.1 Q 216.6 77.2, 216.6 79.3 Q 216.6 81.4, 217.4 82.5 Q 218.3 83.6, 220.0 83.6 ' fill='#e05252'/> <path class='atom-9' d='M 226.4 75.6 L 230.0 75.6 L 230.0 76.4 L 226.4 76.4 L 226.4 75.6 ' fill='#e05252'/> </svg><div class="mol-cap">L-Glutamate (pH 7에서 음전하 카복실기 2개)</div></div>`
      },
      {
        s: 1,
        kw: ["280 nm", "자외선 흡광도", "tryptophan", "트립토판", "tyrosine", "타이로신", "단백질 정량"],
        h: `<h2>방향족 아미노산(Trp, Tyr)이 단백질의 280 nm 흡광도를 만들어요</h2>
          <p>방향족 고리를 가진 <b>tryptophan(Trp)</b>, <b>tyrosine(Tyr)</b>, 그리고 매우 약하게 <b>phenylalanine(Phe)</b>은 자외선을 흡수해요. 특히 Trp과 Tyr의 최대 흡수 파장이 <b>280 nm</b> 부근이고, 같은 몰농도에서 <b>Trp의 흡광도가 Tyr의 약 4배</b>에 달해요.</p>
          <div class="diagram">
            <svg viewBox="0 0 380 156" aria-label="트립토판과 타이로신의 280 nm 자외선 흡수 스펙트럼 비교">
              <line x1="44" y1="122" x2="360" y2="122" stroke="var(--sub)" stroke-width="1.5"/>
              <line x1="44" y1="24" x2="44" y2="122" stroke="var(--sub)" stroke-width="1.5"/>
              <line x1="250" y1="26" x2="250" y2="122" stroke="var(--line)" stroke-width="1.4" stroke-dasharray="4 3"/>
              <path d="M 52,32 Q 74,108 118,108 Q 186,104 236,36 Q 252,26 270,48 Q 294,96 322,120" fill="none" stroke="var(--brand)" stroke-width="2.6"/>
              <path d="M 54,66 Q 78,116 130,116 Q 196,114 236,92 Q 250,86 266,98 Q 288,116 312,120" fill="none" stroke="var(--ok)" stroke-width="2.4"/>
              <text x="14" y="18" text-anchor="start" fill="var(--sub)" font-size="10" font-weight="700">흡광도</text>
              <text x="168" y="18" text-anchor="middle" fill="var(--brand)" font-size="11" font-weight="800">Trp (최대 · Tyr의 4배)</text>
              <text x="322" y="18" text-anchor="middle" fill="var(--ok)" font-size="11" font-weight="800">Tyr (~275 nm)</text>
              <text x="64" y="138" text-anchor="middle" fill="var(--sub)" font-size="10">240</text>
              <text x="156" y="138" text-anchor="middle" fill="var(--sub)" font-size="10">260</text>
              <text x="250" y="138" text-anchor="middle" fill="var(--brand)" font-size="10.5" font-weight="800">280 nm</text>
              <text x="336" y="138" text-anchor="middle" fill="var(--sub)" font-size="10">300</text>
              <text x="202" y="152" text-anchor="middle" fill="var(--ink)" font-size="10.5" font-weight="700">파장 (nm)</text>
            </svg>
          </div>
          <p class="read">이 성질 덕분에 실험실에서는 시약을 넣지 않고도 <b>280 nm 흡광도(A<sub>280</sub>)</b>로 단백질 용액의 존재와 농도를 간편하게 확인해요.</p>`
      },
      {
        s: 1,
        kw: ["cysteine", "시스테인", "cystine", "시스틴", "disulfide bond", "이황결합", "산화"],
        h: `<h2>두 cysteine이 산화하면 공유결합인 cystine(이황결합)이 생겨요</h2>
          <p>두 분자의 <b>cysteine(시스테인)</b> 곁사슬(–SH)이 가역적으로 산화되면(2H<sup>+</sup> + 2e⁻ 방출), 공유결합인 <span class="hl">disulfide bond(이황결합, –S–S–)</span>로 연결된 이합체 <b>cystine(시스틴)</b>이 만들어져요.</p>
          <div class="mol-grid">
            <div class="mol-wrap"><svg class="mol-svg" viewBox="0 0 230 145" xmlns="http://www.w3.org/2000/svg"> <path class='bond-0 atom-1 atom-0' d='M 117.1,78.5 L 116.4,78.6' style='fill:none;fill-rule:evenodd;stroke:currentColor;stroke-width:1.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' /> <path class='bond-0 atom-1 atom-0' d='M 118.3,81.7 L 116.8,82.1' style='fill:none;fill-rule:evenodd;stroke:currentColor;stroke-width:1.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' /> <path class='bond-0 atom-1 atom-0' d='M 119.4,85.0 L 117.2,85.5' style='fill:none;fill-rule:evenodd;stroke:currentColor;stroke-width:1.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' /> <path class='bond-0 atom-1 atom-0' d='M 120.5,88.3 L 117.6,88.9' style='fill:none;fill-rule:evenodd;stroke:currentColor;stroke-width:1.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' /> <path class='bond-0 atom-1 atom-0' d='M 121.6,91.6 L 118.0,92.4' style='fill:none;fill-rule:evenodd;stroke:#3b82f6;stroke-width:1.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' /> <path class='bond-0 atom-1 atom-0' d='M 122.7,94.8 L 118.4,95.8' style='fill:none;fill-rule:evenodd;stroke:#3b82f6;stroke-width:1.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' /> <path class='bond-0 atom-1 atom-0' d='M 123.8,98.1 L 118.8,99.2' style='fill:none;fill-rule:evenodd;stroke:#3b82f6;stroke-width:1.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' /> <path class='bond-0 atom-1 atom-0' d='M 124.9,101.4 L 119.2,102.7' style='fill:none;fill-rule:evenodd;stroke:#3b82f6;stroke-width:1.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' /> <path class='bond-1 atom-1 atom-2' d='M 116.0,75.2 L 144.7,48.8' style='fill:none;fill-rule:evenodd;stroke:currentColor;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' /> <path class='bond-2 atom-2 atom-3' d='M 144.7,48.8 L 159.4,53.3' style='fill:none;fill-rule:evenodd;stroke:currentColor;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' /> <path class='bond-2 atom-2 atom-3' d='M 159.4,53.3 L 174.0,57.9' style='fill:none;fill-rule:evenodd;stroke:#c99614;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' /> <path class='bond-3 atom-1 atom-4' d='M 116.0,75.2 L 78.8,63.6' style='fill:none;fill-rule:evenodd;stroke:currentColor;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' /> <path class='bond-4 atom-4 atom-5' d='M 82.0,64.6 L 78.7,49.8' style='fill:none;fill-rule:evenodd;stroke:currentColor;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' /> <path class='bond-4 atom-4 atom-5' d='M 78.7,49.8 L 75.4,35.0' style='fill:none;fill-rule:evenodd;stroke:#e05252;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' /> <path class='bond-4 atom-4 atom-5' d='M 76.3,65.8 L 73.0,51.1' style='fill:none;fill-rule:evenodd;stroke:currentColor;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' /> <path class='bond-4 atom-4 atom-5' d='M 73.0,51.1 L 69.7,36.3' style='fill:none;fill-rule:evenodd;stroke:#e05252;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' /> <path class='bond-5 atom-4 atom-6' d='M 78.8,63.6 L 69.2,72.4' style='fill:none;fill-rule:evenodd;stroke:currentColor;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' /> <path class='bond-5 atom-4 atom-6' d='M 69.2,72.4 L 59.6,81.2' style='fill:none;fill-rule:evenodd;stroke:#e05252;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' /> <path d='M 117.5,73.9 L 116.0,75.2 L 114.2,74.6' style='fill:none;stroke:currentColor;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-miterlimit:10;stroke-opacity:1;' /> <path d='M 143.3,50.1 L 144.7,48.8 L 145.5,49.0' style='fill:none;stroke:currentColor;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-miterlimit:10;stroke-opacity:1;' /> <path d='M 80.7,64.1 L 78.8,63.6 L 78.3,64.0' style='fill:none;stroke:currentColor;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-miterlimit:10;stroke-opacity:1;' /> <path class='atom-0' d='M 122.1 107.7 L 125.8 113.6 Q 126.1 114.1, 126.7 115.2 Q 127.3 116.2, 127.3 116.3 L 127.3 107.7 L 128.8 107.7 L 128.8 118.8 L 127.2 118.8 L 123.4 112.4 Q 122.9 111.6, 122.4 110.8 Q 122.0 109.9, 121.8 109.6 L 121.8 118.8 L 120.4 118.8 L 120.4 107.7 L 122.1 107.7 ' fill='#3b82f6'/> <path class='atom-0' d='M 130.9 107.7 L 132.4 107.7 L 132.4 112.4 L 138.0 112.4 L 138.0 107.7 L 139.5 107.7 L 139.5 118.8 L 138.0 118.8 L 138.0 113.7 L 132.4 113.7 L 132.4 118.8 L 130.9 118.8 L 130.9 107.7 ' fill='#3b82f6'/> <path class='atom-0' d='M 141.7 118.4 Q 141.9 117.7, 142.6 117.3 Q 143.2 116.9, 144.1 116.9 Q 145.2 116.9, 145.8 117.5 Q 146.4 118.1, 146.4 119.2 Q 146.4 120.3, 145.6 121.3 Q 144.8 122.3, 143.2 123.5 L 146.6 123.5 L 146.6 124.3 L 141.7 124.3 L 141.7 123.6 Q 143.0 122.6, 143.8 121.9 Q 144.6 121.2, 145.0 120.5 Q 145.4 119.9, 145.4 119.2 Q 145.4 118.5, 145.1 118.1 Q 144.7 117.7, 144.1 117.7 Q 143.5 117.7, 143.1 118.0 Q 142.7 118.2, 142.5 118.7 L 141.7 118.4 ' fill='#3b82f6'/> <path class='atom-3' d='M 178.8 64.2 Q 179.0 64.3, 179.5 64.5 Q 180.0 64.7, 180.5 64.8 Q 181.1 65.0, 181.7 65.0 Q 182.7 65.0, 183.3 64.5 Q 183.9 63.9, 183.9 63.1 Q 183.9 62.4, 183.6 62.1 Q 183.3 61.7, 182.9 61.5 Q 182.4 61.3, 181.6 61.1 Q 180.6 60.8, 180.0 60.5 Q 179.5 60.2, 179.0 59.6 Q 178.6 59.0, 178.6 58.0 Q 178.6 56.6, 179.6 55.8 Q 180.5 54.9, 182.4 54.9 Q 183.7 54.9, 185.1 55.5 L 184.8 56.7 Q 183.4 56.2, 182.4 56.2 Q 181.4 56.2, 180.8 56.6 Q 180.2 57.1, 180.2 57.8 Q 180.2 58.4, 180.5 58.8 Q 180.8 59.1, 181.2 59.3 Q 181.7 59.5, 182.4 59.8 Q 183.4 60.1, 184.0 60.4 Q 184.6 60.7, 185.1 61.4 Q 185.5 62.0, 185.5 63.1 Q 185.5 64.6, 184.5 65.4 Q 183.4 66.2, 181.7 66.2 Q 180.8 66.2, 180.0 66.0 Q 179.3 65.8, 178.4 65.4 L 178.8 64.2 ' fill='#c99614'/> <path class='atom-3' d='M 187.0 54.9 L 188.5 54.9 L 188.5 59.6 L 194.2 59.6 L 194.2 54.9 L 195.7 54.9 L 195.7 65.9 L 194.2 65.9 L 194.2 60.8 L 188.5 60.8 L 188.5 65.9 L 187.0 65.9 L 187.0 54.9 ' fill='#c99614'/> <path class='atom-5' d='M 65.2 25.5 Q 65.2 22.9, 66.5 21.4 Q 67.8 19.9, 70.3 19.9 Q 72.7 19.9, 74.0 21.4 Q 75.3 22.9, 75.3 25.5 Q 75.3 28.2, 74.0 29.7 Q 72.7 31.3, 70.3 31.3 Q 67.8 31.3, 66.5 29.7 Q 65.2 28.2, 65.2 25.5 M 70.3 30.0 Q 72.0 30.0, 72.9 28.9 Q 73.8 27.7, 73.8 25.5 Q 73.8 23.4, 72.9 22.3 Q 72.0 21.2, 70.3 21.2 Q 68.6 21.2, 67.7 22.3 Q 66.8 23.3, 66.8 25.5 Q 66.8 27.8, 67.7 28.9 Q 68.6 30.0, 70.3 30.0 ' fill='#e05252'/> <path class='atom-6' d='M 34.1 84.5 L 35.6 84.5 L 35.6 89.2 L 41.3 89.2 L 41.3 84.5 L 42.8 84.5 L 42.8 95.6 L 41.3 95.6 L 41.3 90.5 L 35.6 90.5 L 35.6 95.6 L 34.1 95.6 L 34.1 84.5 ' fill='#e05252'/> <path class='atom-6' d='M 45.1 90.0 Q 45.1 87.4, 46.4 85.9 Q 47.7 84.4, 50.1 84.4 Q 52.6 84.4, 53.9 85.9 Q 55.2 87.4, 55.2 90.0 Q 55.2 92.7, 53.9 94.2 Q 52.5 95.7, 50.1 95.7 Q 47.7 95.7, 46.4 94.2 Q 45.1 92.7, 45.1 90.0 M 50.1 94.5 Q 51.8 94.5, 52.7 93.4 Q 53.6 92.2, 53.6 90.0 Q 53.6 87.8, 52.7 86.7 Q 51.8 85.6, 50.1 85.6 Q 48.4 85.6, 47.5 86.7 Q 46.6 87.8, 46.6 90.0 Q 46.6 92.2, 47.5 93.4 Q 48.4 94.5, 50.1 94.5 ' fill='#e05252'/> </svg><div class="mol-cap">L-Cysteine (–SH)</div></div>
            <div class="mol-wrap"><svg class="mol-svg" viewBox="0 0 360 155" xmlns="http://www.w3.org/2000/svg"> <path class='bond-0 atom-1 atom-0' d='M 104.5,88.3 L 103.7,88.3' style='fill:none;fill-rule:evenodd;stroke:currentColor;stroke-width:1.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' /> <path class='bond-0 atom-1 atom-0' d='M 104.9,91.8 L 103.4,91.9' style='fill:none;fill-rule:evenodd;stroke:currentColor;stroke-width:1.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' /> <path class='bond-0 atom-1 atom-0' d='M 105.3,95.4 L 103.1,95.4' style='fill:none;fill-rule:evenodd;stroke:currentColor;stroke-width:1.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' /> <path class='bond-0 atom-1 atom-0' d='M 105.8,99.0 L 102.8,99.0' style='fill:none;fill-rule:evenodd;stroke:#3b82f6;stroke-width:1.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' /> <path class='bond-0 atom-1 atom-0' d='M 106.2,102.6 L 102.4,102.6' style='fill:none;fill-rule:evenodd;stroke:#3b82f6;stroke-width:1.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' /> <path class='bond-0 atom-1 atom-0' d='M 106.6,106.1 L 102.1,106.2' style='fill:none;fill-rule:evenodd;stroke:#3b82f6;stroke-width:1.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' /> <path class='bond-0 atom-1 atom-0' d='M 107.0,109.7 L 101.8,109.8' style='fill:none;fill-rule:evenodd;stroke:#3b82f6;stroke-width:1.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' /> <path class='bond-1 atom-1 atom-2' d='M 104.1,84.7 L 134.3,66.7' style='fill:none;fill-rule:evenodd;stroke:currentColor;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' /> <path class='bond-2 atom-2 atom-3' d='M 134.3,66.7 L 146.0,73.3' style='fill:none;fill-rule:evenodd;stroke:currentColor;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' /> <path class='bond-2 atom-2 atom-3' d='M 146.0,73.3 L 157.8,79.9' style='fill:none;fill-rule:evenodd;stroke:#c99614;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' /> <path class='bond-3 atom-3 atom-4' d='M 172.1,79.6 L 188.0,70.2' style='fill:none;fill-rule:evenodd;stroke:#c99614;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' /> <path class='bond-4 atom-4 atom-5' d='M 202.3,69.9 L 214.1,76.5' style='fill:none;fill-rule:evenodd;stroke:#c99614;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' /> <path class='bond-4 atom-4 atom-5' d='M 214.1,76.5 L 225.8,83.1' style='fill:none;fill-rule:evenodd;stroke:currentColor;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' /> <path class='bond-5 atom-5 atom-6' d='M 225.8,83.1 L 256.0,65.1' style='fill:none;fill-rule:evenodd;stroke:currentColor;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' /> <path class='bond-6 atom-6 atom-7' d='M 255.6,61.6 L 256.4,61.5' style='fill:none;fill-rule:evenodd;stroke:currentColor;stroke-width:1.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' /> <path class='bond-6 atom-6 atom-7' d='M 255.2,58.0 L 256.7,58.0' style='fill:none;fill-rule:evenodd;stroke:currentColor;stroke-width:1.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' /> <path class='bond-6 atom-6 atom-7' d='M 254.8,54.4 L 257.0,54.4' style='fill:none;fill-rule:evenodd;stroke:currentColor;stroke-width:1.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' /> <path class='bond-6 atom-6 atom-7' d='M 254.3,50.8 L 257.3,50.8' style='fill:none;fill-rule:evenodd;stroke:#3b82f6;stroke-width:1.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' /> <path class='bond-6 atom-6 atom-7' d='M 253.9,47.3 L 257.7,47.2' style='fill:none;fill-rule:evenodd;stroke:#3b82f6;stroke-width:1.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' /> <path class='bond-6 atom-6 atom-7' d='M 253.5,43.7 L 258.0,43.6' style='fill:none;fill-rule:evenodd;stroke:#3b82f6;stroke-width:1.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' /> <path class='bond-6 atom-6 atom-7' d='M 253.1,40.1 L 258.3,40.1' style='fill:none;fill-rule:evenodd;stroke:#3b82f6;stroke-width:1.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' /> <path class='bond-7 atom-6 atom-8' d='M 256.0,65.1 L 286.7,82.3' style='fill:none;fill-rule:evenodd;stroke:currentColor;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' /> <path class='bond-8 atom-8 atom-9' d='M 284.0,80.8 L 284.2,94.6' style='fill:none;fill-rule:evenodd;stroke:currentColor;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' /> <path class='bond-8 atom-8 atom-9' d='M 284.2,94.6 L 284.4,108.5' style='fill:none;fill-rule:evenodd;stroke:#e05252;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' /> <path class='bond-8 atom-8 atom-9' d='M 289.3,80.7 L 289.5,94.6' style='fill:none;fill-rule:evenodd;stroke:currentColor;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' /> <path class='bond-8 atom-8 atom-9' d='M 289.5,94.6 L 289.7,108.4' style='fill:none;fill-rule:evenodd;stroke:#e05252;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' /> <path class='bond-9 atom-8 atom-10' d='M 286.7,82.3 L 297.5,75.9' style='fill:none;fill-rule:evenodd;stroke:currentColor;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' /> <path class='bond-9 atom-8 atom-10' d='M 297.5,75.9 L 308.4,69.4' style='fill:none;fill-rule:evenodd;stroke:#e05252;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' /> <path class='bond-10 atom-1 atom-11' d='M 104.1,84.7 L 73.4,67.5' style='fill:none;fill-rule:evenodd;stroke:currentColor;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' /> <path class='bond-11 atom-11 atom-12' d='M 76.1,69.0 L 75.9,55.3' style='fill:none;fill-rule:evenodd;stroke:currentColor;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' /> <path class='bond-11 atom-11 atom-12' d='M 75.9,55.3 L 75.7,41.5' style='fill:none;fill-rule:evenodd;stroke:#e05252;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' /> <path class='bond-11 atom-11 atom-12' d='M 70.8,69.1 L 70.6,55.3' style='fill:none;fill-rule:evenodd;stroke:currentColor;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' /> <path class='bond-11 atom-11 atom-12' d='M 70.6,55.3 L 70.4,41.6' style='fill:none;fill-rule:evenodd;stroke:#e05252;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' /> <path class='bond-12 atom-11 atom-13' d='M 73.4,67.5 L 62.6,74.0' style='fill:none;fill-rule:evenodd;stroke:currentColor;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' /> <path class='bond-12 atom-11 atom-13' d='M 62.6,74.0 L 51.7,80.4' style='fill:none;fill-rule:evenodd;stroke:#e05252;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' /> <path d='M 105.6,83.8 L 104.1,84.7 L 102.5,83.8' style='fill:none;stroke:currentColor;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-miterlimit:10;stroke-opacity:1;' /> <path d='M 132.8,67.6 L 134.3,66.7 L 134.9,67.1' style='fill:none;stroke:currentColor;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-miterlimit:10;stroke-opacity:1;' /> <path d='M 225.2,82.8 L 225.8,83.1 L 227.3,82.2' style='fill:none;stroke:currentColor;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-miterlimit:10;stroke-opacity:1;' /> <path d='M 254.5,66.0 L 256.0,65.1 L 257.6,66.0' style='fill:none;stroke:currentColor;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-miterlimit:10;stroke-opacity:1;' /> <path d='M 285.2,81.4 L 286.7,82.3 L 287.2,82.0' style='fill:none;stroke:currentColor;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-miterlimit:10;stroke-opacity:1;' /> <path d='M 74.9,68.4 L 73.4,67.5 L 72.9,67.8' style='fill:none;stroke:currentColor;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-miterlimit:10;stroke-opacity:1;' /> <path class='atom-0' d='M 102.3 114.9 L 105.6 120.1 Q 105.9 120.7, 106.4 121.6 Q 107.0 122.5, 107.0 122.6 L 107.0 114.9 L 108.3 114.9 L 108.3 124.8 L 106.9 124.8 L 103.4 119.1 Q 103.0 118.4, 102.6 117.6 Q 102.2 116.8, 102.0 116.6 L 102.0 124.8 L 100.8 124.8 L 100.8 114.9 L 102.3 114.9 ' fill='#3b82f6'/> <path class='atom-0' d='M 110.2 114.9 L 111.6 114.9 L 111.6 119.1 L 116.6 119.1 L 116.6 114.9 L 118.0 114.9 L 118.0 124.8 L 116.6 124.8 L 116.6 120.2 L 111.6 120.2 L 111.6 124.8 L 110.2 124.8 L 110.2 114.9 ' fill='#3b82f6'/> <path class='atom-0' d='M 119.9 124.5 Q 120.2 123.8, 120.8 123.5 Q 121.3 123.1, 122.1 123.1 Q 123.1 123.1, 123.7 123.7 Q 124.2 124.2, 124.2 125.2 Q 124.2 126.2, 123.5 127.1 Q 122.8 128.0, 121.3 129.0 L 124.4 129.0 L 124.4 129.8 L 119.9 129.8 L 119.9 129.2 Q 121.2 128.3, 121.9 127.6 Q 122.6 127.0, 123.0 126.4 Q 123.3 125.8, 123.3 125.2 Q 123.3 124.6, 123.0 124.2 Q 122.7 123.9, 122.1 123.9 Q 121.6 123.9, 121.3 124.1 Q 120.9 124.3, 120.6 124.8 L 119.9 124.5 ' fill='#3b82f6'/> <path class='atom-3' d='M 162.1 87.3 Q 162.2 87.4, 162.7 87.6 Q 163.2 87.7, 163.7 87.9 Q 164.2 88.0, 164.7 88.0 Q 165.6 88.0, 166.2 87.5 Q 166.7 87.1, 166.7 86.3 Q 166.7 85.7, 166.5 85.4 Q 166.2 85.0, 165.8 84.9 Q 165.4 84.7, 164.6 84.5 Q 163.8 84.2, 163.2 84.0 Q 162.7 83.7, 162.3 83.2 Q 162.0 82.6, 162.0 81.7 Q 162.0 80.5, 162.8 79.7 Q 163.7 78.9, 165.4 78.9 Q 166.5 78.9, 167.8 79.5 L 167.5 80.6 Q 166.3 80.1, 165.4 80.1 Q 164.4 80.1, 163.9 80.5 Q 163.4 80.9, 163.4 81.6 Q 163.4 82.1, 163.6 82.4 Q 163.9 82.7, 164.3 82.9 Q 164.7 83.1, 165.4 83.3 Q 166.3 83.6, 166.8 83.9 Q 167.4 84.2, 167.7 84.7 Q 168.1 85.3, 168.1 86.3 Q 168.1 87.7, 167.2 88.4 Q 166.3 89.1, 164.8 89.1 Q 163.9 89.1, 163.2 88.9 Q 162.5 88.7, 161.8 88.4 L 162.1 87.3 ' fill='#c99614'/> <path class='atom-4' d='M 192.3 69.3 Q 192.4 69.4, 192.9 69.6 Q 193.4 69.8, 193.9 69.9 Q 194.4 70.0, 194.9 70.0 Q 195.9 70.0, 196.4 69.6 Q 196.9 69.1, 196.9 68.3 Q 196.9 67.8, 196.7 67.4 Q 196.4 67.1, 196.0 66.9 Q 195.6 66.7, 194.9 66.5 Q 194.0 66.2, 193.4 66.0 Q 192.9 65.7, 192.5 65.2 Q 192.2 64.7, 192.2 63.8 Q 192.2 62.5, 193.0 61.7 Q 193.9 61.0, 195.6 61.0 Q 196.7 61.0, 198.0 61.5 L 197.7 62.6 Q 196.5 62.1, 195.6 62.1 Q 194.6 62.1, 194.1 62.5 Q 193.6 62.9, 193.6 63.6 Q 193.6 64.1, 193.8 64.5 Q 194.1 64.8, 194.5 65.0 Q 194.9 65.1, 195.6 65.3 Q 196.5 65.6, 197.0 65.9 Q 197.6 66.2, 197.9 66.8 Q 198.3 67.3, 198.3 68.3 Q 198.3 69.7, 197.4 70.4 Q 196.5 71.2, 195.0 71.2 Q 194.1 71.2, 193.4 71.0 Q 192.7 70.8, 192.0 70.5 L 192.3 69.3 ' fill='#c99614'/> <path class='atom-7' d='M 253.4 25.0 L 256.6 30.3 Q 256.9 30.8, 257.5 31.7 Q 258.0 32.7, 258.0 32.7 L 258.0 25.0 L 259.3 25.0 L 259.3 35.0 L 258.0 35.0 L 254.5 29.2 Q 254.1 28.5, 253.6 27.8 Q 253.2 27.0, 253.1 26.7 L 253.1 35.0 L 251.8 35.0 L 251.8 25.0 L 253.4 25.0 ' fill='#3b82f6'/> <path class='atom-7' d='M 261.2 25.0 L 262.6 25.0 L 262.6 29.2 L 267.7 29.2 L 267.7 25.0 L 269.0 25.0 L 269.0 35.0 L 267.7 35.0 L 267.7 30.4 L 262.6 30.4 L 262.6 35.0 L 261.2 35.0 L 261.2 25.0 ' fill='#3b82f6'/> <path class='atom-7' d='M 271.0 34.6 Q 271.2 34.0, 271.8 33.6 Q 272.4 33.3, 273.2 33.3 Q 274.2 33.3, 274.7 33.8 Q 275.3 34.4, 275.3 35.3 Q 275.3 36.3, 274.5 37.2 Q 273.8 38.1, 272.3 39.2 L 275.4 39.2 L 275.4 39.9 L 271.0 39.9 L 271.0 39.3 Q 272.2 38.4, 272.9 37.8 Q 273.6 37.1, 274.0 36.6 Q 274.3 36.0, 274.3 35.4 Q 274.3 34.7, 274.0 34.4 Q 273.7 34.0, 273.2 34.0 Q 272.6 34.0, 272.3 34.3 Q 271.9 34.5, 271.7 34.9 L 271.0 34.6 ' fill='#3b82f6'/> <path class='atom-9' d='M 282.6 117.5 Q 282.6 115.1, 283.8 113.8 Q 284.9 112.4, 287.1 112.4 Q 289.4 112.4, 290.5 113.8 Q 291.7 115.1, 291.7 117.5 Q 291.7 119.9, 290.5 121.3 Q 289.3 122.6, 287.1 122.6 Q 285.0 122.6, 283.8 121.3 Q 282.6 119.9, 282.6 117.5 M 287.1 121.5 Q 288.7 121.5, 289.5 120.5 Q 290.3 119.5, 290.3 117.5 Q 290.3 115.5, 289.5 114.5 Q 288.7 113.5, 287.1 113.5 Q 285.6 113.5, 284.8 114.5 Q 284.0 115.5, 284.0 117.5 Q 284.0 119.5, 284.8 120.5 Q 285.6 121.5, 287.1 121.5 ' fill='#e05252'/> <path class='atom-10' d='M 312.3 64.4 Q 312.3 62.0, 313.5 60.6 Q 314.7 59.3, 316.9 59.3 Q 319.1 59.3, 320.3 60.6 Q 321.5 62.0, 321.5 64.4 Q 321.5 66.8, 320.3 68.2 Q 319.1 69.5, 316.9 69.5 Q 314.7 69.5, 313.5 68.2 Q 312.3 66.8, 312.3 64.4 M 316.9 68.4 Q 318.4 68.4, 319.2 67.4 Q 320.1 66.4, 320.1 64.4 Q 320.1 62.4, 319.2 61.4 Q 318.4 60.4, 316.9 60.4 Q 315.4 60.4, 314.5 61.4 Q 313.7 62.4, 313.7 64.4 Q 313.7 66.4, 314.5 67.4 Q 315.4 68.4, 316.9 68.4 ' fill='#e05252'/> <path class='atom-10' d='M 323.0 59.4 L 324.4 59.4 L 324.4 63.6 L 329.5 63.6 L 329.5 59.4 L 330.8 59.4 L 330.8 69.4 L 329.5 69.4 L 329.5 64.8 L 324.4 64.8 L 324.4 69.4 L 323.0 69.4 L 323.0 59.4 ' fill='#e05252'/> <path class='atom-12' d='M 68.4 32.4 Q 68.4 30.0, 69.6 28.7 Q 70.7 27.3, 72.9 27.3 Q 75.2 27.3, 76.3 28.7 Q 77.5 30.0, 77.5 32.4 Q 77.5 34.8, 76.3 36.2 Q 75.1 37.6, 72.9 37.6 Q 70.8 37.6, 69.6 36.2 Q 68.4 34.8, 68.4 32.4 M 72.9 36.4 Q 74.5 36.4, 75.3 35.4 Q 76.1 34.4, 76.1 32.4 Q 76.1 30.4, 75.3 29.5 Q 74.5 28.5, 72.9 28.5 Q 71.4 28.5, 70.6 29.5 Q 69.8 30.4, 69.8 32.4 Q 69.8 34.4, 70.6 35.4 Q 71.4 36.4, 72.9 36.4 ' fill='#e05252'/> <path class='atom-13' d='M 28.8 80.6 L 30.1 80.6 L 30.1 84.8 L 35.2 84.8 L 35.2 80.6 L 36.6 80.6 L 36.6 90.5 L 35.2 90.5 L 35.2 85.9 L 30.1 85.9 L 30.1 90.5 L 28.8 90.5 L 28.8 80.6 ' fill='#e05252'/> <path class='atom-13' d='M 38.6 85.5 Q 38.6 83.1, 39.8 81.8 Q 41.0 80.5, 43.2 80.5 Q 45.4 80.5, 46.6 81.8 Q 47.8 83.1, 47.8 85.5 Q 47.8 87.9, 46.6 89.3 Q 45.4 90.7, 43.2 90.7 Q 41.0 90.7, 39.8 89.3 Q 38.6 87.9, 38.6 85.5 M 43.2 89.6 Q 44.7 89.6, 45.5 88.5 Q 46.4 87.5, 46.4 85.5 Q 46.4 83.6, 45.5 82.6 Q 44.7 81.6, 43.2 81.6 Q 41.7 81.6, 40.9 82.6 Q 40.0 83.5, 40.0 85.5 Q 40.0 87.5, 40.9 88.5 Q 41.7 89.6, 43.2 89.6 ' fill='#e05252'/> </svg><div class="mol-cap">L-Cystine (–S–S– 이황결합)</div></div>
          </div>
          <p class="read">이황결합으로 묶인 잔기는 강한 소수성을 띠며, 한 폴리펩타이드 사슬 내부나 서로 다른 두 사슬(예: 인슐린, 항체) 사이를 단단한 공유 다리로 고정해 단백질 구조를 안정화해요.</p>`
      },
      {
        s: 2,
        kw: ["특수 아미노산", "4-하이드록시프롤린", "5-하이드록시라이신", "γ-카복시글루탐산", "데스모신", "셀레노시스테인", "피롤라이신", "오니틴", "시트룰린"],
        h: `<h2>단백질 합성 후 변형 잔기와 희귀·비단백질 아미노산</h2>
          <p>표준 20종 외에도 단백질 합성 뒤 변형되거나, 특이적 유전암호로 직접 들어가거나, 유리 대사물로 기능하는 중요한 아미노산들이 있어요.</p>
          <table class="t">
            <tr><th>특수 아미노산</th><th>기원과 핵심 생물학적 역할</th></tr>
            <tr><td><b>4-hydroxyproline · 5-hydroxylysine</b></td><td>Pro·Lys 변형. 식물 세포벽과 결합조직 섬유 단백질 <b>collagen(콜라겐)</b>의 핵심 구성요소예요.</td></tr>
            <tr><td><b>6-N-methyllysine · desmosine</b></td><td>각각 근육 수축 단백질 <b>myosin</b>과 탄성 섬유 <b>elastin</b>(Lys 4분자 유도체)에 존재해요.</td></tr>
            <tr><td><b>γ-carboxyglutamate(Gla)</b></td><td>혈액응고 단백질 <b>prothrombin</b> 등 Ca²⁺ 결합 단백질에 필수예요.</td></tr>
            <tr><td><b>selenocysteine · pyrrolysine</b></td><td>합성 후 변형이 아니라 <b>유전암호의 특이적 적용</b>으로 번역 중 직접 삽입되는 희귀 잔기예요.</td></tr>
            <tr><td><b>ornithine · citrulline</b></td><td>단백질엔 포함되지 않는 약 300종 비단백질 아미노산 중 대표로, <b>요소 회로와 Arg 합성</b>의 중간체예요.</td></tr>
          </table>
          <p class="read">또한 단백질 속 Ser·Thr·Tyr의 가역적 <b>인산화(phosphorylation)</b>, 메틸화, 아세틸화는 효소와 단백질 활성을 켜고 끄는 대표적인 조절 변형이에요.</p>`
      },
      {
        s: 2,
        tag: "약학 연결",
        kw: ["warfarin", "와파린", "비타민 K", "γ-카복시글루탐산", "prothrombin", "항응고제"],
        h: `<h2>γ-carboxyglutamate 변형을 막는 항응고제, warfarin</h2>
          <div class="box pharm">
            <div class="lbl">임상·약리 연결</div>
            <p>혈액응고 인자(<b>prothrombin</b> 등)가 활성화되려면 Glu 잔기가 비타민 K 의존성 효소에 의해 <b>γ-carboxyglutamate(Gla)</b>로 변형되어 Ca²⁺ 이온을 단단히 붙잡아야 해요.</p>
          </div>
          <p>경구 항응고제 <b>warfarin(와파린)</b>은 비타민 K의 재생 회로를 억제해 이 합성 후 변형(γ-카복실화)을 차단해요. 그 결과 Ca²⁺와 결합하지 못하는 불활성 응고 인자가 만들어져 혈전 형성이 억제돼요.</p>`
      }
    ],
    widgets: {}
  },

  /* ═════════ 3.1B 아미노산의 산-염기, 적정곡선과 pI ═════════ */
  {
    id: "ch03-1b",
    code: "3.1B",
    title: "아미노산의 산-염기, 적정곡선과 pI",
    sub: "양쪽성이온, 글라이신 적정곡선, pKa 교란, 등전점 pI와 알짜 전하",
    secs: [
      "양쪽성이온과 적정곡선",
      "화학적 환경과 pKa 교란",
      "등전점 pI와 이온화 R기"
    ],
    cards: [
      {
        s: 0,
        cover: true,
        kw: ["zwitterion", "양쪽성이온", "적정곡선", "pI", "등전점", "isoelectric point", "알짜 전하"],
        h: `<div class="cover">
          <div class="badge">3.1B</div>
          <h2>아미노산의 산-염기, 적정곡선과 pI</h2>
          <p class="read">아미노산이 pH에 따라 어떻게 전하를 바꾸는지, 적정곡선에서 pKₐ와 등전점(pI)을 읽는 원리를 살펴봐요.</p>
          <div class="kw"><span>Zwitterion</span><span>Titration Curve</span><span>pKₐ Shift</span><span>Isoelectric Point</span><span>Net Charge</span></div>
          <p class="read">카드 0장</p>
        </div>`
      },
      {
        s: 0,
        kw: ["zwitterion", "양쪽성이온", "ampholyte", "양쪽성전해질", "양성자 주개", "양성자 받개"],
        h: `<h2>중성 수용액에서 아미노산은 zwitterion(양쪽성이온)으로 존재해요</h2>
          <p>이온화 R기가 없는 단순 아미노산을 중성 물에 녹이면, 전하가 없는 비이온형(H<sub>2</sub>N–CHR–COOH)은 거의 생기지 않아요. 대신 아미노기가 양성자를 얻고 카복실기가 잃은 <span class="hl">zwitterion(양쪽성이온, ⁺H<sub>3</sub>N–CHR–COO⁻)</span>이 우세해요.</p>
          <div class="two">
            <div class="box brand">
              <div class="lbl">산(양성자 주개)으로 작용</div>
              <p><b>⁺H<sub>3</sub>N–CHR–COO⁻ ⇄ H<sub>2</sub>N–CHR–COO⁻ + H<sup>+</sup></b> (알짜 전하 0 → −1)</p>
            </div>
            <div class="box">
              <div class="lbl">염기(양성자 받개)로 작용</div>
              <p><b>⁺H<sub>3</sub>N–CHR–COO⁻ + H<sup>+</sup> ⇄ ⁺H<sub>3</sub>N–CHR–COOH</b> (알짜 전하 0 → +1)</p>
            </div>
          </div>
          <p class="read">이처럼 산과 염기 역할을 모두 수행하는 이중 성질 물질을 <b>ampholyte(양쪽성전해질)</b>라 불러요.</p>`
      },
      {
        s: 0,
        kw: ["글라이신 적정곡선", "pK1 2.34", "pK2 9.60", "pI 5.97", "완충 영역"],
        h: `<h2>글라이신의 적정곡선이 알려 주는 세 가지 핵심 정보</h2>
          <p>완전히 양성자화된 <b>glycine(⁺H<sub>3</sub>N–CH<sub>2</sub>–COOH, 알짜 전하 +1)</b>을 강염기 NaOH로 적정하면 두 단계의 완만한 완충 평탄부가 나타나요.</p>
          <div class="diagram">
            <svg viewBox="0 0 380 162" aria-label="글라이신의 2단계 적정곡선과 pK1 pI pK2 위치">
              <rect x="44" y="106" width="140" height="20" fill="var(--brand-soft)"/>
              <rect x="196" y="34" width="140" height="20" fill="var(--ok-soft)"/>
              <line x1="44" y1="132" x2="358" y2="132" stroke="var(--sub)" stroke-width="1.5"/>
              <line x1="44" y1="22" x2="44" y2="132" stroke="var(--sub)" stroke-width="1.5"/>
              <path d="M 48,128 C 58,118 86,118 118,116 C 154,114 186,108 192,80 C 198,52 230,46 266,44 C 300,42 326,38 340,24" fill="none" stroke="var(--ink)" stroke-width="2.5"/>
              <circle cx="118" cy="116" r="4" fill="var(--brand)"/>
              <circle cx="192" cy="80" r="4.5" fill="var(--bad)"/>
              <circle cx="266" cy="44" r="4" fill="var(--ok)"/>
              <text x="16" y="16" text-anchor="start" fill="var(--sub)" font-size="10" font-weight="700">pH</text>
              <text x="118" y="98" text-anchor="middle" fill="var(--brand)" font-size="10.5" font-weight="800">pK₁ = 2.34</text>
              <text x="252" y="84" text-anchor="middle" fill="var(--bad)" font-size="11" font-weight="800">pI = 5.97 (전하 0)</text>
              <text x="266" y="28" text-anchor="middle" fill="var(--ok)" font-size="10.5" font-weight="800">pK₂ = 9.60</text>
              <text x="48" y="146" text-anchor="middle" fill="var(--sub)" font-size="10">0</text>
              <text x="118" y="146" text-anchor="middle" fill="var(--sub)" font-size="10">0.5</text>
              <text x="192" y="146" text-anchor="middle" fill="var(--sub)" font-size="10">1.0</text>
              <text x="266" y="146" text-anchor="middle" fill="var(--sub)" font-size="10">1.5</text>
              <text x="340" y="146" text-anchor="middle" fill="var(--sub)" font-size="10">2.0</text>
              <text x="196" y="159" text-anchor="middle" fill="var(--ink)" font-size="10" font-weight="700">첨가된 OH⁻ (당량)</text>
            </svg>
          </div>
          <p class="read">글라이신의 두 완충 영역은 <b>pH 2.34 ± 1</b>과 <b>pH 9.60 ± 1</b>이에요. 따라서 글라이신은 생리적 혈액·세포질 pH(7.4)에서는 좋은 완충제가 되지 못해요.</p>`
      },
      {
        s: 1,
        kw: ["pKa 교란", "아세트산 4.76", "메틸아민 10.6", "전자끌기", "효소 활성자리"],
        h: `<h2>왜 아미노산의 –COOH는 아세트산보다 100배 더 강한 산일까요?</h2>
          <p>지방족 사슬에 붙은 일반 카복실기(아세트산)의 pK<sub>a</sub>는 <b>4.76</b>이지만, 글라이신의 α-카복실기는 <b>2.34</b>로 100배 이상 산성도가 높아요. α-아미노기도 메틸아민(<b>10.6</b>)보다 낮은 <b>9.60</b>이에요.</p>
          <div class="two">
            <div class="box brand">
              <h3>α-카복실기 pK₁ 저하 (4.76 → 2.34)</h3>
              <p>바로 옆 α-탄소에 양전하 <b>–NH<sub>3</sub><sup>+</sup></b>가 있어 양성자(H⁺)와 반발해 해리를 밀어내고, 생성된 음전하 –COO⁻를 반대 전하로 안정화해요.</p>
            </div>
            <div class="box">
              <h3>α-아미노기 pK₂ 저하 (10.6 → 9.60)</h3>
              <p>카복실기 안의 전기음성도가 큰 산소 원자들이 전자를 끌어당겨(전자 철회 효과) 아미노기에서 양성자가 더 쉽게 떨어져 나오게 해요.</p>
            </div>
          </div>
          <p class="read">이처럼 <b>화학적 환경이 작용기의 pK<sub>a</sub>를 크게 바꾸는 현상</b>은 훗날 효소 활성자리에서 촉매 잔기가 특수한 산-염기 반응을 일으키는 핵심 원리로 이어져요.</p>`
      },
      {
        s: 2,
        kw: ["isoelectric point", "등전점", "pI", "전기영동", "양극", "음극", "알짜 전하"],
        h: `<h2>등전점(pI)을 기준으로 아미노산의 알짜 전하와 이동 방향이 갈려요</h2>
          <p>아미노산의 평균 알짜 전하가 정확히 <b>0</b>이 되는 특정 pH를 <span class="hl">isoelectric point(등전점, pI)</span>라 불러요. 이온화 R기가 없는 단순 아미노산은 두 pK<sub>a</sub>의 산술 평균이에요.</p>
          <div class="eq">
            pI = ½(pK<sub>1</sub> + pK<sub>2</sub>) &nbsp;(글라이신: ½(2.34 + 9.60) = 5.97)
            <small>이온화 R기가 있는 아미노산은 알짜 전하 0인 종의 양옆 pKₐ 두 개를 평균 내요</small>
          </div>
          <ul>
            <li><b>pH &lt; pI</b>: 알짜 <b>양전하(+)</b> → 전기영동 시 <b>음극(−)</b>으로 이동해요.</li>
            <li><b>pH = pI</b>: 알짜 <b>전하 0</b> → 전기장에서 이동하지 않고 멈춰요.</li>
            <li><b>pH &gt; pI</b>: 알짜 <b>음전하(−)</b> → 전기영동 시 <b>양극(+)</b>으로 이동해요.</li>
          </ul>`
      },
      {
        s: 2,
        w: "piCalc",
        kw: ["pI 계산기", "글루탐산 pI", "히스티딘 pI", "라이신 pI", "알짜 전하 계산"],
        h: `<h2>pH에 따른 아미노산의 알짜 전하와 pI 직접 계산해 보기</h2>
          <p>아미노산을 고르고 용액 pH 슬라이더를 움직여 알짜 전하, 우세 이온 형태, 전기영동 이동 방향이 어떻게 바뀌는지 확인해 보세요.</p>
          <div class="wpanel" id="c03_pi_box">
            <div class="wrow">
              <button type="button" class="wbtn on" data-aa="gly">Gly</button>
              <button type="button" class="wbtn ghost" data-aa="glu">Glu (산성)</button>
              <button type="button" class="wbtn ghost" data-aa="his">His (중성)</button>
              <button type="button" class="wbtn ghost" data-aa="lys">Lys (염기성)</button>
            </div>
            <div class="sl">
              <label><span>용액 pH</span><span id="c03_pi_ph">7.0</span></label>
              <input id="c03_pi_in" type="range" min="1" max="13" step="0.5" value="7">
            </div>
            <div class="box brand" style="margin:6px 0 0;padding:10px 12px">
              <div class="lbl" id="c03_pi_meta">Gly · pK₁ 2.34 · pK₂ 9.60 · pI = 5.97</div>
              <p style="margin:2px 0 0">알짜 전하 <b id="c03_pi_chg">−0.00</b> · <span id="c03_pi_dir" class="read">전기장에서 거의 정지</span></p>
            </div>
          </div>`
      },
      {
        s: 2,
        kw: ["이온화 R기", "글루탐산 3.22", "히스티딘 7.59", "pKR", "표준 아미노산 pKa"],
        h: `<h2>이온화 R기를 가진 아미노산 7종의 pK<sub>R</sub>과 pI 핵심 정리</h2>
          <p>이온화 가능한 R기를 가진 아미노산은 3단계 적정곡선과 3개의 pK<sub>a</sub> 값을 가져요. 예를 들어 <b>glutamate</b>는 두 카복실기(2.19, 4.25)의 평균인 <b>pI = 3.22</b>, <b>histidine</b>은 이미다졸기와 아미노기(6.00, 9.17)의 평균인 <b>pI = 7.59</b>를 가져요.</p>
          <table class="t">
            <tr><th>아미노산</th><th>pK<sub>R</sub> (R기)</th><th>pI</th><th>pH 7.0 주 전하</th></tr>
            <tr><td>Asp (D)</td><td>3.65</td><td>2.77</td><td>−1</td></tr>
            <tr><td>Glu (E)</td><td>4.25</td><td>3.22</td><td>−1</td></tr>
            <tr><td>His (H)</td><td>6.00</td><td>7.59</td><td>0 (일부 +1)</td></tr>
            <tr><td>Cys (C)</td><td>8.18</td><td>5.07</td><td>0</td></tr>
            <tr><td>Tyr (Y)</td><td>10.07</td><td>5.66</td><td>0</td></tr>
            <tr><td>Lys (K)</td><td>10.53</td><td>9.74</td><td>+1</td></tr>
            <tr><td>Arg (R)</td><td>12.48</td><td>10.76</td><td>+1</td></tr>
          </table>
          <p class="read">모든 표준 아미노산의 α-COOH pK<sub>1</sub>은 <b>1.8~2.4</b>, α-NH<sub>3</sub><sup>+</sup> pK<sub>2</sub>는 <b>8.8~11.0</b> 범위에 놓이며, 수용액에 노출된 상태에서 중성 pH 완충능이 뚜렷한 R기는 <b>histidine(pK<sub>R</sub> = 6.00)</b>뿐이에요.</p>`
      }
    ],
    widgets: {
      piCalc(root) {
        const AA = {
          gly: { name: "Gly", pk1: 2.34, pk2: 9.60, pkr: null, type: "none", pi: 5.97 },
          glu: { name: "Glu", pk1: 2.19, pk2: 9.67, pkr: 4.25, type: "acid", pi: 3.22 },
          his: { name: "His", pk1: 1.82, pk2: 9.17, pkr: 6.00, type: "base", pi: 7.59 },
          lys: { name: "Lys", pk1: 2.18, pk2: 8.95, pkr: 10.53, type: "base", pi: 9.74 }
        };
        let cur = "gly";
        const btns = [...root.querySelectorAll("[data-aa]")];
        const inp = root.querySelector("#c03_pi_in");
        const phEl = root.querySelector("#c03_pi_ph");
        const metaEl = root.querySelector("#c03_pi_meta");
        const chgEl = root.querySelector("#c03_pi_chg");
        const dirEl = root.querySelector("#c03_pi_dir");
        if (!inp) return;
        const fracAcid = (ph, pk) => -1 / (1 + Math.pow(10, pk - ph));
        const fracBase = (ph, pk) => 1 / (1 + Math.pow(10, ph - pk));
        const draw = () => {
          const a = AA[cur];
          const ph = Number(inp.value);
          phEl.textContent = ph.toFixed(1);
          metaEl.textContent = a.pkr != null
            ? `${a.name} · pK₁ ${a.pk1} · pK_R ${a.pkr} · pK₂ ${a.pk2} · pI = ${a.pi}`
            : `${a.name} · pK₁ ${a.pk1} · pK₂ ${a.pk2} · pI = ${a.pi}`;
          let q = fracAcid(ph, a.pk1) + fracBase(ph, a.pk2);
          if (a.type === "acid") q += fracAcid(ph, a.pkr);
          if (a.type === "base") q += fracBase(ph, a.pkr);
          const sign = q > 0.02 ? "+" : "";
          chgEl.textContent = `${sign}${q.toFixed(2)}`;
          dirEl.textContent = Math.abs(q) < 0.05
            ? "등전점 부근: 전기장에서 거의 이동하지 않아요"
            : q > 0
              ? "양전하(+): 전기영동 시 음극(−)으로 이동해요"
              : "음전하(−): 전기영동 시 양극(+)으로 이동해요";
        };
        btns.forEach(b => {
          b.onclick = () => {
            cur = b.dataset.aa;
            btns.forEach(x => { x.className = "wbtn " + (x.dataset.aa === cur ? "on" : "ghost"); });
            draw();
          };
        });
        inp.oninput = draw;
        draw();
      }
    }
  },

  /* ═════════ 3.2 펩타이드와 단백질 ═════════ */
  {
    id: "ch03-2",
    code: "3.2",
    title: "펩타이드와 단백질",
    sub: "펩타이드 결합, N→C 방향성, 소단위체·기본단위체, 단순·접합단백질",
    secs: [
      "펩타이드 결합과 방향성",
      "크기, 소단위체와 접합단백질"
    ],
    cards: [
      {
        s: 0,
        cover: true,
        kw: ["peptide bond", "펩타이드 결합", "N-말단", "C-말단", "다중소단위체", "접합단백질", "보조단"],
        h: `<div class="cover">
          <div class="badge">3.2</div>
          <h2>펩타이드와 단백질</h2>
          <p class="read">아미노산이 펩타이드 결합으로 이어져 짧은 활성 펩타이드부터 거대한 다중소단위체·접합단백질을 이루는 원리를 살펴봐요.</p>
          <div class="kw"><span>Peptide Bond</span><span>N → C Direction</span><span>Protomer</span><span>Mr / 110</span><span>Prosthetic Group</span></div>
          <p class="read">카드 0장</p>
        </div>`
      },
      {
        s: 0,
        kw: ["peptide bond", "펩타이드 결합", "축합 반응", "반감기 7년", "올리고펩타이드", "폴리펩타이드"],
        h: `<h2>peptide bond(펩타이드 결합)는 축합으로 생기지만 매우 안정해요</h2>
          <p>한 아미노산의 α-카복실기와 다음 아미노산의 α-아미노기에서 물 1분자가 빠지면 치환 아마이드 결합인 <span class="hl">peptide bond(펩타이드 결합)</span>가 형성돼요. 몇 잔기가 모이면 <b>oligopeptide(올리고펩타이드)</b>, 많이 모이면 <b>polypeptide(폴리펩타이드)</b>(관례상 M<sub>r</sub> ≤ 10,000), 그 이상은 <b>protein(단백질)</b>이라 불러요.</p>
          <div class="box brand">
            <div class="lbl">열역학과 속도론의 대비</div>
            <p>펩타이드 결합의 가수분해는 <b>자유에너지감소(ΔG &lt; 0)</b> 반응이지만 <b>활성화 에너지가 매우 높아</b> 반응이 극도로 느려요. 그 결과 세포 내 조건에서 펩타이드 결합의 평균 반감기는 약 <b>7년</b>에 달해요.</p>
          </div>`
      },
      {
        s: 0,
        kw: ["N-말단", "C-말단", "amino-terminal", "carboxyl-terminal", "서열 관례", "이온화"],
        h: `<h2>서열은 반드시 N-말단(왼쪽)에서 C-말단(오른쪽)으로 읽어요</h2>
          <p>펩타이드 사슬의 한쪽 끝에는 결합하지 않은 α-아미노기인 <b>amino-terminal(N-말단)</b> 잔기가, 반대쪽 끝에는 결합하지 않은 α-카복실기인 <b>carboxyl-terminal(C-말단)</b> 잔기가 남아요.</p>
          <div class="box">
            <div class="lbl">중요 관례 · 예: Ser-Gly-Tyr-Ala-Leu (SGYAL)</div>
            <p>모든 펩타이드와 단백질 서열은 <b>N-말단을 왼쪽, C-말단을 오른쪽</b>에 두고 왼쪽에서 오른쪽으로 읽어요. 사슬 내부의 α-아미노·카복실기는 펩타이드 결합에 묶여 이온화하지 않으므로, 펩타이드의 알짜 전하는 <b>양쪽 말단 2개 + 이온화 가능한 R기들</b>로 결정돼요.</p>
          </div>
          <p class="read">인접 R기나 전하 상실의 영향으로 펩타이드 속 잔기의 pK<sub>a</sub>는 유리 아미노산의 pK<sub>a</sub> 값과 다소 달라질 수 있어요.</p>`
      },
      {
        s: 0,
        kw: ["생물 활성 펩타이드", "아스파탐", "옥시토신", "TRH", "아마니틴", "타이틴", "평균 잔기 110"],
        h: `<h2>2잔기 인공 감미료부터 27,000잔기 타이틴까지 크기 폭이 넓어요</h2>
          <p>생물학적 활성은 분자 크기에 비례하지 않아요. 다이펩타이드인 <b>aspartame</b>, 3잔기 <b>TRH(갑상샘자극호르몬 분비인자)</b>, 9잔기 자궁수축 호르몬 <b>oxytocin</b>, 맹독 버섯독 <b>amanitin</b>처럼 아주 작은 펩타이드도 강력한 생리 효과를 내요.</p>
          <table class="t">
            <tr><th>단백질</th><th>분자량 (M<sub>r</sub>)</th><th>잔기 · 사슬</th></tr>
            <tr><td>cytochrome <i>c</i> (사람)</td><td>12,400</td><td>104 · 1사슬</td></tr>
            <tr><td>myoglobin (말 심장)</td><td>16,700</td><td>153 · 1사슬</td></tr>
            <tr><td>hemoglobin (사람)</td><td>64,500</td><td>574 · 4사슬</td></tr>
            <tr><td>혈청 알부민 (사람)</td><td>66,000</td><td>609 · 1사슬</td></tr>
            <tr><td>RNA 중합효소 (대장균)</td><td>450,000</td><td>4,158 · 5사슬</td></tr>
            <tr><td>titin (사람 근육)</td><td>2,993,000</td><td>26,926 · 1사슬</td></tr>
          </table>
          <p class="read">단순 단백질의 대략적 잔기 수는 <b>분자량 ÷ 110</b>으로 추정해요(실제 존재 비율을 반영한 아미노산 평균 분자량 128에서 펩타이드 결합당 물 18을 뺀 값 = <b>110</b>).</p>`
      },
      {
        s: 1,
        kw: ["multisubunit", "다중소단위체", "oligomeric", "소중합체", "protomer", "기본단위체", "헤모글로빈", "인슐린"],
        h: `<h2>다중소단위체(multisubunit)와 기본단위체(protomer)</h2>
          <p>두 가닥 이상의 폴리펩타이드 사슬이 비공유결합으로 모인 단백질을 <b>multisubunit(다중소단위체)</b> 단백질이라 해요. 그중 적어도 두 소단위가 동일하면 <b>oligomeric(소중합체)</b> 단백질, 반복되는 동일 단위를 <b>protomer(기본단위체)</b>라 불러요.</p>
          <div class="two">
            <div class="box brand">
              <div class="lbl">비공유 회합 · 헤모글로빈</div>
              <h3>α<sub>2</sub>β<sub>2</sub> 사합체 = 2개 αβ protomer</h3>
              <p>동일한 α 사슬 2개와 β 사슬 2개가 비공유결합으로 모여 4개 소단위체(tetramer)이자 2개 αβ 기본단위체로 이루어진 이합체(dimer)가 돼요.</p>
            </div>
            <div class="box">
              <div class="lbl">공유결합 연결 · 인슐린</div>
              <h3>이황결합으로 묶인 2개 사슬</h3>
              <p>인슐린처럼 두 사슬이 이황결합(공유결합)으로 이어진 경우에는 각 가닥을 소단위가 아니라 <b>사슬(chain)</b>로 불러요.</p>
            </div>
          </div>`
      },
      {
        s: 1,
        kw: ["단순 단백질", "conjugated protein", "접합단백질", "prosthetic group", "보조단", "지질단백질", "당단백질", "금속단백질"],
        h: `<h2>아미노산 외에 보조단을 품은 conjugated protein(접합단백질)</h2>
          <p>아미노산 잔기만으로 이루어진 ribonuclease A 같은 단백질을 <b>단순 단백질</b>, 비아미노산 화학 성분을 함께 가진 단백질을 <span class="hl">conjugated protein(접합단백질)</span>이라 해요. 이때 비아미노산 성분이 <b>prosthetic group(보조단)</b>이에요.</p>
          <table class="t">
            <tr><th>접합단백질 분류</th><th>보조단 (Prosthetic group)</th><th>대표 예</th></tr>
            <tr><td><b>lipoprotein(지질단백질)</b></td><td>지질</td><td>혈액 β<sub>1</sub>-지질단백질</td></tr>
            <tr><td><b>glycoprotein(당단백질)</b></td><td>탄수화물</td><td>면역글로불린 G (IgG)</td></tr>
            <tr><td><b>phosphoprotein(인산단백질)</b></td><td>인산기</td><td>우유의 케이신</td></tr>
            <tr><td><b>hemoprotein(헴단백질)</b></td><td>헴(철 포르피린)</td><td>헤모글로빈</td></tr>
            <tr><td><b>flavoprotein(플라보단백질)</b></td><td>플라빈 뉴클레오타이드</td><td>석신산 탈수소효소</td></tr>
            <tr><td><b>metalloprotein(금속단백질)</b></td><td>Fe, Zn, Ca, Mo, Cu 등</td><td>페리틴(Fe), 알코올 탈수소효소(Zn), 칼모듈린(Ca)</td></tr>
          </table>`
      },
      {
        s: 1,
        tag: "약학 연결",
        kw: ["펩타이드 의약품", "인슐린", "옥시토신", "GLP-1", "경구 투여", "프로테아제"],
        h: `<h2>펩타이드·단백질 의약품이 주사제로 쓰이는 생화학적 이유</h2>
          <div class="box pharm">
            <div class="lbl">약제학·임상 연결</div>
            <p><b>인슐린</b>, <b>옥시토신</b>, 단클론항체 같은 펩타이드·단백질 약물은 입으로 먹으면 위장관의 <b>단백질분해효소(pepsin, trypsin 등)</b>에 의해 펩타이드 결합이 빠르게 가수분해돼요. 설사 분해를 피하더라도 분자량이 크고 친수성이라 장 점막을 거의 통과하지 못해요.</p>
          </div>
          <p>그래서 피하·정맥 주사가 표준이며, 최근 경구 펩타이드 제제는 흡수 촉진제나 비천연 아미노산 치환·지방산 사슬 부착으로 효소 분해 저항성과 반감기를 획기적으로 늘려 개발되고 있어요.</p>`
      }
    ],
    widgets: {}
  },

  /* ═════════ 3.3 단백질의 연구: 정제·전기영동·정량 ═════════ */
  {
    id: "ch03-3",
    code: "3.3",
    title: "단백질의 연구: 정제·전기영동·정량",
    sub: "염석·투석, 3대 크로마토그래피, HPLC, SDS-PAGE, 2D 전기영동, 고유활성",
    secs: [
      "분획과 관 크로마토그래피",
      "전기영동과 등전 집중법",
      "효소 정량과 고유활성"
    ],
    cards: [
      {
        s: 0,
        cover: true,
        kw: ["단백질 정제", "크로마토그래피", "SDS-PAGE", "등전 집중법", "2D 전기영동", "고유활성"],
        h: `<div class="cover">
          <div class="badge">3.3</div>
          <h2>단백질의 연구: 정제·전기영동·정량</h2>
          <p class="read">수천 종의 단백질이 뒤섞인 세포 추출물에서 원하는 단백질 하나만 순수하게 골라내고 순도와 분자량을 확인하는 핵심 기법들을 살펴봐요.</p>
          <div class="kw"><span>Salting Out</span><span>Chromatography</span><span>SDS-PAGE</span><span>2D Gel</span><span>Specific Activity</span></div>
          <p class="read">카드 0장</p>
        </div>`
      },
      {
        s: 0,
        kw: ["crude extract", "조추출물", "fractionation", "분획법", "salting out", "염석", "황산암모늄", "dialysis", "투석"],
        h: `<h2>정제의 출발점: 조추출물 → 염석(salting out) → 투석(dialysis)</h2>
          <p>세포를 깨서 얻은 혼합액이 <b>crude extract(조추출물)</b>예요. 시료 부피가 큰 초기 단계에서는 값비싼 크로마토그래피 대신 용해도 차이를 이용한 값싼 대량 <b>fractionation(분획법)</b>부터 적용해요.</p>
          <div class="two">
            <div class="box brand">
              <h3>salting out(염석)</h3>
              <p>고농도 염에서는 단백질 용해도가 떨어져 침전돼요. <b>황산암모늄((NH<sub>4</sub>)<sub>2</sub>SO<sub>4</sub>)</b>을 정밀한 농도로 넣어 원하는 단백질만 선택적으로 가라앉힌 뒤 저속 원심분리로 모아요.</p>
            </div>
            <div class="box">
              <h3>dialysis(투석)</h3>
              <p>반투과성 막 주머니에 단백질 용액을 넣고 대량의 완충액에 담그면, 작은 염 이온(황산암모늄 등)은 빠져나가고 큰 단백질만 주머니 안에 남아요.</p>
            </div>
          </div>`
      },
      {
        s: 0,
        w: "chromSeq",
        kw: ["column chromatography", "관 크로마토그래피", "ion-exchange", "이온교환", "size-exclusion", "크기배제", "affinity", "친화", "HPLC"],
        h: `<h2>관 크로마토그래피(column chromatography) 3대 방식</h2>
          <p>다공성 고체 <b>고정상(stationary phase)</b>을 채운 관에 단백질 용액인 <b>이동상(mobile phase)</b>을 흘려 전하·크기·결합 특이성 차이로 분리해요. 세 방식을 차례대로 비교해 보세요.</p>
          <div class="wpanel seq-panel" data-seq-label="다음 크로마토그래피" id="c03_chr_box">
            <div class="seq-head">
              <div class="seq-count">01<span>/03</span></div>
              <div class="seq-nav"></div>
            </div>
            <svg viewBox="0 0 380 120" aria-label="이온교환 크기배제 친화 크로마토그래피의 분리 원리 비교">
              <rect x="14" y="14" width="108" height="92" rx="4" fill="var(--surf)" stroke="var(--line-strong)"/>
              <text id="c03_chr_b1" x="68" y="54" text-anchor="middle" fill="var(--ink)" font-size="11.5" font-weight="800">음이온 수지(−)</text>
              <text id="c03_chr_b2" x="68" y="74" text-anchor="middle" fill="var(--sub)" font-size="10.5">양이온 교환체</text>
              <line x1="130" y1="60" x2="170" y2="60" stroke="var(--brand)" stroke-width="2.4"/>
              <polygon points="174,60 165,55 165,65" fill="var(--brand)"/>
              <rect x="182" y="14" width="184" height="40" rx="4" fill="var(--ok-soft)" stroke="var(--ok)"/>
              <text id="c03_chr_f1" x="274" y="38" text-anchor="middle" fill="var(--ok)" font-size="11" font-weight="800">먼저 용출: 알짜 음전하 단백질</text>
              <rect x="182" y="66" width="184" height="40" rx="4" fill="var(--brand-soft)" stroke="var(--brand)"/>
              <text id="c03_chr_s1" x="274" y="90" text-anchor="middle" fill="var(--brand)" font-size="11" font-weight="800">늦게 용출: 양전하(수지 결합)</text>
            </svg>
            <div class="wpanel-stack" style="margin-top:6px">
              <div class="wpanel-state seq-item" aria-hidden="false">
                <p class="read" style="margin:0"><b>01 · ion-exchange(이온-교환)</b>: 음전하 수지(<b>양이온 교환체</b>)엔 양전하 단백질이 붙어 늦게 나오고 음전하 단백질이 먼저 용출돼요. pH·염 농도 기울기로 결합 단백질을 떼어 내요.</p>
              </div>
              <div class="wpanel-state seq-item" aria-hidden="true">
                <p class="read" style="margin:0"><b>02 · size-exclusion(크기-배제 / 겔 여과)</b>: 다공성 구슬 구멍에 못 들어가는 <b>큰 단백질이 짧은 길로 먼저 용출</b>되고, 작은 단백질은 구멍 미로를 돌아 늦게 나와요.</p>
              </div>
              <div class="wpanel-state seq-item" aria-hidden="true">
                <p class="read" style="margin:0"><b>03 · affinity(친화)</b>: 구슬에 공유결합된 특이 <b>ligand(리간드)</b>에 표적 단백질만 강하게 붙고 나머지는 씻겨 나가요. 이후 고농도 염이나 유리 리간드 용액으로 경쟁 용출해요.</p>
              </div>
            </div>
          </div>
          <p class="read">고압 펌프와 고품질 충진재로 통과 시간을 크게 줄여 확산 퍼짐을 막는 발전형이 <b>HPLC(고성능 액체 크로마토그래피)</b>예요.</p>`
      },
      {
        s: 1,
        kw: ["electrophoresis", "전기영동", "이동도", "SDS-PAGE", "도데실 황산 소듐", "1.4배", "쿠마시 블루"],
        h: `<h2>SDS-PAGE: 고유 전하를 지우고 오직 분자량으로만 분리해요</h2>
          <p>폴리아크릴아마이드 겔에서 전기장을 걸어 단백질을 분리하는 <b>electrophoresis(전기영동)</b>는 대량 정제보다 순도 확인·분자량 추정에 탁월해요. 이동도는 <b>μ = V/E = Z/f</b>(알짜 전하 Z ÷ 마찰계수 f)로 결정돼요.</p>
          <div class="mol-wrap"><svg class="mol-svg" viewBox="0 0 380 135" xmlns="http://www.w3.org/2000/svg"> <path class='bond-0 atom-0 atom-1' d='M 30.4,72.1 L 53.0,59.9' style='fill:none;fill-rule:evenodd;stroke:currentColor;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' /> <path class='bond-1 atom-1 atom-2' d='M 53.0,59.9 L 74.9,73.4' style='fill:none;fill-rule:evenodd;stroke:currentColor;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' /> <path class='bond-2 atom-2 atom-3' d='M 74.9,73.4 L 97.5,61.1' style='fill:none;fill-rule:evenodd;stroke:currentColor;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' /> <path class='bond-3 atom-3 atom-4' d='M 97.5,61.1 L 119.4,74.6' style='fill:none;fill-rule:evenodd;stroke:currentColor;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' /> <path class='bond-4 atom-4 atom-5' d='M 119.4,74.6 L 142.0,62.3' style='fill:none;fill-rule:evenodd;stroke:currentColor;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' /> <path class='bond-5 atom-5 atom-6' d='M 142.0,62.3 L 163.9,75.8' style='fill:none;fill-rule:evenodd;stroke:currentColor;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' /> <path class='bond-6 atom-6 atom-7' d='M 163.9,75.8 L 186.5,63.6' style='fill:none;fill-rule:evenodd;stroke:currentColor;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' /> <path class='bond-7 atom-7 atom-8' d='M 186.5,63.6 L 208.4,77.0' style='fill:none;fill-rule:evenodd;stroke:currentColor;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' /> <path class='bond-8 atom-8 atom-9' d='M 208.4,77.0 L 231.0,64.8' style='fill:none;fill-rule:evenodd;stroke:currentColor;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' /> <path class='bond-9 atom-9 atom-10' d='M 231.0,64.8 L 252.8,78.2' style='fill:none;fill-rule:evenodd;stroke:currentColor;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' /> <path class='bond-10 atom-10 atom-11' d='M 252.8,78.2 L 275.4,66.0' style='fill:none;fill-rule:evenodd;stroke:currentColor;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' /> <path class='bond-11 atom-11 atom-12' d='M 275.4,66.0 L 283.3,70.8' style='fill:none;fill-rule:evenodd;stroke:currentColor;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' /> <path class='bond-11 atom-11 atom-12' d='M 283.3,70.8 L 291.1,75.6' style='fill:none;fill-rule:evenodd;stroke:#e05252;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' /> <path class='bond-12 atom-12 atom-13' d='M 303.6,76.1 L 309.1,73.1' style='fill:none;fill-rule:evenodd;stroke:#e05252;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' /> <path class='bond-12 atom-12 atom-13' d='M 309.1,73.1 L 314.7,70.1' style='fill:none;fill-rule:evenodd;stroke:#c99614;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' /> <path class='bond-13 atom-13 atom-14' d='M 318.1,59.8 L 315.6,55.1' style='fill:none;fill-rule:evenodd;stroke:#c99614;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' /> <path class='bond-13 atom-13 atom-14' d='M 315.6,55.1 L 313.0,50.4' style='fill:none;fill-rule:evenodd;stroke:#e05252;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' /> <path class='bond-13 atom-13 atom-14' d='M 314.7,61.6 L 312.2,56.9' style='fill:none;fill-rule:evenodd;stroke:#c99614;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' /> <path class='bond-13 atom-13 atom-14' d='M 312.2,56.9 L 309.6,52.3' style='fill:none;fill-rule:evenodd;stroke:#e05252;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' /> <path class='bond-14 atom-13 atom-15' d='M 321.9,74.9 L 324.4,79.5' style='fill:none;fill-rule:evenodd;stroke:#c99614;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' /> <path class='bond-14 atom-13 atom-15' d='M 324.4,79.5 L 326.9,84.2' style='fill:none;fill-rule:evenodd;stroke:#e05252;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' /> <path class='bond-14 atom-13 atom-15' d='M 325.3,73.1 L 327.8,77.7' style='fill:none;fill-rule:evenodd;stroke:#c99614;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' /> <path class='bond-14 atom-13 atom-15' d='M 327.8,77.7 L 330.3,82.3' style='fill:none;fill-rule:evenodd;stroke:#e05252;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' /> <path class='bond-15 atom-13 atom-16' d='M 325.2,64.4 L 330.7,61.4' style='fill:none;fill-rule:evenodd;stroke:#c99614;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' /> <path class='bond-15 atom-13 atom-16' d='M 330.7,61.4 L 336.3,58.4' style='fill:none;fill-rule:evenodd;stroke:#e05252;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' /> <path d='M 51.9,60.5 L 53.0,59.9 L 54.1,60.6' style='fill:none;stroke:currentColor;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-miterlimit:10;stroke-opacity:1;' /> <path d='M 73.8,72.7 L 74.9,73.4 L 76.0,72.7' style='fill:none;stroke:currentColor;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-miterlimit:10;stroke-opacity:1;' /> <path d='M 96.4,61.7 L 97.5,61.1 L 98.6,61.8' style='fill:none;stroke:currentColor;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-miterlimit:10;stroke-opacity:1;' /> <path d='M 118.3,73.9 L 119.4,74.6 L 120.5,74.0' style='fill:none;stroke:currentColor;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-miterlimit:10;stroke-opacity:1;' /> <path d='M 140.8,63.0 L 142.0,62.3 L 143.1,63.0' style='fill:none;stroke:currentColor;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-miterlimit:10;stroke-opacity:1;' /> <path d='M 162.8,75.1 L 163.9,75.8 L 165.0,75.2' style='fill:none;stroke:currentColor;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-miterlimit:10;stroke-opacity:1;' /> <path d='M 185.3,64.2 L 186.5,63.6 L 187.6,64.2' style='fill:none;stroke:currentColor;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-miterlimit:10;stroke-opacity:1;' /> <path d='M 207.3,76.4 L 208.4,77.0 L 209.5,76.4' style='fill:none;stroke:currentColor;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-miterlimit:10;stroke-opacity:1;' /> <path d='M 229.8,65.4 L 231.0,64.8 L 232.1,65.5' style='fill:none;stroke:currentColor;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-miterlimit:10;stroke-opacity:1;' /> <path d='M 251.8,77.6 L 252.8,78.2 L 254.0,77.6' style='fill:none;stroke:currentColor;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-miterlimit:10;stroke-opacity:1;' /> <path d='M 274.3,66.6 L 275.4,66.0 L 275.8,66.3' style='fill:none;stroke:currentColor;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-miterlimit:10;stroke-opacity:1;' /> <path class='atom-12' d='M 294.0 79.5 Q 294.0 77.7, 294.9 76.8 Q 295.7 75.8, 297.3 75.8 Q 299.0 75.8, 299.8 76.8 Q 300.7 77.7, 300.7 79.5 Q 300.7 81.3, 299.8 82.3 Q 298.9 83.3, 297.3 83.3 Q 295.7 83.3, 294.9 82.3 Q 294.0 81.3, 294.0 79.5 M 297.3 82.4 Q 298.4 82.4, 299.0 81.7 Q 299.6 81.0, 299.6 79.5 Q 299.6 78.1, 299.0 77.3 Q 298.4 76.6, 297.3 76.6 Q 296.2 76.6, 295.6 77.3 Q 295.0 78.1, 295.0 79.5 Q 295.0 81.0, 295.6 81.7 Q 296.2 82.4, 297.3 82.4 ' fill='#e05252'/> <path class='atom-13' d='M 317.9 69.7 Q 318.0 69.8, 318.3 69.9 Q 318.6 70.1, 319.0 70.2 Q 319.4 70.2, 319.8 70.2 Q 320.4 70.2, 320.8 69.9 Q 321.3 69.6, 321.3 69.0 Q 321.3 68.6, 321.0 68.3 Q 320.8 68.1, 320.5 68.0 Q 320.2 67.8, 319.7 67.7 Q 319.1 67.5, 318.7 67.3 Q 318.3 67.1, 318.0 66.7 Q 317.8 66.3, 317.8 65.7 Q 317.8 64.7, 318.4 64.2 Q 319.0 63.6, 320.2 63.6 Q 321.1 63.6, 322.0 64.0 L 321.8 64.8 Q 320.9 64.4, 320.3 64.4 Q 319.6 64.4, 319.2 64.7 Q 318.8 65.0, 318.8 65.5 Q 318.8 65.9, 319.0 66.2 Q 319.2 66.4, 319.5 66.5 Q 319.8 66.7, 320.3 66.8 Q 320.9 67.0, 321.3 67.2 Q 321.7 67.4, 322.0 67.9 Q 322.3 68.3, 322.3 69.0 Q 322.3 70.0, 321.6 70.5 Q 320.9 71.1, 319.8 71.1 Q 319.2 71.1, 318.7 70.9 Q 318.2 70.8, 317.6 70.6 L 317.9 69.7 ' fill='#c99614'/> <path class='atom-14' d='M 304.4 44.7 Q 304.4 42.9, 305.2 41.9 Q 306.1 41.0, 307.7 41.0 Q 309.3 41.0, 310.2 41.9 Q 311.0 42.9, 311.0 44.7 Q 311.0 46.4, 310.2 47.4 Q 309.3 48.4, 307.7 48.4 Q 306.1 48.4, 305.2 47.4 Q 304.4 46.4, 304.4 44.7 M 307.7 47.6 Q 308.8 47.6, 309.4 46.9 Q 310.0 46.1, 310.0 44.7 Q 310.0 43.2, 309.4 42.5 Q 308.8 41.8, 307.7 41.8 Q 306.6 41.8, 306.0 42.5 Q 305.4 43.2, 305.4 44.7 Q 305.4 46.1, 306.0 46.9 Q 306.6 47.6, 307.7 47.6 ' fill='#e05252'/> <path class='atom-15' d='M 328.8 89.9 Q 328.8 88.1, 329.7 87.1 Q 330.6 86.2, 332.2 86.2 Q 333.8 86.2, 334.6 87.1 Q 335.5 88.1, 335.5 89.9 Q 335.5 91.6, 334.6 92.6 Q 333.8 93.6, 332.2 93.6 Q 330.6 93.6, 329.7 92.6 Q 328.8 91.6, 328.8 89.9 M 332.2 92.8 Q 333.3 92.8, 333.9 92.1 Q 334.5 91.3, 334.5 89.9 Q 334.5 88.4, 333.9 87.7 Q 333.3 87.0, 332.2 87.0 Q 331.1 87.0, 330.4 87.7 Q 329.9 88.4, 329.9 89.9 Q 329.9 91.3, 330.4 92.1 Q 331.1 92.8, 332.2 92.8 ' fill='#e05252'/> <path class='atom-16' d='M 339.2 55.0 Q 339.2 53.3, 340.1 52.3 Q 340.9 51.3, 342.5 51.3 Q 344.1 51.3, 345.0 52.3 Q 345.9 53.3, 345.9 55.0 Q 345.9 56.8, 345.0 57.8 Q 344.1 58.8, 342.5 58.8 Q 340.9 58.8, 340.1 57.8 Q 339.2 56.8, 339.2 55.0 M 342.5 58.0 Q 343.6 58.0, 344.2 57.2 Q 344.8 56.5, 344.8 55.0 Q 344.8 53.6, 344.2 52.9 Q 343.6 52.2, 342.5 52.2 Q 341.4 52.2, 340.8 52.9 Q 340.2 53.6, 340.2 55.0 Q 340.2 56.5, 340.8 57.2 Q 341.4 58.0, 342.5 58.0 ' fill='#e05252'/> <path class='atom-16' d='M 346.9 52.5 L 349.4 52.5 L 349.4 53.1 L 346.9 53.1 L 346.9 52.5 ' fill='#e05252'/> </svg><div class="mol-cap">SDS (sodium dodecyl sulfate · 탄소 12개 소수성 꼬리 + 음전하 황산기)</div></div>
          <div class="box brand">
            <div class="lbl">SDS 처리가 만드는 두 가지 효과</div>
            <p>계면활성제 <b>SDS</b>는 단백질 질량의 약 <b>1.4배</b>(아미노산 2잔기당 약 1분자 수준) 결합해 ① 단백질 고유 전하를 덮는 거대한 음전하(동일한 질량당 전하비)를 입히고 ② 본래 3차원 구조를 풀어 비슷한 막대형으로 변성시켜요. 따라서 오직 <b>분자량(M<sub>r</sub>)</b>으로만 분리되며 <b>작은 단백질이 더 빠르게</b> 아래로 이동해요.</p>
          </div>
          <p class="read">전개 후 <b>Coomassie blue</b> 염색으로 띠를 확인하며, 표준 표지 단백질의 <b>log M<sub>r</sub> 대 상대 이동도</b> 직선으로 미지 단백질 분자량을 추정해요. 다중소단위체는 SDS로 각 소단위가 분리돼 별개 띠로 나타나요.</p>`
      },
      {
        s: 1,
        kw: ["isoelectric focusing", "등전 집중법", "2D 전기영동", "two-dimensional electrophoresis", "pI", "분자량"],
        h: `<h2>등전 집중법(IEF) + SDS-PAGE = 이차원(2D) 전기영동</h2>
          <p><b>isoelectric focusing(등전 집중법)</b>은 양쪽성전해질(ampholyte)로 pH 기울기가 고정된 겔에 전기장을 걸어, 각 단백질이 자기 <b>pI와 같은 pH(알짜 전하 0)</b> 지점에 멈추게 해 분리하는 방법이에요.</p>
          <div class="diagram">
            <svg viewBox="0 0 380 132" aria-label="1차원 등전 집중법과 2차원 SDS-PAGE를 결합한 이차원 전기영동">
              <rect x="14" y="16" width="160" height="32" rx="4" fill="var(--brand-soft)" stroke="var(--brand)"/>
              <text x="94" y="36" text-anchor="middle" fill="var(--brand)" font-size="11.5" font-weight="800">1차원: pH 기울기 (pI 분리)</text>
              <line x1="94" y1="54" x2="94" y2="76" stroke="var(--ink)" stroke-width="2.2"/>
              <polygon points="94,80 89,71 99,71" fill="var(--ink)"/>
              <rect x="14" y="84" width="160" height="34" rx="4" fill="var(--ok-soft)" stroke="var(--ok)"/>
              <text x="94" y="105" text-anchor="middle" fill="var(--ok)" font-size="11.5" font-weight="800">2차원: SDS-PAGE (Mᵣ 분리)</text>
              <rect x="196" y="16" width="170" height="102" rx="4" fill="var(--card)" stroke="var(--line-strong)"/>
              <text x="281" y="35" text-anchor="middle" fill="var(--sub)" font-size="10.5" font-weight="700">가로: pI 감소 →</text>
              <circle cx="228" cy="58" r="5" fill="var(--brand)"/>
              <circle cx="272" cy="58" r="5" fill="var(--bad)"/>
              <circle cx="272" cy="92" r="5" fill="var(--ok)"/>
              <circle cx="322" cy="76" r="5" fill="var(--gold)"/>
              <text x="281" y="112" text-anchor="middle" fill="var(--sub)" font-size="10.5" font-weight="700">세로: Mᵣ 감소 ↓ (수천 종 분리)</text>
            </svg>
          </div>
          <p class="read"><b>two-dimensional electrophoresis(이차원 전기영동)</b>는 같은 분자량·다른 pI 단백질과 같은 pI·다른 분자량 단백질을 한 판에서 동시에 가려내며, 각 점(spot)을 오려 질량분광법으로 동정해요.</p>`
      },
      {
        s: 2,
        kw: ["activity", "활성", "specific activity", "고유활성", "비활성", "순도", "수율", "정제 진행표"],
        h: `<h2>정제 성적표의 핵심 지표: activity(활성) vs specific activity(고유활성)</h2>
          <p>국제협정상 효소 <b>1.0 단위(unit)</b>는 최적 조건(25°C)에서 <b>1분간 1.0 μmol의 기질</b>을 전환하는 효소량이에요. 총 효소 단위가 <b>activity(활성)</b>이고, 이를 총 단백질 양(mg)으로 나눈 값(<b>단위/mg</b>)이 순도의 척도인 <span class="hl">specific activity(고유활성)</span>예요.</p>
          <table class="t">
            <tr><th>단계</th><th>단백질(mg)</th><th>활성</th><th>고유활성</th></tr>
            <tr><td>1. 조추출물</td><td>10,000</td><td>100,000</td><td>10</td></tr>
            <tr><td>2. 염석 침전</td><td>3,000</td><td>96,000</td><td>32</td></tr>
            <tr><td>3. 이온-교환</td><td>400</td><td>80,000</td><td>200</td></tr>
            <tr><td>4. 크기-배제</td><td>100</td><td>60,000</td><td>600</td></tr>
            <tr><td>5. 친화 정제</td><td>3</td><td>45,000</td><td>15,000</td></tr>
          </table>
          <p class="read">단계가 갈수록 총 활성은 일부 손실돼도(최종 수율 <b>45%</b>), 불순물 단백질이 훨씬 더 많이 빠져나가 고유활성이 <b>1,500배</b> 증가해요. 더 정제해도 고유활성이 안 오르고 SDS-PAGE에 단일 띠만 보이면 순수하다고 판단해요.</p>`
      },
      {
        s: 2,
        tag: "약학 연결",
        kw: ["단클론항체", "Protein A", "바이오의약품", "정제 공정", "역가", "품질관리"],
        h: `<h2>바이오의약품 생산 공정이 곧 3.3절의 정제 파이프라인이에요</h2>
          <div class="box pharm">
            <div class="lbl">제약공학·품질관리 연결</div>
            <p>항암제·자가면역 치료제로 쓰이는 <b>단클론항체(mAb)</b>나 재조합 단백질 의약품은 배양액에서 먼저 항체 Fc 부위에 특이 결합하는 <b>Protein A 친화 크로마토그래피</b>로 95% 이상 포획한 뒤, <b>이온-교환</b>과 <b>크기-배제</b>로 숙주 단백질·DNA·응집체를 제거해요.</p>
          </div>
          <p>출하 전 품질관리(QC)에서도 <b>SDS-PAGE·HPLC</b>로 단일 순도를 확인하고, <b>고유활성(단위/mg, 역가)</b>으로 약효 일관성을 검증해요.</p>`
      }
    ],
    widgets: {
      chromSeq(root) {
        const box = root.querySelector("#c03_chr_box");
        const b1 = root.querySelector("#c03_chr_b1");
        const b2 = root.querySelector("#c03_chr_b2");
        const f1 = root.querySelector("#c03_chr_f1");
        const s1 = root.querySelector("#c03_chr_s1");
        if (!box || !b1) return;
        const states = [
          { b1: "음이온 수지(−)", b2: "양이온 교환체", f1: "먼저 용출: 알짜 음전하 단백질", s1: "늦게 용출: 양전하(수지 결합)" },
          { b1: "다공성 구슬", b2: "분자 체 (구멍)", f1: "먼저 용출: 큰 단백질 (직행)", s1: "늦게 용출: 작은 단백질 (미로)" },
          { b1: "리간드 부착 수지", b2: "특이 결합 자리", f1: "먼저 세척: 비특이 단백질들", s1: "유리 리간드로 표적 단백질 용출" }
        ];
        const apply = i => {
          const st = states[i] || states[0];
          b1.textContent = st.b1; b2.textContent = st.b2;
          f1.textContent = st.f1; s1.textContent = st.s1;
        };
        box.addEventListener("seqchange", e => apply(e.detail.index));
        apply(0);
      }
    }
  },

  /* ═════════ 3.4A 1차 구조, 서열 분석과 질량분광법 ═════════ */
  {
    id: "ch03-4a",
    code: "3.4A",
    title: "1차 구조, 서열 분석과 질량분광법",
    sub: "단백질 구조 4단계, 에드만 분해, 특이 절단 시약, MALDI·ESI·직렬 질량분광법",
    secs: [
      "4단계 구조와 1차 구조의 중요성",
      "에드만 분해와 특이 절단",
      "질량분광법(MALDI·ESI·MS/MS)"
    ],
    cards: [
      {
        s: 0,
        cover: true,
        kw: ["1차 구조", "primary structure", "에드만 분해", "Edman degradation", "트립신", "질량분광법", "MALDI", "ESI", "MS/MS"],
        h: `<div class="cover">
          <div class="badge">3.4A</div>
          <h2>1차 구조, 서열 분석과 질량분광법</h2>
          <p class="read">단백질 구조의 4단계 위계와 아미노산 서열을 직접 밝혀내는 고전 화학법(에드만 분해·특이 절단) 및 현대 질량분광법을 살펴봐요.</p>
          <div class="kw"><span>4 Structure Levels</span><span>Edman Degradation</span><span>Proteases</span><span>ESI / MALDI</span><span>Tandem MS</span></div>
          <p class="read">카드 0장</p>
        </div>`
      },
      {
        s: 0,
        kw: ["1차 구조", "2차 구조", "3차 구조", "4차 구조", "이황결합", "다형성", "polymorphism"],
        h: `<h2>단백질 구조의 4단계 위계와 1차 구조의 결정력</h2>
          <p>단백질 구조는 네 단계로 구분해요. 특히 <b>primary structure(1차 구조)</b>는 펩타이드 결합으로 이어진 아미노산 서열뿐 아니라 <b>이황결합(공유결합)</b>까지 포함해요.</p>
          <div class="layer" style="background:#3f3f46">1차 구조 (Primary)<small>펩타이드 결합과 이황결합으로 연결된 아미노산 서열</small></div>
          <div class="layer" style="background:#18181b;animation-delay:.1s">2차 구조 (Secondary)<small>α-나선, β-병풍 등 국부적·반복적 안정 배열</small></div>
          <div class="layer" style="background:#0044ff;animation-delay:.2s">3차 · 4차 구조 (Tertiary · Quaternary)<small>단일 사슬의 3차원 접힘(3차)과 다중 소단위체의 공간 조립(4차)</small></div>
          <p class="read">낫세포 빈혈증(단일 잔기 변이)이나 뒤시엔느 근위축증(dystrophin 유전자 대량 결손)은 1차 구조 결함이 곧 질환임을 보여 줘요. 한편 사람 단백질의 <b>20~30%</b>는 기능에 영향 없는 개인 간 서열 변이(<b>polymorphism, 다형성</b>)도 허용해요.</p>`
      },
      {
        s: 1,
        kw: ["Sanger", "생어", "인슐린", "FDNB", "dansyl chloride", "이황결합 절단", "과포름산", "DTT", "아이오도아세트산"],
        h: `<h2>고전 서열 결정의 사전 작업: N-말단 표지와 이황결합 절단</h2>
          <p>1953년 Frederick Sanger가 인슐린(A·B 두 사슬, 이황 가교 3개) 서열을 최초 해독하며 확립한 전략은 지금도 실험실 핵심 기술로 남아 있어요.</p>
          <ul>
            <li><b>N-말단 표지</b>: <b>FDNB</b>(1-fluoro-2,4-dinitrobenzene), <b>dansyl chloride</b>, <b>dabsyl chloride</b>로 N-말단 α-아미노기를 표지해 첫 잔기를 확인해요.</li>
            <li><b>이황결합 비가역 절단 2법</b>: ① <b>과포름산(performic acid) 산화</b>로 두 시스테인산(–SO<sub>3</sub>⁻)으로 고정하거나 ② <b>DTT(dithiothreitol) 환원</b> 후 <b>아이오도아세트산(iodoacetate)</b>으로 카복실메틸화해 재결합을 막아요.</li>
          </ul>
          <p class="read">Cys의 –SH기를 특이 변형할 때는 iodoacetamide, maleimide, benzyl halide 등도 쓰여요.</p>`
      },
      {
        s: 1,
        kw: ["Edman degradation", "에드만 분해", "phenylisothiocyanate", "PTH", "TFA", "40잔기"],
        h: `<h2>Edman degradation(에드만 분해): N-말단부터 한 잔기씩 떼어 읽기</h2>
          <p>에드만 분해법은 나머지 펩타이드 결합을 손상시키지 않고 <b>오직 N-말단 첫 잔기만</b> 차례로 표지·절단하는 2단계 순환 화학 반응이에요.</p>
          <div class="steps" id="c03_edm_st">
            <div class="stp"><b>1단계 · 약알칼리(높은 pH) 표지</b><br>N-말단 아미노기가 <b>phenylisothiocyanate</b>와 반응해 phenylthiocarbamoyl(PTC) 부가물을 만들어요.</div>
            <div class="stp"><b>2단계 · 무수 TFA(산성) 절단</b><br>첫 번째 펩타이드 결합만 끊겨 N-말단 잔기가 떨어져 나오고, 나머지 사슬은 온전히 보존돼요.</div>
            <div class="stp"><b>3단계 · PTH 유도체 동정 및 순환</b><br>추출한 잔기를 산성 수용액에서 안정한 <b>PTH(phenylthiohydantoin)</b> 유도체로 바꿔 크로마토그래피로 확인해요. 자동화 장비로 보통 <b>약 40잔기</b>까지 연속 판독해요.</div>
          </div>`
      },
      {
        s: 1,
        kw: ["protease", "단백질분해효소", "trypsin", "트립신", "chymotrypsin", "카이모트립신", "CNBr", "브롬화 사이아노젠", "중복 서열"],
        h: `<h2>큰 단백질은 특이 절단 시약 2종으로 쪼개 중복(overlap)으로 맞춰요</h2>
          <p>40잔기를 넘는 긴 단백질은 <b>protease(단백질분해효소)</b>나 화학 시약으로 특정 잔기 옆만 정확히 자른 뒤 각 조각을 분석해요. 서로 다른 시약 2종으로 얻은 두 조각 세트의 <b>중복 서열</b>을 대조하면 원래 순서가 완성돼요.</p>
          <table class="t">
            <tr><th>절단 시약</th><th>절단 부위 (카보닐 C쪽 / 아미노 N쪽)</th></tr>
            <tr><td><b>trypsin(트립신)</b></td><td><b>Lys, Arg</b>의 C쪽</td></tr>
            <tr><td><b>chymotrypsin(카이모트립신)</b></td><td><b>Phe, Trp, Tyr</b>의 C쪽</td></tr>
            <tr><td><b>V8 protease</b></td><td><b>Asp, Glu</b>의 C쪽</td></tr>
            <tr><td><b>Asp-N protease</b></td><td><b>Asp, Glu</b>의 N쪽</td></tr>
            <tr><td><b>pepsin(펩신)</b></td><td><b>Leu, Phe, Trp, Tyr</b>의 N쪽</td></tr>
            <tr><td><b>Lys-C</b></td><td><b>Lys</b>의 C쪽</td></tr>
            <tr><td><b>CNBr(브롬화 사이아노젠, 화학)</b></td><td><b>Met</b>의 C쪽</td></tr>
          </table>
          <p class="read">예를 들어 내부에 Lys·Arg이 3개 있으면 트립신 처리 시 대개 4개 조각이 생겨요(C-말단 끝에 있는 Lys·Arg은 예외).</p>`
      },
      {
        s: 2,
        kw: ["mass spectrometry", "질량분광법", "MALDI MS", "ESI MS", "m/z", "분자량 측정"],
        h: `<h2>질량분광법(MALDI MS · ESI MS): 극미량 단백질의 초정밀 저울</h2>
          <p>현대 단백질 분석의 주력인 <b>mass spectrometry(질량분광법)</b>는 시료를 진공에서 이온화해 전기장·자기장을 통과시키며 <b>질량 대 전하 비(m/z)</b>로 분자량을 초정밀하게 구해요.</p>
          <div class="two">
            <div class="box brand">
              <h3>MALDI MS</h3>
              <p><b>기질 보조 레이저 탈착/이온화</b>: 광흡수 기질에 섞은 거대분자에 레이저를 쏴 기체 이온으로 띄워요.</p>
            </div>
            <div class="box">
              <h3>ESI MS</h3>
              <p><b>전자분무 이온화</b>: 고전압 모세관으로 용액을 분무해 다가 양이온(양성자 수만 다름) 봉우리 군을 얻어 이웃 두 봉우리 차이로 정확한 M<sub>r</sub>을 계산해요.</p>
            </div>
          </div>
          <p class="read">2D 겔 단일 띠에서 뽑은 <b>수백 나노그램</b>만으로 충분하며, 인산화·당화·금속이온 결합에 따른 미세한 질량 변화도 즉시 포착해요.</p>`
      },
      {
        s: 2,
        kw: ["tandem MS", "MS/MS", "직렬 질량분광법", "충돌 용기", "b이온", "y이온", "서열 결정"],
        h: `<h2>직렬 질량분광법(tandem MS, MS/MS)으로 짧은 펩타이드 서열을 바로 읽어요</h2>
          <p>질량분석계 두 대를 직렬로 잇고 사이에 <b>충돌 용기</b>를 두면, 20~30잔기 이하의 펩타이드 혼합물에서 특정 조각의 아미노산 서열을 초고속으로 판독할 수 있어요.</p>
          <div class="diagram">
            <svg viewBox="0 0 400 118" aria-label="MS-1 분리 충돌용기 절단 MS-2 검출로 이어지는 직렬 질량분광법 흐름">
              <rect x="8" y="20" width="84" height="58" rx="4" fill="var(--surf)" stroke="var(--line-strong)"/>
              <text x="50" y="45" text-anchor="middle" fill="var(--ink)" font-size="11.5" font-weight="800">MS-1</text>
              <text x="50" y="64" text-anchor="middle" fill="var(--sub)" font-size="10">1개 펩타이드 선택</text>
              <line x1="96" y1="49" x2="122" y2="49" stroke="var(--brand)" stroke-width="2.2"/>
              <polygon points="126,49 118,44 118,54" fill="var(--brand)"/>
              <rect x="130" y="20" width="114" height="58" rx="4" fill="var(--brand-soft)" stroke="var(--brand)"/>
              <text x="187" y="45" text-anchor="middle" fill="var(--brand)" font-size="11.5" font-weight="800">충돌 용기 절단</text>
              <text x="187" y="64" text-anchor="middle" fill="var(--ink)" font-size="10">b형 · y형 이온 생성</text>
              <line x1="248" y1="49" x2="274" y2="49" stroke="var(--brand)" stroke-width="2.2"/>
              <polygon points="278,49 270,44 270,54" fill="var(--brand)"/>
              <rect x="282" y="20" width="110" height="58" rx="4" fill="var(--ok-soft)" stroke="var(--ok)"/>
              <text x="337" y="45" text-anchor="middle" fill="var(--ok)" font-size="11.5" font-weight="800">MS-2 검출기</text>
              <text x="337" y="64" text-anchor="middle" fill="var(--ink)" font-size="10">m/z 차 = 잔기 동정</text>
              <text x="200" y="102" text-anchor="middle" fill="var(--sub)" font-size="10.5" font-weight="700">연속 봉우리의 질량 차이로 각 위치의 아미노산과 인산화 변형을 판독해요</text>
            </svg>
          </div>
          <p class="read">오늘날 대부분 단백질 서열은 DNA 염기서열에서 예측하지만, 미지 단백질 동정·인산화 같은 공유 변형 확인·RNA 편집 검증에는 MS/MS와 에드만 분해가 상호 보완적으로 필수예요.</p>`
      }
    ],
    widgets: {}
  },

  /* ═════════ 3.4B 펩타이드 화학 합성과 생물정보학·분자진화 ═════════ */
  {
    id: "ch03-4b",
    code: "3.4B",
    title: "펩타이드 화학 합성과 생물정보학·분자진화",
    sub: "메리필드 고체상 합성, 단계별 수득률, 공통 서열, 동종체, 지문 서열과 계통도",
    secs: [
      "고체상 펩타이드 합성",
      "공통 서열과 분자 진화"
    ],
    cards: [
      {
        s: 0,
        cover: true,
        kw: ["Merrifield", "메리필드", "고체상 합성", "Fmoc", "DCC", "공통 서열", "생물정보학", "지문 서열"],
        h: `<div class="cover">
          <div class="badge">3.4B</div>
          <h2>펩타이드 화학 합성과 생물정보학·분자진화</h2>
          <p class="read">시험관에서 펩타이드를 한 잔기씩 조립하는 고체상 합성법과, 단백질 서열이 들려주는 생물정보학·진화 이야기를 살펴봐요.</p>
          <div class="kw"><span>Solid-Phase Synthesis</span><span>Fmoc / DCC</span><span>Consensus Sequence</span><span>Bioinformatics</span><span>Signature Sequence</span></div>
          <p class="read">카드 0장</p>
        </div>`
      },
      {
        s: 0,
        kw: ["Merrifield", "고체상 합성", "C-말단에서 N-말단", "Fmoc", "DCC", "TFA", "폴리스티렌"],
        h: `<h2>Merrifield 고체상 펩타이드 합성: 생체와 반대 방향(C → N)으로 조립해요</h2>
          <p>펩타이드는 ① 조직 정제 ② 유전공학 ③ 직접 화학 합성으로 얻어요. 1962년 R. Bruce Merrifield는 펩타이드 한쪽 끝을 <b>불용성 폴리스티렌 구슬(고체 지지대)</b>에 묶어 두고 한 잔기씩 붙인 뒤 부산물만 씻어 내는 <b>고체상 합성법</b>을 열었어요.</p>
          <div class="steps" id="c03_spps_st">
            <div class="stp"><b>1단계 · C-말단 부착</b><br>α-아미노기를 <b>Fmoc</b> 보호기로 막은 C-말단 아미노산을 폴리스티렌 수지에 에스터 결합으로 고정해요.</div>
            <div class="stp"><b>2단계 · Fmoc 탈보호</b><br>순한 유기 염기로 Fmoc 보호기를 제거해 α-아미노기를 드러내요.</div>
            <div class="stp"><b>3단계 · DCC 활성화 및 결합</b><br>다음 아미노산의 카복실기를 <b>DCC(dicyclohexylcarbodiimide)</b>로 활성화해 펩타이드 결합을 만들고, 2~3단계를 반복해요.</div>
            <div class="stp"><b>4단계 · TFA 최종 절단</b><br>합성이 끝나면 <b>TFA(trifluoroacetic acid)</b>로 수지와 펩타이드 사이 에스터 결합을 끊어 완성품을 얻어요.</div>
          </div>
          <p class="read">생체 내 리보솜 합성은 N → C 방향이지만, 화학적 고체상 합성은 <b>C-말단 → N-말단</b>으로 진행하며 보통 최대 약 100잔기까지 합성할 수 있어요.</p>`
      },
      {
        s: 0,
        w: "yieldCalc",
        kw: ["단계별 수득률", "총 수득률", "96.0%", "99.8%", "100잔기", "불순물"],
        h: `<h2>화학 합성의 병목: 단계별 수득률이 지수적으로 누적돼요</h2>
          <p>고체상 합성과 에드만 분해의 가장 큰 한계는 매 회로(cycle)의 반응 효율이에요. 단계당 수득률이 96.0%와 99.8%로 겨우 3.8%p 차이 나도, 100잔기 펩타이드에서는 총 수득률이 <b>1.8% 대 82%</b>로 극적으로 벌어져요. 직접 조절해 확인해 보세요.</p>
          <div class="wpanel" id="c03_yld_box">
            <div class="sl">
              <label><span>단계별 반응 수득률</span><span id="c03_yld_r">99.8%</span></label>
              <input id="c03_yld_rin" type="range" min="95" max="99.9" step="0.1" value="99.8">
            </div>
            <div class="sl">
              <label><span>목표 펩타이드 잔기 수</span><span id="c03_yld_n">100 잔기</span></label>
              <input id="c03_yld_nin" type="range" min="11" max="100" step="1" value="100">
            </div>
            <div class="box brand" style="margin:6px 0 0;padding:10px 12px">
              <div class="lbl">누적 총 수득률 = (단계 수득률)<sup>n−1</sup></div>
              <p style="margin:2px 0 0"><b id="c03_yld_out">82.0%</b> · <span id="c03_yld_msg" class="read">실용적 수준이지만 세균은 100잔기를 5초 만에 만들어요</span></p>
            </div>
          </div>`
      },
      {
        s: 1,
        kw: ["protein family", "단백질족", "25%", "신호 서열", "consensus sequence", "공통 서열", "서열 로고", "P-loop"],
        h: `<h2>서열 데이터베이스가 밝히는 단백질족과 consensus sequence(공통 서열)</h2>
          <p>단백질 서열은 3차원 구조, 기능, 세포 내 위치(N-말단 <b>신호 서열</b>, 당·지질 부착 자리)까지 담고 있어요. 서열 상동성이 보통 <b>25% 이상</b>이고 구조·기능을 공유하는 집단을 <b>protein family(단백질족)</b>라 불러요.</p>
          <div class="box">
            <div class="lbl">consensus sequence(공통 서열)와 서열 로고</div>
            <p>같은 족의 서열을 나란히 세웠을 때 각 위치에서 가장 보존된 잔기를 모은 것이 <span class="hl">consensus sequence(공통 서열)</span>예요. 예를 들어 ATP 결합 부위(P-loop)는 <b>[AG]-x(4)-G-K-[ST]</b>로 표기하며, <b>서열 로고(sequence logo)</b>에서는 글자 전체 높이가 보존 정도를 나타내요.</p>
          </div>`
      },
      {
        s: 1,
        kw: ["bioinformatics", "생물정보학", "gap", "간격", "단백질 서열", "핵산 서열", "우연 일치"],
        h: `<h2>진화 추적에서 단백질 서열이 비유전자 DNA보다 유리한 이유</h2>
          <p>유전자·단백질 서열 데이터베이스를 컴퓨터로 분석하는 학문이 <b>bioinformatics(생물정보학)</b>예요. 두 서열이 길이가 다를 때는 짧은 쪽에 <b>gap(간격)</b>을 넣어 일치 구간을 정렬해요.</p>
          <div class="box brand">
            <div class="lbl">20종 아미노산 vs 4종 염기</div>
            <p>핵산은 염기가 4종뿐이라 전혀 무관한 두 서열을 무작위로 대도 <b>최소 25%</b>가 우연히 일치하고, 간격을 조금만 넣으면 40% 이상 겹쳐 보여요. 반면 단백질은 <b>20종 아미노산</b>을 쓰므로 우연 일치 확률이 훨씬 낮아 먼 진화적 연관성까지 정밀하게 포착해요.</p>
          </div>`
      },
      {
        s: 1,
        kw: ["homolog", "동종체", "paralog", "이원체", "ortholog", "동원체", "signature sequence", "지문 서열", "EF-1α", "EF-Tu", "LUCA"],
        h: `<h2>동종체(paralog · ortholog)와 지문 서열로 그린 생명의 계통도</h2>
          <p>공통 조상을 공유하는 같은 족의 단백질이 <b>homolog(동종체)</b>예요. 같은 종 안에서 분화한 쌍이 <b>paralog(이원체)</b>, 종 분화로 다른 종에 나뉜 쌍이 <b>ortholog(동원체)</b>예요(예: 진핵생물의 <b>EF-1α</b>와 세균의 <b>EF-Tu</b>).</p>
          <div class="box">
            <div class="lbl">signature sequence(지문 서열)의 증거</div>
            <p>특정 분류군에만 고유하게 들어 있는 서열 조각을 <b>signature sequence(지문 서열)</b>라 해요. EF-1α/EF-Tu 단백질의 N-말단 근처에 <b>12개 아미노산 삽입</b>이 모든 고세균과 진핵생물에는 존재하지만 세균에는 없어, 진핵생물과 고세균의 가까운 유연관계를 증명해요.</p>
          </div>
          <p class="read">GroEL 같은 보존 단백질과 다중 유전체 서열을 종합해 모든 생물의 마지막 공통 조상(<b>LUCA</b>)에서 뻗어 나온 진화 계통도를 정교하게 그려 내고 있어요.</p>`
      },
      {
        s: 1,
        tag: "약학 연결",
        kw: ["고체상 합성", "세마글루타이드", "펩타이드 신약", "비천연 아미노산", "단백체학", "바이오마커"],
        h: `<h2>고체상 합성과 질량분광법이 차세대 펩타이드 신약을 열어요</h2>
          <div class="box pharm">
            <div class="lbl">신약 개발·분석 연결</div>
            <p>메리필드 고체상 합성은 세포 리보솜이 못 넣는 <b>D-아미노산이나 비천연 아미노산, 지방산 꼬리</b>를 원하는 위치에 정밀하게 끼워 넣을 수 있어요. 당뇨·비만 치료제인 <b>GLP-1 유사체(세마글루타이드 등)</b>가 체내 분해 효소(DPP-4)를 피해 주 1회 투여로 길어진 비결이에요.</p>
          </div>
          <p>또한 환자 혈청의 2D 전기영동과 <b>직렬 질량분광법(MS/MS)</b>은 질병 특이적 단백질 발현·인산화 패턴을 찾아내는 정밀 진단 바이오마커 발굴의 핵심 도구로 쓰여요.</p>`
      }
    ],
    widgets: {
      yieldCalc(root) {
        const rIn = root.querySelector("#c03_yld_rin");
        const nIn = root.querySelector("#c03_yld_nin");
        const rEl = root.querySelector("#c03_yld_r");
        const nEl = root.querySelector("#c03_yld_n");
        const outEl = root.querySelector("#c03_yld_out");
        const msgEl = root.querySelector("#c03_yld_msg");
        if (!rIn || !nIn) return;
        const draw = () => {
          const r = Number(rIn.value);
          const n = Number(nIn.value);
          rEl.textContent = r.toFixed(1) + "%";
          nEl.textContent = `${n} 잔기`;
          const tot = Math.pow(r / 100, n - 1) * 100;
          outEl.textContent = tot < 10 ? tot.toFixed(1) + "%" : Math.round(tot) + "%";
          msgEl.textContent = tot >= 70
            ? "우수한 수득률이지만 세균은 100잔기를 5초 만에 합성해요"
            : tot >= 30
              ? "중간 수득률: 잘린 불순물 펩타이드 정제 부담이 커져요"
              : "수득률 급락: 긴 사슬 합성이 사실상 비실용적이에요";
        };
        rIn.oninput = draw;
        nIn.oninput = draw;
        draw();
      }
    }
  }
]);
