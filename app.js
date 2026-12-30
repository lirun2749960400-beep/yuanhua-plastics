(function () {
  const DB = window.YUANHUA_DB;
  const params = new URLSearchParams(window.location.search);
  let lang = params.get("lang") === "en" || window.DEFAULT_LANG === "en" ? "en" : "zh";
  let activeCat = "all";
  let activeTag = "all";
  let searchQuery = "";
  let sampleCart = ["YH-T470", "YH-C430", "YH-B728"];
  let needLogo = "yes";
  let needClip = "yes";
  let spotIdx = 0;
  let spotTimer = null;

  const SPOTLIGHT_ITEMS = [
    {
      id: "YH-C430",
      img: "assets/products/suit_broad_ctp43.png",
      sky: false,
      tab_zh: "宽肩西装系", tab_en: "Suit & Coat",
      badge_zh: "旗舰主推 · 西装大衣", badge_en: "Flagship · Outerwear",
      spec_zh: "42–50 cm · 静态承重 ≥12 kg", spec_en: "42–50 cm · ≥12 kg Load",
      title_zh: "立体宽肩带防滑横杆西装架 · YH-C430", title_en: "Broad-Shoulder Contoured Suit Hanger · YH-C430",
      sub_zh: "48–55 mm 人体工学护肩防起包 · 360° 加粗电镀钩", sub_en: "48–55 mm ergonomic flared shoulder · 360° heavy chrome hook"
    },
    {
      id: "YH-T475M",
      img: "assets/products/real_clear_metal_475.png",
      sky: true,
      tab_zh: "高透水晶系", tab_en: "Crystal PS",
      badge_zh: "商超爆款 · 晶莹高透", badge_en: "Retail Hit · Crystal Clear",
      spec_zh: "K胶/GPPS · 底部串挂副环", spec_en: "K-Resin/GPPS · Cascade Loop",
      title_zh: "高透水晶金属旋转钩串挂衣架 · YH-T475M", title_en: "Crystal PS Swivel-Hook Cascade Hanger · YH-T475M",
      sub_zh: "加宽透明品牌铭牌区 · 可垂直串挂下装裤夹架成套陈列", sub_en: "Wide crystal brand shield · built-in lower loop for set pairing"
    },
    {
      id: "YH-B728",
      img: "assets/products/bot_sliding_cl728.png",
      sky: false,
      tab_zh: "金属滑动夹", tab_en: "Sliding Clips",
      badge_zh: "高频刚需 · 自由调距", badge_en: "Adjustable · Multi-Size",
      spec_zh: "9\"–16\" (23–40.5 cm) 全规格", spec_en: "9\"–16\" (23–40.5 cm) Grading",
      title_zh: "金属杆可滑动调节双夹裤裙架 · YH-B728", title_en: "Adjustable Sliding-Clip Chrome Bar Hanger · YH-B728",
      sub_zh: "实心电镀扁钢梁 + PVC 防压痕胶垫 · 通配童裙至成人阔腿裤", sub_en: "Solid chrome bar + anti-mark PVC grip pads for all waist sizes"
    },
    {
      id: "YH-S472",
      img: "assets/products/set_wide_cg472_2510.png",
      sky: false,
      tab_zh: "连挂套装系", tab_en: "Outfit Sets",
      badge_zh: "成套出运 · 省50%挂位", badge_en: "Value Pack · 2-in-1 Set",
      spec_zh: "肩宽 378.1 mm · 8\"/10\" 夹梁", spec_en: "378.1 mm Top + 8\"/10\" Clip Bar",
      title_zh: "宽肩成衣上下两件套组合架 · CG472+2510", title_en: "Wide-Shoulder Top & Clip-Bottom Set · CG472+2510",
      sub_zh: "9.9 mm 锁定中连杆免穿绳 · 到店拆箱直接整套上架", sub_en: "Locked center spine keeps 2-piece sets aligned during GOH transit"
    },
    {
      id: "YH-F450",
      img: "assets/products/velvet_flocked_450.png",
      sky: false,
      tab_zh: "植绒与软包", tab_en: "Velvet & Satin",
      badge_zh: "精品门店 · 强力防滑", badge_en: "Boutique · Non-Slip",
      spec_zh: "5 mm 超薄省空间 · 静电植绒", spec_en: "5 mm Ultra-Slim · Plush Velvet",
      title_zh: "超薄静电植绒防滑成衣架 · YH-F450", title_en: "Ultra-Slim Velvet Flocked Non-Slip Hanger · YH-F450",
      sub_zh: "真丝雪纺与大领口针织衫零滑落 · 节省 40% 卖场挂杆空间", sub_en: "Grips silk & wide-neck knits effortlessly while saving 40% rack space"
    }
  ];

  // Representative thumbnail for each of the 9 categories in the Hero Quick-Jump Ribbon
  const CAT_REP_IMG = {
    tops: { img: "assets/products/top_clear_470.png", sky: false, short_zh: "商超上衣架", short_en: "Retail Tops" },
    suits: { img: "assets/products/suit_broad_ctp43.png", sky: false, short_zh: "西装宽肩架", short_en: "Suit & Coat" },
    bottoms: { img: "assets/products/bot_sliding_cl728.png", sky: false, short_zh: "裤架与裙夹", short_en: "Bottom Clips" },
    sets: { img: "assets/products/set_wide_cg472_2510.png", sky: false, short_zh: "连挂套装架", short_en: "Outfit Sets" },
    kids: { img: "assets/products/kids_set_main_496.png", sky: false, short_zh: "婴童专属架", short_en: "Baby & Kids" },
    intimates: { img: "assets/products/swim_frame_rw326.png", sky: false, short_zh: "内衣与泳装", short_en: "Intimates" },
    frames: { img: "assets/products/pet_half_frame_5.png", sky: false, short_zh: "宠物展示框", short_en: "Pet Frames" },
    finishes: { img: "assets/products/satin_padded_b01.png", sky: false, short_zh: "植绒与配饰", short_en: "Velvet & Tie" },
    markers: { img: "assets/products/acc_size_clips_studio.jpg", sky: false, short_zh: "尺码帽配件", short_en: "Size Markers" }
  };

  const I18N = {
    zh: {
      brandTitle: "源华橡塑",
      brandSub: "YUANHUA PLASTICS · EST. 2005",
      pageTitle: "天长市源华橡塑制品厂 | 全品类服装衣架选型与90T-1000T精密注塑定制",
      navCatalog: `衣架选型 (${DB.products.length}系)`,
      navOem: "品牌定制工艺",
      navArchive: "200+模具总库",
      navMolding: "日用垃圾桶注塑",
      navFactory: "智造与品控",
      navRfq: "在线索样询价",
      cartBtn: "选样单",
      pdfBtn: "选型册 PDF",
      langSwitch: "EN",
      eyebrow: "20年源头衣架注塑工厂 · 200+ 现成公模免开模费 · 3–5天快速出样",
      heroLine1: "全品类服装衣架源头智造",
      heroLine2: "让每一件成衣，挂出品牌高级感",
      heroLead: "从高透水晶商超架、立体护肩西装架、金属滑动裤夹到多层促销套装架，一站式配齐服装全店陈列与整柜挂装出口（GOH）。支持 GRS 再生环保料、100% 无金属过检针及品牌专属 Logo 定制。",
      ctaExplore: `立即选型 · 浏览 ${DB.products.length} 大主力系列 ↓`,
      ctaSample: "填写在线索样单",
      ctaPdf: "下载 22 页图册 PDF",
      s2Num: "6,150 m²", s2Lbl: "天长自有标准化厂房",
      s3Num: "200+ 款", s3Lbl: "现成衣架与配件公模",
      s4Num: "90–1000 T", s4Lbl: "12台海天等注塑机群",
      s5Num: "3–5 天", s5Lbl: "改色/定制铭牌打样",
      spotViewBtn: "查看参数 →",
      ribbonTitle: "▼ 按服装品类一键直达选型（点击任意分类自动筛选并下滑）",
      ribbonHint: "9 大系列 · 100+ 细分尺码现货模具",
      catKicker: "01 / GARMENT HANGER SELECTOR",
      catTitle: "全品类衣架选型中心（9 大系列 · 100+ 细分规格）",
      catDesc: "点击卡片可查看实拍细节与完整尺寸克重表；看中款式可一键加入「选样单」批量发起索样或询价。",
      allCats: "全部品类",
      tagAll: "全部属性",
      tagClear: "高透水晶 PS/K胶",
      tagNeedle: "100%无金属过检针",
      tagMetal: "360°电镀金属钩",
      tagCascade: "连挂/多件套装",
      searchPh: "搜索型号、老款号或用途（如 6512、西装、滑动夹、婴童...）",
      lblMat: "材质：",
      lblHook: "挂钩：",
      lblSize: "规格：",
      btnSpecs: "查看详细参数",
      btnAdd: "+ 加入选样单",
      btnAdded: "✓ 已在选样单",
      oemKicker: "02 / OEM & ODM BRANDING CRAFTSMANSHIP",
      oemTitle: "国际品牌代工四大定制工艺实拍",
      oemDesc: "无论是大批量零油墨模具凹凸浮雕，还是小批量低成本独立卡扣铭牌，均可按服装品牌 VI 精准落地。",
      archKicker: "03 / 200+ CLASSIC MOLD TOOLING ARCHIVE",
      archTitle: "源华 200+ 常规模具速查档案库（001–236 号）",
      archDesc: "除上方精讲的主力系列外，历史档案库中的 200+ 款成熟公模均可直接报款号调模生产或改色打样。",
      prefixGuide: "<b>老款号前缀速查：</b> <span><b>CTP / FH / 225–236</b> 宽肩西装大衣</span> · <span><b>RW / A391 / W470</b> 高透水晶系</span> · <span><b>CL / Y / 182–193</b> 可滑动调节裤夹</span> · <span><b>PL.58 / PH.54</b> 过检针U型卡腰架</span> · <span><b>BT / RW-SL / 194–208</b> 内衣与泳装框</span> · <span><b>132-T1 / 178</b> 领带配饰架</span>",
      moldKicker: "04 / HOUSEHOLD & COMMERCIAL WASTE BIN MOLDING",
      moldTitle: "日用收纳与分类垃圾桶注塑配套系列",
      moldDesc: "依托 160T–1000T 中大型海天注塑机群锁模能力，同步承接各容量规格日用及商用塑料垃圾桶来样定制与规模化量产。",
      facKicker: "05 / PRODUCTION CAPACITY & QUALITY ASSURANCE",
      facTitle: "生产设备矩阵与四重出厂品控标准",
      facDesc: "从原料环保配比、首件拉力/夹持力实测到整柜出口防压包装，确保每一批大货尺寸与色差稳定。",
      qc1Val: "≥ 8–15 kg", qc1T: "挂钩抗拉与低温防摔", qc1D: "背部工字加强筋与钩颈三角撑设计，长途海运挂装集装箱（GOH）抗冲击不断裂。",
      qc2Val: "22.2 / 43.7 N", qc2T: "弹簧夹持力分级测试", qc2D: "轻薄真丝选 1.0mm 弹簧+3mm EVA 防压痕；重磅牛仔选 1.8mm 弹簧+6mm 加厚垫。",
      qc3Val: "100% 过检针", qc3T: "零金属检针流水线合规", qc3D: "提供全塑一体钩、全塑 U 型卡腰裤架及童装叠挂架，整衣免拆架直过检针机。",
      qc4Val: "30%–100%", qc4T: "GRS 再生料与专色管控", qc4D: "支持消费后再生 PCR PP/PS 环保定制，标准光源箱核对 Pantone 色号与批次留样。",
      pressTitle: "12 台精密注塑设备清单（实时在产配置）",
      thTon: "锁模吨位", thQty: "数量", thBrand: "品牌", thUse: "主力生产范围",
      rfqKicker: "06 / ONLINE SAMPLE REQUEST & RFQ",
      rfqTitle: "在线选样清单与快速询价",
      rfqDesc: "已选型号自动汇总至下方清单；填写您想要的颜色并勾选是否加印 Logo 与配套尺码夹，即可一键生成规范询样单。",
      lblSelected: "已选索样型号（点击上方衣架卡片「+ 加入选样单」可增减）",
      lblCustomCode: "补充其他老画册款号或服装平铺肩宽/腰宽（选填）",
      phCustomCode: "例如：老画册 228-17\" 西装架、女装裤腰 34cm 需过检针...",
      lblColor: "衣架颜色需求（自行填写颜色或潘通色号）",
      phColor: "例如：常规黑色、纯白色、高透透明、或潘通 7463C...",
      lblLogoNeed: "是否需要加印品牌 Logo",
      lblClipNeed: "是否需要配套尺码夹",
      optYes: "是",
      optNo: "否",
      lblCompany: "您的公司 / 品牌名称",
      lblContact: "联系人与电话 / 微信",
      lblQty: "预计单批采购数量",
      btnCopyRfq: "一键复制微信/邮件询样单",
      btnEmailRfq: "直接唤起邮件发送询盘",
      contactTitle: "天长市源华橡塑制品厂",
      contactSub: "Tianchang Yuanhua Rubber & Plastic Products Factory",
      cPersonLbl: "业务直线 / 微信同号", cPersonVal: "李定军 (厂长) · +86 189 5509 2888",
      cEmailLbl: "外贸与内销询盘邮箱",
      cTelLbl: "座机与传真", cTelVal: "电话：0550-7911777  |  传真：0550-7911999",
      cAddrLbl: "工厂地址（欢迎寄衣试挂 / 实地审厂）", cAddrVal: "安徽省天长市永丰工业园创业路 2 号（邮编 239300）",
      btnCopyAddr: "复制工厂地址",
      footerCopy: "© 天长市源华橡塑制品厂 · 专注服装衣架全品类研发与 90T–1000T 注塑加工",
      toastCopied: "已复制到剪贴板！可直接粘贴发送给李厂长（微信/手机 18955092888 或邮箱）。",
      emptyCart: "暂未勾选型号，可在上方衣架中心点击「+ 加入选样单」添加"
    },
    en: {
      brandTitle: "Yuanhua Plastics",
      brandSub: "HANGERS & MOLDING · EST. 2005",
      pageTitle: "Yuanhua Plastics | Garment Hanger Master Catalog & 90T-1000T Injection Molding",
      navCatalog: `Hangers (${DB.products.length})`,
      navOem: "OEM Branding",
      navArchive: "200+ Molds",
      navMolding: "Waste Bin Molding",
      navFactory: "Factory & QC",
      navRfq: "Sample & RFQ",
      cartBtn: "Samples",
      pdfBtn: "Catalog PDF",
      langSwitch: "中文",
      eyebrow: "20+ Yrs Direct Hanger Factory · 200+ Stock Molds (Zero Tooling Fee) · 3–5 Day Sampling",
      heroLine1: "Full-Category Garment Hanger Manufacturing",
      heroLine2: "Engineered to Elevate Every Garment on the Rack",
      heroLead: "One-stop retail display & Garment-on-Hanger (GOH) export supply: crystal tops, contoured suit hangers, sliding chrome clips, and multi-tier sets. GRS recycled resins, 100% needle-safe designs & custom OEM branding.",
      ctaExplore: `Explore ${DB.products.length} Featured Series ↓`,
      ctaSample: "Request Samples / RFQ",
      ctaPdf: "22-Page Catalog PDF",
      s2Num: "6,150 m²", s2Lbl: "Self-Owned Industrial Plant",
      s3Num: "200+ Molds", s3Lbl: "Ready Hanger & Clip Tooling",
      s4Num: "90–1000 T", s4Lbl: "12 Haitian Precision Presses",
      s5Num: "3–5 Days", s5Lbl: "Rapid Color & Logo Sampling",
      spotViewBtn: "Full Specs →",
      ribbonTitle: "▼ Quick-Jump by Apparel Category (Click any tile to filter instantly)",
      ribbonHint: "9 Product Lines · 100+ Graded Sizes Ready",
      catKicker: "01 / GARMENT HANGER SELECTOR",
      catTitle: "Full-Category Hanger Selector (9 Lines · 100+ Graded Sizes)",
      catDesc: "Inspect real studio cutouts, gram weights, and dimensions. Add models to your Sample List for one-click batch RFQ.",
      allCats: "All Categories",
      tagAll: "All Attributes",
      tagClear: "Crystal Clear PS/K-Resin",
      tagNeedle: "100% Metal-Free (Needle-Safe)",
      tagMetal: "360° Chrome Swivel Hook",
      tagCascade: "Cascading & Matching Sets",
      searchPh: "Search model code, legacy number, or garment type (e.g. 6512, suit, sliding, baby)...",
      lblMat: "Material: ",
      lblHook: "Hook: ",
      lblSize: "Sizes: ",
      btnSpecs: "Full Specs",
      btnAdd: "+ Sample List",
      btnAdded: "✓ In Sample List",
      oemKicker: "02 / OEM & ODM BRANDING CRAFTSMANSHIP",
      oemTitle: "4 Custom Branding & Finishing Technologies",
      oemDesc: "From permanent zero-ink 3D in-mold embossing to low-MOQ snap-in brand plaques and Pantone size markers.",
      archKicker: "03 / 200+ CLASSIC MOLD TOOLING ARCHIVE",
      archTitle: "Classic 200+ Stock Mold Reference Archive (#001–#236)",
      archDesc: "Quote any archival mold code below (e.g. CTP.43-1, CL.728, BT.524, 228-17\") for immediate sampling without new mold fees.",
      prefixGuide: "<b>Legacy Code Guide:</b> <span><b>CTP / FH / 225–236</b> Broad Suit & Coat</span> · <span><b>RW / A391 / W470</b> Crystal PS/K-Resin</span> · <span><b>CL / Y / 182–193</b> Sliding Clips</span> · <span><b>PL.58 / PH.54</b> Needle-Safe U-Slots</span> · <span><b>BT / RW-SL / 194–208</b> Intimates & Swim</span> · <span><b>132-T1 / 178</b> Tie & Scarf Racks</span>",
      moldKicker: "04 / HOUSEHOLD & COMMERCIAL WASTE BIN MOLDING",
      moldTitle: "Household & Commercial Plastic Waste Bin Molding",
      moldDesc: "Powered by our 160T–1000T medium-to-large injection presses for high-volume custom household and sorting waste containers.",
      facKicker: "05 / PRODUCTION CAPACITY & QUALITY ASSURANCE",
      facTitle: "12-Press Fleet & 4-Stage Engineering Quality Control",
      facDesc: "Strict incoming resin verification, hook tensile testing, clip spring grading, and export GOH carton protection.",
      qc1Val: "≥ 8–15 kg", qc1T: "Hook Tensile & Drop Resistance", qc1D: "Internal I-beam ribs and gusseted necks withstand Garment-on-Hanger (GOH) ocean container transit.",
      qc2Val: "22.2 / 43.7 N", qc2T: "Graded Spring Clip Force", qc2D: "1.0mm spring + 3mm EVA pad for delicate silk; 1.8mm heavy spring + 6mm EVA pad for heavy denim.",
      qc3Val: "100% Metal-Free", qc3T: "Needle-Detector Line Safe", qc3D: "One-piece molded hooks and U-slot skirt hangers pass straight through garment needle detectors.",
      qc4Val: "30%–100%", qc4T: "GRS PCR & Pantone Control", qc4D: "Certified post-consumer recycled PP/PS blends and light-booth verified custom Pantone masterbatches.",
      pressTitle: "12 Injection Molding Machines (Active Fleet)",
      thTon: "Clamping Force", thQty: "Qty", thBrand: "Brand", thUse: "Primary Production Scope",
      rfqKicker: "06 / ONLINE SAMPLE REQUEST & RFQ",
      rfqTitle: "Sample Cart & Direct Factory Quotation",
      rfqDesc: "Review selected hanger models, type your desired color, and select Yes/No for custom logo printing & size clips.",
      lblSelected: "Selected Hanger Models (Click '+ Sample List' on any product card)",
      lblCustomCode: "Additional Legacy Mold Codes or Garment Flat Widths (Optional)",
      phCustomCode: "e.g., Archive #228-17\" coat hanger, 34cm waist trousers needle-safe...",
      lblColor: "Desired Hanger Color / Pantone Code (Enter Freely)",
      phColor: "e.g., Matte Black, Pure White, Crystal Clear, Pantone 7463C...",
      lblLogoNeed: "Need Custom Brand Logo Printing?",
      lblClipNeed: "Need Matching Size Clips?",
      optYes: "Yes",
      optNo: "No",
      lblCompany: "Company / Brand Name",
      lblContact: "Contact Name & Phone / WhatsApp / WeChat",
      lblQty: "Estimated Order Quantity",
      btnCopyRfq: "Copy Formatted RFQ Sheet",
      btnEmailRfq: "Send RFQ via Email",
      contactTitle: "Tianchang Yuanhua Rubber & Plastic Products Factory",
      contactSub: "Direct Manufacturer · Yongfeng Industrial Park, Tianchang, Anhui, China",
      cPersonLbl: "Direct Sales & Engineering Contact", cPersonVal: "Mr. Li Dingjun · +86 189 5509 2888",
      cEmailLbl: "Official RFQ Emails",
      cTelLbl: "Office Tel & Fax", cTelVal: "Tel: +86 550 791 1777  |  Fax: +86 550 791 1999",
      cAddrLbl: "Factory Address (Near Nanjing & Shanghai Port)", cAddrVal: "No. 2 Chuangye Road, Yongfeng Industrial Park, Tianchang, Anhui 239300, China",
      btnCopyAddr: "Copy Factory Address",
      footerCopy: "© Tianchang Yuanhua Rubber & Plastic Products Factory · Garment Hangers & 90T–1000T Injection Molding",
      toastCopied: "Copied to clipboard! Paste into Email, WeChat, or WhatsApp (+86 189 5509 2888).",
      emptyCart: "No models selected yet. Click '+ Sample List' on any hanger card above."
    }
  };

  function showToast(msg) {
    const t = document.getElementById("toast");
    t.textContent = msg;
    t.classList.add("show");
    setTimeout(() => t.classList.remove("show"), 3200);
  }

  function displayCode(p) {
    if (lang === "zh") return p.code;
    return p.code.replace(/[\u4e00-\u9fff·]+/g, "").replace(/\(\s*\)/g, "").replace(/\(\s*\/\s*\)/g, "").replace(/\s{2,}/g, " ").trim();
  }

  function catLabel(catId) {
    const c = DB.categories.find(x => x.id === catId);
    return c ? (lang === "zh" ? `${c.code} ${c.zh}` : `${c.code} ${c.en}`) : "";
  }

  // Hero Interactive Spotlight Stage
  function renderSpotlight() {
    const item = SPOTLIGHT_ITEMS[spotIdx];
    const t = I18N[lang];
    const stage = document.getElementById("spotStage");
    stage.className = "spotlight-stage " + (item.sky ? "sky" : "pearl");
    stage.onclick = () => openModal(item.id);

    document.getElementById("spotBadge").textContent = lang === "zh" ? item.badge_zh : item.badge_en;
    document.getElementById("spotSpec").textContent = lang === "zh" ? item.spec_zh : item.spec_en;
    const imgEl = document.getElementById("spotImg");
    imgEl.src = item.img;
    imgEl.alt = lang === "zh" ? item.title_zh : item.title_en;

    document.getElementById("spotTitle").textContent = lang === "zh" ? item.title_zh : item.title_en;
    document.getElementById("spotSub").textContent = lang === "zh" ? item.sub_zh : item.sub_en;
    const actBtn = document.getElementById("spotActionBtn");
    actBtn.textContent = t.spotViewBtn;
    actBtn.onclick = e => { e.stopPropagation(); openModal(item.id); };

    const thumbsWrap = document.getElementById("spotThumbs");
    thumbsWrap.innerHTML = SPOTLIGHT_ITEMS.map((it, idx) => `
      <button type="button" class="spot-t-btn ${idx === spotIdx ? 'active' : ''}" data-idx="${idx}">
        <div class="spot-t-img ${it.sky ? 'sky' : 'pearl'}"><img src="${it.img}" alt="${it.id}" /></div>
        <span class="spot-t-lbl">${lang === 'zh' ? it.tab_zh : it.tab_en}</span>
      </button>
    `).join("");

    thumbsWrap.querySelectorAll(".spot-t-btn").forEach(btn => {
      const selectFn = () => {
        spotIdx = Number(btn.dataset.idx);
        renderSpotlight();
        resetSpotTimer();
      };
      btn.addEventListener("click", selectFn);
      btn.addEventListener("mouseenter", selectFn);
    });
  }

  function resetSpotTimer() {
    if (spotTimer) clearInterval(spotTimer);
    spotTimer = setInterval(() => {
      spotIdx = (spotIdx + 1) % SPOTLIGHT_ITEMS.length;
      renderSpotlight();
    }, 4800);
  }

  // 9-Category Visual Quick-Jump Ribbon
  function renderCatRibbon() {
    const wrap = document.getElementById("catRibbon");
    wrap.innerHTML = DB.categories.map(c => {
      const cnt = DB.products.filter(p => p.cat === c.id).length;
      const rep = CAT_REP_IMG[c.id] || { img: "assets/products/top_clear_470.png", sky: true, short_zh: c.zh, short_en: c.en };
      const title = lang === "zh" ? rep.short_zh : rep.short_en;
      const unit = lang === "zh" ? `${cnt} 系列` : `${cnt} Series`;
      return `
        <div class="ribbon-card" data-cat="${c.id}">
          <div class="rc-thumb ${rep.sky ? 'sky' : 'pearl'}"><img src="${rep.img}" alt="${title}" /></div>
          <div class="rc-title">${c.code} ${title}</div>
          <span class="rc-cnt">${unit}</span>
        </div>
      `;
    }).join("");

    wrap.querySelectorAll(".ribbon-card").forEach(card => {
      card.addEventListener("click", () => {
        activeCat = card.dataset.cat;
        activeTag = "all";
        renderCategoryTabs();
        renderTagPills();
        renderProducts();
        document.getElementById("catalog").scrollIntoView({ behavior: "smooth" });
      });
    });
  }

  function toggleSample(id, e) {
    if (e) e.stopPropagation();
    const idx = sampleCart.indexOf(id);
    if (idx >= 0) sampleCart.splice(idx, 1);
    else sampleCart.push(id);
    renderProducts();
    renderCartPills();
  }
  window.YH_toggleSample = toggleSample;

  function openModal(id) {
    const p = DB.products.find(x => x.id === id);
    if (!p) return;
    const t = I18N[lang];
    const inCart = sampleCart.includes(p.id);
    const stageCls = p.dark_bg ? "dark" : "light";
    const imgs = [p.img].concat(p.sub_img ? [p.sub_img] : []);
    const thumbsHtml = imgs.length > 1 ? `<div class="modal-thumbs">${imgs.map((im, i) =>
      `<img src="${im}" class="${i===0?'active':''}" onclick="document.getElementById('mMainImg').src='${im}';this.parentElement.querySelectorAll('img').forEach(el=>el.classList.remove('active'));this.classList.add('active');" />`
    ).join("")}</div>` : "";

    document.getElementById("modalContent").innerHTML = `
      <div class="modal-grid">
        <div>
          <div class="modal-stage ${stageCls}">
            <img id="mMainImg" src="${p.img}" alt="${lang==='zh'?p.zh_name:p.en_name}" />
          </div>
          ${thumbsHtml}
        </div>
        <div>
          <div class="p-code">${catLabel(p.cat)} · ${displayCode(p)}</div>
          <h2 style="font-size:22px;margin:6px 0 10px;color:var(--ink-950);">${lang==='zh'?p.zh_name:p.en_name}</h2>
          <p style="font-size:14px;color:var(--slate-700);line-height:1.6;">${lang==='zh'?p.desc_zh:p.desc_en}</p>
          <div class="modal-spec-list">
            <div class="ms-row"><b>${lang==='zh'?'标准编码':'Model Code'}</b><span>${displayCode(p)}</span></div>
            <div class="ms-row"><b>${lang==='zh'?'原料配方':'Material'}</b><span>${lang==='zh'?p.material_zh:p.material_en}</span></div>
            <div class="ms-row"><b>${lang==='zh'?'挂钩与码标':'Hook & Cap'}</b><span>${lang==='zh'?p.hook_zh:p.hook_en}</span></div>
            <div class="ms-row"><b>${lang==='zh'?'尺寸与克重':'Sizes & Wt'}</b><span>${lang==='zh'?p.sizes_zh:p.sizes_en}</span></div>
          </div>
          <div style="display:flex;gap:10px;flex-wrap:wrap;">
            <button class="btn-sample ${inCart?'added':''}" style="padding:11px 18px;font-size:14px;" onclick="YH_toggleSample('${p.id}');YH_openModal('${p.id}');">
              ${inCart ? t.btnAdded : t.btnAdd}
            </button>
            <a href="#rfq" class="btn-detail" style="padding:11px 18px;text-decoration:none;font-size:14px;" onclick="YH_closeModal()">
              ${lang==='zh'?'前往填写索样单 →':'Go to Sample Form →'}
            </a>
          </div>
        </div>
      </div>
    `;
    document.getElementById("modalBackdrop").classList.add("open");
  }
  window.YH_openModal = openModal;

  function openArchiveModal(idx) {
    const a = DB.archive_plates[idx];
    if (!a) return;
    document.getElementById("modalContent").innerHTML = `
      <div style="text-align:center;">
        <div class="p-code">${a.code}</div>
        <h3 style="margin:4px 0 14px;color:var(--ink-950);">${lang==='zh'?a.zh:a.en}</h3>
        <div style="background:#f8fafc;border-radius:12px;padding:12px;max-height:68vh;overflow:auto;">
          <img src="${a.img}" style="max-width:100%;height:auto;border-radius:8px;" />
        </div>
        <div style="margin-top:14px;display:flex;justify-content:center;gap:12px;">
          <button class="btn-primary" onclick="document.getElementById('rfqCustom').value += (${JSON.stringify(a.code)} + ' ');YH_closeModal();location.hash='#rfq';">
            ${lang==='zh'?'+ 引用此页老款号去询样':'+ Quote Mold from This Plate'}
          </button>
        </div>
      </div>
    `;
    document.getElementById("modalBackdrop").classList.add("open");
  }
  window.YH_openArchive = openArchiveModal;

  function closeModal() {
    document.getElementById("modalBackdrop").classList.remove("open");
  }
  window.YH_closeModal = closeModal;

  function renderCategoryTabs() {
    const t = I18N[lang];
    const wrap = document.getElementById("catTabs");
    let html = `<button class="cat-btn ${activeCat==='all'?'active':''}" data-cat="all">${t.allCats} <span class="cat-count">${DB.products.length}</span></button>`;
    DB.categories.forEach(c => {
      const cnt = DB.products.filter(p => p.cat === c.id).length;
      const lbl = lang === "zh" ? `${c.code} ${c.zh}` : `${c.code} ${c.en}`;
      html += `<button class="cat-btn ${activeCat===c.id?'active':''}" data-cat="${c.id}">${lbl} <span class="cat-count">${cnt}</span></button>`;
    });
    wrap.innerHTML = html;
    wrap.querySelectorAll(".cat-btn").forEach(btn => {
      btn.addEventListener("click", () => {
        activeCat = btn.dataset.cat;
        renderCategoryTabs();
        renderProducts();
      });
    });
  }

  function renderTagPills() {
    const t = I18N[lang];
    const tags = [
      { id: "all", lbl: t.tagAll },
      { id: "clear", lbl: t.tagClear },
      { id: "needle-safe", lbl: t.tagNeedle },
      { id: "metal-hook", lbl: t.tagMetal },
      { id: "cascade", lbl: t.tagCascade }
    ];
    const wrap = document.getElementById("tagPills");
    wrap.innerHTML = tags.map(tg =>
      `<button class="tag-btn ${activeTag===tg.id?'active':''}" data-tag="${tg.id}">${tg.lbl}</button>`
    ).join("");
    wrap.querySelectorAll(".tag-btn").forEach(btn => {
      btn.addEventListener("click", () => {
        activeTag = btn.dataset.tag;
        renderTagPills();
        renderProducts();
      });
    });
  }

  function renderProducts() {
    const t = I18N[lang];
    const q = searchQuery.trim().toLowerCase();
    const list = DB.products.filter(p => {
      if (activeCat !== "all" && p.cat !== activeCat) return false;
      if (activeTag !== "all" && !(p.tags || []).includes(activeTag)) return false;
      if (q) {
        const hay = [p.id, p.code, p.zh_name, p.en_name, p.material_zh, p.material_en, p.sizes_zh, p.desc_zh, p.desc_en].join(" ").toLowerCase();
        const terms = q.split(/\s+/).filter(Boolean);
        const match = terms.every(term => hay.includes(term) || (term.length >= 2 && [...term].every(ch => hay.includes(ch))));
        if (!match) return false;
      }
      return true;
    });

    const grid = document.getElementById("productGrid");
    if (!list.length) {
      grid.innerHTML = `<div style="grid-column:1/-1;text-align:center;padding:48px;background:#fff;border-radius:14px;color:var(--slate-500);">${lang==='zh'?'未找到匹配型号，请切换分类或直接联系工厂来样定制。':'No matching models found. Try clearing filters or contact us for custom tooling.'}</div>`;
      return;
    }

    grid.innerHTML = list.map(p => {
      const inCart = sampleCart.includes(p.id);
      const inset = p.sub_img ? `<div class="p-inset"><img src="${p.sub_img}" alt="detail" loading="lazy"/></div>` : "";
      return `
        <article class="p-card">
          <div class="p-stage ${p.dark_bg ? 'dark' : 'light'}" onclick="YH_openModal('${p.id}')">
            <span class="p-badge">${lang==='zh'?p.badge_zh:p.badge_en}</span>
            <span class="p-cat-tag">${catLabel(p.cat)}</span>
            <img class="p-main" src="${p.img}" alt="${lang==='zh'?p.zh_name:p.en_name}" loading="lazy" />
            ${inset}
          </div>
          <div class="p-body">
            <div class="p-code">${displayCode(p)}</div>
            <h3 class="p-title">${lang==='zh'?p.zh_name:p.en_name}</h3>
            <div class="p-specs-mini">
              <div><b>${t.lblMat}</b>${lang==='zh'?p.material_zh:p.material_en}</div>
              <div><b>${t.lblSize}</b>${lang==='zh'?p.sizes_zh:p.sizes_en}</div>
            </div>
            <p class="p-desc">${lang==='zh'?p.desc_zh:p.desc_en}</p>
            <div class="p-actions">
              <button class="btn-detail" onclick="YH_openModal('${p.id}')">${t.btnSpecs}</button>
              <button class="btn-sample ${inCart?'added':''}" onclick="YH_toggleSample('${p.id}', event)">${inCart ? t.btnAdded : t.btnAdd}</button>
            </div>
          </div>
        </article>
      `;
    }).join("");
  }

  function renderStaticLists() {
    document.getElementById("oemGrid").innerHTML = DB.oem_showcase.map(o => `
      <div class="oem-box">
        <div class="oem-media"><img src="${o.img}" alt="${lang==='zh'?o.title_zh:o.title_en}" loading="lazy"/></div>
        <div class="oem-content">
          <h3>${lang==='zh'?o.title_zh:o.title_en}</h3>
          <p>${lang==='zh'?o.desc_zh:o.desc_en}</p>
        </div>
      </div>
    `).join("");

    document.getElementById("archiveGrid").innerHTML = DB.archive_plates.map((a, idx) => `
      <div class="arch-item" onclick="YH_openArchive(${idx})">
        <div class="arch-thumb"><img src="${a.img}" alt="${a.code}" loading="lazy"/></div>
        <div class="arch-meta">
          <div class="arch-code">${a.code}</div>
          <div class="arch-name">${lang==='zh'?a.zh:a.en}</div>
        </div>
      </div>
    `).join("");

    document.getElementById("moldingGrid").innerHTML = DB.molding_cases.map(m => `
      <div class="mold-card">
        <img src="${m.img}" alt="${lang==='zh'?m.zh:m.en}" loading="lazy"/>
        <div>
          <h4>${lang==='zh'?m.zh:m.en}</h4>
          <p>${lang==='zh'?m.spec_zh:m.spec_en}</p>
        </div>
      </div>
    `).join("");

    document.getElementById("pressBody").innerHTML = DB.press_equipment.map(r => `
      <tr>
        <td><b>${r.ton}</b></td>
        <td>${r.qty} ${lang==='zh'?'台':'pcs'}</td>
        <td>${lang==='zh'?r.brand_zh:r.brand_en}</td>
        <td>${lang==='zh'?r.use_zh:r.use_en}</td>
      </tr>
    `).join("");
  }

  function renderCartPills() {
    const t = I18N[lang];
    document.getElementById("cartCount").textContent = sampleCart.length;
    const box = document.getElementById("selectedPills");
    if (!sampleCart.length) {
      box.innerHTML = `<span style="font-size:12.5px;color:#64748b;">${t.emptyCart}</span>`;
      return;
    }
    box.innerHTML = sampleCart.map(id => {
      const p = DB.products.find(x => x.id === id);
      const name = p ? (lang === "zh" ? `${p.id} ${p.zh_name}` : `${p.id} ${p.en_name}`) : id;
      return `<span class="sel-pill">${name} <button type="button" onclick="YH_toggleSample('${id}')">×</button></span>`;
    }).join("");
  }

  function setupBinaryGroup(groupId, getterSetter) {
    const wrap = document.getElementById(groupId);
    wrap.querySelectorAll(".bin-opt").forEach(btn => {
      btn.addEventListener("click", () => {
        wrap.querySelectorAll(".bin-opt").forEach(b => b.classList.remove("active"));
        btn.classList.add("active");
        getterSetter(btn.dataset.val);
      });
    });
  }

  function buildRfqText() {
    const models = sampleCart.map(id => {
      const p = DB.products.find(x => x.id === id);
      return p ? `- ${displayCode(p)} (${lang==='zh'?p.zh_name:p.en_name})` : `- ${id}`;
    }).join("\n");
    const custom = document.getElementById("rfqCustom").value.trim();
    const color = document.getElementById("rfqColor").value.trim() || (lang==='zh'?'待沟通确认':'To be confirmed');
    const logoTxt = needLogo === "yes" ? (lang==='zh'?'是（需要加印品牌 Logo）':'Yes (Custom Brand Logo)') : (lang==='zh'?'否（无需加印 Logo）':'No');
    const clipTxt = needClip === "yes" ? (lang==='zh'?'是（需要配套尺码夹）':'Yes (Matching Size Clips)') : (lang==='zh'?'否（无需尺码夹）':'No');
    const comp = document.getElementById("rfqCompany").value.trim() || (lang==='zh'?'未填写':'N/A');
    const contact = document.getElementById("rfqContact").value.trim() || (lang==='zh'?'未填写':'N/A');
    const qty = document.getElementById("rfqQty").value.trim() || (lang==='zh'?'待确认':'To be confirmed');

    if (lang === "zh") {
      return `【源华橡塑 · 官网衣架选样与询价单】\n意向型号：\n${models || '- 待沟通选型'}\n补充款号/尺寸：${custom || '无'}\n指定颜色：${color}\n是否加印 Logo：${logoTxt}\n是否需要尺码夹：${clipTxt}\n预计采购量：${qty}\n客户公司：${comp}\n联系方式：${contact}`;
    }
    return `[Yuanhua Plastics - Garment Hanger Sample & RFQ]\nSelected Models:\n${models || '- Custom Consultation'}\nAdditional Notes: ${custom || 'None'}\nDesired Color: ${color}\nCustom Brand Logo: ${logoTxt}\nMatching Size Clips: ${clipTxt}\nEstimated Qty: ${qty}\nCompany: ${comp}\nContact: ${contact}`;
  }

  function applyLanguage() {
    const t = I18N[lang];
    document.documentElement.lang = lang === "zh" ? "zh-CN" : "en";
    document.title = t.pageTitle;
    document.querySelectorAll("[data-i18n]").forEach(el => {
      const key = el.getAttribute("data-i18n");
      if (t[key] !== undefined) el.textContent = t[key];
    });
    document.querySelectorAll("[data-i18n-html]").forEach(el => {
      const key = el.getAttribute("data-i18n-html");
      if (t[key] !== undefined) el.innerHTML = t[key];
    });
    document.getElementById("searchInput").placeholder = t.searchPh;
    document.getElementById("rfqCustom").placeholder = t.phCustomCode;
    document.getElementById("rfqColor").placeholder = t.phColor;
    renderSpotlight();
    renderCatRibbon();
    renderCategoryTabs();
    renderTagPills();
    renderProducts();
    renderStaticLists();
    renderCartPills();
  }

  document.addEventListener("DOMContentLoaded", () => {
    setupBinaryGroup("logoToggleGroup", val => { needLogo = val; });
    setupBinaryGroup("clipToggleGroup", val => { needClip = val; });

    document.getElementById("langBtn").addEventListener("click", () => {
      lang = lang === "zh" ? "en" : "zh";
      applyLanguage();
    });
    document.getElementById("searchInput").addEventListener("input", e => {
      searchQuery = e.target.value;
      renderProducts();
    });
    document.getElementById("mobileToggle").addEventListener("click", () => {
      document.getElementById("mainNav").classList.toggle("open");
    });
    document.getElementById("modalBackdrop").addEventListener("click", e => {
      if (e.target.id === "modalBackdrop") closeModal();
    });
    document.getElementById("btnCopyRfq").addEventListener("click", () => {
      navigator.clipboard.writeText(buildRfqText()).then(() => showToast(I18N[lang].toastCopied));
    });
    document.getElementById("btnEmailRfq").addEventListener("click", () => {
      const body = encodeURIComponent(buildRfqText());
      const subj = encodeURIComponent(lang === "zh" ? "衣架选样与定制询价 - 源华官网" : "Garment Hanger Sample & RFQ Inquiry");
      window.location.href = `mailto:lirun2749960400@gmail.com?cc=2749960400@qq.com&subject=${subj}&body=${body}`;
    });
    document.getElementById("btnCopyAddr").addEventListener("click", () => {
      navigator.clipboard.writeText(I18N[lang].cAddrVal).then(() => showToast(I18N[lang].toastCopied));
    });

    document.querySelectorAll(".gal-thumbs img").forEach(img => {
      img.addEventListener("click", () => {
        document.getElementById("galMain").src = img.src;
        document.querySelectorAll(".gal-thumbs img").forEach(x => x.classList.remove("active"));
        img.classList.add("active");
      });
    });

    document.querySelectorAll('a[href^="#"]').forEach(a => {
      a.addEventListener("click", e => {
        const id = a.getAttribute("href").slice(1);
        const el = id === "top" ? document.body : document.getElementById(id);
        if (el) {
          e.preventDefault();
          el.scrollIntoView({ behavior: "smooth" });
          document.getElementById("mainNav").classList.remove("open");
        }
      });
    });

    applyLanguage();
    resetSpotTimer();
  });
})();
