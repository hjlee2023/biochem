/* 제1장 생화학의 기반 (1.1 ~ 1.5, 5개 레슨) — 2안: 핵심 생화학 용어 영문 우선 + 첫 등장 한글 병기 */
window.__BIOCHEM_REGISTER__(1, [
  /* ═════════ 1.1 세포적 기반 ═════════ */
  {
    id: "ch01-1",
    code: "1.1",
    title: "세포적 기반",
    sub: "세포 구조, 3영역, 영양 분류, 원핵·진핵, 초분자",
    secs: [
      "생명의 특징과 세포",
      "크기와 3영역",
      "에너지·탄소원 분류",
      "원핵과 진핵·소기관",
      "세포골격과 초분자"
    ],
    cards: [
      {
        s: 0,
        cover: true,
        kw: ["생화학", "biochemistry", "세포적 기반", "biomolecule", "생체분자"],
        h: `<div class="cover">
          <div class="badge">1.1</div>
          <h2>세포적 기반</h2>
          <p class="read">무생명 분자들이 모여 살아 있는 세포를 이루는 공통 원리를 살펴봐요.</p>
          <div class="kw"><span>세포 구조</span><span>3 Domains</span><span>영양 분류</span><span>Organelles</span><span>초분자</span></div>
          <p class="read">카드 0장</p>
        </div>`
      },
      {
        s: 0,
        kw: ["생화학", "biomolecule", "생체분자", "생명체 특징"],
        h: `<h2>생화학이 답하려는 핵심 질문</h2>
          <p>생화학은 수천 종의 <span class="hl">biomolecule(생체분자)</span>이 무생명 우주의 물리·화학 법칙에 따라 어떻게 상호작용하며 생명현상을 유지하는지 밝히는 학문이에요.</p>
          <div class="box brand">
            <div class="lbl">생명체를 무생물과 구분하는 5가지 특징</div>
            <ul>
              <li><b>고도의 화학적 복잡성과 미세구조</b>: 수많은 분자가 특이적 서열과 3차원 구조로 정교하게 조직된다.</li>
              <li><b>에너지 추출·전환·이용</b>: 환경에서 에너지를 얻어 화학적, 기계적, 삼투적, 전기적 일을 수행한다.</li>
              <li><b>조절과 적응</b>: 구성성분 간 상호작용을 조절하고 외부 변화에 감지·반응한다.</li>
              <li><b>정확한 자기복제와 자가조립</b>: 유전체를 다음 세대에 정밀하게 전달한다.</li>
              <li><b>점진적 진화</b>: 세대를 거치며 환경에 맞게 변화한다.</li>
            </ul>
          </div>`
      },
      {
        s: 0,
        kw: ["plasma membrane", "형질막", "cytoplasm", "세포질", "cytosol", "세포액", "ribosome", "리보솜", "proteasome", "단백질분해효소복합체", "metabolite", "대사물질", "coenzyme", "보조효소"],
        h: `<h2>모든 세포가 공유하는 기본 설계</h2>
          <p>단세포 세균부터 사람의 신경세포까지 모양은 제각각이지만, 살아 있는 모든 세포는 세 가지 공통 요소를 가져요.</p>
          <div class="box">
            <h3>1. plasma membrane(형질막)</h3>
            <p>지질과 단백질로 이루어진 얇고 단단한 소수성 경계로, 세포 안팎을 격리하고 물질 출입을 조절해요.</p>
          </div>
          <div class="box">
            <h3>2. cytoplasm(세포질)과 cytosol(세포액)</h3>
            <p>plasma membrane 안쪽 전체가 <b>cytoplasm</b>이에요. 세포 추출물을 150,000 g로 1시간 원심분리해 막성 소기관, <b>ribosome(리보솜)</b>, <b>proteasome(단백질분해효소복합체)</b> 같은 입자를 가라앉히고 남은 고농축 수용액이 <b>cytosol</b>이에요.</p>
          </div>
          <p class="read">cytosol에는 효소, RNA, 아미노산, nucleotide(뉴클레오타이드), <b>metabolite(대사물질)</b>, <b>coenzyme(보조효소)</b>, 무기이온(K<sup>+</sup>, Na<sup>+</sup>, Mg<sup>2+</sup>, Ca<sup>2+</sup>)이 가득 녹아 있어요.</p>`
      },
      {
        s: 0,
        kw: ["nucleus", "핵", "nucleoid", "핵양체", "genome", "유전체", "eukaryote", "진핵세포", "원핵세포"],
        h: `<h2>genome(유전체)을 보관하는 두 가지 방식</h2>
          <p>모든 세포는 적어도 특정 시기에 DNA와 결합 단백질로 이루어진 <span class="hl">genome(유전체)</span>을 보유해요. 이를 막으로 싸는지 여부에 따라 세포가 크게 나뉘어요.</p>
          <div class="two">
            <div class="box">
              <div class="lbl">Bacteria와 Archaea</div>
              <h3>nucleoid(핵양체)</h3>
              <p>genome이 막 없이 cytoplasm 안에 그대로 놓여 있어요. 전사와 번역이 같은 공간에서 이어져요.</p>
            </div>
            <div class="box brand">
              <div class="lbl">eukaryote(진핵세포)</div>
              <h3>nucleus(핵)</h3>
              <p>genome이 이중막인 <b>nuclear envelope(핵막)</b>으로 둘러싸여 cytoplasm과 공간적으로 분리되어 있어요.</p>
            </div>
          </div>`
      },
      {
        s: 1,
        w: "svRatio",
        kw: ["확산", "diffusion", "표면적", "부피", "세포 크기", "HeLa", "신경세포"],
        h: `<h2>세포의 크기는 확산에 제한받아요</h2>
          <p>호기성 세포는 plasma membrane을 통과하는 확산으로 산소(O<sub>2</sub>)를 얻어요. 세포가 커질수록 부피(산소 소비)는 반지름의 세제곱으로 늘지만, 표면적(산소 공급)은 제곱으로만 늘어나요.</p>
          <div class="wpanel" id="c11_sv_box">
            <div class="sl">
              <label><span>구형 세포 반지름 r</span><span id="c11_sv_r">2 μm</span></label>
              <input id="c11_sv_in" type="range" min="1" max="50" value="2">
            </div>
            <svg viewBox="0 0 370 104" aria-label="세포 크기와 표면적 대 부피 비">
              <circle id="c11_sv_cir" cx="56" cy="52" r="10" fill="var(--brand-soft)" stroke="var(--brand)" stroke-width="2.5"/>
              <text x="118" y="25" fill="var(--sub)" font-size="12" font-weight="700">표면적 / 부피 (3/r)</text>
              <text id="c11_sv_val" x="118" y="59" fill="var(--brand)" font-size="22" font-weight="900">1.50 μm⁻¹</text>
              <text id="c11_sv_msg" x="118" y="86" fill="var(--ink)" font-size="12">확산 공급이 넉넉한 세균 규모</text>
            </svg>
          </div>
          <p class="read">그래서 큰 동물세포는 주름진 표면(HeLa 세포)이나 긴 가지(신경세포)를 만들어 표면적 대 부피 비를 키워요.</p>`
      },
      {
        s: 1,
        kw: ["3영역", "domain", "Bacteria", "세균", "Archaea", "고세균", "Eukarya", "진핵생물", "phylogeny", "계통수", "rRNA"],
        h: `<h2>생명체는 3가지 domain(영역)으로 나뉘어요</h2>
          <p>ribosomal RNA 염기서열 유사성을 비교해 만든 <b>phylogenetic tree(계통수)</b>에 따르면, 모든 생명체는 공통 조상에서 갈라진 세 domain 중 하나에 속해요.</p>
          <div class="diagram">
            <svg viewBox="0 0 372 140" aria-label="생명체 3영역 계통수">
              <line x1="186" y1="112" x2="186" y2="86" stroke="var(--sub)" stroke-width="2.5"/>
              <line x1="186" y1="86" x2="64" y2="38" stroke="var(--brand)" stroke-width="2.5"/>
              <line x1="186" y1="86" x2="247" y2="62" stroke="var(--brand)" stroke-width="2.5"/>
              <line x1="247" y1="62" x2="186" y2="38" stroke="var(--gold)" stroke-width="2.5"/>
              <line x1="247" y1="62" x2="308" y2="38" stroke="var(--pharm)" stroke-width="2.5"/>
              <circle cx="186" cy="112" r="4.5" fill="var(--ink)"/>
              <text x="186" y="134" text-anchor="middle" fill="var(--sub)" font-size="11" font-weight="700">최종 공통 조상</text>
              <rect x="8" y="10" width="112" height="28" rx="6" fill="var(--brand-soft)" stroke="var(--brand)"/>
              <text x="64" y="28" text-anchor="middle" fill="var(--brand)" font-size="11.5" font-weight="700">Bacteria (세균)</text>
              <rect x="130" y="10" width="112" height="28" rx="6" fill="var(--gold-soft)" stroke="var(--gold)"/>
              <text x="186" y="28" text-anchor="middle" fill="var(--gold)" font-size="11.5" font-weight="700">Archaea (고세균)</text>
              <rect x="252" y="10" width="112" height="28" rx="6" fill="var(--pharm-soft)" stroke="var(--pharm)"/>
              <text x="308" y="28" text-anchor="middle" fill="var(--pharm)" font-size="11.5" font-weight="700">Eukarya (진핵)</text>
            </svg>
          </div>
          <div class="box brand">
            <p><b>핵심 포인트</b>: Archaea는 염호, 온천, 심해 같은 극한 환경에 사는 단세포 생물이지만, 진화적으로 <b>Eukarya는 Bacteria보다 Archaea에 더 가까워요</b>.</p>
          </div>`
      },
      {
        s: 1,
        kw: ["aerobic", "호기성", "anaerobic", "혐기성", "obligate", "절대 혐기성", "facultative", "임의 혐기성"],
        h: `<h2>산소 유무에 따른 미생물의 적응</h2>
          <p>Bacteria와 Archaea는 서식지의 산소 조건에 따라 전자를 넘겨주는 최종 수용체가 달라져요.</p>
          <table class="t">
            <tr><th>구분</th><th>전자 수용체 및 특징</th></tr>
            <tr><td><b>aerobic(호기성)</b></td><td>연료에서 나온 전자를 산소(O<sub>2</sub>)에 전달해 에너지를 얻어요.</td></tr>
            <tr><td><b>anaerobic(혐기성)</b></td><td>산소 대신 질산(N<sub>2</sub> 생성), 황산(H<sub>2</sub>S 생성), CO<sub>2</sub>(CH<sub>4</sub> 생성) 등에 전자를 전달해요.</td></tr>
            <tr><td><b>obligate anaerobe</b><br>(절대 혐기성)</td><td>산소에 노출되면 죽는 미생물이에요.</td></tr>
            <tr><td><b>facultative anaerobe</b><br>(임의 혐기성)</td><td>산소가 있든 없든 대사를 전환해 살아갈 수 있어요.</td></tr>
          </table>`
      },
      {
        s: 2,
        kw: ["phototroph", "광영양생물", "chemotroph", "화학영양생물", "autotroph", "독립영양생물", "heterotroph", "종속영양생물"],
        h: `<h2>에너지원과 탄소원으로 생명체 분류하기</h2>
          <p>생명체는 에너지를 빛에서 얻는지(<span class="hl">phototroph</span>) 화학 연료에서 얻는지(<span class="hl">chemotroph</span>), 탄소를 CO<sub>2</sub>에서 얻는지(<b>autotroph</b>) 유기물에서 얻는지(<b>heterotroph</b>)로 나뉘어요.</p>
          <div class="wpanel seq-panel" data-seq-label="다음 분류" id="c11_nt_box">
            <div class="seq-head">
              <div class="seq-count">01<span>/04</span></div>
              <div class="seq-nav"></div>
            </div>
            <div class="wpanel-stack">
              <div class="wpanel-state seq-item" aria-hidden="false">
                <div class="seq-title">Photoautotroph</div>
                <div class="seq-meta">광독립영양 · 에너지원: 햇빛 · 탄소원: CO₂</div>
                <p style="margin:0"><b>식물, 조류, cyanobacteria(남조류)</b>는 물을 전자공여체로 써 산소를 만드는 산소적 광합성을 해요. 녹색·자색 황세균은 물 대신 H<sub>2</sub>S 등을 쓰는 무산소적 광합성을 해요.</p>
              </div>
              <div class="wpanel-state seq-item" aria-hidden="true">
                <div class="seq-title">Photoheterotroph</div>
                <div class="seq-meta">광종속영양 · 에너지원: 햇빛 · 탄소원: 유기 화합물</div>
                <p style="margin:0"><b>녹색 비황세균, 자색 비황세균</b>처럼 빛으로 에너지를 얻되, 세포를 구성할 탄소는 주변의 유기 화합물에서 공급받아요.</p>
              </div>
              <div class="wpanel-state seq-item" aria-hidden="true">
                <div class="seq-title">Chemoautotroph</div>
                <div class="seq-meta">화학독립영양 · 에너지원: 무기물 산화 · 탄소원: CO₂</div>
                <p style="margin:0"><b>황·철·질소·수소 산화 세균</b>은 HS<sup>−</sup>→S<sup>0</sup>→SO<sub>4</sub><sup>2−</sup>, NO<sub>2</sub><sup>−</sup>→NO<sub>3</sub><sup>−</sup>, Fe<sup>2+</sup>→Fe<sup>3+</sup> 같은 무기 연료 산화로 에너지를 얻어요.</p>
              </div>
              <div class="wpanel-state seq-item" aria-hidden="true">
                <div class="seq-title">Chemoheterotroph</div>
                <div class="seq-meta">화학종속영양 · 에너지원: 유기물 산화 · 탄소원: 유기 화합물</div>
                <p style="margin:0"><b>사람을 포함한 모든 동물, 대부분 진균·원생생물·세균</b>이 속해요. 최종 전자 수용체가 O<sub>2</sub>면 호기 호흡, 유기물이면 발효(유산균), 무기물이면 혐기 호흡을 해요.</p>
              </div>
            </div>
          </div>`
      },
      {
        s: 3,
        kw: ["E. coli", "대장균", "Gram-positive", "그람양성", "Gram-negative", "그람음성", "peptidoglycan", "펩티도글리칸", "LPS", "lipopolysaccharide", "porin", "포린", "periplasm", "페리플라즘"],
        h: `<h2>원핵세포 외피: Gram-positive와 Gram-negative</h2>
          <p>세균은 Gram 염색 결과와 세포 외피 구조에 따라 크게 두 갈래로 나뉘어요. Archaea는 세균과 겉모습이 비슷해도 막 지질 구조가 다르고 pseudopeptidoglycan이나 단백질 껍질을 가져요.</p>
          <table class="t">
            <tr><th>구분</th><th>외피 구조와 특징</th></tr>
            <tr><td><b>Gram-positive</b><br>(그람양성)</td><td>단일 plasma membrane 바깥에 <b>두꺼운 peptidoglycan(펩티도글리칸) 층</b>과 다당류·당단백질이 있어요. 외막이 없어 염색약을 잘 붙잡아요.</td></tr>
            <tr><td><b>Gram-negative</b><br>(예: <i>E. coli</i>)</td><td>내막과 외막의 <b>이중막</b> 구조예요. 외막 바깥면엔 <b>LPS(lipopolysaccharide, 지질다당류)</b>가 있고 <b>porin(포린)</b> 통로가 소분자를 통과시켜요. 두 막 사이 <b>periplasm(페리플라즘)</b>에 얇은 peptidoglycan 층이 있어요.</td></tr>
            <tr><td><b>Archaea</b></td><td>단일막 바깥에 pseudopeptidoglycan 또는 견고한 단백질 껍질을 가지며, 막 지질 화학 구조가 Bacteria와 달라요.</td></tr>
          </table>`
      },
      {
        s: 3,
        tag: "약학 연결",
        kw: ["항생제", "beta-lactam", "베타락탐", "페니실린", "Gram-negative", "그람음성", "porin", "포린", "endotoxin", "내독소", "LPS"],
        h: `<h2>세균 외피 구조가 항생제 선택을 갈라요</h2>
          <div class="box pharm">
            <div class="lbl">약리·의약화학 연결</div>
            <p>Penicillin, cephalosporin 같은 <b>β-lactam 항생제</b>는 peptidoglycan 세포벽 합성을 막아 세균을 죽여요. 사람 세포에는 peptidoglycan이 없어 선택적 독성이 성립해요.</p>
          </div>
          <p>반면 Gram-negative 세균은 LPS로 덮인 <b>외막</b>이 추가 방벽 역할을 해요. 그래서 항생제가 <b>porin</b> 통로를 통과할 만큼 작고 적절한 극성을 띠어야 효과가 나며, porin 변이는 곧바로 약물 내성으로 이어져요.</p>
          <p class="read">또한 Gram-negative 외막의 LPS는 인체에서 강한 염증과 패혈성 쇼크를 유발하는 <b>endotoxin(내독소)</b>으로 작용해요.</p>`
      },
      {
        s: 3,
        kw: ["eukaryote", "진핵세포", "mitochondria", "미토콘드리아", "ER", "endoplasmic reticulum", "세포질세망", "Golgi", "골지 복합체", "peroxisome", "과산화소체", "lysosome", "용해소체", "chloroplast", "엽록체", "vacuole", "액포"],
        h: `<h2>진핵세포는 막성 소기관으로 대사를 구획화해요</h2>
          <p>진핵세포는 지름이 보통 5~100 μm(동물세포 5~30 μm, 식물세포 10~100 μm)로, 부피가 세균의 수천에서 수백만 배에 달해요. 내부를 막으로 나누어 상반된 대사과정을 동시에 깔끔하게 수행해요.</p>
          <table class="t">
            <tr><th>소기관</th><th>핵심 기능</th></tr>
            <tr><td><b>mitochondria(미토콘드리아)</b></td><td>연료를 산화해 ATP를 생산해요.</td></tr>
            <tr><td><b>ER(세포질세망)</b></td><td>Rough ER은 단백질 합성, Smooth ER은 지질 합성과 약물 대사를 맡아요.</td></tr>
            <tr><td><b>Golgi complex(골지체)</b></td><td>단백질을 가공·포장해 목적 소기관이나 세포 밖으로 보내요.</td></tr>
            <tr><td><b>peroxisome(과산화소체)</b></td><td>긴사슬 지방산을 산화해요.</td></tr>
            <tr><td><b>lysosome(용해소체, 동물)</b></td><td>소화효소로 세포 내 찌꺼기를 분해해요.</td></tr>
            <tr><td><b>chloroplast·vacuole(식물)</b></td><td>chloroplast(엽록체)는 thylakoid에서 빛으로 ATP를 합성하고, vacuole(액포)은 유기산 저장과 분해·재활용을 맡아요.</td></tr>
          </table>`
      },
      {
        s: 3,
        kw: ["subcellular fractionation", "세포 분획", "differential centrifugation", "구별 원심분리", "원심분리", "microsome", "미세소체"],
        h: `<h2>differential centrifugation(구별 원심분리)으로 소기관 분리하기</h2>
          <p>간 같은 조직을 등장성 설탕 완충액(삼투압으로 소기관이 터지지 않게 보호)에서 부드럽게 분쇄해 plasma membrane만 깬 뒤, 속도를 높여 가며 원심분리하면 크고 무거운 소기관부터 차례로 가라앉아요.</p>
          <div class="steps" id="c11_cent_st">
            <div class="stp"><b>1단계 · 저속 (1,000 g, 10분)</b><br>온전한 세포, <b>nucleus(핵)</b>, 세포골격, plasma membrane 조각이 침전돼요.</div>
            <div class="stp"><b>2단계 · 중속 (20,000 g, 20분)</b><br>앞선 상층액을 돌리면 <b>mitochondria, lysosome, peroxisome</b>이 침전돼요.</div>
            <div class="stp"><b>3단계 · 고속 (80,000 g, 1시간)</b><br>ER 조각인 <b>microsome(미세소체)</b>과 작은 소체들이 침전돼요.</div>
            <div class="stp"><b>4단계 · 초고속 (150,000 g, 3시간)</b><br><b>ribosome</b>과 거대분자가 침전되고, 최종 상층액에 <b>가용 단백질</b>이 남아요.</div>
          </div>
          <div class="wrow"><button class="wbtn stpbtn" data-for="c11_cent_st">다음 단계</button></div>`
      },
      {
        s: 4,
        kw: ["cytoskeleton", "세포골격", "actin filament", "액틴 잔섬유", "microtubule", "미세소관", "intermediate filament", "중간 잔섬유", "endomembrane system", "내막계", "exocytosis", "세포외팽출", "endocytosis", "세포내함입"],
        h: `<h2>cytoplasm은 역동적인 cytoskeleton과 내막계로 움직여요</h2>
          <p>cytoplasm은 그저 액체가 채워진 주머니가 아니에요. 세 종류의 단백질 섬유가 3차원 그물망인 <span class="hl">cytoskeleton(세포골격)</span>을 이루어 형태를 지지하고 수송 선로가 되어 줘요.</p>
          <ul>
            <li><b>actin filament(액틴 잔섬유)</b>와 <b>microtubule(미세소관)</b>: 한쪽에서 해리되고 반대쪽에서 재조립되며, 에너지 의존성 운동단백질이 소기관과 세포를 이동시키는 길을 제공해요.</li>
            <li><b>intermediate filament(중간 잔섬유)</b>: keratin 등으로 이루어져 세포의 기계적 강도를 유지해요.</li>
          </ul>
          <div class="box">
            <p><b>endomembrane system(내막계)</b>은 ER, Golgi, 소포가 융합과 분열로 이어진 체계예요. <b>exocytosis(세포외팽출)</b>로 단백질을 분비하고 <b>endocytosis(세포내함입)</b>으로 외부 성분을 들여와요.</p>
          </div>`
      },
      {
        s: 4,
        kw: ["monomer", "단량체", "macromolecule", "거대분자", "supramolecular", "초거대분자", "amino acid", "아미노산", "nucleotide", "glucose", "포도당", "alanine", "알라닌"],
        h: `<h2>세포의 구조는 3단계 분자 계층으로 조립돼요</h2>
          <p>작은 <b>monomer(단량체)</b>가 공유결합으로 거대분자를 만들고, 거대분자들이 다시 모여 소기관과 세포를 이뤄요. 아래 구조식은 단백질과 다당류의 대표 단량체예요.</p>
          <div class="mol-grid">
            <div class="mol-wrap"><svg class="mol-svg" viewBox="0 0 240 150" xmlns="http://www.w3.org/2000/svg"> <path class='bond-0 atom-1 atom-0' d='M 137.7,69.1 L 138.2,69.3' style='fill:none;fill-rule:evenodd;stroke:currentColor;stroke-width:1.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' /> <path class='bond-0 atom-1 atom-0' d='M 139.3,65.9 L 140.2,66.4' style='fill:none;fill-rule:evenodd;stroke:currentColor;stroke-width:1.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' /> <path class='bond-0 atom-1 atom-0' d='M 140.8,62.7 L 142.2,63.5' style='fill:none;fill-rule:evenodd;stroke:currentColor;stroke-width:1.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' /> <path class='bond-0 atom-1 atom-0' d='M 142.4,59.5 L 144.2,60.5' style='fill:none;fill-rule:evenodd;stroke:currentColor;stroke-width:1.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' /> <path class='bond-0 atom-1 atom-0' d='M 143.9,56.3 L 146.2,57.6' style='fill:none;fill-rule:evenodd;stroke:currentColor;stroke-width:1.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' /> <path class='bond-0 atom-1 atom-0' d='M 145.4,53.0 L 148.2,54.6' style='fill:none;fill-rule:evenodd;stroke:currentColor;stroke-width:1.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' /> <path class='bond-0 atom-1 atom-0' d='M 147.0,49.8 L 150.2,51.7' style='fill:none;fill-rule:evenodd;stroke:currentColor;stroke-width:1.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' /> <path class='bond-0 atom-1 atom-0' d='M 148.5,46.6 L 152.2,48.8' style='fill:none;fill-rule:evenodd;stroke:currentColor;stroke-width:1.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' /> <path class='bond-0 atom-1 atom-0' d='M 150.1,43.4 L 154.2,45.8' style='fill:none;fill-rule:evenodd;stroke:currentColor;stroke-width:1.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' /> <path class='bond-0 atom-1 atom-0' d='M 151.6,40.2 L 156.2,42.9' style='fill:none;fill-rule:evenodd;stroke:currentColor;stroke-width:1.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' /> <path class='bond-0 atom-1 atom-0' d='M 153.2,37.0 L 158.2,40.0' style='fill:none;fill-rule:evenodd;stroke:currentColor;stroke-width:1.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' /> <path class='bond-1 atom-1 atom-2' d='M 136.2,72.3 L 143.1,84.2' style='fill:none;fill-rule:evenodd;stroke:currentColor;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' /> <path class='bond-1 atom-1 atom-2' d='M 143.1,84.2 L 150.0,96.1' style='fill:none;fill-rule:evenodd;stroke:#3b82f6;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' /> <path class='bond-2 atom-1 atom-3' d='M 136.2,72.3 L 97.2,72.3' style='fill:none;fill-rule:evenodd;stroke:currentColor;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' /> <path class='bond-3 atom-3 atom-4' d='M 100.6,72.3 L 93.3,59.7' style='fill:none;fill-rule:evenodd;stroke:currentColor;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' /> <path class='bond-3 atom-3 atom-4' d='M 93.3,59.7 L 86.1,47.2' style='fill:none;fill-rule:evenodd;stroke:#e05252;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' /> <path class='bond-3 atom-3 atom-4' d='M 95.5,75.2 L 88.3,62.7' style='fill:none;fill-rule:evenodd;stroke:currentColor;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' /> <path class='bond-3 atom-3 atom-4' d='M 88.3,62.7 L 81.0,50.1' style='fill:none;fill-rule:evenodd;stroke:#e05252;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' /> <path class='bond-4 atom-3 atom-5' d='M 97.2,72.3 L 90.3,84.2' style='fill:none;fill-rule:evenodd;stroke:currentColor;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' /> <path class='bond-4 atom-3 atom-5' d='M 90.3,84.2 L 83.5,96.1' style='fill:none;fill-rule:evenodd;stroke:#e05252;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' /> <path d='M 136.5,72.9 L 136.2,72.3 L 134.2,72.3' style='fill:none;stroke:currentColor;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-miterlimit:10;stroke-opacity:1;' /> <path d='M 99.1,72.3 L 97.2,72.3 L 96.8,72.9' style='fill:none;stroke:currentColor;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-miterlimit:10;stroke-opacity:1;' /> <path class='atom-2' d='M 153.3 100.5 L 156.9 106.4 Q 157.2 106.9, 157.8 108.0 Q 158.4 109.0, 158.4 109.1 L 158.4 100.5 L 159.9 100.5 L 159.9 111.6 L 158.4 111.6 L 154.5 105.2 Q 154.0 104.4, 153.5 103.6 Q 153.1 102.7, 152.9 102.4 L 152.9 111.6 L 151.5 111.6 L 151.5 100.5 L 153.3 100.5 ' fill='#3b82f6'/> <path class='atom-2' d='M 162.0 100.5 L 163.5 100.5 L 163.5 105.2 L 169.1 105.2 L 169.1 100.5 L 170.6 100.5 L 170.6 111.6 L 169.1 111.6 L 169.1 106.5 L 163.5 106.5 L 163.5 111.6 L 162.0 111.6 L 162.0 100.5 ' fill='#3b82f6'/> <path class='atom-2' d='M 172.8 111.2 Q 173.1 110.5, 173.7 110.1 Q 174.3 109.7, 175.2 109.7 Q 176.3 109.7, 176.9 110.3 Q 177.6 110.9, 177.6 112.0 Q 177.6 113.1, 176.8 114.1 Q 176.0 115.1, 174.3 116.3 L 177.7 116.3 L 177.7 117.1 L 172.8 117.1 L 172.8 116.4 Q 174.1 115.4, 174.9 114.7 Q 175.7 114.0, 176.1 113.3 Q 176.5 112.7, 176.5 112.0 Q 176.5 111.3, 176.2 110.9 Q 175.8 110.5, 175.2 110.5 Q 174.6 110.5, 174.2 110.8 Q 173.9 111.0, 173.6 111.5 L 172.8 111.2 ' fill='#3b82f6'/> <path class='atom-4' d='M 72.6 38.5 Q 72.6 35.9, 73.9 34.4 Q 75.2 32.9, 77.7 32.9 Q 80.1 32.9, 81.5 34.4 Q 82.8 35.9, 82.8 38.5 Q 82.8 41.2, 81.4 42.7 Q 80.1 44.3, 77.7 44.3 Q 75.3 44.3, 73.9 42.7 Q 72.6 41.2, 72.6 38.5 M 77.7 43.0 Q 79.4 43.0, 80.3 41.9 Q 81.2 40.7, 81.2 38.5 Q 81.2 36.4, 80.3 35.3 Q 79.4 34.2, 77.7 34.2 Q 76.0 34.2, 75.1 35.3 Q 74.2 36.3, 74.2 38.5 Q 74.2 40.8, 75.1 41.9 Q 76.0 43.0, 77.7 43.0 ' fill='#e05252'/> <path class='atom-5' d='M 61.7 100.6 L 63.2 100.6 L 63.2 105.3 L 68.9 105.3 L 68.9 100.6 L 70.4 100.6 L 70.4 111.6 L 68.9 111.6 L 68.9 106.5 L 63.2 106.5 L 63.2 111.6 L 61.7 111.6 L 61.7 100.6 ' fill='#e05252'/> <path class='atom-5' d='M 72.6 106.1 Q 72.6 103.4, 73.9 101.9 Q 75.2 100.5, 77.7 100.5 Q 80.1 100.5, 81.5 101.9 Q 82.8 103.4, 82.8 106.1 Q 82.8 108.8, 81.4 110.3 Q 80.1 111.8, 77.7 111.8 Q 75.3 111.8, 73.9 110.3 Q 72.6 108.8, 72.6 106.1 M 77.7 110.6 Q 79.4 110.6, 80.3 109.4 Q 81.2 108.3, 81.2 106.1 Q 81.2 103.9, 80.3 102.8 Q 79.4 101.7, 77.7 101.7 Q 76.0 101.7, 75.1 102.8 Q 74.2 103.9, 74.2 106.1 Q 74.2 108.3, 75.1 109.4 Q 76.0 110.6, 77.7 110.6 ' fill='#e05252'/> </svg><div class="mol-cap">L-Alanine (아미노산)</div></div>
            <div class="mol-wrap"><svg class="mol-svg" viewBox="0 0 250 165" xmlns="http://www.w3.org/2000/svg"> <path class='bond-0 atom-0 atom-1' d='M 199.7,67.2 L 192.8,77.2' style='fill:none;fill-rule:evenodd;stroke:#e05252;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' /> <path class='bond-0 atom-0 atom-1' d='M 192.8,77.2 L 186.0,87.3' style='fill:none;fill-rule:evenodd;stroke:currentColor;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' /> <path class='bond-1 atom-2 atom-1' d='M 154.2,85.3 L 154.2,84.7' style='fill:none;fill-rule:evenodd;stroke:currentColor;stroke-width:1.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' /> <path class='bond-1 atom-2 atom-1' d='M 157.7,85.8 L 157.8,84.6' style='fill:none;fill-rule:evenodd;stroke:currentColor;stroke-width:1.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' /> <path class='bond-1 atom-2 atom-1' d='M 161.2,86.4 L 161.3,84.6' style='fill:none;fill-rule:evenodd;stroke:currentColor;stroke-width:1.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' /> <path class='bond-1 atom-2 atom-1' d='M 164.7,86.9 L 164.9,84.6' style='fill:none;fill-rule:evenodd;stroke:currentColor;stroke-width:1.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' /> <path class='bond-1 atom-2 atom-1' d='M 168.2,87.5 L 168.4,84.5' style='fill:none;fill-rule:evenodd;stroke:currentColor;stroke-width:1.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' /> <path class='bond-1 atom-2 atom-1' d='M 171.7,88.0 L 172.0,84.5' style='fill:none;fill-rule:evenodd;stroke:currentColor;stroke-width:1.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' /> <path class='bond-1 atom-2 atom-1' d='M 175.2,88.6 L 175.6,84.4' style='fill:none;fill-rule:evenodd;stroke:currentColor;stroke-width:1.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' /> <path class='bond-1 atom-2 atom-1' d='M 178.8,89.1 L 179.1,84.4' style='fill:none;fill-rule:evenodd;stroke:currentColor;stroke-width:1.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' /> <path class='bond-1 atom-2 atom-1' d='M 182.3,89.7 L 182.7,84.4' style='fill:none;fill-rule:evenodd;stroke:currentColor;stroke-width:1.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' /> <path class='bond-2 atom-2 atom-3' d='M 150.7,84.7 L 145.2,73.4' style='fill:none;fill-rule:evenodd;stroke:currentColor;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' /> <path class='bond-2 atom-2 atom-3' d='M 145.2,73.4 L 139.7,62.0' style='fill:none;fill-rule:evenodd;stroke:#e05252;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' /> <path class='bond-3 atom-3 atom-4' d='M 126.6,52.2 L 113.2,51.2' style='fill:none;fill-rule:evenodd;stroke:#e05252;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' /> <path class='bond-3 atom-3 atom-4' d='M 113.2,51.2 L 99.8,50.2' style='fill:none;fill-rule:evenodd;stroke:currentColor;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' /> <path class='bond-4 atom-4 atom-5' d='M 99.8,50.2 L 93.4,40.0 L 95.8,38.9 Z' style='fill:currentColor;fill-rule:evenodd;fill-opacity:1;stroke:currentColor;stroke-width:0.5px;stroke-linecap:butt;stroke-linejoin:miter;stroke-miterlimit:10;stroke-opacity:1;' /> <path class='bond-4 atom-4 atom-5' d='M 91.8,27.5 L 87.0,29.8 L 93.4,40.0 L 95.8,38.9 Z' style='fill:#e05252;fill-rule:evenodd;fill-opacity:1;stroke:#e05252;stroke-width:0.5px;stroke-linecap:butt;stroke-linejoin:miter;stroke-miterlimit:10;stroke-opacity:1;' /> <path class='bond-5 atom-4 atom-6' d='M 99.8,50.2 L 79.9,79.5' style='fill:none;fill-rule:evenodd;stroke:currentColor;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' /> <path class='bond-6 atom-6 atom-7' d='M 79.9,79.5 L 67.0,79.9 L 67.2,77.3 Z' style='fill:currentColor;fill-rule:evenodd;fill-opacity:1;stroke:currentColor;stroke-width:0.5px;stroke-linecap:butt;stroke-linejoin:miter;stroke-miterlimit:10;stroke-opacity:1;' /> <path class='bond-6 atom-6 atom-7' d='M 54.5,75.0 L 54.1,80.3 L 67.0,79.9 L 67.2,77.3 Z' style='fill:#e05252;fill-rule:evenodd;fill-opacity:1;stroke:#e05252;stroke-width:0.5px;stroke-linecap:butt;stroke-linejoin:miter;stroke-miterlimit:10;stroke-opacity:1;' /> <path class='bond-7 atom-6 atom-8' d='M 79.9,79.5 L 95.4,111.5' style='fill:none;fill-rule:evenodd;stroke:currentColor;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' /> <path class='bond-8 atom-8 atom-9' d='M 93.8,114.4 L 93.2,114.0' style='fill:none;fill-rule:evenodd;stroke:currentColor;stroke-width:1.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' /> <path class='bond-8 atom-8 atom-9' d='M 92.3,117.3 L 91.0,116.5' style='fill:none;fill-rule:evenodd;stroke:currentColor;stroke-width:1.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' /> <path class='bond-8 atom-8 atom-9' d='M 90.8,120.3 L 88.9,119.0' style='fill:none;fill-rule:evenodd;stroke:currentColor;stroke-width:1.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' /> <path class='bond-8 atom-8 atom-9' d='M 89.2,123.2 L 86.7,121.5' style='fill:none;fill-rule:evenodd;stroke:#e05252;stroke-width:1.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' /> <path class='bond-8 atom-8 atom-9' d='M 87.7,126.2 L 84.5,124.0' style='fill:none;fill-rule:evenodd;stroke:#e05252;stroke-width:1.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' /> <path class='bond-8 atom-8 atom-9' d='M 86.1,129.1 L 82.4,126.5' style='fill:none;fill-rule:evenodd;stroke:#e05252;stroke-width:1.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' /> <path class='bond-8 atom-8 atom-9' d='M 84.6,132.0 L 80.2,129.1' style='fill:none;fill-rule:evenodd;stroke:#e05252;stroke-width:1.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' /> <path class='bond-9 atom-8 atom-10' d='M 95.4,111.5 L 130.7,114.0' style='fill:none;fill-rule:evenodd;stroke:currentColor;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' /> <path class='bond-10 atom-10 atom-11' d='M 130.7,114.0 L 137.2,124.3 L 134.8,125.5 Z' style='fill:currentColor;fill-rule:evenodd;fill-opacity:1;stroke:currentColor;stroke-width:0.5px;stroke-linecap:butt;stroke-linejoin:miter;stroke-miterlimit:10;stroke-opacity:1;' /> <path class='bond-10 atom-10 atom-11' d='M 138.8,136.9 L 143.6,134.6 L 137.2,124.3 L 134.8,125.5 Z' style='fill:#e05252;fill-rule:evenodd;fill-opacity:1;stroke:#e05252;stroke-width:0.5px;stroke-linecap:butt;stroke-linejoin:miter;stroke-miterlimit:10;stroke-opacity:1;' /> <path class='bond-11 atom-10 atom-2' d='M 130.7,114.0 L 150.7,84.7' style='fill:none;fill-rule:evenodd;stroke:currentColor;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' /> <path d='M 150.4,84.1 L 150.7,84.7 L 149.7,86.2' style='fill:none;stroke:currentColor;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-miterlimit:10;stroke-opacity:1;' /> <path d='M 100.5,50.2 L 99.8,50.2 L 98.8,51.7' style='fill:none;stroke:currentColor;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-miterlimit:10;stroke-opacity:1;' /> <path d='M 80.9,78.1 L 79.9,79.5 L 80.7,81.1' style='fill:none;stroke:currentColor;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-miterlimit:10;stroke-opacity:1;' /> <path d='M 94.6,109.9 L 95.4,111.5 L 97.1,111.6' style='fill:none;stroke:currentColor;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-miterlimit:10;stroke-opacity:1;' /> <path d='M 129.0,113.9 L 130.7,114.0 L 131.7,112.6' style='fill:none;stroke:currentColor;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-miterlimit:10;stroke-opacity:1;' /> <path class='atom-0' d='M 201.3 58.0 Q 201.3 55.6, 202.5 54.2 Q 203.7 52.9, 205.9 52.9 Q 208.2 52.9, 209.4 54.2 Q 210.6 55.6, 210.6 58.0 Q 210.6 60.4, 209.4 61.8 Q 208.1 63.2, 205.9 63.2 Q 203.7 63.2, 202.5 61.8 Q 201.3 60.4, 201.3 58.0 M 205.9 62.0 Q 207.5 62.0, 208.3 61.0 Q 209.1 60.0, 209.1 58.0 Q 209.1 56.0, 208.3 55.0 Q 207.5 54.0, 205.9 54.0 Q 204.4 54.0, 203.6 55.0 Q 202.8 56.0, 202.8 58.0 Q 202.8 60.0, 203.6 61.0 Q 204.4 62.0, 205.9 62.0 ' fill='#e05252'/> <path class='atom-0' d='M 212.1 53.0 L 213.5 53.0 L 213.5 57.3 L 218.6 57.3 L 218.6 53.0 L 220.0 53.0 L 220.0 63.0 L 218.6 63.0 L 218.6 58.4 L 213.5 58.4 L 213.5 63.0 L 212.1 63.0 L 212.1 53.0 ' fill='#e05252'/> <path class='atom-3' d='M 130.6 52.8 Q 130.6 50.4, 131.8 49.1 Q 133.0 47.7, 135.2 47.7 Q 137.4 47.7, 138.6 49.1 Q 139.8 50.4, 139.8 52.8 Q 139.8 55.3, 138.6 56.6 Q 137.4 58.0, 135.2 58.0 Q 133.0 58.0, 131.8 56.6 Q 130.6 55.3, 130.6 52.8 M 135.2 56.9 Q 136.7 56.9, 137.6 55.9 Q 138.4 54.8, 138.4 52.8 Q 138.4 50.8, 137.6 49.8 Q 136.7 48.8, 135.2 48.8 Q 133.7 48.8, 132.8 49.8 Q 132.0 50.8, 132.0 52.8 Q 132.0 54.8, 132.8 55.9 Q 133.7 56.9, 135.2 56.9 ' fill='#e05252'/> <path class='atom-5' d='M 69.9 13.3 L 71.2 13.3 L 71.2 17.6 L 76.4 17.6 L 76.4 13.3 L 77.7 13.3 L 77.7 23.4 L 76.4 23.4 L 76.4 18.7 L 71.2 18.7 L 71.2 23.4 L 69.9 23.4 L 69.9 13.3 ' fill='#e05252'/> <path class='atom-5' d='M 79.8 18.3 Q 79.8 15.9, 81.0 14.5 Q 82.2 13.2, 84.4 13.2 Q 86.6 13.2, 87.8 14.5 Q 89.0 15.9, 89.0 18.3 Q 89.0 20.7, 87.8 22.1 Q 86.6 23.5, 84.4 23.5 Q 82.2 23.5, 81.0 22.1 Q 79.8 20.8, 79.8 18.3 M 84.4 22.4 Q 85.9 22.4, 86.7 21.4 Q 87.6 20.3, 87.6 18.3 Q 87.6 16.3, 86.7 15.3 Q 85.9 14.3, 84.4 14.3 Q 82.9 14.3, 82.0 15.3 Q 81.2 16.3, 81.2 18.3 Q 81.2 20.3, 82.0 21.4 Q 82.9 22.4, 84.4 22.4 ' fill='#e05252'/> <path class='atom-7' d='M 30.0 72.0 L 31.4 72.0 L 31.4 76.3 L 36.5 76.3 L 36.5 72.0 L 37.9 72.0 L 37.9 82.0 L 36.5 82.0 L 36.5 77.4 L 31.4 77.4 L 31.4 82.0 L 30.0 82.0 L 30.0 72.0 ' fill='#e05252'/> <path class='atom-7' d='M 39.9 77.0 Q 39.9 74.6, 41.1 73.2 Q 42.3 71.9, 44.5 71.9 Q 46.8 71.9, 48.0 73.2 Q 49.2 74.6, 49.2 77.0 Q 49.2 79.4, 48.0 80.8 Q 46.7 82.2, 44.5 82.2 Q 42.3 82.2, 41.1 80.8 Q 39.9 79.4, 39.9 77.0 M 44.5 81.1 Q 46.1 81.1, 46.9 80.0 Q 47.7 79.0, 47.7 77.0 Q 47.7 75.0, 46.9 74.0 Q 46.1 73.0, 44.5 73.0 Q 43.0 73.0, 42.2 74.0 Q 41.4 75.0, 41.4 77.0 Q 41.4 79.0, 42.2 80.0 Q 43.0 81.1, 44.5 81.1 ' fill='#e05252'/> <path class='atom-9' d='M 60.9 135.8 L 62.3 135.8 L 62.3 140.1 L 67.4 140.1 L 67.4 135.8 L 68.8 135.8 L 68.8 145.9 L 67.4 145.9 L 67.4 141.2 L 62.3 141.2 L 62.3 145.9 L 60.9 145.9 L 60.9 135.8 ' fill='#e05252'/> <path class='atom-9' d='M 70.8 140.8 Q 70.8 138.4, 72.0 137.1 Q 73.2 135.7, 75.4 135.7 Q 77.7 135.7, 78.9 137.1 Q 80.1 138.4, 80.1 140.8 Q 80.1 143.3, 78.9 144.7 Q 77.6 146.0, 75.4 146.0 Q 73.2 146.0, 72.0 144.7 Q 70.8 143.3, 70.8 140.8 M 75.4 144.9 Q 77.0 144.9, 77.8 143.9 Q 78.6 142.8, 78.6 140.8 Q 78.6 138.9, 77.8 137.9 Q 77.0 136.9, 75.4 136.9 Q 73.9 136.9, 73.1 137.9 Q 72.3 138.8, 72.3 140.8 Q 72.3 142.9, 73.1 143.9 Q 73.9 144.9, 75.4 144.9 ' fill='#e05252'/> <path class='atom-11' d='M 141.6 146.0 Q 141.6 143.6, 142.8 142.2 Q 144.0 140.9, 146.2 140.9 Q 148.4 140.9, 149.6 142.2 Q 150.8 143.6, 150.8 146.0 Q 150.8 148.4, 149.6 149.8 Q 148.4 151.2, 146.2 151.2 Q 144.0 151.2, 142.8 149.8 Q 141.6 148.4, 141.6 146.0 M 146.2 150.1 Q 147.7 150.1, 148.5 149.0 Q 149.4 148.0, 149.4 146.0 Q 149.4 144.0, 148.5 143.0 Q 147.7 142.0, 146.2 142.0 Q 144.7 142.0, 143.8 143.0 Q 143.0 144.0, 143.0 146.0 Q 143.0 148.0, 143.8 149.0 Q 144.7 150.1, 146.2 150.1 ' fill='#e05252'/> <path class='atom-11' d='M 152.4 141.0 L 153.7 141.0 L 153.7 145.3 L 158.9 145.3 L 158.9 141.0 L 160.2 141.0 L 160.2 151.0 L 158.9 151.0 L 158.9 146.4 L 153.7 146.4 L 153.7 151.0 L 152.4 151.0 L 152.4 141.0 ' fill='#e05252'/> </svg><div class="mol-cap">α-D-Glucose (단당류)</div></div>
          </div>
          <div class="layer" style="background:#3f3f46">1층 · Monomer 소단위<small>amino acid · nucleotide · glucose(단당) · fatty acid와 glycerol</small></div>
          <div class="layer" style="background:#18181b;animation-delay:.12s">2층 · Macromolecule (공유결합)<small>단백질 · DNA/RNA · cellulose/glycogen</small></div>
          <div class="layer" style="background:#0044ff;animation-delay:.24s">3층 · Supramolecular complex (비공유결합)<small>chromatin(DNA+histone) · ribosome(약 20 nm) · plasma membrane</small></div>`
      },
      {
        s: 4,
        kw: ["noncovalent", "비공유결합", "hydrogen bond", "수소결합", "ionic", "이온 상호작용", "hydrophobic", "소수성 상호작용", "van der Waals", "반데르발스", "London 힘", "crowding", "밀집", "in vitro", "in vivo"],
        h: `<h2>초거대분자를 묶는 4가지 비공유 상호작용과 세포 밀집</h2>
          <p>거대분자 내부의 monomer들은 단단한 <b>covalent bond(공유결합)</b>로 이어지지만, 거대분자끼리 모여 <b>supramolecular complex(초거대분자 복합체)</b>를 이룰 때는 가역적인 <b>4가지 비공유 상호작용</b>이 쓰여요.</p>
          <div class="two keep">
            <div class="box"><h3>hydrogen bond</h3><p>극성 작용기 사이의 수소결합</p></div>
            <div class="box"><h3>ionic interaction</h3><p>전하를 띤 기 사이의 이온 인력</p></div>
            <div class="box"><h3>hydrophobic effect</h3><p>수용액에서 비극성 기가 모이는 소수성 상호작용</p></div>
            <div class="box"><h3>van der Waals force</h3><p>근접 원자 간 약한 인력(London 힘)</p></div>
          </div>
          <div class="box gold">
            <div class="lbl">in vitro(시험관)와 in vivo(생체)의 결정적 차이</div>
            <p>실제 cytosol은 단백질과 핵산으로 매우 <b>밀집(crowded)</b>해 있어 확산이 충돌로 지체돼요. 희석된 in vitro 실험과 세포 안 실제 작용은 다를 수 있어, in vivo 맥락까지 함께 봐야 해요.</p>
          </div>`
      }
    ],
    widgets: {
      svRatio(root) {
        const inp = root.querySelector("#c11_sv_in");
        const rTxt = root.querySelector("#c11_sv_r");
        const cir = root.querySelector("#c11_sv_cir");
        const val = root.querySelector("#c11_sv_val");
        const msg = root.querySelector("#c11_sv_msg");
        if (!inp) return;
        const draw = () => {
          const r = Number(inp.value);
          rTxt.textContent = r + " μm";
          const ratio = 3 / r;
          val.textContent = ratio.toFixed(2) + " μm⁻¹";
          const px = 7 + (r / 50) * 36;
          cir.setAttribute("r", px.toFixed(1));
          msg.textContent = r <= 5
            ? "확산 공급이 넉넉한 세균 규모"
            : r <= 20
              ? "중간 크기: 표면 주름·소기관 구획화 유리"
              : "표면적 비 급감: 구형으로는 산소 확산 한계";
        };
        inp.oninput = draw;
        draw();
      },
      nutriGrid(root) {
        const btns = [...root.querySelectorAll("[data-nt]")];
        const panels = [...root.querySelectorAll("[data-ns]")];
        if (!btns.length) return;
        const pick = key => {
          btns.forEach(b => {
            const on = b.dataset.nt === key;
            b.className = "wbtn " + (on ? "on" : "ghost");
          });
          panels.forEach(p => p.setAttribute("aria-hidden", p.dataset.ns === key ? "false" : "true"));
        };
        btns.forEach(b => { b.onclick = () => pick(b.dataset.nt); });
      }
    }
  },

  /* ═════════ 1.2 화학적 기반 ═════════ */
  {
    id: "ch01-2",
    code: "1.2",
    title: "화학적 기반",
    sub: "탄소 골격, 작용기, 거대분자, 입체이성질체, 입체특이성",
    secs: [
      "탄소와 작용기",
      "대사체와 거대분자",
      "위치배열과 이성질체",
      "입체형태와 입체특이성"
    ],
    cards: [
      {
        s: 0,
        cover: true,
        kw: ["화학적 기반", "탄소", "functional group", "작용기", "stereochemistry", "입체화학"],
        h: `<div class="cover">
          <div class="badge">1.2</div>
          <h2>화학적 기반</h2>
          <p class="read">탄소 골격과 작용기, 그리고 3차원 입체구조가 생체분자의 기능을 어떻게 결정하는지 살펴봐요.</p>
          <div class="kw"><span>탄소 결합</span><span>Functional Groups</span><span>Macromolecules</span><span>Chirality</span><span>Stereospecificity</span></div>
          <p class="read">카드 0장</p>
        </div>`
      },
      {
        s: 0,
        kw: ["biochemical unity", "생화학적 통일성", "대량 원소", "미량 원소", "hemoglobin", "헤모글로빈", "철 이온"],
        h: `<h2>biochemical unity(생화학적 통일성)와 필수 원소</h2>
          <p>효모와 사람 근육세포에서 포도당이 분해되는 화학 반응이 거의 같다는 발견은 모든 생명체가 <span class="hl">biochemical unity(생화학적 통일성)</span>를 공유한다는 증거예요.</p>
          <div class="two">
            <div class="box brand">
              <div class="lbl">대량 원소 (99% 이상)</div>
              <h3>H, O, N, C</h3>
              <p>자연계 90여 원소 중 생명체에 필수적인 것은 약 30종 이하예요. 그중 수소, 산소, 질소, 탄소가 대부분 세포 질량의 99% 이상을 차지해요.</p>
            </div>
            <div class="box">
              <div class="lbl">미량 원소 (필수 촉매)</div>
              <h3>Fe, Cu, Zn 등</h3>
              <p>함량은 아주 적지만 효소와 단백질 기능에 필수적이에요. hemoglobin(헤모글로빈) 질량의 0.3%에 불과한 철 이온 4개가 산소 운반 능력을 결정해요.</p>
            </div>
          </div>`
      },
      {
        s: 0,
        kw: ["탄소 결합", "tetrahedral", "정사면체", "109.5", "0.154 nm", "0.134 nm", "단일결합", "이중결합"],
        h: `<h2>탄소는 다양한 골격을 만드는 중심 원소예요</h2>
          <p>탄소는 4개의 공유결합을 만들어 곧은 사슬, 가지 사슬, 고리 구조를 자유롭게 조립할 수 있어요. 결합 차수에 따라 기하 구조와 회전 자유도가 크게 달라져요.</p>
          <table class="t">
            <tr><th>결합 유형</th><th>길이 · 각도</th><th>회전과 공간 배치</th></tr>
            <tr><td><b>C–C 단일결합</b></td><td>평균 <b>0.154 nm</b><br>tetrahedral <b>109.5°</b></td><td>결합 축을 따라 <b>자유롭게 회전</b>해요(단, 크거나 강하게 하전된 기가 양쪽에 있으면 제한).</td></tr>
            <tr><td><b>C=C 이중결합</b></td><td>더 짧은 <b>0.134 nm</b><br>평면 <b>120°</b></td><td>견고해 <b>회전할 수 없고</b>, 결합한 원자들이 모두 한 평면에 고정돼요.</td></tr>
          </table>
          <p class="read">탄소는 산소(C–O, C=O)나 질소(C–N, C=N)와도 단일·이중결합을 이루며, 삼중결합(C≡C)은 생체분자에서 드물어요.</p>`
      },
      {
        s: 0,
        kw: ["functional group", "작용기", "hydroxyl", "하이드록실", "carbonyl", "카보닐", "carboxyl", "카복실", "amino", "아미노", "amido", "아미도", "imidazole", "이미다졸", "guanidinium", "구아니디늄", "sulfhydryl", "설프하이드릴", "thioester", "싸이오에스터", "phosphoryl", "포스포릴", "phosphoanhydride", "인산안하이드라이드"],
        h: `<h2>생체분자의 성질을 결정하는 주요 functional group(작용기)</h2>
          <p>탄화수소 골격의 수소가 여러 <span class="hl">functional group(작용기)</span>으로 치환되면서 고유의 화학 반응성이 생겨요.</p>
          <div class="wpanel seq-panel" data-seq-label="다음 작용기 계열" id="c12_fg_box">
            <div class="seq-head">
              <div class="seq-count">01<span>/03</span></div>
              <div class="seq-nav"></div>
            </div>
            <div class="wpanel-stack">
              <div class="wpanel-state seq-item" aria-hidden="false">
                <div class="seq-title">산소 계열 (O)</div>
                <div class="seq-meta">POLAR · HYDROGEN BONDING · ACIDITY</div>
                <ul style="margin:0;padding-left:18px;font-size:calc(var(--fs) - 1.5px)">
                  <li><b>hydroxyl(R–OH, 하이드록실)</b>: 알코올의 극성 기, 수소결합 참여</li>
                  <li><b>carbonyl(C=O, 카보닐)</b>: 말단이면 aldehyde, 내부면 ketone</li>
                  <li><b>carboxyl(R–COO⁻, 카복실)</b>: 생리 pH에서 음전하를 띠는 산성 기</li>
                  <li><b>ether · ester · anhydride</b>: 지질과 대사 중간체 연결</li>
                </ul>
              </div>
              <div class="wpanel-state seq-item" aria-hidden="true">
                <div class="seq-title">질소 계열 (N)</div>
                <div class="seq-meta">BASICITY · PEPTIDE BOND · CATALYSIS</div>
                <ul style="margin:0;padding-left:18px;font-size:calc(var(--fs) - 1.5px)">
                  <li><b>amino(R–NH₃⁺, 아미노)</b>: 생리 pH에서 양성자화된 염기성 기</li>
                  <li><b>amido(R–CO–NH₂, 아미도)</b>: 아미노산들을 잇는 peptide 결합의 핵심</li>
                  <li><b>imine(C=NH) · Schiff base(C=NR)</b>: 효소 촉매 중간체에 자주 등장</li>
                  <li><b>imidazole · guanidinium</b>: histidine과 arginine 곁사슬의 기능 기</li>
                </ul>
              </div>
              <div class="wpanel-state seq-item" aria-hidden="true">
                <div class="seq-title">황·인 계열 (S · P)</div>
                <div class="seq-meta">DISULFIDE · HIGH-ENERGY TRANSFER</div>
                <ul style="margin:0;padding-left:18px;font-size:calc(var(--fs) - 1.5px)">
                  <li><b>sulfhydryl(R–SH) · disulfide(R¹–S–S–R²)</b>: cysteine과 단백질 구조 안정화</li>
                  <li><b>thioester(R¹–CO–S–R², 싸이오에스터)</b>: acetyl-CoA처럼 높은 아실기 전달 에너지</li>
                  <li><b>phosphoryl(R–OPO₃²⁻, 포스포릴)</b>: 인산화 조절과 핵산 골격</li>
                  <li><b>phosphoanhydride · mixed anhydride</b>: ATP와 고에너지 대사 중간체</li>
                </ul>
              </div>
            </div>
          </div>`
      },
      {
        s: 0,
        kw: ["acetyl-CoA", "아세틸-CoA", "thioester", "싸이오에스터", "molecular weight", "분자량", "molecular mass", "분자질량", "dalton", "달톤", "Da", "kDa"],
        h: `<h2>한 분자 안에 여러 functional group이 공존해요</h2>
          <p>대부분의 생체분자는 두 종류 이상의 functional group을 동시에 가져요. 대표 예인 <b>acetyl-CoA(아세틸-보조효소 A)</b>는 acetyl 기 운반체로, 한 분자 안에 thioester, amido, hydroxyl, phosphoanhydride, phosphoryl, amino, imidazole 유사 고리가 모두 들어 있어요.</p>
          <div class="mol-wrap"><svg class="mol-svg" viewBox="0 0 460 210" xmlns="http://www.w3.org/2000/svg"> <path class='bond-0 atom-0 atom-1' d='M 36.8,107.7 L 54.0,116.1' style='fill:none;fill-rule:evenodd;stroke:currentColor;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' /> <path class='bond-1 atom-1 atom-2' d='M 52.5,115.4 L 53.0,122.9' style='fill:none;fill-rule:evenodd;stroke:currentColor;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' /> <path class='bond-1 atom-1 atom-2' d='M 53.0,122.9 L 53.5,130.4' style='fill:none;fill-rule:evenodd;stroke:#e05252;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' /> <path class='bond-1 atom-1 atom-2' d='M 55.4,115.2 L 55.9,122.7' style='fill:none;fill-rule:evenodd;stroke:currentColor;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' /> <path class='bond-1 atom-1 atom-2' d='M 55.9,122.7 L 56.4,130.2' style='fill:none;fill-rule:evenodd;stroke:#e05252;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' /> <path class='bond-2 atom-1 atom-3' d='M 54.0,116.1 L 60.0,112.1' style='fill:none;fill-rule:evenodd;stroke:currentColor;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' /> <path class='bond-2 atom-1 atom-3' d='M 60.0,112.1 L 66.0,108.0' style='fill:none;fill-rule:evenodd;stroke:#c99614;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' /> <path class='bond-3 atom-3 atom-4' d='M 73.8,107.3 L 80.4,110.6' style='fill:none;fill-rule:evenodd;stroke:#c99614;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' /> <path class='bond-3 atom-3 atom-4' d='M 80.4,110.6 L 87.1,113.8' style='fill:none;fill-rule:evenodd;stroke:currentColor;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' /> <path class='bond-4 atom-4 atom-5' d='M 87.1,113.8 L 103.0,103.1' style='fill:none;fill-rule:evenodd;stroke:currentColor;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' /> <path class='bond-5 atom-5 atom-6' d='M 103.0,103.1 L 109.5,106.3' style='fill:none;fill-rule:evenodd;stroke:currentColor;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' /> <path class='bond-5 atom-5 atom-6' d='M 109.5,106.3 L 116.0,109.5' style='fill:none;fill-rule:evenodd;stroke:#3b82f6;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' /> <path class='bond-6 atom-6 atom-7' d='M 124.4,108.7 L 130.2,104.8' style='fill:none;fill-rule:evenodd;stroke:#3b82f6;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' /> <path class='bond-6 atom-6 atom-7' d='M 130.2,104.8 L 136.1,100.9' style='fill:none;fill-rule:evenodd;stroke:currentColor;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' /> <path class='bond-7 atom-7 atom-8' d='M 137.6,101.6 L 137.0,94.1' style='fill:none;fill-rule:evenodd;stroke:currentColor;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' /> <path class='bond-7 atom-7 atom-8' d='M 137.0,94.1 L 136.5,86.7' style='fill:none;fill-rule:evenodd;stroke:#e05252;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' /> <path class='bond-7 atom-7 atom-8' d='M 134.7,101.8 L 134.2,94.3' style='fill:none;fill-rule:evenodd;stroke:currentColor;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' /> <path class='bond-7 atom-7 atom-8' d='M 134.2,94.3 L 133.7,86.9' style='fill:none;fill-rule:evenodd;stroke:#e05252;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' /> <path class='bond-8 atom-7 atom-9' d='M 136.1,100.9 L 153.3,109.3' style='fill:none;fill-rule:evenodd;stroke:currentColor;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' /> <path class='bond-9 atom-9 atom-10' d='M 153.3,109.3 L 169.2,98.6' style='fill:none;fill-rule:evenodd;stroke:currentColor;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' /> <path class='bond-10 atom-10 atom-11' d='M 169.2,98.6 L 175.6,101.8' style='fill:none;fill-rule:evenodd;stroke:currentColor;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' /> <path class='bond-10 atom-10 atom-11' d='M 175.6,101.8 L 182.1,105.0' style='fill:none;fill-rule:evenodd;stroke:#3b82f6;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' /> <path class='bond-11 atom-11 atom-12' d='M 190.6,104.2 L 196.4,100.3' style='fill:none;fill-rule:evenodd;stroke:#3b82f6;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' /> <path class='bond-11 atom-11 atom-12' d='M 196.4,100.3 L 202.2,96.4' style='fill:none;fill-rule:evenodd;stroke:currentColor;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' /> <path class='bond-12 atom-12 atom-13' d='M 203.7,97.1 L 203.2,89.6' style='fill:none;fill-rule:evenodd;stroke:currentColor;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' /> <path class='bond-12 atom-12 atom-13' d='M 203.2,89.6 L 202.7,82.1' style='fill:none;fill-rule:evenodd;stroke:#e05252;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' /> <path class='bond-12 atom-12 atom-13' d='M 200.9,97.3 L 200.4,89.8' style='fill:none;fill-rule:evenodd;stroke:currentColor;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' /> <path class='bond-12 atom-12 atom-13' d='M 200.4,89.8 L 199.8,82.3' style='fill:none;fill-rule:evenodd;stroke:#e05252;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' /> <path class='bond-13 atom-12 atom-14' d='M 202.2,96.4 L 219.4,104.8' style='fill:none;fill-rule:evenodd;stroke:currentColor;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' /> <path class='bond-14 atom-14 atom-15' d='M 219.4,104.8 L 220.6,111.5 L 219.2,111.6 Z' style='fill:currentColor;fill-rule:evenodd;fill-opacity:1;stroke:currentColor;stroke-width:0.5px;stroke-linecap:butt;stroke-linejoin:miter;stroke-miterlimit:10;stroke-opacity:1;' /> <path class='bond-14 atom-14 atom-15' d='M 218.9,118.4 L 221.8,118.2 L 220.6,111.5 L 219.2,111.6 Z' style='fill:#e05252;fill-rule:evenodd;fill-opacity:1;stroke:#e05252;stroke-width:0.5px;stroke-linecap:butt;stroke-linejoin:miter;stroke-miterlimit:10;stroke-opacity:1;' /> <path class='bond-15 atom-14 atom-16' d='M 219.4,104.8 L 235.3,94.1' style='fill:none;fill-rule:evenodd;stroke:currentColor;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' /> <path class='bond-16 atom-16 atom-17' d='M 235.3,94.1 L 224.6,78.2' style='fill:none;fill-rule:evenodd;stroke:currentColor;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' /> <path class='bond-17 atom-16 atom-18' d='M 235.3,94.1 L 246.0,110.0' style='fill:none;fill-rule:evenodd;stroke:currentColor;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' /> <path class='bond-18 atom-16 atom-19' d='M 235.3,94.1 L 251.2,83.4' style='fill:none;fill-rule:evenodd;stroke:currentColor;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' /> <path class='bond-19 atom-19 atom-20' d='M 251.2,83.4 L 250.7,76.3' style='fill:none;fill-rule:evenodd;stroke:currentColor;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' /> <path class='bond-19 atom-19 atom-20' d='M 250.7,76.3 L 250.3,69.3' style='fill:none;fill-rule:evenodd;stroke:#e05252;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' /> <path class='bond-20 atom-20 atom-21' d='M 254.6,61.2 L 258.2,58.7' style='fill:none;fill-rule:evenodd;stroke:#e05252;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' /> <path class='bond-20 atom-20 atom-21' d='M 258.2,58.7 L 261.9,56.2' style='fill:none;fill-rule:evenodd;stroke:#e07b24;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' /> <path class='bond-21 atom-21 atom-22' d='M 263.7,47.9 L 261.7,44.9' style='fill:none;fill-rule:evenodd;stroke:#e07b24;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' /> <path class='bond-21 atom-21 atom-22' d='M 261.7,44.9 L 259.7,41.9' style='fill:none;fill-rule:evenodd;stroke:#e05252;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' /> <path class='bond-21 atom-21 atom-22' d='M 261.3,49.5 L 259.3,46.5' style='fill:none;fill-rule:evenodd;stroke:#e07b24;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' /> <path class='bond-21 atom-21 atom-22' d='M 259.3,46.5 L 257.3,43.5' style='fill:none;fill-rule:evenodd;stroke:#e05252;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' /> <path class='bond-22 atom-21 atom-23' d='M 269.1,58.5 L 271.1,61.5' style='fill:none;fill-rule:evenodd;stroke:#e07b24;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' /> <path class='bond-22 atom-21 atom-23' d='M 271.1,61.5 L 273.2,64.6' style='fill:none;fill-rule:evenodd;stroke:#e05252;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' /> <path class='bond-23 atom-21 atom-24' d='M 269.7,51.0 L 273.4,48.5' style='fill:none;fill-rule:evenodd;stroke:#e07b24;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' /> <path class='bond-23 atom-21 atom-24' d='M 273.4,48.5 L 277.0,46.1' style='fill:none;fill-rule:evenodd;stroke:#e05252;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' /> <path class='bond-24 atom-24 atom-25' d='M 286.3,45.2 L 290.7,47.3' style='fill:none;fill-rule:evenodd;stroke:#e05252;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' /> <path class='bond-24 atom-24 atom-25' d='M 290.7,47.3 L 295.0,49.4' style='fill:none;fill-rule:evenodd;stroke:#e07b24;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' /> <path class='bond-25 atom-25 atom-26' d='M 295.2,55.6 L 293.4,59.3' style='fill:none;fill-rule:evenodd;stroke:#e07b24;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' /> <path class='bond-25 atom-25 atom-26' d='M 293.4,59.3 L 291.6,63.0' style='fill:none;fill-rule:evenodd;stroke:#e05252;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' /> <path class='bond-25 atom-25 atom-26' d='M 297.8,56.9 L 296.0,60.6' style='fill:none;fill-rule:evenodd;stroke:#e07b24;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' /> <path class='bond-25 atom-25 atom-26' d='M 296.0,60.6 L 294.2,64.3' style='fill:none;fill-rule:evenodd;stroke:#e05252;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' /> <path class='bond-26 atom-25 atom-27' d='M 301.3,46.5 L 303.1,42.8' style='fill:none;fill-rule:evenodd;stroke:#e07b24;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' /> <path class='bond-26 atom-25 atom-27' d='M 303.1,42.8 L 304.9,39.1' style='fill:none;fill-rule:evenodd;stroke:#e05252;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' /> <path class='bond-27 atom-25 atom-28' d='M 302.8,53.3 L 307.1,55.4' style='fill:none;fill-rule:evenodd;stroke:#e07b24;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' /> <path class='bond-27 atom-25 atom-28' d='M 307.1,55.4 L 311.4,57.5' style='fill:none;fill-rule:evenodd;stroke:#e05252;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' /> <path class='bond-28 atom-28 atom-29' d='M 316.4,64.8 L 316.9,71.8' style='fill:none;fill-rule:evenodd;stroke:#e05252;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' /> <path class='bond-28 atom-28 atom-29' d='M 316.9,71.8 L 317.4,78.9' style='fill:none;fill-rule:evenodd;stroke:currentColor;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' /> <path class='bond-29 atom-30 atom-29' d='M 331.3,85.3 L 331.0,85.9' style='fill:none;fill-rule:evenodd;stroke:currentColor;stroke-width:1.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' /> <path class='bond-29 atom-30 atom-29' d='M 328.0,83.3 L 327.4,84.6' style='fill:none;fill-rule:evenodd;stroke:currentColor;stroke-width:1.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' /> <path class='bond-29 atom-30 atom-29' d='M 324.8,81.3 L 323.8,83.2' style='fill:none;fill-rule:evenodd;stroke:currentColor;stroke-width:1.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' /> <path class='bond-29 atom-30 atom-29' d='M 321.5,79.3 L 320.2,81.9' style='fill:none;fill-rule:evenodd;stroke:currentColor;stroke-width:1.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' /> <path class='bond-30 atom-30 atom-31' d='M 334.6,87.3 L 335.8,94.3' style='fill:none;fill-rule:evenodd;stroke:currentColor;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' /> <path class='bond-30 atom-30 atom-31' d='M 335.8,94.3 L 337.0,101.3' style='fill:none;fill-rule:evenodd;stroke:#e05252;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' /> <path class='bond-31 atom-31 atom-32' d='M 342.5,106.8 L 349.7,107.8' style='fill:none;fill-rule:evenodd;stroke:#e05252;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' /> <path class='bond-31 atom-31 atom-32' d='M 349.7,107.8 L 356.9,108.9' style='fill:none;fill-rule:evenodd;stroke:currentColor;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' /> <path class='bond-32 atom-32 atom-33' d='M 357.9,111.9 L 358.8,111.5' style='fill:none;fill-rule:evenodd;stroke:currentColor;stroke-width:1.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' /> <path class='bond-32 atom-32 atom-33' d='M 359.0,115.0 L 360.7,114.1' style='fill:none;fill-rule:evenodd;stroke:currentColor;stroke-width:1.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' /> <path class='bond-32 atom-32 atom-33' d='M 360.1,118.0 L 362.6,116.7' style='fill:none;fill-rule:evenodd;stroke:#3b82f6;stroke-width:1.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' /> <path class='bond-33 atom-33 atom-34' d='M 363.4,130.6 L 360.4,136.8' style='fill:none;fill-rule:evenodd;stroke:#3b82f6;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' /> <path class='bond-33 atom-33 atom-34' d='M 360.4,136.8 L 357.4,143.0' style='fill:none;fill-rule:evenodd;stroke:currentColor;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' /> <path class='bond-34 atom-34 atom-35' d='M 357.4,143.0 L 362.2,147.6' style='fill:none;fill-rule:evenodd;stroke:currentColor;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' /> <path class='bond-34 atom-34 atom-35' d='M 362.2,147.6 L 366.9,152.2' style='fill:none;fill-rule:evenodd;stroke:#3b82f6;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' /> <path class='bond-34 atom-34 atom-35' d='M 360.9,142.4 L 364.9,146.2' style='fill:none;fill-rule:evenodd;stroke:currentColor;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' /> <path class='bond-34 atom-34 atom-35' d='M 364.9,146.2 L 368.9,150.1' style='fill:none;fill-rule:evenodd;stroke:#3b82f6;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' /> <path class='bond-35 atom-35 atom-36' d='M 375.4,154.1 L 381.7,150.7' style='fill:none;fill-rule:evenodd;stroke:#3b82f6;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' /> <path class='bond-35 atom-35 atom-36' d='M 381.7,150.7 L 388.1,147.3' style='fill:none;fill-rule:evenodd;stroke:currentColor;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' /> <path class='bond-36 atom-36 atom-37' d='M 388.1,147.3 L 406.1,153.9' style='fill:none;fill-rule:evenodd;stroke:currentColor;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' /> <path class='bond-36 atom-36 atom-37' d='M 390.6,145.2 L 405.5,150.6' style='fill:none;fill-rule:evenodd;stroke:currentColor;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' /> <path class='bond-37 atom-37 atom-38' d='M 406.1,153.9 L 407.3,160.9' style='fill:none;fill-rule:evenodd;stroke:currentColor;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' /> <path class='bond-37 atom-37 atom-38' d='M 407.3,160.9 L 408.5,167.9' style='fill:none;fill-rule:evenodd;stroke:#3b82f6;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' /> <path class='bond-38 atom-37 atom-39' d='M 406.1,153.9 L 411.3,149.5' style='fill:none;fill-rule:evenodd;stroke:currentColor;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' /> <path class='bond-38 atom-37 atom-39' d='M 411.3,149.5 L 416.5,145.1' style='fill:none;fill-rule:evenodd;stroke:#3b82f6;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' /> <path class='bond-39 atom-39 atom-40' d='M 419.9,136.7 L 418.7,129.7' style='fill:none;fill-rule:evenodd;stroke:#3b82f6;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' /> <path class='bond-39 atom-39 atom-40' d='M 418.7,129.7 L 417.4,122.8' style='fill:none;fill-rule:evenodd;stroke:currentColor;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' /> <path class='bond-39 atom-39 atom-40' d='M 417.1,137.2 L 416.0,131.1' style='fill:none;fill-rule:evenodd;stroke:#3b82f6;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' /> <path class='bond-39 atom-39 atom-40' d='M 416.0,131.1 L 414.9,124.9' style='fill:none;fill-rule:evenodd;stroke:currentColor;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' /> <path class='bond-40 atom-40 atom-41' d='M 417.4,122.8 L 410.6,120.2' style='fill:none;fill-rule:evenodd;stroke:currentColor;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' /> <path class='bond-40 atom-40 atom-41' d='M 410.6,120.2 L 403.7,117.7' style='fill:none;fill-rule:evenodd;stroke:#3b82f6;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' /> <path class='bond-41 atom-41 atom-42' d='M 395.2,119.7 L 390.0,124.1' style='fill:none;fill-rule:evenodd;stroke:#3b82f6;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' /> <path class='bond-41 atom-41 atom-42' d='M 390.0,124.1 L 384.8,128.5' style='fill:none;fill-rule:evenodd;stroke:currentColor;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' /> <path class='bond-41 atom-41 atom-42' d='M 397.1,121.9 L 392.5,125.8' style='fill:none;fill-rule:evenodd;stroke:#3b82f6;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' /> <path class='bond-41 atom-41 atom-42' d='M 392.5,125.8 L 387.9,129.6' style='fill:none;fill-rule:evenodd;stroke:currentColor;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' /> <path class='bond-42 atom-32 atom-43' d='M 356.9,108.9 L 365.3,91.7' style='fill:none;fill-rule:evenodd;stroke:currentColor;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' /> <path class='bond-43 atom-43 atom-44' d='M 365.3,91.7 L 371.9,89.8 L 372.2,91.2 Z' style='fill:currentColor;fill-rule:evenodd;fill-opacity:1;stroke:currentColor;stroke-width:0.5px;stroke-linecap:butt;stroke-linejoin:miter;stroke-miterlimit:10;stroke-opacity:1;' /> <path class='bond-43 atom-43 atom-44' d='M 379.1,90.7 L 378.6,87.9 L 371.9,89.8 L 372.2,91.2 Z' style='fill:#e05252;fill-rule:evenodd;fill-opacity:1;stroke:#e05252;stroke-width:0.5px;stroke-linecap:butt;stroke-linejoin:miter;stroke-miterlimit:10;stroke-opacity:1;' /> <path class='bond-44 atom-43 atom-45' d='M 365.3,91.7 L 351.5,78.3' style='fill:none;fill-rule:evenodd;stroke:currentColor;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' /> <path class='bond-45 atom-45 atom-46' d='M 351.5,78.3 L 351.8,71.6 L 353.2,71.8 Z' style='fill:currentColor;fill-rule:evenodd;fill-opacity:1;stroke:currentColor;stroke-width:0.5px;stroke-linecap:butt;stroke-linejoin:miter;stroke-miterlimit:10;stroke-opacity:1;' /> <path class='bond-45 atom-45 atom-46' d='M 354.8,65.2 L 352.0,64.8 L 351.8,71.6 L 353.2,71.8 Z' style='fill:#e05252;fill-rule:evenodd;fill-opacity:1;stroke:#e05252;stroke-width:0.5px;stroke-linecap:butt;stroke-linejoin:miter;stroke-miterlimit:10;stroke-opacity:1;' /> <path class='bond-46 atom-46 atom-47' d='M 358.9,57.5 L 363.5,55.6' style='fill:none;fill-rule:evenodd;stroke:#e05252;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' /> <path class='bond-46 atom-46 atom-47' d='M 363.5,55.6 L 368.1,53.8' style='fill:none;fill-rule:evenodd;stroke:#e07b24;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' /> <path class='bond-47 atom-47 atom-48' d='M 371.3,46.8 L 369.8,42.9' style='fill:none;fill-rule:evenodd;stroke:#e07b24;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' /> <path class='bond-47 atom-47 atom-48' d='M 369.8,42.9 L 368.2,38.9' style='fill:none;fill-rule:evenodd;stroke:#e05252;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' /> <path class='bond-47 atom-47 atom-48' d='M 368.7,47.9 L 367.1,43.9' style='fill:none;fill-rule:evenodd;stroke:#e07b24;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' /> <path class='bond-47 atom-47 atom-48' d='M 367.1,43.9 L 365.5,40.0' style='fill:none;fill-rule:evenodd;stroke:#e05252;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' /> <path class='bond-48 atom-47 atom-49' d='M 373.9,57.1 L 375.5,61.1' style='fill:none;fill-rule:evenodd;stroke:#e07b24;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' /> <path class='bond-48 atom-47 atom-49' d='M 375.5,61.1 L 377.1,65.1' style='fill:none;fill-rule:evenodd;stroke:#e05252;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' /> <path class='bond-49 atom-47 atom-50' d='M 375.9,50.7 L 380.5,48.8' style='fill:none;fill-rule:evenodd;stroke:#e07b24;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' /> <path class='bond-49 atom-47 atom-50' d='M 380.5,48.8 L 385.1,47.0' style='fill:none;fill-rule:evenodd;stroke:#e05252;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' /> <path class='bond-50 atom-45 atom-30' d='M 351.5,78.3 L 334.6,87.3' style='fill:none;fill-rule:evenodd;stroke:currentColor;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' /> <path class='bond-51 atom-42 atom-33' d='M 384.8,128.5 L 377.4,127.4' style='fill:none;fill-rule:evenodd;stroke:currentColor;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' /> <path class='bond-51 atom-42 atom-33' d='M 377.4,127.4 L 370.0,126.4' style='fill:none;fill-rule:evenodd;stroke:#3b82f6;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' /> <path class='bond-52 atom-42 atom-36' d='M 384.8,128.5 L 388.1,147.3' style='fill:none;fill-rule:evenodd;stroke:currentColor;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' /> <path d='M 53.1,115.7 L 54.0,116.1 L 54.3,115.9' style='fill:none;stroke:currentColor;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-miterlimit:10;stroke-opacity:1;' /> <path d='M 86.8,113.7 L 87.1,113.8 L 87.9,113.3' style='fill:none;stroke:currentColor;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-miterlimit:10;stroke-opacity:1;' /> <path d='M 102.2,103.7 L 103.0,103.1 L 103.3,103.3' style='fill:none;stroke:currentColor;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-miterlimit:10;stroke-opacity:1;' /> <path d='M 135.8,101.1 L 136.1,100.9 L 136.9,101.3' style='fill:none;stroke:currentColor;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-miterlimit:10;stroke-opacity:1;' /> <path d='M 152.4,108.9 L 153.3,109.3 L 154.1,108.8' style='fill:none;stroke:currentColor;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-miterlimit:10;stroke-opacity:1;' /> <path d='M 168.4,99.2 L 169.2,98.6 L 169.5,98.8' style='fill:none;stroke:currentColor;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-miterlimit:10;stroke-opacity:1;' /> <path d='M 202.0,96.6 L 202.2,96.4 L 203.1,96.8' style='fill:none;stroke:currentColor;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-miterlimit:10;stroke-opacity:1;' /> <path d='M 218.6,104.4 L 219.4,104.8 L 220.2,104.2' style='fill:none;stroke:currentColor;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-miterlimit:10;stroke-opacity:1;' /> <path d='M 250.4,83.9 L 251.2,83.4 L 251.2,83.1' style='fill:none;stroke:currentColor;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-miterlimit:10;stroke-opacity:1;' /> <path d='M 334.7,87.6 L 334.6,87.3 L 335.4,86.8' style='fill:none;stroke:currentColor;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-miterlimit:10;stroke-opacity:1;' /> <path d='M 356.5,108.8 L 356.9,108.9 L 357.3,108.0' style='fill:none;stroke:currentColor;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-miterlimit:10;stroke-opacity:1;' /> <path d='M 357.5,142.7 L 357.4,143.0 L 357.6,143.2' style='fill:none;stroke:currentColor;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-miterlimit:10;stroke-opacity:1;' /> <path d='M 417.5,123.1 L 417.4,122.8 L 417.1,122.6' style='fill:none;stroke:currentColor;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-miterlimit:10;stroke-opacity:1;' /> <path d='M 364.9,92.5 L 365.3,91.7 L 364.6,91.0' style='fill:none;stroke:currentColor;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-miterlimit:10;stroke-opacity:1;' /> <path d='M 352.2,79.0 L 351.5,78.3 L 350.7,78.8' style='fill:none;stroke:currentColor;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-miterlimit:10;stroke-opacity:1;' /> <path class='atom-2' d='M 52.8 135.2 Q 52.8 133.9, 53.5 133.2 Q 54.1 132.5, 55.3 132.5 Q 56.5 132.5, 57.2 133.2 Q 57.8 133.9, 57.8 135.2 Q 57.8 136.5, 57.1 137.3 Q 56.5 138.0, 55.3 138.0 Q 54.1 138.0, 53.5 137.3 Q 52.8 136.5, 52.8 135.2 M 55.3 137.4 Q 56.1 137.4, 56.6 136.9 Q 57.0 136.3, 57.0 135.2 Q 57.0 134.2, 56.6 133.6 Q 56.1 133.1, 55.3 133.1 Q 54.5 133.1, 54.0 133.6 Q 53.6 134.1, 53.6 135.2 Q 53.6 136.3, 54.0 136.9 Q 54.5 137.4, 55.3 137.4 ' fill='#e05252'/> <path class='atom-3' d='M 68.4 107.3 Q 68.4 107.3, 68.7 107.4 Q 68.9 107.5, 69.2 107.6 Q 69.5 107.6, 69.8 107.6 Q 70.3 107.6, 70.6 107.4 Q 70.9 107.1, 70.9 106.7 Q 70.9 106.4, 70.7 106.2 Q 70.6 106.0, 70.3 105.9 Q 70.1 105.8, 69.7 105.7 Q 69.2 105.6, 69.0 105.4 Q 68.7 105.3, 68.5 105.0 Q 68.3 104.7, 68.3 104.2 Q 68.3 103.6, 68.7 103.1 Q 69.2 102.7, 70.1 102.7 Q 70.7 102.7, 71.5 103.0 L 71.3 103.6 Q 70.6 103.3, 70.1 103.3 Q 69.6 103.3, 69.3 103.6 Q 69.0 103.8, 69.0 104.1 Q 69.0 104.4, 69.2 104.6 Q 69.3 104.8, 69.5 104.9 Q 69.8 105.0, 70.1 105.1 Q 70.6 105.3, 70.9 105.4 Q 71.2 105.6, 71.4 105.9 Q 71.6 106.2, 71.6 106.7 Q 71.6 107.5, 71.1 107.9 Q 70.6 108.3, 69.8 108.3 Q 69.3 108.3, 68.9 108.2 Q 68.6 108.1, 68.1 107.9 L 68.4 107.3 ' fill='#c99614'/> <path class='atom-6' d='M 119.0 108.9 L 120.8 111.7 Q 120.9 112.0, 121.2 112.5 Q 121.5 113.0, 121.5 113.1 L 121.5 108.9 L 122.2 108.9 L 122.2 114.3 L 121.5 114.3 L 119.6 111.1 Q 119.4 110.8, 119.1 110.3 Q 118.9 109.9, 118.8 109.8 L 118.8 114.3 L 118.1 114.3 L 118.1 108.9 L 119.0 108.9 ' fill='#3b82f6'/> <path class='atom-6' d='M 118.1 114.8 L 118.8 114.8 L 118.8 117.1 L 121.6 117.1 L 121.6 114.8 L 122.3 114.8 L 122.3 120.2 L 121.6 120.2 L 121.6 117.7 L 118.8 117.7 L 118.8 120.2 L 118.1 120.2 L 118.1 114.8 ' fill='#3b82f6'/> <path class='atom-8' d='M 132.3 81.8 Q 132.3 80.5, 132.9 79.8 Q 133.6 79.0, 134.8 79.0 Q 136.0 79.0, 136.6 79.8 Q 137.2 80.5, 137.2 81.8 Q 137.2 83.1, 136.6 83.9 Q 135.9 84.6, 134.8 84.6 Q 133.6 84.6, 132.9 83.9 Q 132.3 83.1, 132.3 81.8 M 134.8 84.0 Q 135.6 84.0, 136.0 83.4 Q 136.5 82.9, 136.5 81.8 Q 136.5 80.7, 136.0 80.2 Q 135.6 79.7, 134.8 79.7 Q 133.9 79.7, 133.5 80.2 Q 133.0 80.7, 133.0 81.8 Q 133.0 82.9, 133.5 83.4 Q 133.9 84.0, 134.8 84.0 ' fill='#e05252'/> <path class='atom-11' d='M 185.2 104.3 L 186.9 107.2 Q 187.1 107.5, 187.4 108.0 Q 187.7 108.5, 187.7 108.5 L 187.7 104.3 L 188.4 104.3 L 188.4 109.7 L 187.7 109.7 L 185.8 106.6 Q 185.5 106.2, 185.3 105.8 Q 185.1 105.4, 185.0 105.3 L 185.0 109.7 L 184.3 109.7 L 184.3 104.3 L 185.2 104.3 ' fill='#3b82f6'/> <path class='atom-11' d='M 184.2 110.3 L 185.0 110.3 L 185.0 112.6 L 187.7 112.6 L 187.7 110.3 L 188.5 110.3 L 188.5 115.7 L 187.7 115.7 L 187.7 113.2 L 185.0 113.2 L 185.0 115.7 L 184.2 115.7 L 184.2 110.3 ' fill='#3b82f6'/> <path class='atom-13' d='M 198.4 77.3 Q 198.4 76.0, 199.1 75.2 Q 199.7 74.5, 200.9 74.5 Q 202.1 74.5, 202.8 75.2 Q 203.4 76.0, 203.4 77.3 Q 203.4 78.6, 202.8 79.3 Q 202.1 80.1, 200.9 80.1 Q 199.7 80.1, 199.1 79.3 Q 198.4 78.6, 198.4 77.3 M 200.9 79.5 Q 201.8 79.5, 202.2 78.9 Q 202.7 78.4, 202.7 77.3 Q 202.7 76.2, 202.2 75.7 Q 201.8 75.1, 200.9 75.1 Q 200.1 75.1, 199.7 75.7 Q 199.2 76.2, 199.2 77.3 Q 199.2 78.4, 199.7 78.9 Q 200.1 79.5, 200.9 79.5 ' fill='#e05252'/> <path class='atom-15' d='M 218.3 123.9 Q 218.3 122.6, 218.9 121.9 Q 219.5 121.1, 220.7 121.1 Q 222.0 121.1, 222.6 121.9 Q 223.2 122.6, 223.2 123.9 Q 223.2 125.2, 222.6 126.0 Q 221.9 126.7, 220.7 126.7 Q 219.6 126.7, 218.9 126.0 Q 218.3 125.2, 218.3 123.9 M 220.7 126.1 Q 221.6 126.1, 222.0 125.5 Q 222.5 125.0, 222.5 123.9 Q 222.5 122.8, 222.0 122.3 Q 221.6 121.7, 220.7 121.7 Q 219.9 121.7, 219.5 122.3 Q 219.0 122.8, 219.0 123.9 Q 219.0 125.0, 219.5 125.5 Q 219.9 126.1, 220.7 126.1 ' fill='#e05252'/> <path class='atom-15' d='M 224.1 121.2 L 224.8 121.2 L 224.8 123.5 L 227.6 123.5 L 227.6 121.2 L 228.3 121.2 L 228.3 126.6 L 227.6 126.6 L 227.6 124.1 L 224.8 124.1 L 224.8 126.6 L 224.1 126.6 L 224.1 121.2 ' fill='#e05252'/> <path class='atom-20' d='M 247.4 64.3 Q 247.4 63.0, 248.1 62.3 Q 248.7 61.6, 249.9 61.6 Q 251.1 61.6, 251.8 62.3 Q 252.4 63.0, 252.4 64.3 Q 252.4 65.6, 251.8 66.4 Q 251.1 67.1, 249.9 67.1 Q 248.7 67.1, 248.1 66.4 Q 247.4 65.6, 247.4 64.3 M 249.9 66.5 Q 250.7 66.5, 251.2 66.0 Q 251.6 65.4, 251.6 64.3 Q 251.6 63.3, 251.2 62.7 Q 250.7 62.2, 249.9 62.2 Q 249.1 62.2, 248.6 62.7 Q 248.2 63.2, 248.2 64.3 Q 248.2 65.4, 248.6 66.0 Q 249.1 66.5, 249.9 66.5 ' fill='#e05252'/> <path class='atom-21' d='M 265.7 50.9 Q 266.6 50.9, 267.1 51.3 Q 267.5 51.7, 267.5 52.5 Q 267.5 53.2, 267.1 53.7 Q 266.6 54.1, 265.7 54.1 L 264.8 54.1 L 264.8 56.3 L 264.1 56.3 L 264.1 50.9 L 265.7 50.9 M 265.7 53.5 Q 266.2 53.5, 266.5 53.2 Q 266.8 53.0, 266.8 52.5 Q 266.8 52.0, 266.5 51.8 Q 266.2 51.5, 265.7 51.5 L 264.8 51.5 L 264.8 53.5 L 265.7 53.5 ' fill='#e07b24'/> <path class='atom-22' d='M 252.6 37.7 Q 252.6 36.4, 253.3 35.7 Q 253.9 35.0, 255.1 35.0 Q 256.3 35.0, 257.0 35.7 Q 257.6 36.4, 257.6 37.7 Q 257.6 39.1, 257.0 39.8 Q 256.3 40.6, 255.1 40.6 Q 253.9 40.6, 253.3 39.8 Q 252.6 39.1, 252.6 37.7 M 255.1 39.9 Q 255.9 39.9, 256.4 39.4 Q 256.8 38.8, 256.8 37.7 Q 256.8 36.7, 256.4 36.1 Q 255.9 35.6, 255.1 35.6 Q 254.3 35.6, 253.8 36.1 Q 253.4 36.7, 253.4 37.7 Q 253.4 38.8, 253.8 39.4 Q 254.3 39.9, 255.1 39.9 ' fill='#e05252'/> <path class='atom-23' d='M 274.0 69.5 Q 274.0 68.2, 274.6 67.5 Q 275.3 66.8, 276.5 66.8 Q 277.7 66.8, 278.3 67.5 Q 279.0 68.2, 279.0 69.5 Q 279.0 70.8, 278.3 71.6 Q 277.7 72.3, 276.5 72.3 Q 275.3 72.3, 274.6 71.6 Q 274.0 70.8, 274.0 69.5 M 276.5 71.7 Q 277.3 71.7, 277.8 71.2 Q 278.2 70.6, 278.2 69.5 Q 278.2 68.5, 277.8 67.9 Q 277.3 67.4, 276.5 67.4 Q 275.7 67.4, 275.2 67.9 Q 274.8 68.5, 274.8 69.5 Q 274.8 70.6, 275.2 71.2 Q 275.7 71.7, 276.5 71.7 ' fill='#e05252'/> <path class='atom-23' d='M 279.8 66.8 L 280.6 66.8 L 280.6 69.1 L 283.3 69.1 L 283.3 66.8 L 284.1 66.8 L 284.1 72.2 L 283.3 72.2 L 283.3 69.7 L 280.6 69.7 L 280.6 72.2 L 279.8 72.2 L 279.8 66.8 ' fill='#e05252'/> <path class='atom-24' d='M 279.2 42.9 Q 279.2 41.6, 279.9 40.9 Q 280.5 40.2, 281.7 40.2 Q 282.9 40.2, 283.5 40.9 Q 284.2 41.6, 284.2 42.9 Q 284.2 44.3, 283.5 45.0 Q 282.9 45.8, 281.7 45.8 Q 280.5 45.8, 279.9 45.0 Q 279.2 44.3, 279.2 42.9 M 281.7 45.1 Q 282.5 45.1, 283.0 44.6 Q 283.4 44.0, 283.4 42.9 Q 283.4 41.9, 283.0 41.3 Q 282.5 40.8, 281.7 40.8 Q 280.9 40.8, 280.4 41.3 Q 280.0 41.9, 280.0 42.9 Q 280.0 44.0, 280.4 44.6 Q 280.9 45.1, 281.7 45.1 ' fill='#e05252'/> <path class='atom-25' d='M 298.8 48.6 Q 299.7 48.6, 300.2 49.1 Q 300.6 49.5, 300.6 50.2 Q 300.6 51.0, 300.1 51.4 Q 299.7 51.8, 298.8 51.8 L 297.9 51.8 L 297.9 54.1 L 297.2 54.1 L 297.2 48.6 L 298.8 48.6 M 298.8 51.2 Q 299.3 51.2, 299.6 51.0 Q 299.9 50.7, 299.9 50.2 Q 299.9 49.8, 299.6 49.5 Q 299.3 49.3, 298.8 49.3 L 297.9 49.3 L 297.9 51.2 L 298.8 51.2 ' fill='#e07b24'/> <path class='atom-26' d='M 288.0 68.6 Q 288.0 67.3, 288.6 66.5 Q 289.3 65.8, 290.5 65.8 Q 291.7 65.8, 292.3 66.5 Q 293.0 67.3, 293.0 68.6 Q 293.0 69.9, 292.3 70.6 Q 291.7 71.4, 290.5 71.4 Q 289.3 71.4, 288.6 70.6 Q 288.0 69.9, 288.0 68.6 M 290.5 70.8 Q 291.3 70.8, 291.7 70.2 Q 292.2 69.7, 292.2 68.6 Q 292.2 67.5, 291.7 67.0 Q 291.3 66.4, 290.5 66.4 Q 289.6 66.4, 289.2 67.0 Q 288.8 67.5, 288.8 68.6 Q 288.8 69.7, 289.2 70.2 Q 289.6 70.8, 290.5 70.8 ' fill='#e05252'/> <path class='atom-27' d='M 304.8 34.2 Q 304.8 32.9, 305.5 32.1 Q 306.1 31.4, 307.3 31.4 Q 308.5 31.4, 309.2 32.1 Q 309.8 32.9, 309.8 34.2 Q 309.8 35.5, 309.2 36.2 Q 308.5 37.0, 307.3 37.0 Q 306.1 37.0, 305.5 36.2 Q 304.8 35.5, 304.8 34.2 M 307.3 36.4 Q 308.1 36.4, 308.6 35.8 Q 309.0 35.3, 309.0 34.2 Q 309.0 33.1, 308.6 32.6 Q 308.1 32.0, 307.3 32.0 Q 306.5 32.0, 306.0 32.6 Q 305.6 33.1, 305.6 34.2 Q 305.6 35.3, 306.0 35.8 Q 306.5 36.4, 307.3 36.4 ' fill='#e05252'/> <path class='atom-27' d='M 310.6 31.5 L 311.4 31.5 L 311.4 33.8 L 314.2 33.8 L 314.2 31.5 L 314.9 31.5 L 314.9 36.9 L 314.2 36.9 L 314.2 34.4 L 311.4 34.4 L 311.4 36.9 L 310.6 36.9 L 310.6 31.5 ' fill='#e05252'/> <path class='atom-28' d='M 313.6 59.8 Q 313.6 58.5, 314.2 57.8 Q 314.9 57.0, 316.1 57.0 Q 317.3 57.0, 317.9 57.8 Q 318.6 58.5, 318.6 59.8 Q 318.6 61.1, 317.9 61.9 Q 317.3 62.6, 316.1 62.6 Q 314.9 62.6, 314.2 61.9 Q 313.6 61.1, 313.6 59.8 M 316.1 62.0 Q 316.9 62.0, 317.4 61.4 Q 317.8 60.9, 317.8 59.8 Q 317.8 58.7, 317.4 58.2 Q 316.9 57.6, 316.1 57.6 Q 315.3 57.6, 314.8 58.2 Q 314.4 58.7, 314.4 59.8 Q 314.4 60.9, 314.8 61.4 Q 315.3 62.0, 316.1 62.0 ' fill='#e05252'/> <path class='atom-31' d='M 335.4 106.2 Q 335.4 104.9, 336.0 104.1 Q 336.7 103.4, 337.9 103.4 Q 339.1 103.4, 339.7 104.1 Q 340.4 104.9, 340.4 106.2 Q 340.4 107.5, 339.7 108.2 Q 339.1 109.0, 337.9 109.0 Q 336.7 109.0, 336.0 108.2 Q 335.4 107.5, 335.4 106.2 M 337.9 108.4 Q 338.7 108.4, 339.2 107.8 Q 339.6 107.3, 339.6 106.2 Q 339.6 105.1, 339.2 104.6 Q 338.7 104.0, 337.9 104.0 Q 337.1 104.0, 336.6 104.6 Q 336.2 105.1, 336.2 106.2 Q 336.2 107.3, 336.6 107.8 Q 337.1 108.4, 337.9 108.4 ' fill='#e05252'/> <path class='atom-33' d='M 364.6 123.1 L 366.4 125.9 Q 366.6 126.2, 366.9 126.7 Q 367.1 127.2, 367.2 127.3 L 367.2 123.1 L 367.9 123.1 L 367.9 128.5 L 367.1 128.5 L 365.2 125.3 Q 365.0 125.0, 364.8 124.6 Q 364.5 124.1, 364.5 124.0 L 364.5 128.5 L 363.8 128.5 L 363.8 123.1 L 364.6 123.1 ' fill='#3b82f6'/> <path class='atom-35' d='M 370.0 153.6 L 371.7 156.5 Q 371.9 156.7, 372.2 157.2 Q 372.5 157.8, 372.5 157.8 L 372.5 153.6 L 373.2 153.6 L 373.2 159.0 L 372.5 159.0 L 370.6 155.9 Q 370.3 155.5, 370.1 155.1 Q 369.9 154.7, 369.8 154.5 L 369.8 159.0 L 369.1 159.0 L 369.1 153.6 L 370.0 153.6 ' fill='#3b82f6'/> <path class='atom-38' d='M 408.2 170.1 L 409.9 172.9 Q 410.1 173.2, 410.4 173.7 Q 410.7 174.2, 410.7 174.3 L 410.7 170.1 L 411.4 170.1 L 411.4 175.5 L 410.7 175.5 L 408.8 172.3 Q 408.5 172.0, 408.3 171.5 Q 408.1 171.1, 408.0 171.0 L 408.0 175.5 L 407.3 175.5 L 407.3 170.1 L 408.2 170.1 ' fill='#3b82f6'/> <path class='atom-38' d='M 412.4 170.1 L 413.2 170.1 L 413.2 172.4 L 416.0 172.4 L 416.0 170.1 L 416.7 170.1 L 416.7 175.5 L 416.0 175.5 L 416.0 173.0 L 413.2 173.0 L 413.2 175.5 L 412.4 175.5 L 412.4 170.1 ' fill='#3b82f6'/> <path class='atom-38' d='M 417.8 175.3 Q 417.9 174.9, 418.2 174.8 Q 418.5 174.6, 418.9 174.6 Q 419.5 174.6, 419.8 174.9 Q 420.1 175.2, 420.1 175.7 Q 420.1 176.2, 419.7 176.7 Q 419.3 177.2, 418.5 177.8 L 420.2 177.8 L 420.2 178.2 L 417.7 178.2 L 417.7 177.8 Q 418.4 177.4, 418.8 177.0 Q 419.2 176.7, 419.4 176.3 Q 419.6 176.0, 419.6 175.7 Q 419.6 175.4, 419.4 175.2 Q 419.2 175.0, 418.9 175.0 Q 418.7 175.0, 418.5 175.1 Q 418.3 175.2, 418.1 175.5 L 417.8 175.3 ' fill='#3b82f6'/> <path class='atom-39' d='M 419.5 138.9 L 421.3 141.8 Q 421.5 142.1, 421.8 142.6 Q 422.1 143.1, 422.1 143.1 L 422.1 138.9 L 422.8 138.9 L 422.8 144.3 L 422.1 144.3 L 420.1 141.2 Q 419.9 140.8, 419.7 140.4 Q 419.5 140.0, 419.4 139.8 L 419.4 144.3 L 418.7 144.3 L 418.7 138.9 L 419.5 138.9 ' fill='#3b82f6'/> <path class='atom-41' d='M 398.3 113.5 L 400.0 116.3 Q 400.2 116.6, 400.5 117.1 Q 400.8 117.6, 400.8 117.7 L 400.8 113.5 L 401.5 113.5 L 401.5 118.9 L 400.8 118.9 L 398.9 115.7 Q 398.6 115.4, 398.4 115.0 Q 398.2 114.5, 398.1 114.4 L 398.1 118.9 L 397.4 118.9 L 397.4 113.5 L 398.3 113.5 ' fill='#3b82f6'/> <path class='atom-44' d='M 381.6 88.4 Q 381.6 87.1, 382.3 86.3 Q 382.9 85.6, 384.1 85.6 Q 385.3 85.6, 386.0 86.3 Q 386.6 87.1, 386.6 88.4 Q 386.6 89.7, 386.0 90.4 Q 385.3 91.2, 384.1 91.2 Q 382.9 91.2, 382.3 90.4 Q 381.6 89.7, 381.6 88.4 M 384.1 90.6 Q 385.0 90.6, 385.4 90.0 Q 385.9 89.5, 385.9 88.4 Q 385.9 87.3, 385.4 86.8 Q 385.0 86.2, 384.1 86.2 Q 383.3 86.2, 382.9 86.8 Q 382.4 87.3, 382.4 88.4 Q 382.4 89.5, 382.9 90.0 Q 383.3 90.6, 384.1 90.6 ' fill='#e05252'/> <path class='atom-44' d='M 387.5 85.7 L 388.2 85.7 L 388.2 88.0 L 391.0 88.0 L 391.0 85.7 L 391.7 85.7 L 391.7 91.1 L 391.0 91.1 L 391.0 88.6 L 388.2 88.6 L 388.2 91.1 L 387.5 91.1 L 387.5 85.7 ' fill='#e05252'/> <path class='atom-46' d='M 351.7 59.4 Q 351.7 58.1, 352.4 57.4 Q 353.0 56.6, 354.2 56.6 Q 355.4 56.6, 356.1 57.4 Q 356.7 58.1, 356.7 59.4 Q 356.7 60.7, 356.0 61.5 Q 355.4 62.2, 354.2 62.2 Q 353.0 62.2, 352.4 61.5 Q 351.7 60.7, 351.7 59.4 M 354.2 61.6 Q 355.0 61.6, 355.5 61.0 Q 355.9 60.5, 355.9 59.4 Q 355.9 58.3, 355.5 57.8 Q 355.0 57.2, 354.2 57.2 Q 353.4 57.2, 352.9 57.8 Q 352.5 58.3, 352.5 59.4 Q 352.5 60.5, 352.9 61.0 Q 353.4 61.6, 354.2 61.6 ' fill='#e05252'/> <path class='atom-47' d='M 371.8 49.5 Q 372.8 49.5, 373.2 49.9 Q 373.7 50.3, 373.7 51.1 Q 373.7 51.9, 373.2 52.3 Q 372.7 52.7, 371.8 52.7 L 371.0 52.7 L 371.0 54.9 L 370.2 54.9 L 370.2 49.5 L 371.8 49.5 M 371.8 52.1 Q 372.4 52.1, 372.7 51.8 Q 372.9 51.6, 372.9 51.1 Q 372.9 50.6, 372.7 50.4 Q 372.4 50.1, 371.8 50.1 L 371.0 50.1 L 371.0 52.1 L 371.8 52.1 ' fill='#e07b24'/> <path class='atom-48' d='M 362.3 34.5 Q 362.3 33.2, 363.0 32.4 Q 363.6 31.7, 364.8 31.7 Q 366.0 31.7, 366.7 32.4 Q 367.3 33.2, 367.3 34.5 Q 367.3 35.8, 366.7 36.5 Q 366.0 37.3, 364.8 37.3 Q 363.6 37.3, 363.0 36.5 Q 362.3 35.8, 362.3 34.5 M 364.8 36.7 Q 365.7 36.7, 366.1 36.1 Q 366.6 35.6, 366.6 34.5 Q 366.6 33.4, 366.1 32.9 Q 365.7 32.3, 364.8 32.3 Q 364.0 32.3, 363.5 32.9 Q 363.1 33.4, 363.1 34.5 Q 363.1 35.6, 363.5 36.1 Q 364.0 36.7, 364.8 36.7 ' fill='#e05252'/> <path class='atom-49' d='M 376.6 70.0 Q 376.6 68.7, 377.3 68.0 Q 377.9 67.2, 379.1 67.2 Q 380.3 67.2, 381.0 68.0 Q 381.6 68.7, 381.6 70.0 Q 381.6 71.3, 381.0 72.1 Q 380.3 72.8, 379.1 72.8 Q 377.9 72.8, 377.3 72.1 Q 376.6 71.3, 376.6 70.0 M 379.1 72.2 Q 379.9 72.2, 380.4 71.7 Q 380.8 71.1, 380.8 70.0 Q 380.8 68.9, 380.4 68.4 Q 379.9 67.9, 379.1 67.9 Q 378.3 67.9, 377.8 68.4 Q 377.4 68.9, 377.4 70.0 Q 377.4 71.1, 377.8 71.7 Q 378.3 72.2, 379.1 72.2 ' fill='#e05252'/> <path class='atom-49' d='M 382.5 67.3 L 383.2 67.3 L 383.2 69.6 L 386.0 69.6 L 386.0 67.3 L 386.7 67.3 L 386.7 72.7 L 386.0 72.7 L 386.0 70.2 L 383.2 70.2 L 383.2 72.7 L 382.5 72.7 L 382.5 67.3 ' fill='#e05252'/> <path class='atom-50' d='M 387.3 45.1 Q 387.3 43.8, 387.9 43.1 Q 388.5 42.3, 389.7 42.3 Q 390.9 42.3, 391.6 43.1 Q 392.2 43.8, 392.2 45.1 Q 392.2 46.4, 391.6 47.2 Q 390.9 47.9, 389.7 47.9 Q 388.5 47.9, 387.9 47.2 Q 387.3 46.4, 387.3 45.1 M 389.7 47.3 Q 390.6 47.3, 391.0 46.7 Q 391.5 46.2, 391.5 45.1 Q 391.5 44.0, 391.0 43.5 Q 390.6 42.9, 389.7 42.9 Q 388.9 42.9, 388.5 43.5 Q 388.0 44.0, 388.0 45.1 Q 388.0 46.2, 388.5 46.7 Q 388.9 47.3, 389.7 47.3 ' fill='#e05252'/> <path class='atom-50' d='M 393.1 42.4 L 393.8 42.4 L 393.8 44.7 L 396.6 44.7 L 396.6 42.4 L 397.3 42.4 L 397.3 47.8 L 396.6 47.8 L 396.6 45.3 L 393.8 45.3 L 393.8 47.8 L 393.1 47.8 L 393.1 42.4 ' fill='#e05252'/> </svg><div class="mol-cap">Acetyl-CoA: 왼쪽 끝 thioester 결합이 acetyl 기를 전달해요</div></div>
          <div class="box">
            <div class="lbl">단위 구분 한 줄 정리</div>
            <p><b>molecular weight(M<sub>r</sub>, 분자량)</b>은 ¹²C 질량의 1/12에 대한 상대 비로 <b>단위가 없고</b>, <b>molecular mass(m, 분자질량)</b>은 <b>dalton(Da)</b> 단위를 써요(1 kDa = 1,000 Da, 1 u = 1.6606 × 10⁻²⁴ g). 따라서 <i>M</i><sub>r</sub> = 18,000 Da처럼 쓰면 틀린 표기예요.</p>
          </div>`
      },
      {
        s: 1,
        kw: ["metabolome", "대사체", "metabolomics", "대사체학", "secondary metabolite", "2차 대사물", "macromolecule", "거대분자", "oligomer", "소중합체", "E. coli", "대장균 조성"],
        h: `<h2>작은 metabolome과 세포의 분자 조성</h2>
          <p>세포액에는 아미노산, nucleotide, 당, 인산 유도체 등 수천 종의 극성·하전 소분자가 녹아 있어요. 한 세포의 소분자 전체 집합을 <span class="hl">metabolome(대사체)</span>, 특정 생물 특유의 소분자를 <b>secondary metabolite(2차 대사물)</b>라 해요.</p>
          <p>분자량이 약 5,000 이상인 중합체는 <b>macromolecule(거대분자)</b>, 작은 중합체는 <b>oligomer(소중합체)</b>라 불러요.</p>
          <table class="t">
            <tr><th><i>E. coli</i> 구성성분</th><th>총중량(%)</th><th>분자 종류 수</th></tr>
            <tr><td>물</td><td>70</td><td>1</td></tr>
            <tr><td>단백질</td><td>15</td><td>3,000</td></tr>
            <tr><td>RNA / DNA</td><td>6 / 1</td><td>&gt;3,000 / 1~4</td></tr>
            <tr><td>polysaccharide(다당류) / lipid(지질)</td><td>3 / 2</td><td>20 / 50+</td></tr>
            <tr><td>monomer·중간물 / 무기이온</td><td>2 / 1</td><td>2,600 / 20</td></tr>
          </table>`
      },
      {
        s: 1,
        kw: ["proteome", "단백체", "genome", "유전체", "정보 거대분자", "polysaccharide", "다당류", "glycome", "당체", "lipid", "지질", "lipidome", "지질체", "systems biology", "시스템 생물학"],
        h: `<h2>4대 macromolecule과 omics(오믹스)의 시선</h2>
          <div class="box">
            <h3>정보 거대분자: 단백질과 핵산</h3>
            <p><b>단백질</b>은 효소, 구조 성분, 수용체, 수송체 등 가장 다양한 기능을 수행하며 전체 집합이 <b>proteome(단백체)</b>이에요. <b>핵산(DNA·RNA)</b>은 유전정보를 저장·전달하고 일부 RNA는 촉매로도 작용해요. 둘 다 소단위 서열 자체가 정보를 담고 있어요.</p>
          </div>
          <div class="box">
            <h3>polysaccharide(다당류)와 lipid(지질)</h3>
            <p><b>polysaccharide</b>는 연료 저장, 세포벽 구조, 세포 표면 인식 신호(짧은 oligosaccharide)의 세 가지 역할을 맡아요(전체 집합: <b>glycome, 당체</b>). <b>lipid</b>는 불용성 탄화수소 유도체로 막 성분, 에너지 저장, 색소, 신호 분자로 쓰여요(<b>lipidome, 지질체</b>).</p>
          </div>
          <p class="read">genomics, proteomics, glycomics, lipidomics를 통합해 외부 신호나 돌연변이에 따른 세포 전체 반응을 이해하려는 분야가 <b>systems biology(시스템 생물학)</b>예요.</p>`
      },
      {
        s: 2,
        kw: ["stereoisomer", "입체이성질체", "configuration", "위치배열", "geometric isomer", "기하이성질체", "cis", "trans", "시스", "트랜스", "maleate", "말레산", "fumarate", "퓨마르산"],
        h: `<h2>configuration(위치배열)과 cis·trans 기하이성질체</h2>
          <p>분자식과 결합 연결은 같지만 원자의 3차원 공간 배치가 다른 분자를 <span class="hl">stereoisomer(입체이성질체)</span>라 해요. 그중 <b>공유결합을 깨지 않고는 바꿀 수 없는 고정 배치</b>가 <b>configuration(위치배열)</b>이에요.</p>
          <p>configuration은 ① 회전 불가능한 <b>이중결합</b> 또는 ② <b>chiral center</b> 때문에 생겨요. 이중결합 양쪽 치환기 배치가 다른 것이 <b>cis-trans isomer(기하이성질체)</b>예요.</p>
          <div class="mol-grid">
            <div class="mol-wrap"><svg class="mol-svg" viewBox="0 0 240 145" xmlns="http://www.w3.org/2000/svg"> <path class='bond-0 atom-0 atom-1' d='M 51.5,69.2 L 66.2,69.2' style='fill:none;fill-rule:evenodd;stroke:#e05252;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' /> <path class='bond-0 atom-0 atom-1' d='M 66.2,69.2 L 81.0,69.2' style='fill:none;fill-rule:evenodd;stroke:currentColor;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' /> <path class='bond-1 atom-1 atom-2' d='M 77.6,69.2 L 84.9,81.8' style='fill:none;fill-rule:evenodd;stroke:currentColor;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' /> <path class='bond-1 atom-1 atom-2' d='M 84.9,81.8 L 92.2,94.5' style='fill:none;fill-rule:evenodd;stroke:#e05252;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' /> <path class='bond-1 atom-1 atom-2' d='M 82.7,66.3 L 89.9,78.9' style='fill:none;fill-rule:evenodd;stroke:currentColor;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' /> <path class='bond-1 atom-1 atom-2' d='M 89.9,78.9 L 97.2,91.5' style='fill:none;fill-rule:evenodd;stroke:#e05252;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' /> <path class='bond-2 atom-1 atom-3' d='M 81.0,69.2 L 100.5,35.4' style='fill:none;fill-rule:evenodd;stroke:currentColor;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' /> <path class='bond-3 atom-3 atom-4' d='M 100.5,35.4 L 139.5,35.4' style='fill:none;fill-rule:evenodd;stroke:currentColor;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' /> <path class='bond-3 atom-3 atom-4' d='M 103.9,41.3 L 136.1,41.3' style='fill:none;fill-rule:evenodd;stroke:currentColor;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' /> <path class='bond-4 atom-4 atom-5' d='M 139.5,35.4 L 159.0,69.2' style='fill:none;fill-rule:evenodd;stroke:currentColor;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' /> <path class='bond-5 atom-5 atom-6' d='M 157.3,66.3 L 150.0,78.9' style='fill:none;fill-rule:evenodd;stroke:currentColor;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' /> <path class='bond-5 atom-5 atom-6' d='M 150.0,78.9 L 142.7,91.5' style='fill:none;fill-rule:evenodd;stroke:#e05252;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' /> <path class='bond-5 atom-5 atom-6' d='M 162.4,69.2 L 155.1,81.8' style='fill:none;fill-rule:evenodd;stroke:currentColor;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' /> <path class='bond-5 atom-5 atom-6' d='M 155.1,81.8 L 147.8,94.5' style='fill:none;fill-rule:evenodd;stroke:#e05252;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' /> <path class='bond-6 atom-5 atom-7' d='M 159.0,69.2 L 173.7,69.2' style='fill:none;fill-rule:evenodd;stroke:currentColor;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' /> <path class='bond-6 atom-5 atom-7' d='M 173.7,69.2 L 188.5,69.2' style='fill:none;fill-rule:evenodd;stroke:#e05252;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' /> <path d='M 80.2,69.2 L 81.0,69.2 L 81.9,67.5' style='fill:none;stroke:currentColor;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-miterlimit:10;stroke-opacity:1;' /> <path d='M 99.5,37.1 L 100.5,35.4 L 102.4,35.4' style='fill:none;stroke:currentColor;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-miterlimit:10;stroke-opacity:1;' /> <path d='M 137.5,35.4 L 139.5,35.4 L 140.4,37.1' style='fill:none;stroke:currentColor;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-miterlimit:10;stroke-opacity:1;' /> <path d='M 158.0,67.5 L 159.0,69.2 L 159.7,69.2' style='fill:none;stroke:currentColor;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-miterlimit:10;stroke-opacity:1;' /> <path class='atom-0' d='M 26.0 63.8 L 27.5 63.8 L 27.5 68.5 L 33.1 68.5 L 33.1 63.8 L 34.6 63.8 L 34.6 74.8 L 33.1 74.8 L 33.1 69.7 L 27.5 69.7 L 27.5 74.8 L 26.0 74.8 L 26.0 63.8 ' fill='#e05252'/> <path class='atom-0' d='M 36.9 69.3 Q 36.9 66.6, 38.2 65.1 Q 39.5 63.6, 42.0 63.6 Q 44.4 63.6, 45.7 65.1 Q 47.0 66.6, 47.0 69.3 Q 47.0 71.9, 45.7 73.5 Q 44.4 75.0, 42.0 75.0 Q 39.5 75.0, 38.2 73.5 Q 36.9 72.0, 36.9 69.3 M 42.0 73.7 Q 43.7 73.7, 44.6 72.6 Q 45.5 71.5, 45.5 69.3 Q 45.5 67.1, 44.6 66.0 Q 43.7 64.9, 42.0 64.9 Q 40.3 64.9, 39.4 66.0 Q 38.5 67.1, 38.5 69.3 Q 38.5 71.5, 39.4 72.6 Q 40.3 73.7, 42.0 73.7 ' fill='#e05252'/> <path class='atom-2' d='M 95.4 103.0 Q 95.4 100.4, 96.7 98.9 Q 98.0 97.4, 100.5 97.4 Q 102.9 97.4, 104.2 98.9 Q 105.5 100.4, 105.5 103.0 Q 105.5 105.7, 104.2 107.2 Q 102.9 108.8, 100.5 108.8 Q 98.0 108.8, 96.7 107.2 Q 95.4 105.7, 95.4 103.0 M 100.5 107.5 Q 102.2 107.5, 103.1 106.4 Q 104.0 105.2, 104.0 103.0 Q 104.0 100.9, 103.1 99.8 Q 102.2 98.7, 100.5 98.7 Q 98.8 98.7, 97.9 99.8 Q 97.0 100.8, 97.0 103.0 Q 97.0 105.3, 97.9 106.4 Q 98.8 107.5, 100.5 107.5 ' fill='#e05252'/> <path class='atom-6' d='M 134.4 103.0 Q 134.4 100.4, 135.7 98.9 Q 137.0 97.4, 139.5 97.4 Q 141.9 97.4, 143.2 98.9 Q 144.5 100.4, 144.5 103.0 Q 144.5 105.7, 143.2 107.2 Q 141.9 108.8, 139.5 108.8 Q 137.0 108.8, 135.7 107.2 Q 134.4 105.7, 134.4 103.0 M 139.5 107.5 Q 141.2 107.5, 142.1 106.4 Q 143.0 105.2, 143.0 103.0 Q 143.0 100.9, 142.1 99.8 Q 141.2 98.7, 139.5 98.7 Q 137.8 98.7, 136.9 99.8 Q 136.0 100.8, 136.0 103.0 Q 136.0 105.3, 136.9 106.4 Q 137.8 107.5, 139.5 107.5 ' fill='#e05252'/> <path class='atom-7' d='M 192.9 69.3 Q 192.9 66.6, 194.2 65.1 Q 195.5 63.6, 198.0 63.6 Q 200.4 63.6, 201.7 65.1 Q 203.0 66.6, 203.0 69.3 Q 203.0 71.9, 201.7 73.5 Q 200.4 75.0, 198.0 75.0 Q 195.5 75.0, 194.2 73.5 Q 192.9 72.0, 192.9 69.3 M 198.0 73.7 Q 199.7 73.7, 200.6 72.6 Q 201.5 71.5, 201.5 69.3 Q 201.5 67.1, 200.6 66.0 Q 199.7 64.9, 198.0 64.9 Q 196.3 64.9, 195.4 66.0 Q 194.5 67.1, 194.5 69.3 Q 194.5 71.5, 195.4 72.6 Q 196.3 73.7, 198.0 73.7 ' fill='#e05252'/> <path class='atom-7' d='M 204.8 63.8 L 206.3 63.8 L 206.3 68.5 L 211.9 68.5 L 211.9 63.8 L 213.4 63.8 L 213.4 74.8 L 211.9 74.8 L 211.9 69.7 L 206.3 69.7 L 206.3 74.8 L 204.8 74.8 L 204.8 63.8 ' fill='#e05252'/> </svg><div class="mol-cap">Maleate / 말레산 (cis)</div></div>
            <div class="mol-wrap"><svg class="mol-svg" viewBox="0 0 240 145" xmlns="http://www.w3.org/2000/svg"> <path class='bond-0 atom-0 atom-1' d='M 48.4,54.7 L 58.4,63.4' style='fill:none;fill-rule:evenodd;stroke:#e05252;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' /> <path class='bond-0 atom-0 atom-1' d='M 58.4,63.4 L 68.4,72.0' style='fill:none;fill-rule:evenodd;stroke:currentColor;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' /> <path class='bond-1 atom-1 atom-2' d='M 65.8,69.8 L 62.9,84.8' style='fill:none;fill-rule:evenodd;stroke:currentColor;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' /> <path class='bond-1 atom-1 atom-2' d='M 62.9,84.8 L 60.1,99.8' style='fill:none;fill-rule:evenodd;stroke:#e05252;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' /> <path class='bond-1 atom-1 atom-2' d='M 71.6,70.9 L 68.7,85.9' style='fill:none;fill-rule:evenodd;stroke:currentColor;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' /> <path class='bond-1 atom-1 atom-2' d='M 68.7,85.9 L 65.8,100.9' style='fill:none;fill-rule:evenodd;stroke:#e05252;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' /> <path class='bond-2 atom-1 atom-3' d='M 68.4,72.0 L 105.2,59.2' style='fill:none;fill-rule:evenodd;stroke:currentColor;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' /> <path class='bond-3 atom-3 atom-4' d='M 105.2,59.2 L 134.7,84.8' style='fill:none;fill-rule:evenodd;stroke:currentColor;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' /> <path class='bond-3 atom-3 atom-4' d='M 104.0,65.9 L 130.9,89.2' style='fill:none;fill-rule:evenodd;stroke:currentColor;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' /> <path class='bond-4 atom-4 atom-5' d='M 134.7,84.8 L 171.6,72.0' style='fill:none;fill-rule:evenodd;stroke:currentColor;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' /> <path class='bond-5 atom-5 atom-6' d='M 174.1,74.2 L 177.0,59.3' style='fill:none;fill-rule:evenodd;stroke:currentColor;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' /> <path class='bond-5 atom-5 atom-6' d='M 177.0,59.3 L 179.9,44.4' style='fill:none;fill-rule:evenodd;stroke:#e05252;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' /> <path class='bond-5 atom-5 atom-6' d='M 168.4,73.1 L 171.2,58.2' style='fill:none;fill-rule:evenodd;stroke:currentColor;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' /> <path class='bond-5 atom-5 atom-6' d='M 171.2,58.2 L 174.1,43.3' style='fill:none;fill-rule:evenodd;stroke:#e05252;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' /> <path class='bond-6 atom-5 atom-7' d='M 171.6,72.0 L 181.6,80.7' style='fill:none;fill-rule:evenodd;stroke:currentColor;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' /> <path class='bond-6 atom-5 atom-7' d='M 181.6,80.7 L 191.6,89.3' style='fill:none;fill-rule:evenodd;stroke:#e05252;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' /> <path d='M 67.9,71.6 L 68.4,72.0 L 70.2,71.4' style='fill:none;stroke:currentColor;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-miterlimit:10;stroke-opacity:1;' /> <path d='M 103.4,59.9 L 105.2,59.2 L 106.7,60.5' style='fill:none;stroke:currentColor;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-miterlimit:10;stroke-opacity:1;' /> <path d='M 133.2,83.5 L 134.7,84.8 L 136.6,84.1' style='fill:none;stroke:currentColor;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-miterlimit:10;stroke-opacity:1;' /> <path d='M 169.7,72.7 L 171.6,72.0 L 172.1,72.4' style='fill:none;stroke:currentColor;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-miterlimit:10;stroke-opacity:1;' /> <path class='atom-0' d='M 22.9 41.0 L 24.4 41.0 L 24.4 45.7 L 30.1 45.7 L 30.1 41.0 L 31.6 41.0 L 31.6 52.1 L 30.1 52.1 L 30.1 47.0 L 24.4 47.0 L 24.4 52.1 L 22.9 52.1 L 22.9 41.0 ' fill='#e05252'/> <path class='atom-0' d='M 33.8 46.5 Q 33.8 43.9, 35.1 42.4 Q 36.5 40.9, 38.9 40.9 Q 41.3 40.9, 42.7 42.4 Q 44.0 43.9, 44.0 46.5 Q 44.0 49.2, 42.6 50.7 Q 41.3 52.2, 38.9 52.2 Q 36.5 52.2, 35.1 50.7 Q 33.8 49.2, 33.8 46.5 M 38.9 51.0 Q 40.6 51.0, 41.5 49.9 Q 42.4 48.7, 42.4 46.5 Q 42.4 44.3, 41.5 43.3 Q 40.6 42.1, 38.9 42.1 Q 37.2 42.1, 36.3 43.2 Q 35.4 44.3, 35.4 46.5 Q 35.4 48.7, 36.3 49.9 Q 37.2 51.0, 38.9 51.0 ' fill='#e05252'/> <path class='atom-2' d='M 55.9 110.3 Q 55.9 107.7, 57.3 106.2 Q 58.6 104.7, 61.0 104.7 Q 63.5 104.7, 64.8 106.2 Q 66.1 107.7, 66.1 110.3 Q 66.1 113.0, 64.8 114.6 Q 63.4 116.1, 61.0 116.1 Q 58.6 116.1, 57.3 114.6 Q 55.9 113.0, 55.9 110.3 M 61.0 114.8 Q 62.7 114.8, 63.6 113.7 Q 64.5 112.6, 64.5 110.3 Q 64.5 108.2, 63.6 107.1 Q 62.7 106.0, 61.0 106.0 Q 59.3 106.0, 58.4 107.1 Q 57.5 108.2, 57.5 110.3 Q 57.5 112.6, 58.4 113.7 Q 59.3 114.8, 61.0 114.8 ' fill='#e05252'/> <path class='atom-6' d='M 173.9 33.7 Q 173.9 31.1, 175.2 29.6 Q 176.5 28.1, 178.9 28.1 Q 181.4 28.1, 182.7 29.6 Q 184.0 31.1, 184.0 33.7 Q 184.0 36.4, 182.7 38.0 Q 181.4 39.5, 178.9 39.5 Q 176.5 39.5, 175.2 38.0 Q 173.9 36.4, 173.9 33.7 M 178.9 38.2 Q 180.6 38.2, 181.5 37.1 Q 182.4 36.0, 182.4 33.7 Q 182.4 31.6, 181.5 30.5 Q 180.6 29.4, 178.9 29.4 Q 177.3 29.4, 176.3 30.5 Q 175.4 31.6, 175.4 33.7 Q 175.4 36.0, 176.3 37.1 Q 177.3 38.2, 178.9 38.2 ' fill='#e05252'/> <path class='atom-7' d='M 196.0 97.6 Q 196.0 94.9, 197.3 93.4 Q 198.6 92.0, 201.0 92.0 Q 203.5 92.0, 204.8 93.4 Q 206.1 94.9, 206.1 97.6 Q 206.1 100.3, 204.8 101.8 Q 203.5 103.3, 201.0 103.3 Q 198.6 103.3, 197.3 101.8 Q 196.0 100.3, 196.0 97.6 M 201.0 102.1 Q 202.7 102.1, 203.6 100.9 Q 204.6 99.8, 204.6 97.6 Q 204.6 95.4, 203.6 94.3 Q 202.7 93.2, 201.0 93.2 Q 199.4 93.2, 198.4 94.3 Q 197.5 95.4, 197.5 97.6 Q 197.5 99.8, 198.4 100.9 Q 199.4 102.1, 201.0 102.1 ' fill='#e05252'/> <path class='atom-7' d='M 207.8 92.1 L 209.3 92.1 L 209.3 96.8 L 215.0 96.8 L 215.0 92.1 L 216.5 92.1 L 216.5 103.1 L 215.0 103.1 L 215.0 98.0 L 209.3 98.0 L 209.3 103.1 L 207.8 103.1 L 207.8 92.1 ' fill='#e05252'/> </svg><div class="mol-cap">Fumarate / 퓨마르산 (trans)</div></div>
          </div>
          <p class="read">maleate와 fumarate는 생리 온도에서 저절로 바뀌지 않으며, 효소는 두 분자를 완전히 다른 물질로 구별해요.</p>`
      },
      {
        s: 2,
        kw: ["chiral center", "손대칭 중심", "카이랄", "enantiomer", "거울상이성질체", "diastereomer", "부분입체이성질체", "racemic mixture", "라세미 혼합물", "optical activity", "광학 활성"],
        h: `<h2>chiral center: enantiomer와 diastereomer</h2>
          <p>사면체 탄소에 <b>서로 다른 4개의 치환기</b>가 붙으면 비대칭 탄소, 즉 <span class="hl">chiral center(손대칭 중심)</span>가 돼요. chiral center가 <i>n</i>개면 최대 <b>2<sup><i>n</i></sup>개</b>의 stereoisomer가 가능해요.</p>
          <div class="two">
            <div class="box brand">
              <h3>enantiomer(거울상이성질체)</h3>
              <p>왼손과 오른손처럼 서로 거울상이지만 겹치지 않는 쌍이에요. 물리·화학적 성질은 거의 같으나 평면편광을 반대 방향으로 돌려요.</p>
            </div>
            <div class="box">
              <h3>diastereomer(부분입체이성질체)</h3>
              <p>chiral center가 2개 이상일 때, 서로 거울상 관계가 아닌 stereoisomer 쌍이에요. 물리·화학적 성질도 달라요.</p>
            </div>
          </div>
          <p class="read">두 enantiomer가 같은 몰농도로 섞인 <b>racemic mixture(라세미 혼합물)</b>은 광학 활성이 상쇄돼요. 파스퇴르가 1843년 tartaric acid 결정을 분리하며 광학 활성을 처음 밝혔어요.</p>`
      },
      {
        s: 2,
        kw: ["RS system", "RS 명명법", "우선순위", "rectus", "sinister", "D L", "glyceraldehyde", "글리세르알데하이드"],
        h: `<h2>입체화학 표기: RS system 단계별 익히기</h2>
          <p>chiral center가 여러 개인 분자의 3차원 구조를 혼동 없이 적으려면 RS 명명법을 써요. 먼저 공통 치환기의 우선순위 규칙부터 확인하세요.</p>
          <div class="eq" style="font-size:calc(var(--fs) - 1px)">−OCH<sub>3</sub> &gt; −OH &gt; −NH<sub>2</sub> &gt; −COOH &gt; −CHO &gt; −CH<sub>2</sub>OH &gt; −CH<sub>3</sub> &gt; −H</div>
          <div class="steps" id="c12_rs_st">
            <div class="stp"><b>1단계 · 우선순위 부여</b><br>chiral carbon에 붙은 4개 기에 원자번호가 큰 순으로 1~4번을 매겨요.</div>
            <div class="stp"><b>2단계 · 가장 낮은 4번을 뒤로</b><br>4번 치환기(보통 −H)가 chiral carbon 뒤쪽(멀리)으로 가도록 분자를 바라봐요.</div>
            <div class="stp"><b>3단계 · 1 → 2 → 3 회전 방향 확인</b><br>시계 방향이면 <b>(R)</b>(rectus, 오른쪽), 시계 반대 방향이면 <b>(S)</b>(sinister, 왼쪽)이에요.</div>
          </div>
          <div class="wrow"><button class="wbtn stpbtn" data-for="c12_rs_st">다음 단계</button></div>`
      },
      {
        s: 2,
        kw: ["glyceraldehyde", "글리세르알데하이드", "L-glyceraldehyde", "S-glyceraldehyde", "perspective", "투시도", "ball-and-stick", "공막대", "space-filling", "공간채움"],
        h: `<h2>D/L 표기와 분자 모형의 세 가지 표현</h2>
          <p>아미노산과 단당류에서는 전통적인 <b>D/L system</b>도 널리 쓰여요. 단일 chiral center를 가진 L-glyceraldehyde는 RS 명명법으로 (S)-glyceraldehyde와 같아요.</p>
          <div class="mol-wrap"><svg class="mol-svg" viewBox="0 0 230 145" xmlns="http://www.w3.org/2000/svg"> <path class='bond-0 atom-0 atom-1' d='M 50.9,90.1 L 63.1,97.1' style='fill:none;fill-rule:evenodd;stroke:#e05252;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' /> <path class='bond-0 atom-0 atom-1' d='M 63.1,97.1 L 75.2,104.1' style='fill:none;fill-rule:evenodd;stroke:currentColor;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' /> <path class='bond-0 atom-0 atom-1' d='M 53.8,85.0 L 66.0,92.1' style='fill:none;fill-rule:evenodd;stroke:#e05252;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' /> <path class='bond-0 atom-0 atom-1' d='M 66.0,92.1 L 75.2,97.4' style='fill:none;fill-rule:evenodd;stroke:currentColor;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' /> <path class='bond-1 atom-1 atom-2' d='M 75.2,104.1 L 109.0,84.6' style='fill:none;fill-rule:evenodd;stroke:currentColor;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' /> <path class='bond-2 atom-2 atom-3' d='M 109.0,84.6 L 107.5,70.9 L 110.5,70.9 Z' style='fill:currentColor;fill-rule:evenodd;fill-opacity:1;stroke:currentColor;stroke-width:0.5px;stroke-linecap:butt;stroke-linejoin:miter;stroke-miterlimit:10;stroke-opacity:1;' /> <path class='bond-2 atom-2 atom-3' d='M 111.9,57.1 L 106.1,57.1 L 107.5,70.9 L 110.5,70.9 Z' style='fill:#e05252;fill-rule:evenodd;fill-opacity:1;stroke:#e05252;stroke-width:0.5px;stroke-linecap:butt;stroke-linejoin:miter;stroke-miterlimit:10;stroke-opacity:1;' /> <path class='bond-3 atom-2 atom-4' d='M 109.0,84.6 L 142.8,104.1' style='fill:none;fill-rule:evenodd;stroke:currentColor;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' /> <path class='bond-4 atom-4 atom-5' d='M 142.8,104.1 L 154.9,97.1' style='fill:none;fill-rule:evenodd;stroke:currentColor;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' /> <path class='bond-4 atom-4 atom-5' d='M 154.9,97.1 L 167.1,90.1' style='fill:none;fill-rule:evenodd;stroke:#e05252;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' /> <path d='M 74.6,103.8 L 75.2,104.1 L 76.9,103.2' style='fill:none;stroke:currentColor;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-miterlimit:10;stroke-opacity:1;' /> <path d='M 107.3,85.6 L 109.0,84.6 L 110.7,85.6' style='fill:none;stroke:currentColor;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-miterlimit:10;stroke-opacity:1;' /> <path d='M 141.1,103.2 L 142.8,104.1 L 143.4,103.8' style='fill:none;stroke:currentColor;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-miterlimit:10;stroke-opacity:1;' /> <path class='atom-0' d='M 37.8 82.1 Q 37.8 79.5, 39.1 78.0 Q 40.5 76.5, 42.9 76.5 Q 45.3 76.5, 46.7 78.0 Q 48.0 79.5, 48.0 82.1 Q 48.0 84.8, 46.6 86.4 Q 45.3 87.9, 42.9 87.9 Q 40.5 87.9, 39.1 86.4 Q 37.8 84.8, 37.8 82.1 M 42.9 86.6 Q 44.6 86.6, 45.5 85.5 Q 46.4 84.4, 46.4 82.1 Q 46.4 80.0, 45.5 78.9 Q 44.6 77.8, 42.9 77.8 Q 41.2 77.8, 40.3 78.9 Q 39.4 80.0, 39.4 82.1 Q 39.4 84.4, 40.3 85.5 Q 41.2 86.6, 42.9 86.6 ' fill='#e05252'/> <path class='atom-3' d='M 103.9 45.7 Q 103.9 43.0, 105.2 41.5 Q 106.5 40.1, 109.0 40.1 Q 111.4 40.1, 112.7 41.5 Q 114.1 43.0, 114.1 45.7 Q 114.1 48.4, 112.7 49.9 Q 111.4 51.4, 109.0 51.4 Q 106.6 51.4, 105.2 49.9 Q 103.9 48.4, 103.9 45.7 M 109.0 50.2 Q 110.7 50.2, 111.6 49.0 Q 112.5 47.9, 112.5 45.7 Q 112.5 43.5, 111.6 42.4 Q 110.7 41.3, 109.0 41.3 Q 107.3 41.3, 106.4 42.4 Q 105.5 43.5, 105.5 45.7 Q 105.5 47.9, 106.4 49.0 Q 107.3 50.2, 109.0 50.2 ' fill='#e05252'/> <path class='atom-3' d='M 115.8 40.2 L 117.3 40.2 L 117.3 44.9 L 122.9 44.9 L 122.9 40.2 L 124.4 40.2 L 124.4 51.2 L 122.9 51.2 L 122.9 46.1 L 117.3 46.1 L 117.3 51.2 L 115.8 51.2 L 115.8 40.2 ' fill='#e05252'/> <path class='atom-5' d='M 171.5 84.7 Q 171.5 82.0, 172.8 80.5 Q 174.1 79.1, 176.5 79.1 Q 179.0 79.1, 180.3 80.5 Q 181.6 82.0, 181.6 84.7 Q 181.6 87.4, 180.3 88.9 Q 179.0 90.4, 176.5 90.4 Q 174.1 90.4, 172.8 88.9 Q 171.5 87.4, 171.5 84.7 M 176.5 89.2 Q 178.2 89.2, 179.1 88.0 Q 180.0 86.9, 180.0 84.7 Q 180.0 82.5, 179.1 81.4 Q 178.2 80.3, 176.5 80.3 Q 174.9 80.3, 173.9 81.4 Q 173.0 82.5, 173.0 84.7 Q 173.0 86.9, 173.9 88.0 Q 174.9 89.2, 176.5 89.2 ' fill='#e05252'/> <path class='atom-5' d='M 183.3 79.2 L 184.8 79.2 L 184.8 83.9 L 190.5 83.9 L 190.5 79.2 L 192.0 79.2 L 192.0 90.2 L 190.5 90.2 L 190.5 85.1 L 184.8 85.1 L 184.8 90.2 L 183.3 90.2 L 183.3 79.2 ' fill='#e05252'/> </svg><div class="mol-cap">L-Glyceraldehyde = (S)-Glyceraldehyde</div></div>
          <table class="t">
            <tr><th>표시법</th><th>잘 보여 주는 정보</th></tr>
            <tr><td><b>perspective(투시도 쐐기)</b></td><td>진한 쐐기는 지면 앞쪽, 점선 쐐기는 지면 뒤쪽으로 뻗은 결합을 뜻해요.</td></tr>
            <tr><td><b>ball-and-stick(공막대)</b></td><td>원자 사이의 상대적 결합 길이와 결합 각도를 보여 줘요.</td></tr>
            <tr><td><b>space-filling(공간채움)</b></td><td>각 원자의 van der Waals 반지름과 실제 입체 부피를 보여 줘요.</td></tr>
          </table>`
      },
      {
        s: 3,
        w: "ethaneConf",
        kw: ["conformation", "입체형태", "ethane", "에탄", "eclipsed", "가림", "staggered", "엇갈림", "12.1 kJ/mol"],
        h: `<h2>conformation(입체형태)은 결합을 깨지 않고 회전해 바뀌어요</h2>
          <p>configuration과 달리 <span class="hl">conformation(입체형태)</span>은 단일결합의 자유 회전에 따라 생기는 공간 배치예요. ethane(CH<sub>3</sub>–CH<sub>3</sub>)의 뒤틀림 각도를 돌려 에너지 변화를 확인해 보세요.</p>
          <div class="wpanel" id="c12_eth_box">
            <div class="sl">
              <label><span>C–C 뒤틀림 각도</span><span id="c12_eth_ang">60° (staggered · 최저 에너지)</span></label>
              <input id="c12_eth_in" type="range" min="0" max="360" step="10" value="60">
            </div>
            <svg viewBox="0 0 330 114" aria-label="에탄 회전 위치에너지 곡선">
              <line x1="36" y1="90" x2="310" y2="90" stroke="var(--sub)" stroke-width="1.2"/>
              <line x1="36" y1="16" x2="36" y2="90" stroke="var(--sub)" stroke-width="1.2"/>
              <path id="c12_eth_path" fill="none" stroke="var(--brand)" stroke-width="2.5"/>
              <circle id="c12_eth_dot" cx="80" cy="84" r="6" fill="var(--bad)"/>
              <text x="25" y="25" text-anchor="end" fill="var(--sub)" font-size="10">12.1</text>
              <text x="25" y="88" text-anchor="end" fill="var(--sub)" font-size="10">0</text>
              <text x="36" y="106" text-anchor="middle" fill="var(--sub)" font-size="10">0°</text>
              <text x="125" y="106" text-anchor="middle" fill="var(--sub)" font-size="10">120°</text>
              <text x="213" y="106" text-anchor="middle" fill="var(--sub)" font-size="10">240°</text>
              <text x="302" y="106" text-anchor="middle" fill="var(--sub)" font-size="10">360°</text>
            </svg>
          </div>
          <p class="read"><b>eclipsed(가림형)</b>와 <b>staggered(엇갈림형)</b> 사이 장벽(12.1 kJ/mol)이 작아 1초에 수백만 번 전환되므로 따로 분리할 수 없어요. 단, 크거나 하전된 치환기가 붙으면 안정한 conformation이 한정돼요.</p>`
      },
      {
        s: 3,
        kw: ["stereospecificity", "입체특이성", "상보적 적합", "carvone", "카본", "aspartame", "아스파탐", "L-아미노산", "D-glucose"],
        h: `<h2>생체분자의 상호작용은 stereospecific(입체특이적)이에요</h2>
          <p>시험관에서 chiral 분자를 화학 합성하면 보통 D형과 L형이 섞여 나오지만, 살아 있는 세포는 <b>아미노산은 L형, glucose(포도당)는 D형</b> 한 가지만 만들어요. 이를 합성하고 인식하는 <b>효소 자체가 chiral 분자</b>이기 때문이에요.</p>
          <div class="mol-grid">
            <div class="mol-wrap"><svg class="mol-svg" viewBox="0 0 230 155" xmlns="http://www.w3.org/2000/svg"> <path class='bond-0 atom-0 atom-1' d='M 25.6,104.0 L 64.2,98.3' style='fill:none;fill-rule:evenodd;stroke:currentColor;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' /> <path class='bond-1 atom-1 atom-2' d='M 64.2,98.3 L 88.4,128.9' style='fill:none;fill-rule:evenodd;stroke:currentColor;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' /> <path class='bond-1 atom-1 atom-2' d='M 70.9,97.3 L 90.9,122.6' style='fill:none;fill-rule:evenodd;stroke:currentColor;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' /> <path class='bond-2 atom-2 atom-3' d='M 88.4,128.9 L 127.0,123.3' style='fill:none;fill-rule:evenodd;stroke:currentColor;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' /> <path class='bond-3 atom-3 atom-4' d='M 127.0,123.3 L 141.4,87.0' style='fill:none;fill-rule:evenodd;stroke:currentColor;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' /> <path class='bond-4 atom-4 atom-5' d='M 141.4,87.0 L 178.0,78.9 L 182.2,84.2 Z' style='fill:currentColor;fill-rule:evenodd;fill-opacity:1;stroke:currentColor;stroke-width:0.5px;stroke-linecap:butt;stroke-linejoin:miter;stroke-miterlimit:10;stroke-opacity:1;' /> <path class='bond-5 atom-5 atom-6' d='M 182.1,84.0 L 197.1,46.2' style='fill:none;fill-rule:evenodd;stroke:currentColor;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' /> <path class='bond-5 atom-5 atom-6' d='M 176.6,81.9 L 191.7,44.1' style='fill:none;fill-rule:evenodd;stroke:currentColor;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' /> <path class='bond-6 atom-5 atom-7' d='M 180.0,81.4 L 204.2,112.0' style='fill:none;fill-rule:evenodd;stroke:currentColor;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' /> <path class='bond-7 atom-4 atom-8' d='M 141.4,87.0 L 117.2,56.4' style='fill:none;fill-rule:evenodd;stroke:currentColor;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' /> <path class='bond-8 atom-8 atom-9' d='M 117.2,56.4 L 78.6,62.1' style='fill:none;fill-rule:evenodd;stroke:currentColor;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' /> <path class='bond-9 atom-9 atom-10' d='M 82.0,61.6 L 73.4,50.7' style='fill:none;fill-rule:evenodd;stroke:currentColor;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' /> <path class='bond-9 atom-9 atom-10' d='M 73.4,50.7 L 64.8,39.8' style='fill:none;fill-rule:evenodd;stroke:#e05252;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' /> <path class='bond-9 atom-9 atom-10' d='M 77.4,65.2 L 68.8,54.3' style='fill:none;fill-rule:evenodd;stroke:currentColor;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' /> <path class='bond-9 atom-9 atom-10' d='M 68.8,54.3 L 60.2,43.4' style='fill:none;fill-rule:evenodd;stroke:#e05252;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' /> <path class='bond-10 atom-9 atom-1' d='M 78.6,62.1 L 64.2,98.3' style='fill:none;fill-rule:evenodd;stroke:currentColor;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' /> <path d='M 87.2,127.4 L 88.4,128.9 L 90.3,128.6' style='fill:none;stroke:currentColor;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-miterlimit:10;stroke-opacity:1;' /> <path d='M 125.1,123.6 L 127.0,123.3 L 127.7,121.5' style='fill:none;stroke:currentColor;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-miterlimit:10;stroke-opacity:1;' /> <path d='M 140.7,88.8 L 141.4,87.0 L 140.2,85.5' style='fill:none;stroke:currentColor;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-miterlimit:10;stroke-opacity:1;' /> <path d='M 118.4,58.0 L 117.2,56.4 L 115.3,56.7' style='fill:none;stroke:currentColor;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-miterlimit:10;stroke-opacity:1;' /> <path d='M 80.6,61.8 L 78.6,62.1 L 77.9,63.9' style='fill:none;stroke:currentColor;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-miterlimit:10;stroke-opacity:1;' /> <path class='atom-10' d='M 49.4 31.5 Q 49.4 28.9, 50.7 27.4 Q 52.0 25.9, 54.5 25.9 Q 56.9 25.9, 58.2 27.4 Q 59.5 28.9, 59.5 31.5 Q 59.5 34.2, 58.2 35.7 Q 56.9 37.2, 54.5 37.2 Q 52.0 37.2, 50.7 35.7 Q 49.4 34.2, 49.4 31.5 M 54.5 36.0 Q 56.1 36.0, 57.0 34.9 Q 58.0 33.7, 58.0 31.5 Q 58.0 29.3, 57.0 28.2 Q 56.1 27.1, 54.5 27.1 Q 52.8 27.1, 51.8 28.2 Q 50.9 29.3, 50.9 31.5 Q 50.9 33.7, 51.8 34.9 Q 52.8 36.0, 54.5 36.0 ' fill='#e05252'/> </svg><div class="mol-cap">(R)-Carvone · 박하향</div></div>
            <div class="mol-wrap"><svg class="mol-svg" viewBox="0 0 230 155" xmlns="http://www.w3.org/2000/svg"> <path class='bond-0 atom-0 atom-1' d='M 25.6,104.0 L 64.2,98.3' style='fill:none;fill-rule:evenodd;stroke:currentColor;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' /> <path class='bond-1 atom-1 atom-2' d='M 64.2,98.3 L 88.4,128.9' style='fill:none;fill-rule:evenodd;stroke:currentColor;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' /> <path class='bond-1 atom-1 atom-2' d='M 70.9,97.3 L 90.9,122.6' style='fill:none;fill-rule:evenodd;stroke:currentColor;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' /> <path class='bond-2 atom-2 atom-3' d='M 88.4,128.9 L 127.0,123.3' style='fill:none;fill-rule:evenodd;stroke:currentColor;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' /> <path class='bond-3 atom-3 atom-4' d='M 127.0,123.3 L 141.4,87.0' style='fill:none;fill-rule:evenodd;stroke:currentColor;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' /> <path class='bond-4 atom-4 atom-5' d='M 144.9,86.8 L 144.9,86.2' style='fill:none;fill-rule:evenodd;stroke:currentColor;stroke-width:1.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' /> <path class='bond-4 atom-4 atom-5' d='M 148.5,86.6 L 148.3,85.4' style='fill:none;fill-rule:evenodd;stroke:currentColor;stroke-width:1.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' /> <path class='bond-4 atom-4 atom-5' d='M 152.0,86.4 L 151.8,84.6' style='fill:none;fill-rule:evenodd;stroke:currentColor;stroke-width:1.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' /> <path class='bond-4 atom-4 atom-5' d='M 155.6,86.1 L 155.3,83.8' style='fill:none;fill-rule:evenodd;stroke:currentColor;stroke-width:1.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' /> <path class='bond-4 atom-4 atom-5' d='M 159.1,85.9 L 158.7,83.0' style='fill:none;fill-rule:evenodd;stroke:currentColor;stroke-width:1.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' /> <path class='bond-4 atom-4 atom-5' d='M 162.7,85.7 L 162.2,82.2' style='fill:none;fill-rule:evenodd;stroke:currentColor;stroke-width:1.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' /> <path class='bond-4 atom-4 atom-5' d='M 166.2,85.5 L 165.6,81.4' style='fill:none;fill-rule:evenodd;stroke:currentColor;stroke-width:1.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' /> <path class='bond-4 atom-4 atom-5' d='M 169.8,85.2 L 169.1,80.6' style='fill:none;fill-rule:evenodd;stroke:currentColor;stroke-width:1.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' /> <path class='bond-4 atom-4 atom-5' d='M 173.3,85.0 L 172.6,79.8' style='fill:none;fill-rule:evenodd;stroke:currentColor;stroke-width:1.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' /> <path class='bond-4 atom-4 atom-5' d='M 176.9,84.8 L 176.0,79.0' style='fill:none;fill-rule:evenodd;stroke:currentColor;stroke-width:1.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' /> <path class='bond-5 atom-5 atom-6' d='M 182.1,84.0 L 197.1,46.2' style='fill:none;fill-rule:evenodd;stroke:currentColor;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' /> <path class='bond-5 atom-5 atom-6' d='M 176.6,81.9 L 191.7,44.1' style='fill:none;fill-rule:evenodd;stroke:currentColor;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' /> <path class='bond-6 atom-5 atom-7' d='M 180.0,81.4 L 204.2,112.0' style='fill:none;fill-rule:evenodd;stroke:currentColor;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' /> <path class='bond-7 atom-4 atom-8' d='M 141.4,87.0 L 117.2,56.4' style='fill:none;fill-rule:evenodd;stroke:currentColor;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' /> <path class='bond-8 atom-8 atom-9' d='M 117.2,56.4 L 78.6,62.1' style='fill:none;fill-rule:evenodd;stroke:currentColor;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' /> <path class='bond-9 atom-9 atom-10' d='M 82.0,61.6 L 73.4,50.7' style='fill:none;fill-rule:evenodd;stroke:currentColor;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' /> <path class='bond-9 atom-9 atom-10' d='M 73.4,50.7 L 64.8,39.8' style='fill:none;fill-rule:evenodd;stroke:#e05252;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' /> <path class='bond-9 atom-9 atom-10' d='M 77.4,65.2 L 68.8,54.3' style='fill:none;fill-rule:evenodd;stroke:currentColor;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' /> <path class='bond-9 atom-9 atom-10' d='M 68.8,54.3 L 60.2,43.4' style='fill:none;fill-rule:evenodd;stroke:#e05252;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' /> <path class='bond-10 atom-9 atom-1' d='M 78.6,62.1 L 64.2,98.3' style='fill:none;fill-rule:evenodd;stroke:currentColor;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' /> <path d='M 87.2,127.4 L 88.4,128.9 L 90.3,128.6' style='fill:none;stroke:currentColor;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-miterlimit:10;stroke-opacity:1;' /> <path d='M 125.1,123.6 L 127.0,123.3 L 127.7,121.5' style='fill:none;stroke:currentColor;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-miterlimit:10;stroke-opacity:1;' /> <path d='M 140.7,88.8 L 141.4,87.0 L 140.2,85.5' style='fill:none;stroke:currentColor;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-miterlimit:10;stroke-opacity:1;' /> <path d='M 118.4,58.0 L 117.2,56.4 L 115.3,56.7' style='fill:none;stroke:currentColor;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-miterlimit:10;stroke-opacity:1;' /> <path d='M 80.6,61.8 L 78.6,62.1 L 77.9,63.9' style='fill:none;stroke:currentColor;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-miterlimit:10;stroke-opacity:1;' /> <path class='atom-10' d='M 49.4 31.5 Q 49.4 28.9, 50.7 27.4 Q 52.0 25.9, 54.5 25.9 Q 56.9 25.9, 58.2 27.4 Q 59.5 28.9, 59.5 31.5 Q 59.5 34.2, 58.2 35.7 Q 56.9 37.2, 54.5 37.2 Q 52.0 37.2, 50.7 35.7 Q 49.4 34.2, 49.4 31.5 M 54.5 36.0 Q 56.1 36.0, 57.0 34.9 Q 58.0 33.7, 58.0 31.5 Q 58.0 29.3, 57.0 28.2 Q 56.1 27.1, 54.5 27.1 Q 52.8 27.1, 51.8 28.2 Q 50.9 29.3, 50.9 31.5 Q 50.9 33.7, 51.8 34.9 Q 52.8 36.0, 54.5 36.0 ' fill='#e05252'/> </svg><div class="mol-cap">(S)-Carvone · 캐러웨이향</div></div>
          </div>
          <p>인간의 후각·미각 수용체도 <b>stereospecificity(입체특이성)</b>를 가져요. 감미료 <b>aspartame</b>(L-aspartyl-L-phenylalanine methyl ester)은 단맛이 나지만, 두 chiral carbon 중 하나만 바뀐 L-D 이성질체는 쓴맛이 나요.</p>`
      },
      {
        s: 3,
        tag: "약학 연결",
        kw: ["citalopram", "시탈로프람", "escitalopram", "에스시탈로프람", "SSRI", "카이랄 스위치", "Celexa", "Lexapro"],
        h: `<h2>chiral 약물과 유효 용량의 절반 전략</h2>
          <div class="mol-grid">
            <div class="mol-wrap"><svg class="mol-svg" viewBox="0 0 270 165" xmlns="http://www.w3.org/2000/svg"> <path class='bond-0 atom-0 atom-1' d='M 21.6,107.5 L 30.6,104.3' style='fill:none;fill-rule:evenodd;stroke:currentColor;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' /> <path class='bond-0 atom-0 atom-1' d='M 30.6,104.3 L 39.6,101.1' style='fill:none;fill-rule:evenodd;stroke:#3b82f6;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' /> <path class='bond-1 atom-1 atom-2' d='M 46.2,92.8 L 47.9,83.8' style='fill:none;fill-rule:evenodd;stroke:#3b82f6;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' /> <path class='bond-1 atom-1 atom-2' d='M 47.9,83.8 L 49.6,74.7' style='fill:none;fill-rule:evenodd;stroke:currentColor;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' /> <path class='bond-2 atom-1 atom-3' d='M 50.6,103.9 L 57.3,109.6' style='fill:none;fill-rule:evenodd;stroke:#3b82f6;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' /> <path class='bond-2 atom-1 atom-3' d='M 57.3,109.6 L 64.0,115.4' style='fill:none;fill-rule:evenodd;stroke:currentColor;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' /> <path class='bond-3 atom-3 atom-4' d='M 64.0,115.4 L 87.4,107.1' style='fill:none;fill-rule:evenodd;stroke:currentColor;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' /> <path class='bond-4 atom-4 atom-5' d='M 87.4,107.1 L 107.9,124.6' style='fill:none;fill-rule:evenodd;stroke:currentColor;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' /> <path class='bond-5 atom-6 atom-5' d='M 129.8,115.0 L 107.9,124.6 L 104.6,121.8 Z' style='fill:currentColor;fill-rule:evenodd;fill-opacity:1;stroke:currentColor;stroke-width:0.5px;stroke-linecap:butt;stroke-linejoin:miter;stroke-miterlimit:10;stroke-opacity:1;' /> <path class='bond-6 atom-6 atom-7' d='M 129.8,115.0 L 119.1,92.5' style='fill:none;fill-rule:evenodd;stroke:currentColor;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' /> <path class='bond-7 atom-7 atom-8' d='M 119.1,92.5 L 133.2,72.0' style='fill:none;fill-rule:evenodd;stroke:currentColor;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' /> <path class='bond-8 atom-8 atom-9' d='M 133.2,72.0 L 122.6,49.5' style='fill:none;fill-rule:evenodd;stroke:currentColor;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' /> <path class='bond-8 atom-8 atom-9' d='M 129.0,71.7 L 120.1,53.1' style='fill:none;fill-rule:evenodd;stroke:currentColor;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' /> <path class='bond-9 atom-9 atom-10' d='M 122.6,49.5 L 97.7,47.5' style='fill:none;fill-rule:evenodd;stroke:currentColor;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' /> <path class='bond-10 atom-10 atom-11' d='M 97.7,47.5 L 93.9,39.5' style='fill:none;fill-rule:evenodd;stroke:currentColor;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' /> <path class='bond-10 atom-10 atom-11' d='M 93.9,39.5 L 90.1,31.4' style='fill:none;fill-rule:evenodd;stroke:#33CCCC;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' /> <path class='bond-11 atom-10 atom-12' d='M 97.7,47.5 L 83.6,68.0' style='fill:none;fill-rule:evenodd;stroke:currentColor;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' /> <path class='bond-11 atom-10 atom-12' d='M 99.6,51.4 L 87.9,68.4' style='fill:none;fill-rule:evenodd;stroke:currentColor;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' /> <path class='bond-12 atom-12 atom-13' d='M 83.6,68.0 L 94.3,90.5' style='fill:none;fill-rule:evenodd;stroke:currentColor;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' /> <path class='bond-13 atom-6 atom-14' d='M 129.8,115.0 L 132.0,123.9' style='fill:none;fill-rule:evenodd;stroke:currentColor;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' /> <path class='bond-13 atom-6 atom-14' d='M 132.0,123.9 L 134.1,132.8' style='fill:none;fill-rule:evenodd;stroke:#e05252;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' /> <path class='bond-14 atom-14 atom-15' d='M 141.7,139.7 L 151.0,140.4' style='fill:none;fill-rule:evenodd;stroke:#e05252;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' /> <path class='bond-14 atom-14 atom-15' d='M 151.0,140.4 L 160.4,141.2' style='fill:none;fill-rule:evenodd;stroke:currentColor;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' /> <path class='bond-15 atom-15 atom-16' d='M 160.4,141.2 L 170.0,118.2' style='fill:none;fill-rule:evenodd;stroke:currentColor;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' /> <path class='bond-16 atom-16 atom-17' d='M 170.0,118.2 L 193.4,109.9' style='fill:none;fill-rule:evenodd;stroke:currentColor;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' /> <path class='bond-17 atom-17 atom-18' d='M 193.4,109.9 L 198.0,85.4' style='fill:none;fill-rule:evenodd;stroke:currentColor;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' /> <path class='bond-17 atom-17 atom-18' d='M 190.2,107.1 L 193.9,86.9' style='fill:none;fill-rule:evenodd;stroke:currentColor;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' /> <path class='bond-18 atom-18 atom-19' d='M 198.0,85.4 L 221.5,77.1' style='fill:none;fill-rule:evenodd;stroke:currentColor;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' /> <path class='bond-19 atom-19 atom-20' d='M 221.5,77.1 L 230.5,74.0' style='fill:none;fill-rule:evenodd;stroke:currentColor;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' /> <path class='bond-19 atom-19 atom-20' d='M 230.5,74.0 L 239.4,70.8' style='fill:none;fill-rule:evenodd;stroke:#3b82f6;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' /> <path class='bond-19 atom-19 atom-20' d='M 220.2,73.6 L 229.2,70.4' style='fill:none;fill-rule:evenodd;stroke:currentColor;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' /> <path class='bond-19 atom-19 atom-20' d='M 229.2,70.4 L 238.2,67.3' style='fill:none;fill-rule:evenodd;stroke:#3b82f6;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' /> <path class='bond-19 atom-19 atom-20' d='M 222.7,80.7 L 231.7,77.5' style='fill:none;fill-rule:evenodd;stroke:currentColor;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' /> <path class='bond-19 atom-19 atom-20' d='M 231.7,77.5 L 240.7,74.3' style='fill:none;fill-rule:evenodd;stroke:#3b82f6;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' /> <path class='bond-20 atom-18 atom-21' d='M 198.0,85.4 L 179.1,69.2' style='fill:none;fill-rule:evenodd;stroke:currentColor;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' /> <path class='bond-21 atom-21 atom-22' d='M 179.1,69.2 L 155.6,77.5' style='fill:none;fill-rule:evenodd;stroke:currentColor;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' /> <path class='bond-21 atom-21 atom-22' d='M 178.3,73.5 L 158.9,80.3' style='fill:none;fill-rule:evenodd;stroke:currentColor;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' /> <path class='bond-22 atom-22 atom-23' d='M 155.6,77.5 L 151.1,102.0' style='fill:none;fill-rule:evenodd;stroke:currentColor;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' /> <path class='bond-23 atom-23 atom-6' d='M 151.1,102.0 L 129.8,115.0' style='fill:none;fill-rule:evenodd;stroke:currentColor;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' /> <path class='bond-24 atom-13 atom-7' d='M 94.3,90.5 L 119.1,92.5' style='fill:none;fill-rule:evenodd;stroke:currentColor;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' /> <path class='bond-24 atom-13 atom-7' d='M 96.8,87.0 L 117.3,88.6' style='fill:none;fill-rule:evenodd;stroke:currentColor;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' /> <path class='bond-25 atom-23 atom-16' d='M 151.1,102.0 L 170.0,118.2' style='fill:none;fill-rule:evenodd;stroke:currentColor;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' /> <path class='bond-25 atom-23 atom-16' d='M 155.1,100.6 L 170.8,113.9' style='fill:none;fill-rule:evenodd;stroke:currentColor;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' /> <path d='M 63.6,115.1 L 64.0,115.4 L 65.1,114.9' style='fill:none;stroke:currentColor;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-miterlimit:10;stroke-opacity:1;' /> <path d='M 86.3,107.5 L 87.4,107.1 L 88.5,107.9' style='fill:none;stroke:currentColor;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-miterlimit:10;stroke-opacity:1;' /> <path d='M 132.5,73.0 L 133.2,72.0 L 132.7,70.9' style='fill:none;stroke:currentColor;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-miterlimit:10;stroke-opacity:1;' /> <path d='M 123.1,50.7 L 122.6,49.5 L 121.3,49.4' style='fill:none;stroke:currentColor;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-miterlimit:10;stroke-opacity:1;' /> <path d='M 84.3,67.0 L 83.6,68.0 L 84.2,69.2' style='fill:none;stroke:currentColor;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-miterlimit:10;stroke-opacity:1;' /> <path d='M 93.8,89.4 L 94.3,90.5 L 95.6,90.6' style='fill:none;stroke:currentColor;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-miterlimit:10;stroke-opacity:1;' /> <path d='M 159.9,141.1 L 160.4,141.2 L 160.9,140.0' style='fill:none;stroke:currentColor;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-miterlimit:10;stroke-opacity:1;' /> <path d='M 192.3,110.3 L 193.4,109.9 L 193.7,108.7' style='fill:none;stroke:currentColor;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-miterlimit:10;stroke-opacity:1;' /> <path d='M 220.3,77.6 L 221.5,77.1 L 221.9,77.0' style='fill:none;stroke:currentColor;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-miterlimit:10;stroke-opacity:1;' /> <path d='M 180.0,70.0 L 179.1,69.2 L 177.9,69.7' style='fill:none;stroke:currentColor;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-miterlimit:10;stroke-opacity:1;' /> <path d='M 156.8,77.1 L 155.6,77.5 L 155.4,78.7' style='fill:none;stroke:currentColor;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-miterlimit:10;stroke-opacity:1;' /> <path class='atom-1' d='M 43.5 95.6 L 45.8 99.4 Q 46.0 99.7, 46.4 100.4 Q 46.8 101.1, 46.8 101.1 L 46.8 95.6 L 47.7 95.6 L 47.7 102.7 L 46.8 102.7 L 44.3 98.6 Q 44.0 98.1, 43.7 97.6 Q 43.4 97.0, 43.3 96.9 L 43.3 102.7 L 42.4 102.7 L 42.4 95.6 L 43.5 95.6 ' fill='#3b82f6'/> <path class='atom-11' d='M 85.0 21.6 L 89.2 21.6 L 89.2 22.4 L 85.9 22.4 L 85.9 24.5 L 88.8 24.5 L 88.8 25.3 L 85.9 25.3 L 85.9 28.6 L 85.0 28.6 L 85.0 21.6 ' fill='#33CCCC'/> <path class='atom-14' d='M 132.4 139.2 Q 132.4 137.5, 133.2 136.6 Q 134.0 135.6, 135.6 135.6 Q 137.2 135.6, 138.0 136.6 Q 138.8 137.5, 138.8 139.2 Q 138.8 140.9, 138.0 141.9 Q 137.1 142.8, 135.6 142.8 Q 134.1 142.8, 133.2 141.9 Q 132.4 140.9, 132.4 139.2 M 135.6 142.1 Q 136.7 142.1, 137.3 141.3 Q 137.8 140.6, 137.8 139.2 Q 137.8 137.8, 137.3 137.1 Q 136.7 136.4, 135.6 136.4 Q 134.5 136.4, 133.9 137.1 Q 133.4 137.8, 133.4 139.2 Q 133.4 140.6, 133.9 141.3 Q 134.5 142.1, 135.6 142.1 ' fill='#e05252'/> <path class='atom-20' d='M 243.4 65.3 L 245.7 69.1 Q 245.9 69.4, 246.3 70.1 Q 246.6 70.8, 246.7 70.8 L 246.7 65.3 L 247.6 65.3 L 247.6 72.4 L 246.6 72.4 L 244.2 68.3 Q 243.9 67.8, 243.6 67.3 Q 243.3 66.7, 243.2 66.6 L 243.2 72.4 L 242.3 72.4 L 242.3 65.3 L 243.4 65.3 ' fill='#3b82f6'/> </svg><div class="mol-cap">(S)-Citalopram · 치료 활성</div></div>
            <div class="mol-wrap"><svg class="mol-svg" viewBox="0 0 270 165" xmlns="http://www.w3.org/2000/svg"> <path class='bond-0 atom-0 atom-1' d='M 21.6,107.5 L 30.6,104.3' style='fill:none;fill-rule:evenodd;stroke:currentColor;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' /> <path class='bond-0 atom-0 atom-1' d='M 30.6,104.3 L 39.6,101.1' style='fill:none;fill-rule:evenodd;stroke:#3b82f6;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' /> <path class='bond-1 atom-1 atom-2' d='M 46.2,92.8 L 47.9,83.8' style='fill:none;fill-rule:evenodd;stroke:#3b82f6;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' /> <path class='bond-1 atom-1 atom-2' d='M 47.9,83.8 L 49.6,74.7' style='fill:none;fill-rule:evenodd;stroke:currentColor;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' /> <path class='bond-2 atom-1 atom-3' d='M 50.6,103.9 L 57.3,109.6' style='fill:none;fill-rule:evenodd;stroke:#3b82f6;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' /> <path class='bond-2 atom-1 atom-3' d='M 57.3,109.6 L 64.0,115.4' style='fill:none;fill-rule:evenodd;stroke:currentColor;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' /> <path class='bond-3 atom-3 atom-4' d='M 64.0,115.4 L 87.4,107.1' style='fill:none;fill-rule:evenodd;stroke:currentColor;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' /> <path class='bond-4 atom-4 atom-5' d='M 87.4,107.1 L 106.4,123.3' style='fill:none;fill-rule:evenodd;stroke:currentColor;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' /> <path class='bond-5 atom-6 atom-5' d='M 126.4,115.9 L 126.6,116.4' style='fill:none;fill-rule:evenodd;stroke:currentColor;stroke-width:1.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' /> <path class='bond-5 atom-6 atom-5' d='M 122.9,116.7 L 123.3,117.9' style='fill:none;fill-rule:evenodd;stroke:currentColor;stroke-width:1.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' /> <path class='bond-5 atom-6 atom-5' d='M 119.5,117.6 L 120.1,119.4' style='fill:none;fill-rule:evenodd;stroke:currentColor;stroke-width:1.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' /> <path class='bond-5 atom-6 atom-5' d='M 116.0,118.5 L 116.8,120.9' style='fill:none;fill-rule:evenodd;stroke:currentColor;stroke-width:1.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' /> <path class='bond-5 atom-6 atom-5' d='M 112.6,119.4 L 113.6,122.3' style='fill:none;fill-rule:evenodd;stroke:currentColor;stroke-width:1.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' /> <path class='bond-5 atom-6 atom-5' d='M 109.1,120.3 L 110.3,123.8' style='fill:none;fill-rule:evenodd;stroke:currentColor;stroke-width:1.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' /> <path class='bond-6 atom-6 atom-7' d='M 129.8,115.0 L 119.1,92.5' style='fill:none;fill-rule:evenodd;stroke:currentColor;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' /> <path class='bond-7 atom-7 atom-8' d='M 119.1,92.5 L 133.2,72.0' style='fill:none;fill-rule:evenodd;stroke:currentColor;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' /> <path class='bond-8 atom-8 atom-9' d='M 133.2,72.0 L 122.6,49.5' style='fill:none;fill-rule:evenodd;stroke:currentColor;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' /> <path class='bond-8 atom-8 atom-9' d='M 129.0,71.7 L 120.1,53.1' style='fill:none;fill-rule:evenodd;stroke:currentColor;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' /> <path class='bond-9 atom-9 atom-10' d='M 122.6,49.5 L 97.7,47.5' style='fill:none;fill-rule:evenodd;stroke:currentColor;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' /> <path class='bond-10 atom-10 atom-11' d='M 97.7,47.5 L 93.9,39.5' style='fill:none;fill-rule:evenodd;stroke:currentColor;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' /> <path class='bond-10 atom-10 atom-11' d='M 93.9,39.5 L 90.1,31.4' style='fill:none;fill-rule:evenodd;stroke:#33CCCC;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' /> <path class='bond-11 atom-10 atom-12' d='M 97.7,47.5 L 83.6,68.0' style='fill:none;fill-rule:evenodd;stroke:currentColor;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' /> <path class='bond-11 atom-10 atom-12' d='M 99.6,51.4 L 87.9,68.4' style='fill:none;fill-rule:evenodd;stroke:currentColor;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' /> <path class='bond-12 atom-12 atom-13' d='M 83.6,68.0 L 94.3,90.5' style='fill:none;fill-rule:evenodd;stroke:currentColor;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' /> <path class='bond-13 atom-6 atom-14' d='M 129.8,115.0 L 132.0,123.9' style='fill:none;fill-rule:evenodd;stroke:currentColor;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' /> <path class='bond-13 atom-6 atom-14' d='M 132.0,123.9 L 134.1,132.8' style='fill:none;fill-rule:evenodd;stroke:#e05252;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' /> <path class='bond-14 atom-14 atom-15' d='M 141.7,139.7 L 151.0,140.4' style='fill:none;fill-rule:evenodd;stroke:#e05252;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' /> <path class='bond-14 atom-14 atom-15' d='M 151.0,140.4 L 160.4,141.2' style='fill:none;fill-rule:evenodd;stroke:currentColor;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' /> <path class='bond-15 atom-15 atom-16' d='M 160.4,141.2 L 170.0,118.2' style='fill:none;fill-rule:evenodd;stroke:currentColor;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' /> <path class='bond-16 atom-16 atom-17' d='M 170.0,118.2 L 193.4,109.9' style='fill:none;fill-rule:evenodd;stroke:currentColor;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' /> <path class='bond-17 atom-17 atom-18' d='M 193.4,109.9 L 198.0,85.4' style='fill:none;fill-rule:evenodd;stroke:currentColor;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' /> <path class='bond-17 atom-17 atom-18' d='M 190.2,107.1 L 193.9,86.9' style='fill:none;fill-rule:evenodd;stroke:currentColor;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' /> <path class='bond-18 atom-18 atom-19' d='M 198.0,85.4 L 221.5,77.1' style='fill:none;fill-rule:evenodd;stroke:currentColor;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' /> <path class='bond-19 atom-19 atom-20' d='M 221.5,77.1 L 230.5,74.0' style='fill:none;fill-rule:evenodd;stroke:currentColor;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' /> <path class='bond-19 atom-19 atom-20' d='M 230.5,74.0 L 239.4,70.8' style='fill:none;fill-rule:evenodd;stroke:#3b82f6;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' /> <path class='bond-19 atom-19 atom-20' d='M 220.2,73.6 L 229.2,70.4' style='fill:none;fill-rule:evenodd;stroke:currentColor;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' /> <path class='bond-19 atom-19 atom-20' d='M 229.2,70.4 L 238.2,67.3' style='fill:none;fill-rule:evenodd;stroke:#3b82f6;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' /> <path class='bond-19 atom-19 atom-20' d='M 222.7,80.7 L 231.7,77.5' style='fill:none;fill-rule:evenodd;stroke:currentColor;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' /> <path class='bond-19 atom-19 atom-20' d='M 231.7,77.5 L 240.7,74.3' style='fill:none;fill-rule:evenodd;stroke:#3b82f6;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' /> <path class='bond-20 atom-18 atom-21' d='M 198.0,85.4 L 179.1,69.2' style='fill:none;fill-rule:evenodd;stroke:currentColor;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' /> <path class='bond-21 atom-21 atom-22' d='M 179.1,69.2 L 155.6,77.5' style='fill:none;fill-rule:evenodd;stroke:currentColor;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' /> <path class='bond-21 atom-21 atom-22' d='M 178.3,73.5 L 158.9,80.3' style='fill:none;fill-rule:evenodd;stroke:currentColor;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' /> <path class='bond-22 atom-22 atom-23' d='M 155.6,77.5 L 151.1,102.0' style='fill:none;fill-rule:evenodd;stroke:currentColor;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' /> <path class='bond-23 atom-23 atom-6' d='M 151.1,102.0 L 129.8,115.0' style='fill:none;fill-rule:evenodd;stroke:currentColor;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' /> <path class='bond-24 atom-13 atom-7' d='M 94.3,90.5 L 119.1,92.5' style='fill:none;fill-rule:evenodd;stroke:currentColor;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' /> <path class='bond-24 atom-13 atom-7' d='M 96.8,87.0 L 117.3,88.6' style='fill:none;fill-rule:evenodd;stroke:currentColor;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' /> <path class='bond-25 atom-23 atom-16' d='M 151.1,102.0 L 170.0,118.2' style='fill:none;fill-rule:evenodd;stroke:currentColor;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' /> <path class='bond-25 atom-23 atom-16' d='M 155.1,100.6 L 170.8,113.9' style='fill:none;fill-rule:evenodd;stroke:currentColor;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' /> <path d='M 63.6,115.1 L 64.0,115.4 L 65.1,114.9' style='fill:none;stroke:currentColor;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-miterlimit:10;stroke-opacity:1;' /> <path d='M 86.3,107.5 L 87.4,107.1 L 88.4,107.9' style='fill:none;stroke:currentColor;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-miterlimit:10;stroke-opacity:1;' /> <path d='M 132.5,73.0 L 133.2,72.0 L 132.7,70.9' style='fill:none;stroke:currentColor;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-miterlimit:10;stroke-opacity:1;' /> <path d='M 123.1,50.7 L 122.6,49.5 L 121.3,49.4' style='fill:none;stroke:currentColor;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-miterlimit:10;stroke-opacity:1;' /> <path d='M 84.3,67.0 L 83.6,68.0 L 84.2,69.2' style='fill:none;stroke:currentColor;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-miterlimit:10;stroke-opacity:1;' /> <path d='M 93.8,89.4 L 94.3,90.5 L 95.6,90.6' style='fill:none;stroke:currentColor;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-miterlimit:10;stroke-opacity:1;' /> <path d='M 159.9,141.1 L 160.4,141.2 L 160.9,140.0' style='fill:none;stroke:currentColor;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-miterlimit:10;stroke-opacity:1;' /> <path d='M 192.3,110.3 L 193.4,109.9 L 193.7,108.7' style='fill:none;stroke:currentColor;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-miterlimit:10;stroke-opacity:1;' /> <path d='M 220.3,77.6 L 221.5,77.1 L 221.9,77.0' style='fill:none;stroke:currentColor;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-miterlimit:10;stroke-opacity:1;' /> <path d='M 180.0,70.0 L 179.1,69.2 L 177.9,69.7' style='fill:none;stroke:currentColor;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-miterlimit:10;stroke-opacity:1;' /> <path d='M 156.8,77.1 L 155.6,77.5 L 155.4,78.7' style='fill:none;stroke:currentColor;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-miterlimit:10;stroke-opacity:1;' /> <path class='atom-1' d='M 43.5 95.6 L 45.8 99.4 Q 46.0 99.7, 46.4 100.4 Q 46.8 101.1, 46.8 101.1 L 46.8 95.6 L 47.7 95.6 L 47.7 102.7 L 46.8 102.7 L 44.3 98.6 Q 44.0 98.1, 43.7 97.6 Q 43.4 97.0, 43.3 96.9 L 43.3 102.7 L 42.4 102.7 L 42.4 95.6 L 43.5 95.6 ' fill='#3b82f6'/> <path class='atom-11' d='M 85.0 21.6 L 89.2 21.6 L 89.2 22.4 L 85.9 22.4 L 85.9 24.5 L 88.8 24.5 L 88.8 25.3 L 85.9 25.3 L 85.9 28.6 L 85.0 28.6 L 85.0 21.6 ' fill='#33CCCC'/> <path class='atom-14' d='M 132.4 139.2 Q 132.4 137.5, 133.2 136.6 Q 134.0 135.6, 135.6 135.6 Q 137.2 135.6, 138.0 136.6 Q 138.8 137.5, 138.8 139.2 Q 138.8 140.9, 138.0 141.9 Q 137.1 142.8, 135.6 142.8 Q 134.1 142.8, 133.2 141.9 Q 132.4 140.9, 132.4 139.2 M 135.6 142.1 Q 136.7 142.1, 137.3 141.3 Q 137.8 140.6, 137.8 139.2 Q 137.8 137.8, 137.3 137.1 Q 136.7 136.4, 135.6 136.4 Q 134.5 136.4, 133.9 137.1 Q 133.4 137.8, 133.4 139.2 Q 133.4 140.6, 133.9 141.3 Q 134.5 142.1, 135.6 142.1 ' fill='#e05252'/> <path class='atom-20' d='M 243.4 65.3 L 245.7 69.1 Q 245.9 69.4, 246.3 70.1 Q 246.6 70.8, 246.7 70.8 L 246.7 65.3 L 247.6 65.3 L 247.6 72.4 L 246.6 72.4 L 244.2 68.3 Q 243.9 67.8, 243.6 67.3 Q 243.3 66.7, 243.2 66.6 L 243.2 72.4 L 242.3 72.4 L 242.3 65.3 L 243.4 65.3 ' fill='#3b82f6'/> </svg><div class="mol-cap">(R)-Citalopram · 활성 없음</div></div>
          </div>
          <div class="box pharm">
            <div class="lbl">임상 약리 연결</div>
            <p>선택적 세로토닌 재흡수 저해제(SSRI)인 <b>citalopram</b>은 원래 두 enantiomer의 racemic mixture(Celexa)로 쓰였지만, 실제 치료 효과는 <b>(S)-enantiomer</b>에서만 나와요. 순수 (S)형만 정제한 <b>escitalopram(Lexapro)</b>은 유효 투약량이 racemic 제제의 절반으로 줄어들어요.</p>
          </div>`
      }
    ],
    widgets: {
      fgTabs(root) {
        const btns = [...root.querySelectorAll("[data-fg]")];
        const panels = [...root.querySelectorAll("[data-fs]")];
        if (!btns.length) return;
        const pick = key => {
          btns.forEach(b => { b.className = "wbtn " + (b.dataset.fg === key ? "on" : "ghost"); });
          panels.forEach(p => p.setAttribute("aria-hidden", p.dataset.fs === key ? "false" : "true"));
        };
        btns.forEach(b => { b.onclick = () => pick(b.dataset.fg); });
      },
      ethaneConf(root) {
        const inp = root.querySelector("#c12_eth_in");
        const angTxt = root.querySelector("#c12_eth_ang");
        const path = root.querySelector("#c12_eth_path");
        const dot = root.querySelector("#c12_eth_dot");
        if (!inp || !path) return;
        let d = "";
        for (let a = 0; a <= 360; a += 5) {
          const rad = a * Math.PI / 180;
          const e = 6.05 * (1 + Math.cos(3 * rad));
          const x = 36 + (a / 360) * 266;
          const y = 84 - (e / 12.1) * 62;
          d += (a === 0 ? "M" : "L") + x.toFixed(1) + "," + y.toFixed(1);
        }
        path.setAttribute("d", d);
        const update = () => {
          const a = Number(inp.value);
          const rad = a * Math.PI / 180;
          const e = 6.05 * (1 + Math.cos(3 * rad));
          const x = 36 + (a / 360) * 266;
          const y = 84 - (e / 12.1) * 62;
          dot.setAttribute("cx", x.toFixed(1));
          dot.setAttribute("cy", y.toFixed(1));
          const state = e > 10.5 ? "eclipsed · 최고 에너지" : e < 1.5 ? "staggered · 최저 에너지" : "중간 형태";
          angTxt.textContent = `${a}° (${state}, ${e.toFixed(1)} kJ/mol)`;
        };
        inp.oninput = update;
        update();
      }
    }
  },

  /* ═════════ 1.3 물리적 기반 ═════════ */
  {
    id: "ch01-3",
    code: "1.3",
    title: "물리적 기반",
    sub: "동적 항정상태, 자유에너지, ATP 짝짓기, 효소, 대사 조절",
    secs: [
      "동적 항정상태와 열역학",
      "자유에너지와 ATP 짝짓기",
      "Keq와 ΔG 계산",
      "효소 촉매와 대사 조절"
    ],
    cards: [
      {
        s: 0,
        cover: true,
        kw: ["물리적 기반", "thermodynamics", "열역학", "free energy", "자유에너지", "ATP", "효소"],
        h: `<div class="cover">
          <div class="badge">1.3</div>
          <h2>물리적 기반</h2>
          <p class="read">생명체가 열역학 법칙 안에서 어떻게 에너지를 얻고, 짝짓고, 효소로 반응 속도를 끌어올리는지 살펴봐요.</p>
          <div class="kw"><span>Steady State</span><span>ΔG = ΔH − TΔS</span><span>ATP Coupling</span><span>ΔG‡</span><span>Feedback Inhibition</span></div>
          <p class="read">카드 0장</p>
        </div>`
      },
      {
        s: 0,
        kw: ["dynamic steady state", "동적 항정상태", "equilibrium", "평형"],
        h: `<h2>생물은 equilibrium이 아닌 dynamic steady state에 있어요</h2>
          <p>살아 있는 세포의 내부 조성은 오랜 시간 일정해 보이지만, 사실 모든 분자가 끊임없이 합성되고 분해되는 흐름 속에 있어요.</p>
          <div class="two">
            <div class="box brand">
              <h3>dynamic steady state(동적 항정상태)</h3>
              <p>합성·섭취 속도와 분해·소비 속도가 균형을 이뤄 농도가 일정해요. 유지하려면 <b>지속적인 에너지 공급</b>이 필요해요.</p>
            </div>
            <div class="box">
              <h3>equilibrium(열역학적 평형)</h3>
              <p>에너지 공급이 끊겨 순변화가 0이 된 상태예요. 세포가 주변과 equilibrium에 이른다는 것은 곧 <b>죽음과 분해</b>를 뜻해요.</p>
            </div>
          </div>`
      },
      {
        s: 0,
        kw: ["open system", "개방계", "closed system", "폐쇄계", "isolated system", "고립계", "열역학 제1법칙", "redox", "산화환원", "전자 흐름"],
        h: `<h2>open system과 에너지 보존, 그리고 전자의 흐름</h2>
          <p><b>system(반응계)</b>과 주위 환경이 합쳐져 universe를 이뤄요. 물질·에너지를 모두 안 바꾸면 <b>isolated(고립)</b>, 에너지만 바꾸면 <b>closed(폐쇄)</b>, 둘 다 교환하면 <b>open(개방)</b> system이에요. 생명체는 <b>open system</b>이에요.</p>
          <p><b>열역학 제1법칙</b>에 따라 우주의 총 에너지는 보존되며, 세포는 화학·빛·기계·삼투·전기 에너지를 서로 변환해요. 생물계 에너지 변환의 본질은 높은 전위에서 낮은 전위로 흐르는 <b>전자 흐름(oxidation-reduction, 산화환원 반응)</b>이에요.</p>
          <div class="eq">
            6CO<sub>2</sub> + 6H<sub>2</sub>O + 빛 ⇄ C<sub>6</sub>H<sub>12</sub>O<sub>6</sub> + 6O<sub>2</sub> + 에너지
            <small>autotroph의 환원(광합성)과 heterotroph의 산화(호흡)가 O₂·CO₂ 순환으로 맞물려요</small>
          </div>`
      },
      {
        s: 0,
        kw: ["entropy", "엔트로피", "열역학 제2법칙", "Gibbs free energy", "깁스 자유에너지", "enthalpy", "엔탈피", "ΔG", "exergonic", "자유에너지감소", "endergonic", "자유에너지증가"],
        h: `<h2>열역학 제2법칙과 Gibbs free energy(ΔG)</h2>
          <p>우주의 총 무질서도, 즉 <span class="hl">entropy(엔트로피, S)</span>는 끊임없이 증가해요. 세포가 질서 있는 DNA와 단백질을 만들면 세포 안 entropy는 줄어들지만, 열을 방출하고 glucose+6O<sub>2</sub>(7분자)를 6CO<sub>2</sub>+6H<sub>2</sub>O(12분자)로 쪼개 <b>주위 환경의 entropy를 더 크게 늘려</b> 제2법칙을 만족해요.</p>
          <div class="eq">
            ΔG = ΔH − TΔS
            <small>ΔH: enthalpy(엔탈피, 방열 시 음수) · T: 절대온도(K) · ΔS: entropy 변화</small>
          </div>
          <div class="two keep">
            <div class="box brand">
              <h3>ΔG &lt; 0 (exergonic)</h3>
              <p><b>자유에너지감소</b> 반응으로, 에너지를 방출하며 자발적으로 정반응이 진행돼요.</p>
            </div>
            <div class="box gold">
              <h3>ΔG &gt; 0 (endergonic)</h3>
              <p><b>자유에너지증가</b> 반응으로, 외부 에너지 투입 없이는 진행하지 않아요.</p>
            </div>
          </div>`
      },
      {
        s: 1,
        kw: ["ATP", "adenosine triphosphate", "삼인산 아데노신", "ADP", "AMP", "phosphoanhydride bond", "인산무수결합", "Pi", "PPi", "무기 인산", "무기 이인산"],
        h: `<h2>세포의 에너지 화폐: ATP와 phosphoanhydride bond</h2>
          <p>단백질·핵산 합성 같은 <b>endergonic(ΔG &gt; 0)</b> 반응은 큰 <b>exergonic(ΔG &lt; 0)</b> 반응과 짝지어 진행해요. 그 중심 연료가 <b>ATP(adenosine triphosphate)</b>와 GTP예요.</p>
          <div class="mol-wrap"><svg class="mol-svg" viewBox="0 0 430 195" xmlns="http://www.w3.org/2000/svg"> <path class='bond-0 atom-0 atom-1' d='M 371.1,62.1 L 359.1,60.7' style='fill:none;fill-rule:evenodd;stroke:#3b82f6;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' /> <path class='bond-0 atom-0 atom-1' d='M 359.1,60.7 L 347.1,59.3' style='fill:none;fill-rule:evenodd;stroke:currentColor;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' /> <path class='bond-1 atom-1 atom-2' d='M 347.1,59.3 L 342.7,49.0' style='fill:none;fill-rule:evenodd;stroke:currentColor;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' /> <path class='bond-1 atom-1 atom-2' d='M 342.7,49.0 L 338.2,38.7' style='fill:none;fill-rule:evenodd;stroke:#3b82f6;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' /> <path class='bond-2 atom-2 atom-3' d='M 328.0,30.0 L 316.0,28.6' style='fill:none;fill-rule:evenodd;stroke:#3b82f6;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' /> <path class='bond-2 atom-2 atom-3' d='M 316.0,28.6 L 304.0,27.2' style='fill:none;fill-rule:evenodd;stroke:currentColor;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' /> <path class='bond-2 atom-2 atom-3' d='M 327.4,34.6 L 316.8,33.4' style='fill:none;fill-rule:evenodd;stroke:#3b82f6;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' /> <path class='bond-2 atom-2 atom-3' d='M 316.8,33.4 L 306.1,32.1' style='fill:none;fill-rule:evenodd;stroke:currentColor;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' /> <path class='bond-3 atom-3 atom-4' d='M 304.0,27.2 L 297.7,35.7' style='fill:none;fill-rule:evenodd;stroke:currentColor;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' /> <path class='bond-3 atom-3 atom-4' d='M 297.7,35.7 L 291.4,44.2' style='fill:none;fill-rule:evenodd;stroke:#3b82f6;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' /> <path class='bond-4 atom-4 atom-5' d='M 288.9,60.0 L 293.3,70.3' style='fill:none;fill-rule:evenodd;stroke:#3b82f6;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' /> <path class='bond-4 atom-4 atom-5' d='M 293.3,70.3 L 297.7,80.6' style='fill:none;fill-rule:evenodd;stroke:currentColor;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' /> <path class='bond-4 atom-4 atom-5' d='M 293.1,58.1 L 297.1,67.2' style='fill:none;fill-rule:evenodd;stroke:#3b82f6;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' /> <path class='bond-4 atom-4 atom-5' d='M 297.1,67.2 L 301.0,76.3' style='fill:none;fill-rule:evenodd;stroke:currentColor;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' /> <path class='bond-5 atom-5 atom-6' d='M 297.7,80.6 L 328.6,84.2' style='fill:none;fill-rule:evenodd;stroke:currentColor;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' /> <path class='bond-6 atom-6 atom-7' d='M 328.6,84.2 L 330.8,95.4' style='fill:none;fill-rule:evenodd;stroke:currentColor;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' /> <path class='bond-6 atom-6 atom-7' d='M 330.8,95.4 L 333.1,106.7' style='fill:none;fill-rule:evenodd;stroke:#3b82f6;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' /> <path class='bond-7 atom-7 atom-8' d='M 327.8,118.4 L 317.7,124.1' style='fill:none;fill-rule:evenodd;stroke:#3b82f6;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' /> <path class='bond-7 atom-7 atom-8' d='M 317.7,124.1 L 307.6,129.8' style='fill:none;fill-rule:evenodd;stroke:currentColor;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' /> <path class='bond-7 atom-7 atom-8' d='M 325.5,114.4 L 316.9,119.2' style='fill:none;fill-rule:evenodd;stroke:#3b82f6;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' /> <path class='bond-7 atom-7 atom-8' d='M 316.9,119.2 L 308.3,124.1' style='fill:none;fill-rule:evenodd;stroke:currentColor;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' /> <path class='bond-8 atom-8 atom-9' d='M 307.6,129.8 L 299.6,122.4' style='fill:none;fill-rule:evenodd;stroke:currentColor;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' /> <path class='bond-8 atom-8 atom-9' d='M 299.6,122.4 L 291.6,115.1' style='fill:none;fill-rule:evenodd;stroke:#3b82f6;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' /> <path class='bond-9 atom-10 atom-9' d='M 254.4,114.8 L 265.4,111.4 L 265.9,113.7 Z' style='fill:currentColor;fill-rule:evenodd;fill-opacity:1;stroke:currentColor;stroke-width:0.5px;stroke-linecap:butt;stroke-linejoin:miter;stroke-miterlimit:10;stroke-opacity:1;' /> <path class='bond-9 atom-10 atom-9' d='M 277.4,112.6 L 276.5,108.0 L 265.4,111.4 L 265.9,113.7 Z' style='fill:#3b82f6;fill-rule:evenodd;fill-opacity:1;stroke:#3b82f6;stroke-width:0.5px;stroke-linecap:butt;stroke-linejoin:miter;stroke-miterlimit:10;stroke-opacity:1;' /> <path class='bond-10 atom-10 atom-11' d='M 254.4,114.8 L 246.7,107.8' style='fill:none;fill-rule:evenodd;stroke:currentColor;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' /> <path class='bond-10 atom-10 atom-11' d='M 246.7,107.8 L 239.1,100.8' style='fill:none;fill-rule:evenodd;stroke:#e05252;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' /> <path class='bond-11 atom-11 atom-12' d='M 224.0,98.0 L 214.3,103.5' style='fill:none;fill-rule:evenodd;stroke:#e05252;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' /> <path class='bond-11 atom-11 atom-12' d='M 214.3,103.5 L 204.5,109.0' style='fill:none;fill-rule:evenodd;stroke:currentColor;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' /> <path class='bond-12 atom-12 atom-13' d='M 204.5,109.0 L 176.6,98.6 L 176.1,93.2 Z' style='fill:currentColor;fill-rule:evenodd;fill-opacity:1;stroke:currentColor;stroke-width:0.5px;stroke-linecap:butt;stroke-linejoin:miter;stroke-miterlimit:10;stroke-opacity:1;' /> <path class='bond-13 atom-13 atom-14' d='M 176.6,98.6 L 175.3,84.6' style='fill:none;fill-rule:evenodd;stroke:currentColor;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' /> <path class='bond-13 atom-13 atom-14' d='M 175.3,84.6 L 174.2,73.2' style='fill:none;fill-rule:evenodd;stroke:#e05252;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' /> <path class='bond-14 atom-14 atom-15' d='M 165.9,61.7 L 158.7,58.4' style='fill:none;fill-rule:evenodd;stroke:#e05252;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' /> <path class='bond-14 atom-14 atom-15' d='M 158.7,58.4 L 151.6,55.1' style='fill:none;fill-rule:evenodd;stroke:#e07b24;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' /> <path class='bond-15 atom-15 atom-16' d='M 139.5,59.1 L 136.7,65.3' style='fill:none;fill-rule:evenodd;stroke:#e07b24;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' /> <path class='bond-15 atom-15 atom-16' d='M 136.7,65.3 L 133.9,71.4' style='fill:none;fill-rule:evenodd;stroke:#e05252;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' /> <path class='bond-15 atom-15 atom-16' d='M 143.8,61.1 L 140.9,67.2' style='fill:none;fill-rule:evenodd;stroke:#e07b24;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' /> <path class='bond-15 atom-15 atom-16' d='M 140.9,67.2 L 138.1,73.4' style='fill:none;fill-rule:evenodd;stroke:#e05252;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' /> <path class='bond-16 atom-15 atom-17' d='M 148.9,44.3 L 151.7,38.2' style='fill:none;fill-rule:evenodd;stroke:#e07b24;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' /> <path class='bond-16 atom-15 atom-17' d='M 151.7,38.2 L 154.5,32.1' style='fill:none;fill-rule:evenodd;stroke:#e05252;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' /> <path class='bond-17 atom-15 atom-18' d='M 139.0,49.3 L 131.8,46.0' style='fill:none;fill-rule:evenodd;stroke:#e07b24;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' /> <path class='bond-17 atom-15 atom-18' d='M 131.8,46.0 L 124.6,42.7' style='fill:none;fill-rule:evenodd;stroke:#e05252;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' /> <path class='bond-18 atom-18 atom-19' d='M 109.5,44.6 L 103.8,48.6' style='fill:none;fill-rule:evenodd;stroke:#e05252;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' /> <path class='bond-18 atom-18 atom-19' d='M 103.8,48.6 L 98.1,52.7' style='fill:none;fill-rule:evenodd;stroke:#e07b24;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' /> <path class='bond-19 atom-19 atom-20' d='M 88.1,47.9 L 84.8,43.2' style='fill:none;fill-rule:evenodd;stroke:#e07b24;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' /> <path class='bond-19 atom-19 atom-20' d='M 84.8,43.2 L 81.5,38.6' style='fill:none;fill-rule:evenodd;stroke:#e05252;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' /> <path class='bond-19 atom-19 atom-20' d='M 84.3,50.6 L 81.0,45.9' style='fill:none;fill-rule:evenodd;stroke:#e07b24;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' /> <path class='bond-19 atom-19 atom-20' d='M 81.0,45.9 L 77.7,41.3' style='fill:none;fill-rule:evenodd;stroke:#e05252;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' /> <path class='bond-20 atom-19 atom-21' d='M 97.4,65.1 L 100.7,69.8' style='fill:none;fill-rule:evenodd;stroke:#e07b24;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' /> <path class='bond-20 atom-19 atom-21' d='M 100.7,69.8 L 104.1,74.5' style='fill:none;fill-rule:evenodd;stroke:#e05252;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' /> <path class='bond-21 atom-19 atom-22' d='M 85.5,61.6 L 79.7,65.7' style='fill:none;fill-rule:evenodd;stroke:#e07b24;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' /> <path class='bond-21 atom-19 atom-22' d='M 79.7,65.7 L 74.0,69.7' style='fill:none;fill-rule:evenodd;stroke:#e05252;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' /> <path class='bond-22 atom-22 atom-23' d='M 67.2,83.2 L 67.9,90.6' style='fill:none;fill-rule:evenodd;stroke:#e05252;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' /> <path class='bond-22 atom-22 atom-23' d='M 67.9,90.6 L 68.6,98.1' style='fill:none;fill-rule:evenodd;stroke:#e07b24;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' /> <path class='bond-23 atom-23 atom-24' d='M 62.8,104.2 L 54.3,105.0' style='fill:none;fill-rule:evenodd;stroke:#e07b24;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' /> <path class='bond-23 atom-23 atom-24' d='M 54.3,105.0 L 45.8,105.8' style='fill:none;fill-rule:evenodd;stroke:#e05252;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' /> <path class='bond-23 atom-23 atom-24' d='M 63.2,108.9 L 54.7,109.7' style='fill:none;fill-rule:evenodd;stroke:#e07b24;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' /> <path class='bond-23 atom-23 atom-24' d='M 54.7,109.7 L 46.2,110.5' style='fill:none;fill-rule:evenodd;stroke:#e05252;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' /> <path class='bond-24 atom-23 atom-25' d='M 75.6,105.4 L 84.2,104.6' style='fill:none;fill-rule:evenodd;stroke:#e07b24;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' /> <path class='bond-24 atom-23 atom-25' d='M 84.2,104.6 L 92.7,103.8' style='fill:none;fill-rule:evenodd;stroke:#e05252;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' /> <path class='bond-25 atom-23 atom-26' d='M 70.1,113.9 L 70.8,121.4' style='fill:none;fill-rule:evenodd;stroke:#e07b24;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' /> <path class='bond-25 atom-23 atom-26' d='M 70.8,121.4 L 71.5,128.9' style='fill:none;fill-rule:evenodd;stroke:#e05252;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' /> <path class='bond-26 atom-12 atom-27' d='M 204.5,109.0 L 210.6,139.4' style='fill:none;fill-rule:evenodd;stroke:currentColor;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' /> <path class='bond-27 atom-27 atom-28' d='M 208.4,142.5 L 207.7,141.9' style='fill:none;fill-rule:evenodd;stroke:currentColor;stroke-width:1.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' /> <path class='bond-27 atom-27 atom-28' d='M 206.2,145.6 L 204.8,144.3' style='fill:none;fill-rule:evenodd;stroke:currentColor;stroke-width:1.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' /> <path class='bond-27 atom-27 atom-28' d='M 204.0,148.7 L 201.9,146.8' style='fill:none;fill-rule:evenodd;stroke:#e05252;stroke-width:1.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' /> <path class='bond-27 atom-27 atom-28' d='M 201.8,151.7 L 199.0,149.2' style='fill:none;fill-rule:evenodd;stroke:#e05252;stroke-width:1.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' /> <path class='bond-27 atom-27 atom-28' d='M 199.6,154.8 L 196.1,151.7' style='fill:none;fill-rule:evenodd;stroke:#e05252;stroke-width:1.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' /> <path class='bond-28 atom-27 atom-29' d='M 210.6,139.4 L 241.4,143.0' style='fill:none;fill-rule:evenodd;stroke:currentColor;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' /> <path class='bond-29 atom-29 atom-30' d='M 243.4,145.8 L 242.8,146.2' style='fill:none;fill-rule:evenodd;stroke:currentColor;stroke-width:1.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' /> <path class='bond-29 atom-29 atom-30' d='M 245.5,148.7 L 244.1,149.4' style='fill:none;fill-rule:evenodd;stroke:currentColor;stroke-width:1.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' /> <path class='bond-29 atom-29 atom-30' d='M 247.5,151.5 L 245.5,152.6' style='fill:none;fill-rule:evenodd;stroke:currentColor;stroke-width:1.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' /> <path class='bond-29 atom-29 atom-30' d='M 249.5,154.3 L 246.8,155.8' style='fill:none;fill-rule:evenodd;stroke:#e05252;stroke-width:1.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' /> <path class='bond-29 atom-29 atom-30' d='M 251.6,157.1 L 248.2,159.0' style='fill:none;fill-rule:evenodd;stroke:#e05252;stroke-width:1.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' /> <path class='bond-29 atom-29 atom-30' d='M 253.6,160.0 L 249.5,162.2' style='fill:none;fill-rule:evenodd;stroke:#e05252;stroke-width:1.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' /> <path class='bond-30 atom-6 atom-1' d='M 328.6,84.2 L 347.1,59.3' style='fill:none;fill-rule:evenodd;stroke:currentColor;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' /> <path class='bond-30 atom-6 atom-1' d='M 326.4,79.2 L 341.8,58.7' style='fill:none;fill-rule:evenodd;stroke:currentColor;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' /> <path class='bond-31 atom-29 atom-10' d='M 241.4,143.0 L 254.4,114.8' style='fill:none;fill-rule:evenodd;stroke:currentColor;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' /> <path class='bond-32 atom-9 atom-5' d='M 288.4,100.8 L 293.1,90.7' style='fill:none;fill-rule:evenodd;stroke:#3b82f6;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' /> <path class='bond-32 atom-9 atom-5' d='M 293.1,90.7 L 297.7,80.6' style='fill:none;fill-rule:evenodd;stroke:currentColor;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' /> <path d='M 304.6,27.3 L 304.0,27.2 L 303.7,27.6' style='fill:none;stroke:currentColor;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-miterlimit:10;stroke-opacity:1;' /> <path d='M 308.1,129.5 L 307.6,129.8 L 307.2,129.4' style='fill:none;stroke:currentColor;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-miterlimit:10;stroke-opacity:1;' /> <path d='M 254.0,114.5 L 254.4,114.8 L 253.7,116.2' style='fill:none;stroke:currentColor;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-miterlimit:10;stroke-opacity:1;' /> <path d='M 205.0,108.7 L 204.5,109.0 L 204.8,110.5' style='fill:none;stroke:currentColor;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-miterlimit:10;stroke-opacity:1;' /> <path d='M 210.3,137.9 L 210.6,139.4 L 212.1,139.6' style='fill:none;stroke:currentColor;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-miterlimit:10;stroke-opacity:1;' /> <path d='M 239.9,142.8 L 241.4,143.0 L 242.1,141.6' style='fill:none;stroke:currentColor;stroke-width:2.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-miterlimit:10;stroke-opacity:1;' /> <path class='atom-0' d='M 376.0 58.5 L 378.8 63.2 Q 379.1 63.6, 379.6 64.5 Q 380.0 65.3, 380.1 65.3 L 380.1 58.5 L 381.2 58.5 L 381.2 67.3 L 380.0 67.3 L 376.9 62.2 Q 376.6 61.6, 376.2 60.9 Q 375.8 60.3, 375.7 60.0 L 375.7 67.3 L 374.6 67.3 L 374.6 58.5 L 376.0 58.5 ' fill='#3b82f6'/> <path class='atom-0' d='M 382.9 58.5 L 384.1 58.5 L 384.1 62.3 L 388.6 62.3 L 388.6 58.5 L 389.8 58.5 L 389.8 67.3 L 388.6 67.3 L 388.6 63.2 L 384.1 63.2 L 384.1 67.3 L 382.9 67.3 L 382.9 58.5 ' fill='#3b82f6'/> <path class='atom-0' d='M 391.5 67.0 Q 391.7 66.4, 392.2 66.1 Q 392.7 65.8, 393.4 65.8 Q 394.3 65.8, 394.8 66.3 Q 395.3 66.8, 395.3 67.6 Q 395.3 68.5, 394.7 69.3 Q 394.0 70.1, 392.7 71.0 L 395.4 71.0 L 395.4 71.7 L 391.5 71.7 L 391.5 71.1 Q 392.6 70.4, 393.2 69.8 Q 393.9 69.2, 394.2 68.7 Q 394.5 68.2, 394.5 67.7 Q 394.5 67.1, 394.2 66.8 Q 393.9 66.5, 393.4 66.5 Q 393.0 66.5, 392.7 66.7 Q 392.4 66.9, 392.1 67.3 L 391.5 67.0 ' fill='#3b82f6'/> <path class='atom-2' d='M 332.9 26.4 L 335.8 31.1 Q 336.0 31.5, 336.5 32.4 Q 337.0 33.2, 337.0 33.2 L 337.0 26.4 L 338.1 26.4 L 338.1 35.2 L 336.9 35.2 L 333.9 30.1 Q 333.5 29.5, 333.1 28.8 Q 332.7 28.2, 332.6 27.9 L 332.6 35.2 L 331.5 35.2 L 331.5 26.4 L 332.9 26.4 ' fill='#3b82f6'/> <path class='atom-4' d='M 283.5 47.7 L 286.4 52.3 Q 286.7 52.8, 287.2 53.6 Q 287.6 54.5, 287.6 54.5 L 287.6 47.7 L 288.8 47.7 L 288.8 56.5 L 287.6 56.5 L 284.5 51.4 Q 284.1 50.8, 283.8 50.1 Q 283.4 49.4, 283.3 49.2 L 283.3 56.5 L 282.1 56.5 L 282.1 47.7 L 283.5 47.7 ' fill='#3b82f6'/> <path class='atom-7' d='M 332.7 110.2 L 335.6 114.9 Q 335.9 115.3, 336.3 116.1 Q 336.8 117.0, 336.8 117.0 L 336.8 110.2 L 338.0 110.2 L 338.0 119.0 L 336.8 119.0 L 333.7 113.9 Q 333.3 113.3, 332.9 112.6 Q 332.6 111.9, 332.5 111.7 L 332.5 119.0 L 331.3 119.0 L 331.3 110.2 L 332.7 110.2 ' fill='#3b82f6'/> <path class='atom-9' d='M 282.8 104.4 L 285.7 109.0 Q 286.0 109.5, 286.5 110.3 Q 286.9 111.1, 287.0 111.2 L 287.0 104.4 L 288.1 104.4 L 288.1 113.1 L 286.9 113.1 L 283.8 108.1 Q 283.5 107.5, 283.1 106.8 Q 282.7 106.1, 282.6 105.9 L 282.6 113.1 L 281.5 113.1 L 281.5 104.4 L 282.8 104.4 ' fill='#3b82f6'/> <path class='atom-11' d='M 227.5 93.8 Q 227.5 91.7, 228.6 90.5 Q 229.6 89.4, 231.6 89.4 Q 233.5 89.4, 234.6 90.5 Q 235.6 91.7, 235.6 93.8 Q 235.6 96.0, 234.5 97.2 Q 233.5 98.4, 231.6 98.4 Q 229.6 98.4, 228.6 97.2 Q 227.5 96.0, 227.5 93.8 M 231.6 97.4 Q 232.9 97.4, 233.6 96.5 Q 234.4 95.6, 234.4 93.8 Q 234.4 92.1, 233.6 91.2 Q 232.9 90.3, 231.6 90.3 Q 230.2 90.3, 229.5 91.2 Q 228.8 92.1, 228.8 93.8 Q 228.8 95.6, 229.5 96.5 Q 230.2 97.4, 231.6 97.4 ' fill='#e05252'/> <path class='atom-14' d='M 169.4 65.2 Q 169.4 63.1, 170.5 61.9 Q 171.5 60.7, 173.5 60.7 Q 175.4 60.7, 176.4 61.9 Q 177.5 63.1, 177.5 65.2 Q 177.5 67.3, 176.4 68.5 Q 175.4 69.7, 173.5 69.7 Q 171.5 69.7, 170.5 68.5 Q 169.4 67.3, 169.4 65.2 M 173.5 68.7 Q 174.8 68.7, 175.5 67.8 Q 176.2 66.9, 176.2 65.2 Q 176.2 63.4, 175.5 62.6 Q 174.8 61.7, 173.5 61.7 Q 172.1 61.7, 171.4 62.6 Q 170.7 63.4, 170.7 65.2 Q 170.7 66.9, 171.4 67.8 Q 172.1 68.7, 173.5 68.7 ' fill='#e05252'/> <path class='atom-15' d='M 145.1 47.8 Q 146.6 47.8, 147.3 48.5 Q 148.1 49.1, 148.1 50.4 Q 148.1 51.6, 147.3 52.3 Q 146.5 53.0, 145.1 53.0 L 143.7 53.0 L 143.7 56.6 L 142.5 56.6 L 142.5 47.8 L 145.1 47.8 M 145.1 52.0 Q 145.9 52.0, 146.4 51.6 Q 146.8 51.1, 146.8 50.4 Q 146.8 49.6, 146.4 49.2 Q 145.9 48.8, 145.1 48.8 L 143.7 48.8 L 143.7 52.0 L 145.1 52.0 ' fill='#e07b24'/> <path class='atom-16' d='M 128.3 80.4 Q 128.3 78.3, 129.3 77.1 Q 130.4 75.9, 132.3 75.9 Q 134.3 75.9, 135.3 77.1 Q 136.3 78.3, 136.3 80.4 Q 136.3 82.5, 135.3 83.7 Q 134.2 84.9, 132.3 84.9 Q 130.4 84.9, 129.3 83.7 Q 128.3 82.5, 128.3 80.4 M 132.3 84.0 Q 133.7 84.0, 134.4 83.1 Q 135.1 82.2, 135.1 80.4 Q 135.1 78.7, 134.4 77.8 Q 133.7 76.9, 132.3 76.9 Q 131.0 76.9, 130.2 77.8 Q 129.5 78.7, 129.5 80.4 Q 129.5 82.2, 130.2 83.1 Q 131.0 84.0, 132.3 84.0 ' fill='#e05252'/> <path class='atom-17' d='M 154.2 24.0 Q 154.2 21.9, 155.2 20.7 Q 156.3 19.6, 158.2 19.6 Q 160.2 19.6, 161.2 20.7 Q 162.3 21.9, 162.3 24.0 Q 162.3 26.2, 161.2 27.4 Q 160.2 28.6, 158.2 28.6 Q 156.3 28.6, 155.2 27.4 Q 154.2 26.2, 154.2 24.0 M 158.2 27.6 Q 159.6 27.6, 160.3 26.7 Q 161.0 25.8, 161.0 24.0 Q 161.0 22.3, 160.3 21.4 Q 159.6 20.5, 158.2 20.5 Q 156.9 20.5, 156.2 21.4 Q 155.4 22.3, 155.4 24.0 Q 155.4 25.8, 156.2 26.7 Q 156.9 27.6, 158.2 27.6 ' fill='#e05252'/> <path class='atom-17' d='M 163.6 19.6 L 164.8 19.6 L 164.8 23.4 L 169.3 23.4 L 169.3 19.6 L 170.5 19.6 L 170.5 28.4 L 169.3 28.4 L 169.3 24.4 L 164.8 24.4 L 164.8 28.4 L 163.6 28.4 L 163.6 19.6 ' fill='#e05252'/> <path class='atom-18' d='M 113.0 39.2 Q 113.0 37.1, 114.1 36.0 Q 115.1 34.8, 117.1 34.8 Q 119.0 34.8, 120.1 36.0 Q 121.1 37.1, 121.1 39.2 Q 121.1 41.4, 120.1 42.6 Q 119.0 43.8, 117.1 43.8 Q 115.1 43.8, 114.1 42.6 Q 113.0 41.4, 113.0 39.2 M 117.1 42.8 Q 118.4 42.8, 119.1 41.9 Q 119.9 41.0, 119.9 39.2 Q 119.9 37.5, 119.1 36.7 Q 118.4 35.8, 117.1 35.8 Q 115.7 35.8, 115.0 36.6 Q 114.3 37.5, 114.3 39.2 Q 114.3 41.0, 115.0 41.9 Q 115.7 42.8, 117.1 42.8 ' fill='#e05252'/> <path class='atom-19' d='M 91.6 52.8 Q 93.1 52.8, 93.8 53.4 Q 94.6 54.1, 94.6 55.3 Q 94.6 56.6, 93.8 57.3 Q 93.0 57.9, 91.6 57.9 L 90.2 57.9 L 90.2 61.5 L 89.0 61.5 L 89.0 52.8 L 91.6 52.8 M 91.6 56.9 Q 92.4 56.9, 92.9 56.5 Q 93.3 56.1, 93.3 55.3 Q 93.3 54.6, 92.9 54.2 Q 92.4 53.8, 91.6 53.8 L 90.2 53.8 L 90.2 56.9 L 91.6 56.9 ' fill='#e07b24'/> <path class='atom-20' d='M 69.8 31.9 Q 69.8 29.8, 70.8 28.6 Q 71.9 27.4, 73.8 27.4 Q 75.8 27.4, 76.8 28.6 Q 77.9 29.8, 77.9 31.9 Q 77.9 34.0, 76.8 35.2 Q 75.8 36.4, 73.8 36.4 Q 71.9 36.4, 70.8 35.2 Q 69.8 34.0, 69.8 31.9 M 73.8 35.4 Q 75.2 35.4, 75.9 34.5 Q 76.6 33.6, 76.6 31.9 Q 76.6 30.1, 75.9 29.3 Q 75.2 28.4, 73.8 28.4 Q 72.5 28.4, 71.8 29.3 Q 71.0 30.1, 71.0 31.9 Q 71.0 33.6, 71.8 34.5 Q 72.5 35.4, 73.8 35.4 ' fill='#e05252'/> <path class='atom-21' d='M 105.7 82.5 Q 105.7 80.4, 106.7 79.2 Q 107.7 78.0, 109.7 78.0 Q 111.6 78.0, 112.7 79.2 Q 113.7 80.4, 113.7 82.5 Q 113.7 84.6, 112.7 85.8 Q 111.6 87.0, 109.7 87.0 Q 107.8 87.0, 106.7 85.8 Q 105.7 84.6, 105.7 82.5 M 109.7 86.1 Q 111.0 86.1, 111.8 85.2 Q 112.5 84.3, 112.5 82.5 Q 112.5 80.8, 111.8 79.9 Q 111.0 79.0, 109.7 79.0 Q 108.4 79.0, 107.6 79.9 Q 106.9 80.8, 106.9 82.5 Q 106.9 84.3, 107.6 85.2 Q 108.4 86.1, 109.7 86.1 ' fill='#e05252'/> <path class='atom-21' d='M 115.1 78.1 L 116.3 78.1 L 116.3 81.9 L 120.8 81.9 L 120.8 78.1 L 122.0 78.1 L 122.0 86.9 L 120.8 86.9 L 120.8 82.9 L 116.3 82.9 L 116.3 86.9 L 115.1 86.9 L 115.1 78.1 ' fill='#e05252'/> <path class='atom-22' d='M 62.4 75.1 Q 62.4 73.0, 63.5 71.8 Q 64.5 70.6, 66.5 70.6 Q 68.4 70.6, 69.4 71.8 Q 70.5 73.0, 70.5 75.1 Q 70.5 77.2, 69.4 78.5 Q 68.4 79.7, 66.5 79.7 Q 64.5 79.7, 63.5 78.5 Q 62.4 77.3, 62.4 75.1 M 66.5 78.7 Q 67.8 78.7, 68.5 77.8 Q 69.2 76.9, 69.2 75.1 Q 69.2 73.4, 68.5 72.5 Q 67.8 71.6, 66.5 71.6 Q 65.1 71.6, 64.4 72.5 Q 63.7 73.4, 63.7 75.1 Q 63.7 76.9, 64.4 77.8 Q 65.1 78.7, 66.5 78.7 ' fill='#e05252'/> <path class='atom-23' d='M 69.1 101.6 Q 70.6 101.6, 71.4 102.3 Q 72.1 102.9, 72.1 104.2 Q 72.1 105.4, 71.3 106.1 Q 70.6 106.8, 69.1 106.8 L 67.7 106.8 L 67.7 110.4 L 66.5 110.4 L 66.5 101.6 L 69.1 101.6 M 69.1 105.8 Q 70.0 105.8, 70.4 105.4 Q 70.9 104.9, 70.9 104.2 Q 70.9 103.4, 70.4 103.0 Q 70.0 102.6, 69.1 102.6 L 67.7 102.6 L 67.7 105.8 L 69.1 105.8 ' fill='#e07b24'/> <path class='atom-24' d='M 34.4 108.9 Q 34.4 106.8, 35.4 105.6 Q 36.5 104.4, 38.4 104.4 Q 40.4 104.4, 41.4 105.6 Q 42.5 106.8, 42.5 108.9 Q 42.5 111.0, 41.4 112.2 Q 40.4 113.4, 38.4 113.4 Q 36.5 113.4, 35.4 112.2 Q 34.4 111.0, 34.4 108.9 M 38.4 112.4 Q 39.8 112.4, 40.5 111.5 Q 41.2 110.6, 41.2 108.9 Q 41.2 107.1, 40.5 106.3 Q 39.8 105.4, 38.4 105.4 Q 37.1 105.4, 36.4 106.3 Q 35.6 107.1, 35.6 108.9 Q 35.6 110.6, 36.4 111.5 Q 37.1 112.4, 38.4 112.4 ' fill='#e05252'/> <path class='atom-25' d='M 96.2 103.1 Q 96.2 101.0, 97.2 99.8 Q 98.3 98.7, 100.2 98.7 Q 102.2 98.7, 103.2 99.8 Q 104.2 101.0, 104.2 103.1 Q 104.2 105.3, 103.2 106.5 Q 102.1 107.7, 100.2 107.7 Q 98.3 107.7, 97.2 106.5 Q 96.2 105.3, 96.2 103.1 M 100.2 106.7 Q 101.6 106.7, 102.3 105.8 Q 103.0 104.9, 103.0 103.1 Q 103.0 101.4, 102.3 100.5 Q 101.6 99.7, 100.2 99.7 Q 98.9 99.7, 98.1 100.5 Q 97.4 101.4, 97.4 103.1 Q 97.4 104.9, 98.1 105.8 Q 98.9 106.7, 100.2 106.7 ' fill='#e05252'/> <path class='atom-25' d='M 105.6 98.8 L 106.8 98.8 L 106.8 102.5 L 111.3 102.5 L 111.3 98.8 L 112.5 98.8 L 112.5 107.5 L 111.3 107.5 L 111.3 103.5 L 106.8 103.5 L 106.8 107.5 L 105.6 107.5 L 105.6 98.8 ' fill='#e05252'/> <path class='atom-26' d='M 68.2 136.9 Q 68.2 134.8, 69.2 133.6 Q 70.2 132.4, 72.2 132.4 Q 74.1 132.4, 75.2 133.6 Q 76.2 134.8, 76.2 136.9 Q 76.2 139.0, 75.2 140.2 Q 74.1 141.4, 72.2 141.4 Q 70.3 141.4, 69.2 140.2 Q 68.2 139.0, 68.2 136.9 M 72.2 140.5 Q 73.5 140.5, 74.3 139.6 Q 75.0 138.7, 75.0 136.9 Q 75.0 135.2, 74.3 134.3 Q 73.5 133.4, 72.2 133.4 Q 70.9 133.4, 70.1 134.3 Q 69.4 135.2, 69.4 136.9 Q 69.4 138.7, 70.1 139.6 Q 70.9 140.5, 72.2 140.5 ' fill='#e05252'/> <path class='atom-26' d='M 77.6 132.5 L 78.8 132.5 L 78.8 136.3 L 83.3 136.3 L 83.3 132.5 L 84.5 132.5 L 84.5 141.3 L 83.3 141.3 L 83.3 137.2 L 78.8 137.2 L 78.8 141.3 L 77.6 141.3 L 77.6 132.5 ' fill='#e05252'/> <path class='atom-28' d='M 176.9 157.9 L 178.0 157.9 L 178.0 161.6 L 182.5 161.6 L 182.5 157.9 L 183.7 157.9 L 183.7 166.7 L 182.5 166.7 L 182.5 162.6 L 178.0 162.6 L 178.0 166.7 L 176.9 166.7 L 176.9 157.9 ' fill='#e05252'/> <path class='atom-28' d='M 185.5 162.2 Q 185.5 160.1, 186.6 158.9 Q 187.6 157.8, 189.6 157.8 Q 191.5 157.8, 192.6 158.9 Q 193.6 160.1, 193.6 162.2 Q 193.6 164.4, 192.5 165.6 Q 191.5 166.8, 189.6 166.8 Q 187.6 166.8, 186.6 165.6 Q 185.5 164.4, 185.5 162.2 M 189.6 165.8 Q 190.9 165.8, 191.6 164.9 Q 192.4 164.0, 192.4 162.2 Q 192.4 160.5, 191.6 159.6 Q 190.9 158.8, 189.6 158.8 Q 188.2 158.8, 187.5 159.6 Q 186.8 160.5, 186.8 162.2 Q 186.8 164.0, 187.5 164.9 Q 188.2 165.8, 189.6 165.8 ' fill='#e05252'/> <path class='atom-30' d='M 252.6 170.1 Q 252.6 168.0, 253.6 166.8 Q 254.6 165.6, 256.6 165.6 Q 258.5 165.6, 259.6 166.8 Q 260.6 168.0, 260.6 170.1 Q 260.6 172.2, 259.6 173.4 Q 258.5 174.6, 256.6 174.6 Q 254.7 174.6, 253.6 173.4 Q 252.6 172.2, 252.6 170.1 M 256.6 173.7 Q 257.9 173.7, 258.7 172.8 Q 259.4 171.9, 259.4 170.1 Q 259.4 168.4, 258.7 167.5 Q 257.9 166.6, 256.6 166.6 Q 255.3 166.6, 254.5 167.5 Q 253.8 168.4, 253.8 170.1 Q 253.8 171.9, 254.5 172.8 Q 255.3 173.7, 256.6 173.7 ' fill='#e05252'/> <path class='atom-30' d='M 262.0 165.7 L 263.2 165.7 L 263.2 169.5 L 267.7 169.5 L 267.7 165.7 L 268.9 165.7 L 268.9 174.5 L 267.7 174.5 L 267.7 170.5 L 263.2 170.5 L 263.2 174.5 L 262.0 174.5 L 262.0 165.7 ' fill='#e05252'/> </svg><div class="mol-cap">ATP: 인산기들을 잇는 phosphoanhydride bond(인산무수결합) 절단이 큰 자유에너지를 방출해요</div></div>
          <ul>
            <li><b>ATP → ADP + P<sub>i</sub></b> (inorganic phosphate, HPO<sub>4</sub><sup>2−</sup> 방출)</li>
            <li><b>ATP → AMP + PP<sub>i</sub></b> (inorganic pyrophosphate, H<sub>2</sub>P<sub>2</sub>O<sub>7</sub><sup>2−</sup> 방출)</li>
          </ul>`
      },
      {
        s: 1,
        kw: ["energy coupling", "에너지 짝짓기", "glucose 6-phosphate", "6-인산 포도당", "hexokinase", "육탄당인산화효소", "공통 중간체", "-16.7", "-30.5", "13.8"],
        h: `<h2>공통 중간체를 통한 energy coupling(반응 짝짓기)</h2>
          <p>두 화학 반응이 공통 중간체를 공유하면 전체 ΔG는 각 반응의 <b>산술적 합</b>이 돼요. glucose에 인산기를 붙이는 당분해 첫 단계를 한 걸음씩 볼까요?</p>
          <div class="steps" id="c13_cpl_st">
            <div class="stp"><b>반응 1 (endergonic)</b>: glucose + P<sub>i</sub> → glucose 6-phosphate + H<sub>2</sub>O<br>ΔG°<sub>1</sub> = <b>+13.8 kJ/mol</b> (혼자서는 거의 안 일어나요)</div>
            <div class="stp"><b>반응 2 (강한 exergonic)</b>: ATP + H<sub>2</sub>O → ADP + P<sub>i</sub><br>ΔG°<sub>2</sub> = <b>−30.5 kJ/mol</b> (큰 에너지 방출)</div>
            <div class="stp"><b>합친 반응 3 (coupling)</b>: glucose + ATP → glucose 6-phosphate + ADP<br>ΔG°<sub>합</sub> = +13.8 + (−30.5) = <b>−16.7 kJ/mol</b> (자발적 진행!)</div>
          </div>
          <div class="wrow"><button class="wbtn stpbtn" data-for="c13_cpl_st">다음 단계</button></div>
          <p class="read">실제 세포에서는 ATP를 그냥 물로 쪼개 열로 날리지 않고, <b>hexokinase(육탄당인산화효소)</b>가 ATP의 phosphoryl group을 glucose로 직접 전이해 화학적 전위를 보존해요.</p>`
      },
      {
        s: 2,
        kw: ["Keq", "평형상수", "standard free-energy change", "표준 자유에너지 변화", "ΔG°", "mass-action ratio", "질량작용비", "Q", "thermodynamics", "kinetics", "반응속도론"],
        h: `<h2>K<sub>eq</sub>와 ΔG°는 반응의 최종 방향을 말해 줘요</h2>
          <p>일반 반응 <i>a</i>A + <i>b</i>B ⇄ <i>c</i>C + <i>d</i>D가 평형에 도달했을 때의 농도 비가 <b>K<sub>eq</sub>(평형상수)</b>이고, 임의 시점의 농도 비가 <b>mass-action ratio(Q, 질량작용비)</b>예요.</p>
          <div class="eq">
            ΔG = ΔG° + RT ln Q &nbsp;&nbsp;|&nbsp;&nbsp; ΔG° = −RT ln K<sub>eq</sub>
            <small>평형에서는 ΔG = 0, Q = K<sub>eq</sub> · R = 8.315 J/mol·K · 25°C = 298 K, 37°C = 310 K</small>
          </div>
          <div class="box gold">
            <div class="lbl">해석 시 주의할 점</div>
            <p>K<sub>eq</sub> ≫ 1이면 ΔG°는 큰 음수, K<sub>eq</sub> ≪ 1이면 큰 양수예요. 하지만 ΔG°와 K<sub>eq</sub>는 <b>최종 평형 위치(thermodynamics)</b>만 알려 줄 뿐, 평형에 <b>얼마나 빨리 도달하는지(kinetics, 속도론)</b>는 전혀 알려 주지 않아요.</p>
          </div>`
      },
      {
        s: 2,
        w: "atpThermo",
        kw: ["ATP 농도", "ADP", "mass-action ratio", "질량작용비", "50 kJ/mol", "비평형", "표준 상태"],
        h: `<h2>세포 속 ATP는 왜 표준 상태보다 훨씬 강력할까요?</h2>
          <p>표준 상태(1 M, 25°C)에서 ATP 가수분해의 ΔG°는 −30.5 kJ/mol(K<sub>eq</sub> ≈ 2.2 × 10⁵ M)이에요. 그런데 살아 있는 세포는 ATP를 훨씬 높게, ADP를 낮게 유지해 실제 ΔG를 <b>약 −50 kJ/mol</b>까지 키워요. 농도를 바꿔 확인해 보세요.</p>
          <div class="wpanel" id="c13_atp_box">
            <div class="sl">
              <label><span>세포 내 [ATP]</span><span id="c13_atp_v">5.0 mM</span></label>
              <input id="c13_atp_in" type="range" min="1" max="10" step="0.5" value="5">
            </div>
            <div class="sl">
              <label><span>세포 내 [ADP]</span><span id="c13_adp_v">0.5 mM</span></label>
              <input id="c13_adp_in" type="range" min="0.1" max="5" step="0.1" value="0.5">
            </div>
            <div class="box brand" style="margin:8px 0 0;padding:10px 12px">
              <div class="lbl">[Pᵢ] = 5 mM, 37°C(310 K) 기준 계산 결과</div>
              <p style="margin:2px 0 0">mass-action ratio Q = <b id="c13_q_out">5.0 × 10⁻⁴ M</b> · 실제 ΔG = <b id="c13_dg_out">−50.1 kJ/mol</b></p>
            </div>
          </div>
          <p class="read">Q가 K<sub>eq</sub>(2.2 × 10⁵ M)보다 수억 배 작기 때문에, 세포 안 ATP 분해는 강력한 추진력을 유지해요.</p>`
      },
      {
        s: 3,
        w: "enzBarrier",
        kw: ["효소", "enzyme", "transition state", "전이상태", "activation energy", "활성화 에너지", "ΔG‡", "촉매", "역학적 안정"],
        h: `<h2>효소는 activation energy(ΔG<sup>‡</sup>)만 낮춰 반응을 가속해요</h2>
          <p>생체 거대분자는 열역학적으로는 불안정하지만(분해 시 ΔG &lt; 0), 높은 활성화 장벽 때문에 저절로 분해되지 않는 <b>역학적 안정성</b>을 가져요. 효소는 <b>transition state(전이상태, ‡)</b>와 상보적으로 결합해 장벽을 낮춰 반응을 <b>10¹²배 이상</b> 빠르게 해요.</p>
          <div class="wpanel seq-panel" data-seq-label="효소 촉매 경로 보기" id="c13_enz_box">
            <div class="seq-head">
              <div class="seq-count">01<span>/02</span></div>
              <div class="seq-nav"></div>
            </div>
            <svg viewBox="0 0 330 144" aria-label="효소 촉매와 활성화 에너지 곡선">
              <text id="c13_ez_lbl" x="165" y="18" text-anchor="middle" fill="var(--sub)" font-size="11.5" font-weight="700">비촉매 경로: 높은 활성화 장벽 (매우 느림)</text>
              <line x1="26" y1="128" x2="318" y2="128" stroke="var(--sub)" stroke-width="1.2"/>
              <line x1="26" y1="30" x2="26" y2="128" stroke="var(--sub)" stroke-width="1.2"/>
              <path d="M 36,78 L 80,78 C 115,78 128,34 160,34 C 192,34 208,108 242,108 L 296,108" fill="none" stroke="var(--sub)" stroke-width="2.2" stroke-dasharray="5 3"/>
              <path id="c13_cat_path" d="M 36,78 L 80,78 C 115,78 132,60 160,60 C 188,60 208,108 242,108 L 296,108" fill="none" stroke="var(--brand)" stroke-width="3" style="opacity:0.08;transition:opacity .3s"/>
              <line x1="266" y1="78" x2="266" y2="108" stroke="var(--gold)" stroke-width="2"/>
              <text x="273" y="97" fill="var(--gold)" font-size="11" font-weight="700">ΔG 불변</text>
              <text x="38" y="71" fill="var(--ink)" font-size="11" font-weight="700">반응물 A</text>
              <text x="240" y="122" fill="var(--ink)" font-size="11" font-weight="700">생성물 B</text>
            </svg>
            <div class="wpanel-stack" style="margin-top:6px">
              <div class="wpanel-state seq-item" aria-hidden="false">
                <p class="read" style="margin:0"><b>01 · 비촉매 경로</b>: 반응이 자발적(ΔG &lt; 0)이어도 ΔG<sup>‡</sup>가 높아 생물 시간 단위에서는 거의 진행하지 않아요.</p>
              </div>
              <div class="wpanel-state seq-item" aria-hidden="true">
                <p class="read" style="margin:0"><b>02 · 효소 촉매 경로</b>: 효소가 transition state를 안정화해 ΔG<sup>‡</sup>만 크게 낮춰요. 평형(ΔG)은 변하지 않으며 효소는 소모되지 않아요.</p>
              </div>
            </div>
          </div>`
      },
      {
        s: 3,
        kw: ["catabolism", "이화", "anabolism", "동화", "metabolism", "대사", "NADH", "NADPH", "pathway", "대사경로"],
        h: `<h2>catabolism과 anabolism이 ATP·NAD(P)H로 이어진 대사 그물망</h2>
          <p>세포 속 효소 반응은 앞 반응의 생성물이 다음 반응의 기질이 되는 <b>pathway(대사경로)</b>로 조직돼요. 이 경로들이 얽힌 전체가 <span class="hl">metabolism(대사)</span>이에요.</p>
          <div class="diagram">
            <svg viewBox="0 0 374 128" aria-label="이화 대사와 동화 대사의 에너지 순환">
              <rect x="8" y="14" width="124" height="100" rx="8" fill="var(--bad-soft)" stroke="var(--bad)"/>
              <text x="70" y="38" text-anchor="middle" fill="var(--bad)" font-size="11.5" font-weight="700">Catabolism (이화)</text>
              <text x="70" y="59" text-anchor="middle" fill="var(--ink)" font-size="11">영양소·저장 연료</text>
              <text x="70" y="77" text-anchor="middle" fill="var(--sub)" font-size="11">ΔG &lt; 0</text>
              <text x="70" y="98" text-anchor="middle" fill="var(--ink)" font-size="11">→ CO₂, NH₃, H₂O</text>
              <rect x="242" y="14" width="124" height="100" rx="8" fill="var(--brand-soft)" stroke="var(--brand)"/>
              <text x="304" y="38" text-anchor="middle" fill="var(--brand)" font-size="11.5" font-weight="700">Anabolism (동화)</text>
              <text x="304" y="59" text-anchor="middle" fill="var(--ink)" font-size="11">단순 전구체</text>
              <text x="304" y="77" text-anchor="middle" fill="var(--sub)" font-size="11">ΔG &gt; 0</text>
              <text x="304" y="98" text-anchor="middle" fill="var(--ink)" font-size="11">→ 단백질·핵산·일</text>
              <path d="M 138,44 L 232,44" stroke="var(--brand)" stroke-width="2.5"/>
              <polygon points="236,44 228,39 228,49" fill="var(--brand)"/>
              <text x="187" y="34" text-anchor="middle" fill="var(--brand)" font-size="11" font-weight="700">ATP · NAD(P)H</text>
              <path d="M 236,84 L 142,84" stroke="var(--sub)" stroke-width="2"/>
              <polygon points="138,84 146,79 146,89" fill="var(--sub)"/>
              <text x="187" y="102" text-anchor="middle" fill="var(--sub)" font-size="11">ADP · NAD(P)⁺</text>
            </svg>
          </div>
          <p class="read">catabolism에서 만든 ATP와 환원형 전자운반체(NADH, NADPH)가 anabolism의 에너지와 환원력을 공급하고, 소모된 ADP와 NAD(P)⁺는 다시 catabolism으로 돌아가요.</p>`
      },
      {
        s: 3,
        kw: ["feedback inhibition", "되먹임 억제", "isoleucine", "아이소류신", "threonine", "트레오닌", "대사 조절", "gene expression", "유전자 발현"],
        h: `<h2>대사는 균형과 경제성을 지키도록 조절돼요</h2>
          <p>세포는 필요한 물질을 딱 필요한 양만큼만 만들어요. 대표적인 기전이 최종 산물이 경로의 첫 번째 핵심 효소를 멈추는 <span class="hl">feedback inhibition(되먹임 억제)</span>이에요.</p>
          <div class="box brand">
            <div class="lbl"><i>E. coli</i>의 isoleucine 합성 경로 (5단계)</div>
            <p style="font-weight:700;margin:4px 0">Threonine(A) → [효소 1] → B → C → D → E → Isoleucine(F)</p>
            <p>isoleucine이 필요량보다 많이 쌓이면 <b>효소 1의 활성을 즉시 억제</b>해 중간체 낭비를 막아요.</p>
          </div>
          <p>세포는 이런 즉각적인 <b>효소 활성 조절</b>과 더불어, 장기적으로는 <b>gene expression(유전자 발현)</b> 조절로 효소 분자 수 자체를 늘리거나 줄이며 대사 그물망 전체의 균형을 맞춰요.</p>`
      },
      {
        s: 3,
        tag: "약학 연결",
        kw: ["transition-state analog", "전이상태 유사체", "효소 저해제", "statin", "스타틴", "HMG-CoA", "HIV protease", "oseltamivir", "신약 설계"],
        h: `<h2>transition state 안정화 원리가 효소 저해제 신약을 만들어요</h2>
          <div class="box pharm">
            <div class="lbl">의약화학·약리 연결</div>
            <p>효소는 기질 자체보다 <b>transition state(‡)</b>에 훨씬 강하게 결합해요. 이 원리를 이용해 transition state와 닮은 안정한 분자(<b>transition-state analog, 전이상태 유사체</b>)를 설계하면, 효소 활성자리에 단단히 달라붙는 초강력 저해제가 돼요.</p>
          </div>
          <p>고지혈증 치료제인 <b>statin(HMG-CoA reductase 저해제)</b>이나 <b>HIV protease 저해제</b>, 독감 치료제 <b>oseltamivir</b> 등이 모두 효소의 transition state 결합력과 대사 조절점을 겨냥한 대표 사례예요.</p>`
      }
    ],
    widgets: {
      atpThermo(root) {
        const atpIn = root.querySelector("#c13_atp_in");
        const adpIn = root.querySelector("#c13_adp_in");
        const atpV = root.querySelector("#c13_atp_v");
        const adpV = root.querySelector("#c13_adp_v");
        const qOut = root.querySelector("#c13_q_out");
        const dgOut = root.querySelector("#c13_dg_out");
        if (!atpIn || !adpIn) return;
        const calc = () => {
          const atp = Number(atpIn.value);
          const adp = Number(adpIn.value);
          const pi = 0.005;
          atpV.textContent = atp.toFixed(1) + " mM";
          adpV.textContent = adp.toFixed(1) + " mM";
          const q = (adp / atp) * pi;
          const dg = -30.5 + (8.315e-3 * 310 * Math.log(q));
          qOut.textContent = q.toExponential(2) + " M";
          dgOut.textContent = dg.toFixed(1) + " kJ/mol";
        };
        atpIn.oninput = calc;
        adpIn.oninput = calc;
        calc();
      },
      enzBarrier(root) {
        const box = root.querySelector("#c13_enz_box");
        const catPath = root.querySelector("#c13_cat_path");
        const lbl = root.querySelector("#c13_ez_lbl");
        if (!box || !catPath) return;
        const apply = idx => {
          const show = idx === 1;
          catPath.style.opacity = show ? "1" : "0.08";
          lbl.textContent = show ? "ΔG‡ 크게 감소 (속도 10¹²배+)" : "비촉매 경로: 높은 활성화 장벽 (매우 느림)";
          lbl.setAttribute("fill", show ? "var(--brand)" : "var(--sub)");
        };
        box.addEventListener("seqchange", e => apply(e.detail.index));
        apply(0);
      }
    }
  },

  /* ═════════ 1.4 유전적 기반 ═════════ */
  {
    id: "ch01-4",
    code: "1.4",
    title: "유전적 기반",
    sub: "DNA 상보적 복제·복구, 선형 서열에서 3차원 단백질로",
    secs: [
      "유전적 연속성과 DNA",
      "상보적 복제와 복구",
      "1차 서열에서 3차원 기능으로"
    ],
    cards: [
      {
        s: 0,
        cover: true,
        kw: ["유전적 기반", "DNA", "template", "본틀", "복제", "native conformation", "고유 입체형태"],
        h: `<div class="cover">
          <div class="badge">1.4</div>
          <h2>유전적 기반</h2>
          <p class="read">1차원 DNA 염기서열이 어떻게 40억 년 동안 보존되고 3차원 기능 단백질로 번역되는지 살펴봐요.</p>
          <div class="kw"><span>DNA Double Helix</span><span>Template</span><span>Repair</span><span>Protein Folding</span><span>Self-Assembly</span></div>
          <p class="read">카드 0장</p>
        </div>`
      },
      {
        s: 0,
        kw: ["유전적 연속성", "DNA", "deoxyribonucleic acid", "데옥시라이보핵산", "460만", "세대 수"],
        h: `<h2>돌에 새긴 문자보다 오래 가는 분자 기록</h2>
          <p>인류가 돌이나 구리에 새긴 기록도 수천 년을 버티기 어렵지만, 세균은 약 <b>35~40억 년</b> 전과 거의 같은 구조와 효소 구성을 지금까지 유지하고 있어요.</p>
          <div class="box brand">
            <div class="lbl"><i>E. coli</i> DNA 한 분자의 규모</div>
            <ul>
              <li>질량은 겨우 <b>10⁻¹⁰ g</b>이지만, <b>460만 개</b>의 nucleotide 정보를 담고 길이는 세포 자체의 수백 배예요.</li>
              <li>평균 분열 시간을 12시간으로만 잡아도 35억 년 동안 약 <b>2.6 × 10¹²세대</b>에 걸쳐 정밀하게 복제되어 왔어요.</li>
            </ul>
          </div>
          <p>이 놀라운 종의 연속성을 가능하게 하는 분자가 바로 <span class="hl">DNA(deoxyribonucleic acid)</span>예요.</p>`
      },
      {
        s: 0,
        kw: ["deoxyribonucleotide", "데옥시라이보뉴클레오타이드", "A", "T", "G", "C", "template", "본틀"],
        h: `<h2>단일 DNA 분자가 유전 암호와 template을 겸해요</h2>
          <p>DNA는 원자 수준에서는 가느다란 1차원 가닥이지만, 펼치면 길이가 몇 cm에 달하는 거대한 선형 중합체예요. 사람의 정자와 난자는 수십억 년의 진화가 축적된 유전정보를 DNA 형태로 후손에게 넘겨줘요.</p>
          <div class="box">
            <h3>DNA가 수행하는 두 가지 임무</h3>
            <ol>
              <li><b>정보의 암호</b>: 4종류 <b>deoxyribonucleotide</b>(A, G, C, T)의 순서가 모든 세포 구성성분의 설계도가 돼요.</li>
              <li><b>복제의 template(본틀)</b>: 세포 분열 때 딸세포에 똑같은 DNA를 만들어 주는 거푸집 역할을 해요.</li>
            </ol>
          </div>`
      },
      {
        s: 1,
        kw: ["double helix", "이중나선", "complementarity", "상보성", "A-T", "G-C", "hydrogen bond", "수소결합", "replication", "복제", "DNA repair", "복구"],
        h: `<h2>구조적 complementarity가 완벽한 복제와 복구를 보장해요</h2>
          <p>DNA 두 가닥은 서로 꼬여 <b>double helix(이중나선)</b>를 이루며, 각 가닥의 nucleotide는 반대쪽 가닥과 비공유 수소결합으로 엄격하게 짝을 지어요. 항상 <b>A는 T와</b>, <b>G는 C와</b> 결합해요.</p>
          <div class="two">
            <div class="box brand">
              <h3>정밀한 replication(복제)</h3>
              <p>세포 분열 전 두 가닥이 풀리면, 각 오래된 가닥이 template이 되어 상보적인 새 가닥을 합성해요. 결과적으로 원본과 똑같은 double helix 2개가 만들어져요.</p>
            </div>
            <div class="box">
              <h3>손상된 가닥의 repair(복구)</h3>
              <p>한쪽 가닥의 염기가 손상되더라도 <b>반대쪽 온전한 가닥이 백업 template</b>으로 작동해 원래 서열을 복구할 수 있어요.</p>
            </div>
          </div>`
      },
      {
        s: 1,
        w: "dnaPair",
        kw: ["염기쌍", "base pair", "상보 서열", "template", "본틀 가닥", "손상 복구"],
        h: `<h2>상보 template 가닥으로 손상 염기 복구해 보기</h2>
          <p>아래 윗가닥(가닥 1)의 염기를 눌러 손상을 일으킨 뒤, 아랫가닥(상보 template 가닥 2)을 기준으로 복구해 보세요.</p>
          <div class="wpanel" id="c14_dna_box">
            <div class="lbl">가닥 1 (눌러서 손상 시뮬레이션)</div>
            <div id="c14_s1" style="display:grid;grid-template-columns:repeat(8,1fr);gap:4px;margin:6px 0"></div>
            <div class="lbl" style="margin-top:8px">가닥 2 (상보 template 가닥)</div>
            <div id="c14_s2" style="display:grid;grid-template-columns:repeat(8,1fr);gap:4px;margin:6px 0"></div>
            <div class="wrow" style="margin-top:10px">
              <button class="wbtn" id="c14_fix">template으로 복구</button>
              <button class="wbtn ghost" id="c14_dmg">무작위 손상</button>
            </div>
            <p class="read" id="c14_msg" style="margin:6px 0 0;min-height:3.4em">A–T, G–C 상보쌍이 모두 정상이에요.</p>
          </div>`
      },
      {
        s: 2,
        kw: ["transcription", "전사", "translation", "번역", "mRNA", "ribosome", "리보솜", "molecular chaperone", "분자 샤페론", "native conformation", "고유 입체형태", "hexokinase", "육탄당인산화효소"],
        h: `<h2>1차원 DNA 서열이 3차원 효소로 태어나는 과정</h2>
          <p>DNA 정보는 1차원 직선 서열에 적혀 있지만, 실제 생물학적 기능은 3차원 공간의 세포 안에서 발휘돼요. <b>hexokinase(육탄당인산화효소)</b>가 만들어지는 흐름을 따라가 봐요.</p>
          <div class="steps" id="c14_dogma_st">
            <div class="stp"><b>1단계 · transcription(전사: DNA → mRNA)</b><br>유전자 부위의 deoxyribonucleotide 서열이 상보적인 <b>mRNA(전령 RNA)</b>로 옮겨 적혀요.</div>
            <div class="stp"><b>2단계 · translation(번역: mRNA → polypeptide)</b><br><b>ribosome</b>이 mRNA 암호를 읽어 정해진 순서대로 아미노산을 이어 접히지 않은 사슬을 만들어요.</div>
            <div class="stp"><b>3단계 · 3차원 folding(접힘)</b><br>아미노산 서열 자체의 정보와 <b>molecular chaperone(분자 샤페론)</b>의 도움으로 비공유결합이 안정화되며 <b>native conformation(고유 입체형태)</b>을 갖춰요.</div>
            <div class="stp"><b>4단계 · 촉매 활성 발휘</b><br>정확한 3차원 주머니가 완성된 hexokinase가 ATP와 glucose를 결합해 glucose 6-phosphate를 생성해요.</div>
          </div>
          <div class="wrow"><button class="wbtn stpbtn" data-for="c14_dogma_st">다음 단계</button></div>`
      },
      {
        s: 2,
        kw: ["self-assembly", "자가조립", "초분자 복합체", "환경 조건", "pH", "이온 강도", "금속이온"],
        h: `<h2>self-assembly, 그리고 DNA 서열만으로는 부족한 이유</h2>
          <p>native conformation을 갖춘 단백질은 다른 단백질, 핵산, 지질에 대한 특이 친화력 덕분에 염색체, ribosome, 생체막 같은 초거대분자 복합체로 자발적인 <b>self-assembly(자가조립)</b>를 해요.</p>
          <div class="box gold">
            <div class="lbl">기억할 핵심 원리</div>
            <p>단백질의 아미노산 서열은 3차원 접힘에 필요한 정보를 담고 있지만, 실제 접힘이 올바르게 일어나려면 <b>pH, 이온 강도, 금속이온 농도</b> 같은 적절한 세포 환경이 반드시 필요해요. 따라서 DNA 서열만으로는 세포 안의 모든 정보를 해독할 수 없어요.</p>
          </div>`
      },
      {
        s: 2,
        tag: "약학 연결",
        kw: ["단백질 접힘 질환", "misfolding", "pharmacological chaperone", "샤페론", "CFTR", "유전 변이", "표적 단백질", "약물 반응"],
        h: `<h2>서열 한 글자와 접힘 환경이 약물 표적을 바꿔요</h2>
          <div class="box pharm">
            <div class="lbl">약학·임상 연결</div>
            <p>DNA 서열의 미세한 변화나 세포 환경 교란으로 단백질이 native conformation으로 접히지 못하면 기능을 잃거나 응집해 질환을 일으켜요(예: 낭성섬유증 CFTR 채널 접힘 결함, prion·신경퇴행성 질환).</p>
          </div>
          <p>현대 약물 중에는 잘못 접힌 단백질의 3차원 구조를 안정화해 기능을 되살리는 <b>pharmacological chaperone(약리학적 샤페론)</b> 계열 신약도 활발히 쓰이고 있어요.</p>`
      }
    ],
    widgets: {
      dnaPair(root) {
        const s1El = root.querySelector("#c14_s1");
        const s2El = root.querySelector("#c14_s2");
        const fixBtn = root.querySelector("#c14_fix");
        const dmgBtn = root.querySelector("#c14_dmg");
        const msgEl = root.querySelector("#c14_msg");
        if (!s1El || !s2El) return;
        const orig = ["A", "T", "G", "C", "G", "A", "T", "C"];
        const comp = { A: "T", T: "A", G: "C", C: "G" };
        const state = orig.slice();
        const renderSeq = () => {
          s1El.innerHTML = state.map((b, i) => {
            const broken = b === "✕";
            return `<button class="wbtn ${broken ? "on" : "ghost"}" data-bi="${i}" style="padding:7px 0;text-align:center;${broken ? "background:var(--bad);border-color:var(--bad)" : ""}">${b}</button>`;
          }).join("");
          s2El.innerHTML = orig.map(b => `<span style="display:grid;place-items:center;padding:7px 0;border-radius:10px;background:var(--brand-soft);color:var(--brand);font-weight:700;font-size:14px">${comp[b]}</span>`).join("");
          const badCnt = state.filter(x => x === "✕").length;
          msgEl.textContent = badCnt
            ? `가닥 1에 ${badCnt}곳 손상! 가닥 2를 본틀로 복구하세요.`
            : "A–T, G–C 상보쌍이 모두 정상이에요.";
          s1El.querySelectorAll("[data-bi]").forEach(btn => {
            btn.onclick = () => {
              const i = +btn.dataset.bi;
              state[i] = state[i] === "✕" ? orig[i] : "✕";
              renderSeq();
            };
          });
        };
        fixBtn.onclick = () => {
          for (let i = 0; i < state.length; i++) state[i] = comp[comp[orig[i]]];
          renderSeq();
        };
        dmgBtn.onclick = () => {
          const i = Math.floor(Math.random() * state.length);
          state[i] = "✕";
          renderSeq();
        };
        renderSeq();
      }
    }
  },

  /* ═════════ 1.5 진화적 기반 ═════════ */
  {
    id: "ch01-5",
    code: "1.5",
    title: "진화적 기반",
    sub: "돌연변이, 화학적 진화, RNA 세계, 내공생, 상동 유전자",
    secs: [
      "돌연변이와 자연선택",
      "화학적 진화와 RNA 세계",
      "진핵세포와 내공생",
      "분자 해부학과 유전체 비교"
    ],
    cards: [
      {
        s: 0,
        cover: true,
        kw: ["진화적 기반", "mutation", "돌연변이", "RNA world", "RNA 세계", "endosymbiosis", "내공생", "homolog", "상동 유전자"],
        h: `<div class="cover">
          <div class="badge">1.5</div>
          <h2>진화적 기반</h2>
          <p class="read">생명 분자의 기원부터 내공생, 그리고 유전체 비교가 밝혀낸 진화적 연관성까지 살펴봐요.</p>
          <div class="kw"><span>Gene Duplication</span><span>Miller-Urey</span><span>RNA World</span><span>Endosymbiosis</span><span>Paralog·Ortholog</span></div>
          <p class="read">카드 0장</p>
        </div>`
      },
      {
        s: 0,
        kw: ["mutation", "돌연변이", "wild-type", "야생형", "자연선택", "gene duplication", "유전자 중복", "galactose"],
        h: `<h2>gene duplication과 mutation이 새 효소 기능을 만들어요</h2>
          <p>복제와 복구 과정에서 드물게 생기는 DNA 서열 변화가 <span class="hl">mutation(돌연변이)</span>이에요. 필수 효소가 고장 나면 치명적이지만, <b>gene duplication(유전자 중복)</b>이 먼저 일어나면 안전하게 새 능력을 진화시킬 수 있어요.</p>
          <div class="steps" id="c15_dup_st">
            <div class="stp"><b>1단계 · gene duplication(유전자 중복)</b><br>복제 중 드문 실수로 hexokinase 유전자가 2개로 복제돼요.</div>
            <div class="stp"><b>2단계 · 복제본의 mutation 축적</b><br>원래 유전자가 glucose 대사를 계속 맡아 주는 동안, 여분의 복제본에 mutation이 쌓여요.</div>
            <div class="stp"><b>3단계 · 새 기질 특이성 획득과 자연선택</b><br>변형된 효소가 <b>galactose</b>를 인산화하게 되면, glucose가 없고 galactose만 있는 환경에서 돌연변이 세포가 <b>wild-type(야생형)</b>을 이기고 살아남아요.</div>
          </div>
          <div class="wrow"><button class="wbtn stpbtn" data-for="c15_dup_st">다음 단계</button></div>`
      },
      {
        s: 1,
        kw: ["prebiotic evolution", "화학적 진화", "Miller-Urey", "밀러", "우레이", "열수분출구", "H2S"],
        h: `<h2>생체분자는 먼저 prebiotic evolution(화학적 진화)으로 생겼어요</h2>
          <p>1953년 Stanley Miller와 Harold Urey는 원시 대기를 모방한 혼합 기체(NH<sub>3</sub>, CH<sub>4</sub>, H<sub>2</sub>, H<sub>2</sub>O)에 전기 불꽃을 가해 생물 없이도 <b>아미노산, aldehyde, hydroxy acid, HCN</b>이 생성됨을 보였어요.</p>
          <div class="box brand">
            <p>해저 열수분출구 조건을 모방해 <b>H<sub>2</sub>S</b>를 추가한 실험에서는 무려 <b>23종의 아미노산과 7종의 유기황 화합물</b>이 합성됐어요. 심해 열수분출구가 초기 생명 탄생지였을 가능성이 큰 이유예요.</p>
          </div>`
      },
      {
        s: 1,
        kw: ["RNA world", "RNA 세계", "자가복제", "촉매", "ribozyme", "DNA", "단백질"],
        h: `<h2>DNA와 단백질 중 누가 먼저였을까: RNA world</h2>
          <p>오늘날 DNA는 유전정보를 저장하고 단백질 효소는 DNA 복제를 촉매해요. 그럼 둘 중 어느 쪽이 먼저였을까요? 유력한 답은 <b>정보 저장과 촉매 기능을 둘 다 가진 RNA(또는 RNA 유사 분자)</b>가 먼저였다는 <span class="hl">RNA world(RNA 세계)</span> 가설이에요.</p>
          <div class="layer" style="background:#3f3f46">1 · 원시 유기물 → 짧은 RNA(또는 유사 분자) 형성<small>자가복제 촉매 활성을 가진 서열이 선택적으로 증폭</small></div>
          <div class="layer" style="background:#18181b;animation-delay:.1s">2 · RNA 촉매로 peptide 합성 → RNA·단백질 공진화<small>peptide가 RNA 복제와 원시 번역 시스템을 보조</small></div>
          <div class="layer" style="background:#0044ff;animation-delay:.2s">3 · DNA 유전체와 ribosome 번역 체계 확립<small>안정한 DNA가 정보 저장을, 단백질이 주 촉매를 분담</small></div>
          <p class="read">전생물적 조건에서 ribonucleotide 자체는 쉽게 안 만들어지므로, 초기엔 RNA 유사 분자에서 출발했을 가능성도 제기돼요.</p>`
      },
      {
        s: 1,
        kw: ["무기 연료", "FeS", "photosynthesis", "광합성", "cyanobacteria", "남세균", "산소의 대파괴", "합성세포", "Mycoplasma"],
        h: `<h2>무기 연료에서 산소 광합성, 그리고 산소의 대파괴</h2>
          <p>약 45억 년 전 지구 탄생 뒤, 최소 35억 년 이전(탄소 화학 증거는 38.5억 년 전)에 환원성(무산소) 대기 속에서 최초 생명체가 나타났어요.</p>
          <ul>
            <li><b>초기 무기 연료</b>: 황화철과 황화수소 반응(FeS + H<sub>2</sub>S → FeS<sub>2</sub> + H<sub>2</sub>) 같은 무기 반응에서 에너지를 얻었을 것으로 추정해요.</li>
            <li><b>photosynthesis(광합성)의 진화</b>: 처음엔 H<sub>2</sub>S를 전자공여체로 썼지만, 나중에 풍부한 <b>물(H<sub>2</sub>O)</b>을 쪼개 <b>산소(O<sub>2</sub>)</b>를 내놓는 cyanobacteria 계열이 등장했어요.</li>
            <li><b>산소의 대파괴</b>: 강력한 산화제인 O<sub>2</sub>가 대기에 쌓여 혐기성 생물에 치명적 압력이 되었고, O<sub>2</sub>를 전자수용체로 쓰는 <b>호기성 생물</b>이 에너지 우위를 점했어요.</li>
          </ul>
          <p class="read">참고로 독립 생존 세균 중 가장 작은 genome은 <i>Mycoplasma mycoides</i>(1.08 Mb)이며, 인공 합성 DNA를 이식한 합성세포도 제작됐어요.</p>`
      },
      {
        s: 2,
        kw: ["진화 타임라인", "진핵세포", "15억 년", "endosymbiosis", "내공생", "mitochondria", "미토콘드리아", "chloroplast", "엽록체"],
        h: `<h2>지구 생명 진화의 주요 이정표</h2>
          <p>45억 년 전 행성 형성부터 다세포 진핵생물 다양화까지, 생화학적 전환점을 시대순으로 따라가 봐요.</p>
          <div class="wpanel seq-panel" data-seq-label="다음 시대" id="c15_tl_box">
            <div class="seq-head">
              <div class="seq-count">01<span>/05</span></div>
              <div class="seq-nav"></div>
            </div>
            <div class="wpanel-stack">
              <div class="wpanel-state seq-item" aria-hidden="false">
                <div class="seq-title">45~40억 년 전</div>
                <div class="seq-meta">행성과 바다의 형성</div>
                <p style="margin:0">지구가 형성되고 대양과 대륙이 자리를 잡았어요. 환원성 대기와 열수분출구에서 비생물적 유기물이 축적됐어요.</p>
              </div>
              <div class="wpanel-state seq-item" aria-hidden="true">
                <div class="seq-title">35~30억 년 전</div>
                <div class="seq-meta">원시 세포와 광합성의 등장</div>
                <p style="margin:0">메탄생성 미생물과 무산소 황세균 광합성이 출현했고, 이어 물을 쪼개 O<sub>2</sub>를 만드는 cyanobacteria가 등장했어요.</p>
              </div>
              <div class="wpanel-state seq-item" aria-hidden="true">
                <div class="seq-title">25억 년 전</div>
                <div class="seq-meta">O₂ 대기와 호기성 세균</div>
                <p style="margin:0">대기에 산소가 풍부해지면서 호기성 세균이 출현해 연료를 CO<sub>2</sub>까지 완전 산화하는 고효율 대사를 열었어요.</p>
              </div>
              <div class="wpanel-state seq-item" aria-hidden="true">
                <div class="seq-title">15억 년 전</div>
                <div class="seq-meta">최초의 진핵생물</div>
                <p style="margin:0">핵막과 염색체 압축 구조를 갖춘 최초의 진핵 원생생물이 화석 기록에 나타나기 시작했어요.</p>
              </div>
              <div class="wpanel-state seq-item" aria-hidden="true">
                <div class="seq-title">10~5억 년 전</div>
                <div class="seq-meta">내공생과 다세포 다양화</div>
                <p style="margin:0">mitochondria와 chloroplast 내공생자가 자리 잡은 뒤 적조·녹조류를 거쳐 식물·진균·동물 다세포 생물이 폭발적으로 다양화됐어요.</p>
              </div>
            </div>
          </div>`
      },
      {
        s: 2,
        kw: ["진핵세포 진화", "chromosome", "염색체", "endomembrane", "내막계", "endosymbiotic association", "내공생", "mitochondria", "chloroplast"],
        h: `<h2>진핵세포를 만든 3가지 변화와 endosymbiosis(내공생)</h2>
          <p>진핵세포가 단순한 전구체에서 진화할 때는 세 가지 결정적 변화가 있었어요.</p>
          <ol>
            <li><b>DNA-단백질 복합체(chromosome, 염색체)</b>: 늘어난 DNA를 빽빽히 접고 세포분열 때 딸세포에 정확히 분배하는 장치가 발달했어요.</li>
            <li><b>nuclear envelope와 endomembrane system</b>: 핵 속 transcription과 세포질 ribosome의 translation이 공간적으로 분리됐어요.</li>
            <li><b>endosymbiotic association(내공생 연합)</b>: 무산소 진핵 조상이 <b>호기성 세균</b>을 영입해 <b>mitochondria</b>를 얻고, 그중 일부가 <b>광합성 cyanobacteria</b>를 추가 영입해 <b>chloroplast</b>를 얻었어요.</li>
          </ol>
          <div class="diagram">
            <svg viewBox="0 0 404 92" aria-label="내공생 진화 경로">
              <rect x="6" y="22" width="102" height="48" rx="8" fill="var(--surf)" stroke="var(--sub)"/>
              <text x="57" y="42" text-anchor="middle" fill="var(--ink)" font-size="11" font-weight="700">무산소 진핵 조상</text>
              <text x="57" y="59" text-anchor="middle" fill="var(--sub)" font-size="10">비효율적 발효</text>
              <path d="M 114,46 L 154,46" stroke="var(--brand)" stroke-width="2"/>
              <polygon points="159,46 152,42 152,50" fill="var(--brand)"/>
              <text x="136" y="36" text-anchor="middle" fill="var(--brand)" font-size="9.5" font-weight="700">+호기세균</text>
              <rect x="164" y="22" width="102" height="48" rx="8" fill="var(--brand-soft)" stroke="var(--brand)"/>
              <text x="215" y="42" text-anchor="middle" fill="var(--brand)" font-size="11" font-weight="700">호기성 진핵생물</text>
              <text x="215" y="59" text-anchor="middle" fill="var(--ink)" font-size="10">mitochondria</text>
              <path d="M 272,46 L 302,46" stroke="var(--ok)" stroke-width="2"/>
              <polygon points="307,46 300,42 300,50" fill="var(--ok)"/>
              <text x="289" y="36" text-anchor="middle" fill="var(--ok)" font-size="9.5" font-weight="700">+남세균</text>
              <rect x="312" y="22" width="86" height="48" rx="8" fill="var(--ok-soft)" stroke="var(--ok)"/>
              <text x="355" y="42" text-anchor="middle" fill="var(--ok)" font-size="11" font-weight="700">광합성 진핵</text>
              <text x="355" y="59" text-anchor="middle" fill="var(--ink)" font-size="10">+ chloroplast</text>
            </svg>
          </div>`
      },
      {
        s: 3,
        kw: ["homolog", "동종단백질", "paralog", "이원단백질", "ortholog", "동일조상단백질", "annotated genome", "주석달린 유전체"],
        h: `<h2>분자 해부학: paralog와 ortholog</h2>
          <p>두 유전자나 단백질 서열이 매우 유사하면 <b>homologous(동종)</b>라 하고, 그 산물을 <b>homolog(동종단백질)</b>라 불러요. homolog는 생겨난 방식에 따라 둘로 나뉘어요.</p>
          <div class="two">
            <div class="box">
              <div class="lbl">같은 종 안에서 분화</div>
              <h3>paralog(이원단백질)</h3>
              <p><b>gene duplication</b>과 mutation으로 생겨요. 서열과 3차 구조는 비슷하지만 진화하며 서로 다른 기능을 얻는 경우가 많아요.</p>
            </div>
            <div class="box brand">
              <div class="lbl">서로 다른 종 사이</div>
              <h3>ortholog(동일조상단백질)</h3>
              <p>공통 조상의 유전자가 종 분화로 나뉜 거예요. 보통 두 종에서 <b>같은 기능</b>을 수행하므로, 서열만으로 새 유전자 기능을 예측할 수 있어요.</p>
            </div>
          </div>
          <p class="read">염기서열에 각 유전자의 추정 기능까지 기록한 것을 <b>annotated genome(주석달린 유전체)</b>이라 해요.</p>`
      },
      {
        s: 3,
        kw: ["유전체 크기", "functional genomics", "기능유전체학", "housekeeping gene", "항존유전자", "E. coli", "대장균", "인간 유전자"],
        h: `<h2>genome 크기와 housekeeping gene 비율의 변화</h2>
          <p>생명체가 복잡해질수록 기본 대사나 단백질 합성을 맡는 <span class="hl">housekeeping gene(항존유전자)</span>의 비중은 줄어들고, 세포 과정과 발생을 <b>조절하는 유전자</b>의 비중이 커져요.</p>
          <table class="t">
            <tr><th>생물종</th><th>genome 크기 (bp)</th><th>특징</th></tr>
            <tr><td><i>Mycoplasma genitalium</i></td><td>5.8 × 10⁵</td><td>기생성 세균</td></tr>
            <tr><td><i>Escherichia coli</i></td><td>4.6 × 10⁶</td><td>유전자 ~4,400개 (수송체 약 10%)</td></tr>
            <tr><td><i>Saccharomyces cerevisiae</i></td><td>1.2 × 10⁷</td><td>단세포 진핵생물(효모)</td></tr>
            <tr><td><i>Homo sapiens</i> (사람)</td><td>3.0 × 10⁹</td><td>유전자 ~20,000개 (수송체 약 4%)</td></tr>
            <tr><td><i>Paris japonica</i></td><td>1.5 × 10¹¹</td><td>일본산 식물 (매우 큰 genome)</td></tr>
          </table>
          <p class="read"><i>E. coli</i>, 애기장대, 사람 모두 아직 유전자의 약 40%는 정확한 기능이 밝혀지지 않았어요.</p>`
      },
      {
        s: 3,
        tag: "약학 연결",
        kw: ["유전체 비교", "예측 의학", "유전 질환", "pharmacogenomics", "약물유전체학", "ortholog", "침팬지"],
        h: `<h2>유전체 비교가 예측 의학과 신약 개발로 이어져요</h2>
          <div class="box pharm">
            <div class="lbl">임상·약학 연결</div>
            <p>인간과 침팬지의 genome은 99.9% 동일하지만, 극소수의 염기 차이가 언어 능력과 질환 민감성을 갈라요. 인간 개체 간의 미세한 염기 변이 역시 만성 질환 감수성과 <b>약물 대사·부작용 차이</b>를 만들어요.</p>
          </div>
          <p>오늘날에는 유전체 서열과 <b>ortholog</b> 비교를 바탕으로 전임상 동물 모델을 선정하고, 환자의 유전 표지자에 맞춰 약물과 예방법을 고르는 <b>pharmacogenomics(약물유전체학)와 맞춤 의학</b>으로 나아가고 있어요.</p>`
      }
    ],
    widgets: {
      evoTimeline(root) {
        const btns = [...root.querySelectorAll("[data-tl]")];
        const panels = [...root.querySelectorAll("[data-ts]")];
        if (!btns.length) return;
        const pick = key => {
          btns.forEach(b => { b.className = "wbtn " + (b.dataset.tl === key ? "on" : "ghost"); });
          panels.forEach(p => p.setAttribute("aria-hidden", p.dataset.ts === key ? "false" : "true"));
        };
        btns.forEach(b => { b.onclick = () => pick(b.dataset.tl); });
      }
    }
  }
]);
