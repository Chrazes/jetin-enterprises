// Translations of the page, picked with the language menu at the top.
// Each line is: "the English text": { the same text in each other language }.
// - The name "Jetin Enterprises" is never translated, and neither are brand names (Komatsu, Hitachi…) and place names.
// - Words in {curly brackets} are filled in by the page (a price, a date, a number): keep them exactly as they are.
// - To add a language: add it to LANGUAGES, then add it to every text below. "node test.js" lists any you missed.
// Dates, month names and weekday names are not here: the browser translates those itself.

const LANGUAGES = { en: "English", fil: "Filipino", ko: "한국어", ja: "日本語", zh: "中文" };

const TEXT = {
  // ---- top of the page ----
  "Skip to content": { fil: "Lumaktaw sa nilalaman", ko: "본문으로 건너뛰기", ja: "本文へスキップ", zh: "跳到主要内容" },
  "Main": { fil: "Pangunahing menu", ko: "주 메뉴", ja: "メインメニュー", zh: "主菜单" },
  "Language": { fil: "Wika", ko: "언어", ja: "言語", zh: "语言" },
  "Services": { fil: "Mga serbisyo", ko: "서비스", ja: "サービス", zh: "服务项目" },
  "Equipment": { fil: "Equipment", ko: "장비", ja: "重機", zh: "设备" },
  "Photos": { fil: "Mga larawan", ko: "사진", ja: "写真", zh: "照片" },
  "Contact": { fil: "Kontak", ko: "문의", ja: "お問い合わせ", zh: "联系方式" },
  "Get a quote": { fil: "Magpa-quote", ko: "견적 문의", ja: "見積もり依頼", zh: "获取报价" },
  "Yellow Komatsu excavator with its operator in the cab, in front of a telecom tower": {
    fil: "Dilaw na Komatsu excavator na may operator sa loob ng cab, sa harap ng isang telecom tower",
    ko: "통신탑 앞에 서 있는 노란색 Komatsu 굴착기와 운전석의 기사",
    ja: "通信塔の前に停まる黄色いKomatsuの油圧ショベルと、運転席のオペレーター",
    zh: "通信塔前的黄色 Komatsu 挖掘机，驾驶室内坐着操作员",
  },
  "Excavation, demolition and heavy equipment rental. Trusted since 2010.": {
    fil: "Excavation, demolition at heavy equipment rental. Pinagkakatiwalaan mula pa noong 2010.",
    ko: "굴착, 철거, 중장비 임대. 2010년부터 쌓아 온 신뢰.",
    ja: "掘削、解体、重機レンタル。2010年から信頼され続けています。",
    zh: "土方开挖、拆除和重型设备租赁。自 2010 年起值得信赖。",
  },
  "See our services": { fil: "Tingnan ang aming mga serbisyo", ko: "서비스 보기", ja: "サービスを見る", zh: "查看服务项目" },
  "In business since": { fil: "Nasa negosyo mula noong", ko: "설립 연도", ja: "創業年", zh: "成立年份" },
  "We work in": { fil: "Saan kami nagtatrabaho", ko: "서비스 지역", ja: "対応エリア", zh: "服务范围" },
  "Metro Manila and nearby provinces": { fil: "Metro Manila at mga karatig-probinsya", ko: "메트로 마닐라 및 인근 주", ja: "マニラ首都圏と近隣の州", zh: "马尼拉大都会及周边省份" },
  "Call or text": { fil: "Tumawag o mag-text", ko: "전화 또는 문자", ja: "電話・SMS", zh: "电话或短信" },

  // ---- the company and its services (the service names come from config.js: change one there and change its line here too) ----
  "We build, dig and demolish": { fil: "Nagtatayo, naghuhukay at nagde-demolish kami", ko: "짓고, 파고, 철거합니다", ja: "建てる、掘る、壊す", zh: "建造、开挖、拆除" },
  "Since June 2010, Jetin Enterprises has taken on construction and demolition work of every size, and rents out the heavy equipment to do it.": {
    fil: "Mula pa noong June 2010, tumatanggap ang Jetin Enterprises ng construction at demolition na trabaho, malaki man o maliit, at nagpapa-rent ng heavy equipment para dito.",
    ko: "Jetin Enterprises는 2010년 6월부터 규모에 관계없이 건설 및 철거 공사를 맡아 왔으며, 공사에 필요한 중장비도 임대합니다.",
    ja: "Jetin Enterprises は2010年6月の創業以来、規模を問わず建設・解体工事を請け負い、工事に必要な重機のレンタルも行っています。",
    zh: "自 2010 年 6 月起，Jetin Enterprises 承接各种规模的建筑和拆除工程，并出租施工所需的重型设备。",
  },
  "Our licensed and accredited team has worked on schools, gas stations, power plants, malls, warehouses, residential and commercial buildings, infrastructure and quarries, for both government and private clients.": {
    fil: "Ang aming licensed at accredited na team ay nakapagtrabaho na sa mga paaralan, gas station, power plant, mall, warehouse, residential at commercial na gusali, imprastraktura at quarry, para sa gobyerno at pribadong kliyente.",
    ko: "면허와 자격을 갖춘 저희 팀은 학교, 주유소, 발전소, 쇼핑몰, 창고, 주거 및 상업용 건물, 기반 시설, 채석장 등 정부와 민간의 다양한 현장에서 일해 왔습니다.",
    ja: "免許・資格を持つ当社のチームは、学校、ガソリンスタンド、発電所、ショッピングモール、倉庫、住宅・商業ビル、インフラ、採石場など、官公庁・民間を問わず多くの現場で実績を積んできました。",
    zh: "我们持证并经认证的团队曾为政府和私营客户服务，项目包括学校、加油站、发电厂、商场、仓库、住宅和商业建筑、基础设施及采石场。",
  },
  "We work anywhere in Metro Manila and nearby provinces, including {areas}. Is your project somewhere else? Ask us.": {
    fil: "Nagtatrabaho kami kahit saan sa Metro Manila at mga karatig-probinsya, kasama ang {areas}. Sa ibang lugar ang project ninyo? Itanong lang sa amin.",
    ko: "메트로 마닐라 전역과 {areas} 등 인근 주에서 작업합니다. 다른 지역의 프로젝트인가요? 문의해 주세요.",
    ja: "マニラ首都圏全域と、{areas}などの近隣の州で対応しています。それ以外の地域の場合も、お問い合わせください。",
    zh: "我们的服务范围覆盖马尼拉大都会及周边省份，包括 {areas}。项目在其他地区？欢迎咨询。",
  },
  "Two excavators and a worker on a cleared site, with trees behind": {
    fil: "Dalawang excavator at isang manggagawa sa isang nilinis na lote, may mga puno sa likod",
    ko: "정리된 현장의 굴착기 두 대와 작업자, 뒤편의 나무들",
    ja: "整地された現場に立つ2台の油圧ショベルと作業員。背後には木々",
    zh: "平整场地上的两台挖掘机和一名工人，背景是树木",
  },
  "Construction excavation": { fil: "Construction excavation", ko: "건설 굴착", ja: "建設掘削工事", zh: "建筑土方开挖" },
  "Demolition": { fil: "Demolition", ko: "철거", ja: "解体工事", zh: "拆除工程" },
  "Land development": { fil: "Land development", ko: "부지 조성", ja: "土地造成", zh: "土地开发" },
  "Hauling": { fil: "Hauling", ko: "운반", ja: "運搬", zh: "运输清运" },
  "Road reblocking": { fil: "Road reblocking", ko: "도로 콘크리트 재포장", ja: "道路コンクリート舗装の打ち替え", zh: "道路混凝土路面翻修" },
  "Pipe-laying": { fil: "Pipe-laying", ko: "배관 매설", ja: "配管敷設工事", zh: "管道铺设" },
  "Steel post erection": { fil: "Steel post erection", ko: "철제 기둥 설치", ja: "鋼製柱の建て込み", zh: "钢柱架设" },
  "Heavy equipment rental": { fil: "Heavy equipment rental", ko: "중장비 임대", ja: "重機レンタル", zh: "重型设备租赁" },

  // ---- equipment (the machine names come from config.js: change one there and change its line here too) ----
  "Equipment for rent": { fil: "Equipment na pinapa-rent", ko: "임대 장비", ja: "レンタル重機", zh: "租赁设备" },
  "We lease a wide range of construction equipment, run and maintained by our experienced drivers and operators. Need a machine that is not listed? Ask us.": {
    fil: "Nagpapa-rent kami ng iba't ibang construction equipment, na pinapatakbo at mine-maintain ng aming mga experienced na driver at operator. Wala sa listahan ang machine na kailangan ninyo? Itanong lang sa amin.",
    ko: "다양한 건설 장비를 임대하며, 경험 많은 기사와 운전원이 장비를 운용하고 정비합니다. 목록에 없는 장비가 필요하신가요? 문의해 주세요.",
    ja: "経験豊富なドライバーとオペレーターが運転・整備する、さまざまな建設機械をレンタルしています。一覧にない機械をお探しの場合も、お問い合わせください。",
    zh: "我们出租多种施工设备，由经验丰富的司机和操作员负责操作与维护。需要清单上没有的设备？欢迎咨询。",
  },
  "Backhoe / excavator": { fil: "Backhoe / excavator", ko: "백호 / 굴착기", ja: "バックホー / 油圧ショベル", zh: "反铲 / 挖掘机" },
  "Hydraulic breaker": { fil: "Hydraulic breaker", ko: "유압 브레이커", ja: "油圧ブレーカー", zh: "液压破碎锤" },
  "Dump truck": { fil: "Dump truck", ko: "덤프트럭", ja: "ダンプトラック", zh: "自卸卡车" },
  "Road roller": { fil: "Road roller (pison)", ko: "로드 롤러", ja: "ロードローラー", zh: "压路机" },
  "Rate on request": { fil: "I-request ang presyo", ko: "요금 문의", ja: "料金はお問い合わせください", zh: "价格请咨询" },
  "per day, per unit": { fil: "kada araw, kada unit", ko: "1대 1일 기준", ja: "1台1日あたり", zh: "每台每天" },
  "per hour, per unit": { fil: "kada oras, kada unit", ko: "1대 1시간 기준", ja: "1台1時間あたり", zh: "每台每小时" },
  "{price} per day": { fil: "{price} kada araw", ko: "1일 {price}", ja: "1日あたり {price}", zh: "每天 {price}" },
  "{price} per hour": { fil: "{price} kada oras", ko: "1시간 {price}", ja: "1時間あたり {price}", zh: "每小时 {price}" },
  "{n} day": { fil: "{n} araw", ko: "{n}일", ja: "{n}日間", zh: "{n} 天" },
  "{n} days": { fil: "{n} araw", ko: "{n}일", ja: "{n}日間", zh: "{n} 天" },
  "{n} hour": { fil: "{n} oras", ko: "{n}시간", ja: "{n}時間", zh: "{n} 小时" },
  "{n} hours": { fil: "{n} oras", ko: "{n}시간", ja: "{n}時間", zh: "{n} 小时" },
  "Komatsu PC200 excavator (dry rate)": { fil: "Komatsu PC200 excavator (dry rate)", ko: "Komatsu PC200 굴착기 (유류비 별도)", ja: "Komatsu PC200 油圧ショベル（燃料別）", zh: "Komatsu PC200 挖掘机（不含燃油）" },
  "Komatsu PC200 excavator (monthly)": { fil: "Komatsu PC200 excavator (buwanan)", ko: "Komatsu PC200 굴착기 (월 단위)", ja: "Komatsu PC200 油圧ショベル（月単位）", zh: "Komatsu PC200 挖掘机（按月租）" },
  "Dry rate: you pay for the diesel.": { fil: "Dry rate: kayo ang sasagot sa diesel.", ko: "유류비 별도: 경유는 고객 부담입니다.", ja: "燃料別料金：軽油はお客様のご負担です。", zh: "不含燃油：柴油由客户承担。" },
  "Comes with an operator. You pay for the diesel and hydraulic oil.": {
    fil: "May kasamang operator. Kayo ang sasagot sa diesel at hydraulic oil.",
    ko: "기사 포함. 경유와 유압유는 고객 부담입니다.",
    ja: "オペレーター付き。軽油と作動油はお客様のご負担です。",
    zh: "含操作员。柴油和液压油由客户承担。",
  },
  "per month, per unit": { fil: "kada buwan, kada unit", ko: "1대 1개월 기준", ja: "1台1か月あたり", zh: "每台每月" },
  "{price} per month": { fil: "{price} kada buwan", ko: "1개월 {price}", ja: "1か月あたり {price}", zh: "每月 {price}" },
  "{n} month": { fil: "{n} buwan", ko: "{n}개월", ja: "{n}か月", zh: "{n} 个月" },
  "{n} months": { fil: "{n} buwan", ko: "{n}개월", ja: "{n}か月", zh: "{n} 个月" },
  "Contract jobs are priced per project. Payment terms are part of your quotation.": {
    fil: "Per project ang presyo ng contract jobs. Kasama sa inyong quotation ang payment terms.",
    ko: "도급 공사는 프로젝트별로 견적을 산정합니다. 결제 조건은 견적서에 포함됩니다.",
    ja: "請負工事の料金は案件ごとにお見積りします。お支払い条件はお見積書に記載します。",
    zh: "承包工程按项目报价。付款条件将在报价单中说明。",
  },

  // ---- photos ----
  "Orange Hitachi excavator digging on an earth site, with mountains behind": {
    fil: "Kulay-kahel na Hitachi excavator na naghuhukay sa isang lote, may mga bundok sa likod",
    ko: "산을 배경으로 흙 현장에서 굴착 중인 주황색 Hitachi 굴착기",
    ja: "山を背景に、土の現場で掘削するオレンジ色のHitachiの油圧ショベル",
    zh: "橙色 Hitachi 挖掘机在土方工地作业，背景是群山",
  },
  "Excavator fitted with a hydraulic breaker working on a street": {
    fil: "Excavator na may hydraulic breaker na nagtatrabaho sa isang kalsada",
    ko: "유압 브레이커를 장착하고 도로에서 작업 중인 굴착기",
    ja: "油圧ブレーカーを装着し、道路で作業する油圧ショベル",
    zh: "装有液压破碎锤的挖掘机在街道上作业",
  },
  "Blue Kobelco excavator on a site, with a yellow Komatsu excavator behind it": {
    fil: "Asul na Kobelco excavator sa isang site, may dilaw na Komatsu excavator sa likod",
    ko: "현장의 파란색 Kobelco 굴착기와 그 뒤의 노란색 Komatsu 굴착기",
    ja: "現場に立つ青いKobelcoの油圧ショベルと、その奥の黄色いKomatsuの油圧ショベル",
    zh: "工地上的蓝色 Kobelco 挖掘机，后方是一台黄色 Komatsu 挖掘机",
  },
  "Green Kawasaki road roller in the equipment yard": {
    fil: "Berdeng Kawasaki road roller sa equipment yard",
    ko: "장비 야드에 있는 초록색 Kawasaki 로드 롤러",
    ja: "機材ヤードに置かれた緑色のKawasakiのロードローラー",
    zh: "设备场内的绿色 Kawasaki 压路机",
  },
  "Excavator being loaded onto a trailer truck for transport": {
    fil: "Excavator na ikinakarga sa trailer truck para ihatid",
    ko: "운송을 위해 트레일러 트럭에 실리는 굴착기",
    ja: "運搬のためトレーラーに積み込まれる油圧ショベル",
    zh: "正在装上拖车准备运输的挖掘机",
  },
  "Blue and yellow excavators parked on a project site": {
    fil: "Asul at dilaw na mga excavator na nakaparada sa isang project site",
    ko: "공사 현장에 세워진 파란색과 노란색 굴착기",
    ja: "工事現場に並ぶ青と黄色の油圧ショベル",
    zh: "停放在项目工地上的蓝色和黄色挖掘机",
  },
  "Orange Hitachi excavator working in a yard at night": {
    fil: "Kulay-kahel na Hitachi excavator na nagtatrabaho sa isang yard sa gabi",
    ko: "밤에 야드에서 작업 중인 주황색 Hitachi 굴착기",
    ja: "夜のヤードで作業するオレンジ色のHitachiの油圧ショベル",
    zh: "夜间在场地内作业的橙色 Hitachi 挖掘机",
  },
  "Yellow Komatsu excavator on a site surrounded by trees": {
    fil: "Dilaw na Komatsu excavator sa isang site na napapaligiran ng mga puno",
    ko: "나무로 둘러싸인 현장의 노란색 Komatsu 굴착기",
    ja: "木々に囲まれた現場に立つ黄色いKomatsuの油圧ショベル",
    zh: "树木环绕的工地上的黄色 Komatsu 挖掘机",
  },
  "Yellow road roller and small compaction machines beside a truck": {
    fil: "Dilaw na road roller at maliliit na compaction machine sa tabi ng isang truck",
    ko: "트럭 옆에 놓인 노란색 로드 롤러와 소형 다짐 장비",
    ja: "トラックの横に並ぶ黄色いロードローラーと小型の締固め機械",
    zh: "卡车旁的黄色压路机和小型压实设备",
  },
  "Blue mini excavator in the equipment yard, with a yellow excavator behind it": {
    fil: "Asul na mini excavator sa equipment yard, may dilaw na excavator sa likod",
    ko: "장비 야드의 파란색 미니 굴착기와 그 뒤의 노란색 굴착기",
    ja: "機材ヤードの青いミニショベルと、その奥の黄色い油圧ショベル",
    zh: "设备场内的蓝色小型挖掘机，后方是一台黄色挖掘机",
  },
  "Komatsu PC200 excavator on a cleared lot, side view showing its PC 200 badge": {
    fil: "Komatsu PC200 excavator sa isang nilinis na lote, kita mula sa gilid ang PC 200 na tatak nito",
    ko: "정리된 부지에 있는 Komatsu PC200 굴착기, PC 200 표시가 보이는 측면 모습",
    ja: "整地された敷地に停まるKomatsu PC200油圧ショベル。PC 200の表示が見える側面",
    zh: "平整场地上的 Komatsu PC200 挖掘机，侧面可见 PC 200 标识",
  },
  "Komatsu PC200 excavator on a muddy site under a blue sky, with mountains behind": {
    fil: "Komatsu PC200 excavator sa maputik na site sa ilalim ng asul na langit, may mga bundok sa likod",
    ko: "푸른 하늘 아래 진흙 현장에 있는 Komatsu PC200 굴착기와 뒤편의 산",
    ja: "青空の下、ぬかるんだ現場に立つKomatsu PC200油圧ショベルと、奥の山々",
    zh: "蓝天下泥泞工地上的 Komatsu PC200 挖掘机，后方是群山",
  },
  "Komatsu PC200 excavator with a hydraulic breaker beside its bucket, in front of two condominium towers": {
    fil: "Komatsu PC200 excavator na may hydraulic breaker sa tabi ng bucket nito, sa harap ng dalawang condominium tower",
    ko: "버킷 옆에 유압 브레이커를 둔 Komatsu PC200 굴착기와 뒤편의 고층 아파트 두 동",
    ja: "バケットの横に油圧ブレーカーを置いたKomatsu PC200油圧ショベルと、背後の2棟の高層マンション",
    zh: "铲斗旁放着液压破碎锤的 Komatsu PC200 挖掘机，后方是两栋公寓大楼",
  },
  "Front view of a Komatsu PC200 excavator with its operator in the cab, at a solar farm": {
    fil: "Harapang kuha ng Komatsu PC200 excavator na may operator sa loob ng cab, sa isang solar farm",
    ko: "태양광 발전소 현장에서 운전석에 기사가 탄 Komatsu PC200 굴착기의 정면 모습",
    ja: "太陽光発電所の現場で、運転席にオペレーターが乗ったKomatsu PC200油圧ショベルの正面",
    zh: "太阳能电站工地上 Komatsu PC200 挖掘机的正面，驾驶室内坐着操作员",
  },
  "Komatsu PC200 excavator with its arm stretched out on a cleared lot": {
    fil: "Komatsu PC200 excavator na nakaunat ang braso sa isang nilinis na lote",
    ko: "정리된 부지에서 붐을 뻗은 Komatsu PC200 굴착기",
    ja: "整地された敷地でアームを伸ばしたKomatsu PC200油圧ショベル",
    zh: "平整场地上伸出动臂的 Komatsu PC200 挖掘机",
  },
  "Komatsu PC200 excavator resting its bucket in the mud beside rows of solar panels": {
    fil: "Komatsu PC200 excavator na nakababa ang bucket sa putik, katabi ng mga hanay ng solar panel",
    ko: "태양광 패널 줄 옆 진흙에 버킷을 내려놓은 Komatsu PC200 굴착기",
    ja: "並んだソーラーパネルの横で、ぬかるみにバケットを下ろしたKomatsu PC200油圧ショベル",
    zh: "成排太阳能板旁，铲斗放在泥地上的 Komatsu PC200 挖掘机",
  },
  "Komatsu PC200 excavator on a cleared site with its bucket and a hydraulic breaker, a condominium tower behind": {
    fil: "Komatsu PC200 excavator sa isang nilinis na site, kasama ang bucket nito at isang hydraulic breaker, may condominium tower sa likod",
    ko: "정리된 현장에 버킷과 유압 브레이커와 함께 있는 Komatsu PC200 굴착기와 뒤편의 고층 아파트",
    ja: "整地された現場に、バケットと油圧ブレーカーとともに停まるKomatsu PC200油圧ショベルと、背後の高層マンション",
    zh: "平整工地上的 Komatsu PC200 挖掘机，旁边是铲斗和液压破碎锤，后方是一栋公寓大楼",
  },
  "Komatsu PC200 excavator on a muddy road beside a solar farm, with power lines behind": {
    fil: "Komatsu PC200 excavator sa maputik na daan sa tabi ng isang solar farm, may mga linya ng kuryente sa likod",
    ko: "태양광 발전소 옆 진흙길에 있는 Komatsu PC200 굴착기와 뒤편의 송전선",
    ja: "太陽光発電所の横のぬかるんだ道に立つKomatsu PC200油圧ショベルと、奥の送電線",
    zh: "太阳能电站旁泥泞道路上的 Komatsu PC200 挖掘机，后方是输电线",
  },
  "Komatsu PC200 excavator parked on a cleared lot, seen from the back": {
    fil: "Komatsu PC200 excavator na nakaparada sa isang nilinis na lote, kita mula sa likod",
    ko: "정리된 부지에 세워 둔 Komatsu PC200 굴착기의 뒷모습",
    ja: "整地された敷地に停めたKomatsu PC200油圧ショベルを後ろから見たところ",
    zh: "停在平整场地上的 Komatsu PC200 挖掘机，从后方看",
  },

  // ---- open dates and the quote form ----
  "Open dates and quotations": { fil: "Mga bakanteng petsa at quotation", ko: "예약 가능일 및 견적", ja: "空き状況とお見積り", zh: "可预约日期与报价" },
  "Pick a start date, tell us about the job and we will send you a quotation.": {
    fil: "Pumili ng start date, ikuwento sa amin ang trabaho, at padadalhan namin kayo ng quotation.",
    ko: "시작일을 고르고 작업 내용을 알려 주시면 견적서를 보내 드립니다.",
    ja: "開始日を選び、工事内容をお知らせいただければ、お見積りをお送りします。",
    zh: "选择开工日期并告诉我们工程内容，我们会向您发送报价。",
  },
  "Previous month": { fil: "Nakaraang buwan", ko: "이전 달", ja: "前の月", zh: "上个月" },
  "Next month": { fil: "Susunod na buwan", ko: "다음 달", ja: "次の月", zh: "下个月" },
  "Open": { fil: "Bakante", ko: "예약 가능", ja: "空きあり", zh: "可预约" },
  "Fully booked": { fil: "Fully booked", ko: "예약 마감", ja: "予約でいっぱい", zh: "已约满" },
  "Past date": { fil: "Lumipas na", ko: "지난 날짜", ja: "過去の日付", zh: "已过日期" },
  "Service": { fil: "Serbisyo", ko: "서비스", ja: "サービス", zh: "服务项目" },
  "Units": { fil: "Ilang unit", ko: "대수", ja: "台数", zh: "台数" },
  "Days": { fil: "Ilang araw", ko: "일수", ja: "日数", zh: "天数" },
  "Hours": { fil: "Ilang oras", ko: "시간 수", ja: "時間数", zh: "小时数" },
  "Months": { fil: "Ilang buwan", ko: "개월 수", ja: "月数", zh: "月数" },
  "Start date": { fil: "Petsa ng simula", ko: "시작일", ja: "開始日", zh: "开工日期" },
  "Project location": { fil: "Lokasyon ng project", ko: "현장 위치", ja: "現場の所在地", zh: "项目地点" },
  "About the job (optional)": { fil: "Tungkol sa trabaho (opsyonal)", ko: "작업 내용 (선택)", ja: "工事内容（任意）", zh: "工程说明（选填）" },
  "Your name": { fil: "Inyong pangalan", ko: "이름", ja: "お名前", zh: "您的姓名" },
  "Mobile number": { fil: "Mobile number", ko: "휴대폰 번호", ja: "携帯電話番号", zh: "手机号码" },
  "Email address": { fil: "Email address", ko: "이메일 주소", ja: "メールアドレス", zh: "电子邮箱" },
  "Request a quotation": { fil: "Mag-request ng quotation", ko: "견적 요청하기", ja: "見積もりを依頼する", zh: "申请报价" },
  "This is a request, not a confirmed booking: we will reply with your quotation. We use your details only to answer your request.": {
    fil: "Request pa lamang ito, hindi pa kumpirmadong booking: sasagutin namin ito ng inyong quotation. Gagamitin lamang namin ang inyong detalye para sagutin ang inyong request.",
    ko: "이것은 요청이며 확정된 예약이 아닙니다. 견적서로 회신해 드리겠습니다. 입력하신 정보는 요청에 답변하는 목적으로만 사용됩니다.",
    ja: "これはご依頼であり、確定した予約ではありません。お見積りにてご返信いたします。ご入力いただいた情報は、ご依頼への回答にのみ使用します。",
    zh: "这只是申请，并非已确认的预订：我们会回复您的报价。您的信息仅用于答复您的申请。",
  },
  "That date has already passed.": { fil: "Lumipas na ang petsang iyan.", ko: "이미 지난 날짜입니다.", ja: "その日付はすでに過ぎています。", zh: "该日期已过。" },
  "Sorry, we are fully booked on {date}. Please pick other dates.": {
    fil: "Pasensya na, fully booked na kami sa {date}. Pumili po ng ibang petsa.",
    ko: "죄송합니다. {date}에는 예약이 모두 찼습니다. 다른 날짜를 선택해 주세요.",
    ja: "申し訳ございません。{date}は予約でいっぱいです。別の日程をお選びください。",
    zh: "抱歉，{date} 已约满。请选择其他日期。",
  },
  "Pick a start date on the calendar.": { fil: "Pumili ng start date sa calendar.", ko: "달력에서 시작일을 선택해 주세요.", ja: "カレンダーから開始日を選んでください。", zh: "请在日历上选择开工日期。" },
  "Please pick a service and a start date.": { fil: "Pumili po ng serbisyo at start date.", ko: "서비스와 시작일을 선택해 주세요.", ja: "サービスと開始日を選んでください。", zh: "请选择服务项目和开工日期。" },
  "Please pick the equipment, the number of units and how long you need it.": {
    fil: "Pumili po ng equipment, ilang unit, at kung gaano katagal ninyo ito kailangan.",
    ko: "장비, 대수, 사용 기간을 선택해 주세요.",
    ja: "重機、台数、ご利用期間を選んでください。",
    zh: "请选择设备、台数和使用时长。",
  },
  "We will work out the rental price for you. Send your request and we will reply with a quotation.": {
    fil: "Kami na ang magkukuwenta ng rental price para sa inyo. I-send ang inyong request at sasagutin namin ng quotation.",
    ko: "임대 요금은 저희가 산정해 드립니다. 요청을 보내 주시면 견적서로 회신해 드리겠습니다.",
    ja: "レンタル料金は当社で算出いたします。ご依頼をお送りいただければ、お見積りにてご返信します。",
    zh: "租赁价格将由我们为您核算。请提交申请，我们会回复报价。",
  },
  "This job is priced per project. Send your request and we will reply with a quotation.": {
    fil: "Per project ang presyo ng trabahong ito. I-send ang inyong request at sasagutin namin ng quotation.",
    ko: "이 작업은 프로젝트별로 견적을 산정합니다. 요청을 보내 주시면 견적서로 회신해 드리겠습니다.",
    ja: "この工事は案件ごとにお見積りします。ご依頼をお送りいただければ、お見積りにてご返信します。",
    zh: "此类工程按项目报价。请提交申请，我们会回复报价。",
  },
  "Rental estimate": { fil: "Tinatayang rental", ko: "예상 임대 요금", ja: "レンタル概算料金", zh: "租赁估价" },
  "The final price is confirmed in your quotation.": {
    fil: "Ang final na presyo ay kukumpirmahin sa inyong quotation.",
    ko: "최종 금액은 견적서에서 확정됩니다.",
    ja: "最終的な金額はお見積書で確定します。",
    zh: "最终价格以报价单为准。",
  },
  "Sending…": { fil: "Ipinapadala…", ko: "전송 중…", ja: "送信中…", zh: "发送中…" },
  "Check your email": { fil: "Tingnan ang inyong email", ko: "이메일을 확인해 주세요", ja: "メールをご確認ください", zh: "请查看您的邮箱" },
  "We received your request and will email your quotation to {email} shortly.": {
    fil: "Natanggap na namin ang inyong request at ipapadala namin ang quotation sa {email} sa lalong madaling panahon.",
    ko: "요청을 받았습니다. 견적서를 곧 {email} 주소로 보내 드리겠습니다.",
    ja: "ご依頼を受け付けました。お見積りを、まもなく {email} 宛にメールでお送りします。",
    zh: "我们已收到您的申请，稍后会将报价发送至 {email}。",
  },
  "We emailed your rental estimate to {email}. We will contact you to confirm it. Check your spam folder if you cannot find it.": {
    fil: "Ipinadala na namin sa {email} ang inyong rental estimate. Kokontakin namin kayo para kumpirmahin ito. Tingnan ang spam folder kung hindi ninyo ito makita.",
    ko: "임대 예상 요금을 {email} 주소로 보내 드렸습니다. 확정을 위해 연락드리겠습니다. 메일이 보이지 않으면 스팸함을 확인해 주세요.",
    ja: "レンタルの概算料金を {email} 宛にメールでお送りしました。確定のため、こちらからご連絡いたします。メールが見つからない場合は、迷惑メールフォルダをご確認ください。",
    zh: "我们已将租赁估价发送至 {email}。我们会与您联系确认。如未收到，请查看垃圾邮件文件夹。",
  },
  "Last step: send us your request": {
    fil: "Huling hakbang: ipadala sa amin ang inyong request",
    ko: "마지막 단계: 요청을 보내 주세요",
    ja: "最後のステップ：ご依頼を送信してください",
    zh: "最后一步：将您的申请发送给我们",
  },
  "Send on Messenger": { fil: "Ipadala sa Messenger", ko: "Messenger로 보내기", ja: "Messengerで送信", zh: "通过 Messenger 发送" },
  "Send by email": { fil: "Ipadala sa email", ko: "이메일로 보내기", ja: "メールで送信", zh: "通过电子邮件发送" },
  "Copy": { fil: "Kopyahin", ko: "복사", ja: "コピー", zh: "复制" },
  "Copied. Paste it into your message if it is not filled in for you.": {
    fil: "Nakopya na. I-paste ito sa inyong mensahe kung hindi ito kusang nailagay.",
    ko: "복사되었습니다. 메시지에 자동으로 입력되지 않았다면 붙여넣어 주세요.",
    ja: "コピーしました。メッセージに自動で入力されていない場合は、貼り付けてください。",
    zh: "已复制。如果消息中没有自动填入，请粘贴进去。",
  },

  // ---- contact ----
  "Contact us": { fil: "Makipag-ugnayan sa amin", ko: "문의하기", ja: "お問い合わせ", zh: "联系我们" },
  "Email": { fil: "Email", ko: "이메일", ja: "メール", zh: "电子邮件" },

  // ---- chat ----
  "Chat": { fil: "Chat", ko: "채팅", ja: "チャット", zh: "聊天" },
  "Dismiss greeting": { fil: "Isara ang pagbati", ko: "인사말 닫기", ja: "あいさつを閉じる", zh: "关闭问候" },
  "Chat with our auto-reply bot": { fil: "Makipag-chat sa aming auto-reply bot", ko: "자동 응답 봇과 채팅", ja: "自動応答ボットとチャット", zh: "与自动回复机器人聊天" },
  "Jetin auto-reply": { fil: "Jetin auto-reply", ko: "Jetin 자동 응답", ja: "Jetin 自動応答", zh: "Jetin 自动回复" },
  "Close chat": { fil: "Isara ang chat", ko: "채팅 닫기", ja: "チャットを閉じる", zh: "关闭聊天" },
  "What services do you offer?": { fil: "Ano po ang mga serbisyo ninyo?", ko: "어떤 서비스를 제공하나요?", ja: "どのようなサービスがありますか？", zh: "你们提供哪些服务？" },
  "What equipment do you rent out?": { fil: "Anong equipment po ang pinapa-rent ninyo?", ko: "어떤 장비를 임대하나요?", ja: "どの重機をレンタルできますか？", zh: "你们出租哪些设备？" },
  "How do I get a quotation?": { fil: "Paano po kumuha ng quotation?", ko: "견적은 어떻게 받나요?", ja: "見積もりはどうすればもらえますか？", zh: "如何获取报价？" },
  "How can I contact you?": { fil: "Paano ko po kayo mako-contact?", ko: "어떻게 연락하면 되나요?", ja: "連絡先を教えてください。", zh: "如何联系你们？" },
  "Your question": { fil: "Ang inyong tanong", ko: "질문 입력", ja: "ご質問", zh: "您的问题" },
  "e.g. backhoe on March 15": { fil: "hal. backhoe sa March 15", ko: "예: 3월 15일 굴착기", ja: "例：3月15日に油圧ショベル", zh: "例如：3月15日 挖掘机" },
  "Send": { fil: "Ipadala", ko: "보내기", ja: "送信", zh: "发送" },
  "Get a quote for this date": { fil: "Magpa-quote para sa petsang ito", ko: "이 날짜로 견적 문의", ja: "この日程で見積もり依頼", zh: "按此日期获取报价" },
  "Hello! And welcome to {name} website, how may I assist you today?": {
    fil: "Hello! Welcome sa website ng {name}, ano po ang maitutulong ko sa inyo ngayon?",
    ko: "안녕하세요! {name} 웹사이트에 오신 것을 환영합니다. 무엇을 도와드릴까요?",
    ja: "こんにちは！{name} のウェブサイトへようこそ。本日はどのようなご用件でしょうか？",
    zh: "您好！欢迎访问 {name} 网站，请问有什么可以帮您？",
  },
  "I can help you with:": { fil: "Matutulungan ko po kayo sa:", ko: "다음 내용을 도와드릴 수 있습니다:", ja: "次のようなことをお手伝いできます：", zh: "我可以帮您：" },
  "• Our services": { fil: "• Aming mga serbisyo", ko: "• 서비스 안내", ja: "• サービスのご案内", zh: "• 我们的服务项目" },
  "• Equipment for rent": { fil: "• Equipment na pinapa-rent", ko: "• 임대 장비", ja: "• レンタル重機", zh: "• 租赁设备" },
  "• Checking if a date is open": { fil: "• Pag-check kung bakante ang isang petsa", ko: "• 예약 가능 여부 확인", ja: "• 空き状況の確認", zh: "• 查询某个日期是否可预约" },
  "• Getting a quotation": { fil: "• Pagkuha ng quotation", ko: "• 견적 받기", ja: "• お見積りのご依頼", zh: "• 获取报价" },
  "• The areas we work in": { fil: "• Mga lugar na sineserbisyuhan namin", ko: "• 서비스 지역", ja: "• 対応エリア", zh: "• 我们的服务范围" },
  "• Our location and contact details": { fil: "• Aming lokasyon at contact details", ko: "• 위치 및 연락처", ja: "• 場所と連絡先", zh: "• 我们的位置和联系方式" },
  "You can chat in any language. Other languages go through an online translator.": {
    fil: "Pwede po kayong mag-chat sa kahit anong wika. Ang ibang wika ay dumadaan sa online translator.",
    ko: "어떤 언어로든 채팅하실 수 있습니다. 영어와 필리핀어 이외의 언어는 온라인 번역기를 통해 번역됩니다.",
    ja: "どの言語でもチャットできます。英語とフィリピン語以外の言語は、オンライン翻訳サービスを通して翻訳されます。",
    zh: "您可以使用任何语言聊天。英语和菲律宾语以外的语言将通过在线翻译服务翻译。",
  },
  "This website is now in English. To change it, tell me the language you want, or use the language icon at the top of the page.": {
    fil: "Naka-Filipino na po ang website. Para ibalik sa English, sabihin lang po sa akin ang “English”, o gamitin ang language icon sa itaas ng page.",
    ko: "이제 웹사이트가 한국어로 표시됩니다. 영어로 되돌리려면 “영어”라고 입력하시거나 페이지 상단의 언어 아이콘을 이용해 주세요.",
    ja: "ウェブサイトを日本語に切り替えました。英語に戻すには、「英語」と入力するか、ページ上部の言語アイコンをご利用ください。",
    zh: "网站已切换为中文。如需换回英文，请输入“英文”，或使用页面顶部的语言图标。",
  },
  "How can I help you?": { fil: "Ano po ang maitutulong ko?", ko: "무엇을 도와드릴까요?", ja: "どのようなご用件でしょうか？", zh: "请问有什么可以帮您？" },
  "This website does not have that language, but you can write to me in it. I will answer through an online translator.": {
    fil: "Hindi po available ang language na iyan sa website, pero pwede po kayong mag-message sa akin gamit iyan. Sasagot po ako gamit ang online translator.",
    ko: "이 웹사이트는 해당 언어를 지원하지 않지만, 그 언어로 메시지를 보내셔도 됩니다. 온라인 번역기를 통해 답변해 드립니다.",
    ja: "このウェブサイトはその言語に対応していませんが、その言語でメッセージをお送りいただけます。オンライン翻訳を通してお答えします。",
    zh: "本网站暂不支持该语言，但您可以用该语言发消息，我会通过在线翻译回复您。",
  },
};

// The chat's lines about money and contacts: these never go to the public translator (own() in app.js, OURS_ONLY in quote.js).
// Its price lines use the machine names, notes and prices above, in the shape of the first two lines here.
const CHAT_TEXT = {
  "{machine}: {rate}": { ko: "{machine}: {rate}", ja: "{machine}：{rate}", zh: "{machine}：{rate}" },
  "{machine}: {rate}. {note}": { ko: "{machine}: {rate}. {note}", ja: "{machine}：{rate}。{note}", zh: "{machine}：{rate}。{note}" },
  "Payment terms are part of your quotation. Send a quote request on this page and we will include them.": {
    ko: "결제 조건은 견적서에 포함됩니다. 이 페이지에서 견적을 요청해 주시면 결제 조건을 함께 안내해 드리겠습니다.",
    ja: "お支払い条件はお見積書に記載しております。こちらのページからお見積りをご依頼いただければ、お支払い条件も併せてお知らせいたします。",
    zh: "付款条件包含在报价单中。请在本页面提交报价申请，我们会在报价单中附上付款条件。",
  },
  "rate on request": { ko: "요금 문의", ja: "料金はお問い合わせください", zh: "价格请咨询" },
  "You can reach us here:": { ko: "다음 연락처로 연락하실 수 있습니다:", ja: "こちらからご連絡いただけます：", zh: "您可以通过以下方式联系我们：" },
  "Sorry, I do not know that one yet. I can help with our services, equipment, open dates and quotations. For anything else, please contact us:": {
    ko: "죄송합니다. 그 내용은 아직 안내해 드리기 어렵습니다. 저희 서비스, 장비, 가능한 일정, 견적에 대해 안내해 드릴 수 있습니다. 그 밖의 문의는 다음 연락처로 연락해 주십시오:",
    ja: "申し訳ございません。その件についてはまだお答えできません。当社のサービス、機材、空き日程、お見積りについてご案内できます。その他のお問い合わせは、こちらまでご連絡ください：",
    zh: "抱歉，这个问题我暂时还无法回答。我可以为您介绍我们的服务、设备、可预约日期和报价。其他问题请联系我们：",
  },
  // Every other line of the chat: Korean, Japanese and Chinese never go to the public translator.
  "Rental rates:": { ko: "임대 요금:", ja: "レンタル料金：", zh: "租赁价格：" },
  "Contract jobs are priced per project: the price depends on the work, the place and how long it takes.": {
    ko: "도급 공사는 프로젝트별로 견적을 산정합니다. 금액은 작업 내용, 장소, 기간에 따라 달라집니다.",
    ja: "請負工事の料金は案件ごとにお見積りします。料金は工事内容、場所、期間によって異なります。",
    zh: "承包工程按项目报价：价格取决于工程内容、地点和工期。",
  },
  "Our prices depend on the job: the service or machine, the place and how long it takes.": {
    ko: "저희 요금은 작업에 따라 다릅니다. 서비스나 장비, 장소, 기간에 따라 달라집니다.",
    ja: "当社の料金は作業内容によって異なります。サービスまたは重機、場所、期間によって変わります。",
    zh: "我们的价格视具体工作而定：取决于服务项目或机械设备、地点和所需时间。",
  },
  "Use the quote form on this page: pick the service, the start date and the place, tell us about the job, then send the request. We will reply with a quotation.": {
    ko: "이 페이지의 견적 요청 양식을 이용해 주세요. 서비스, 시작일, 장소를 선택하고 작업 내용을 알려 주신 뒤 요청을 보내 주세요. 견적서로 회신해 드리겠습니다.",
    ja: "このページの見積もり依頼フォームをご利用ください。サービス、開始日、場所を選び、工事内容をお知らせのうえ、ご依頼をお送りください。お見積りにてご返信いたします。",
    zh: "请使用本页面的报价申请表单：选择服务项目、开工日期和地点，告诉我们工程内容，然后提交申请。我们会回复您的报价。",
  },
  "Our experienced drivers and operators run and maintain the equipment. Your quotation says exactly what is included.": {
    ko: "숙련된 운전기사와 장비 기사가 장비를 운용하고 정비합니다. 포함되는 내용은 견적서에 정확히 명시됩니다.",
    ja: "経験豊富なドライバーとオペレーターが重機の運転と整備を行います。含まれる内容はお見積書に明記します。",
    zh: "我们经验丰富的司机和操作员负责设备的操作和维护。报价单中会写明具体包含的内容。",
  },
  "We rent out:": { ko: "다음 장비를 임대합니다:", ja: "レンタル可能な重機：", zh: "我们出租以下设备：" },
  "Need another machine? Ask us: we can add equipment to fit your project.": {
    ko: "다른 장비가 필요하신가요? 문의해 주세요. 프로젝트에 맞게 장비를 추가할 수 있습니다.",
    ja: "ほかの重機をご希望ですか？お問い合わせください。案件に合わせて重機を追加できます。",
    zh: "需要其他机械吗？请咨询我们：我们可以根据您的项目增加设备。",
  },
  "{name} has been in the business since June {since}. Our licensed and accredited team has worked on schools, gas stations, power plants, malls, warehouses, residential and commercial buildings, infrastructure and quarries, for both government and private clients.": {
    ko: "{name}은(는) {since}년 6월부터 이 사업을 이어 오고 있습니다. 면허와 인증을 갖춘 저희 팀은 정부 및 민간 고객을 위해 학교, 주유소, 발전소, 쇼핑몰, 창고, 주거용 및 상업용 건물, 인프라, 채석장 공사를 수행해 왔습니다.",
    ja: "{name}は{since}年6月から事業を続けております。許可・認定を受けた当社のチームは、官公庁と民間のお客様の双方に向けて、学校、ガソリンスタンド、発電所、ショッピングモール、倉庫、住宅・商業ビル、インフラ、採石場の工事を手がけてきました。",
    zh: "{name}自{since}年6月起从事本行业。我们持有执照并获得认证的团队，曾为政府和私人客户承接学校、加油站、发电厂、商场、仓库、住宅和商业建筑、基础设施以及采石场等工程。",
  },
  "We do:": { ko: "저희는 다음 서비스를 제공합니다:", ja: "当社では次のサービスを提供しております：", zh: "我们提供以下服务：" },
  "Tell us about your project and we will send you a quotation.": { ko: "프로젝트에 대해 알려 주시면 견적서를 보내 드리겠습니다.", ja: "案件の内容をお知らせいただければ、お見積りをお送りします。", zh: "请告诉我们您的项目情况，我们会向您发送报价。" },
  "Tell me the date you want to start, for example \"March 15\", and I will check it. You can also see the calendar on this page.": {
    ko: "원하시는 시작일(예: “3월 15일”)을 알려 주시면 확인해 드리겠습니다. 이 페이지의 달력에서도 확인하실 수 있습니다.",
    ja: "開始をご希望の日付を「3月15日」のように教えていただければ、確認いたします。このページのカレンダーでもご確認いただけます。",
    zh: "请告诉我您希望的开工日期，例如“3月15日”，我会为您查询。您也可以查看本页面上的日历。",
  },
  "We are in {address}.": { ko: "저희는 {address}에 있습니다.", ja: "当社は{address}にございます。", zh: "我们位于{address}。" },
  "You're welcome! Anything else?": { ko: "별말씀을요! 더 궁금하신 점이 있으신가요?", ja: "お役に立ててうれしいです！ほかに何かございますか？", zh: "不客气！还有其他需要帮忙的吗？" },
  "Hello! Ask me about our services, the equipment we rent out, open dates or how to get a quotation.": {
    ko: "안녕하세요! 저희 서비스, 임대 장비, 가능한 일정, 견적 받는 방법에 대해 물어보세요.",
    ja: "こんにちは！当社のサービス、レンタル重機、空き日程、お見積りのご依頼方法についてお気軽にご質問ください。",
    zh: "您好！您可以向我咨询我们的服务项目、出租设备、可预约日期或如何获取报价。",
  },
  "Great! Tap the button below to open the quote form with your date filled in.": {
    ko: "좋습니다! 아래 버튼을 누르시면 날짜가 입력된 견적 요청 양식이 열립니다.",
    ja: "かしこまりました！下のボタンをタップすると、日付が入力された見積もり依頼フォームが開きます。",
    zh: "太好了！请点击下方按钮，打开已填好日期的报价申请表单。",
  },
  "That date has already passed. Which date would you like?": { ko: "이미 지난 날짜입니다. 어느 날짜를 원하시나요?", ja: "その日付はすでに過ぎています。ご希望の日付をお知らせください。", zh: "该日期已经过去了。请问您想选哪一天？" },
  "Sorry, we are fully booked on {date}. Tell me another date, or see the calendar on this page.": {
    ko: "죄송합니다. {date}에는 예약이 모두 찼습니다. 다른 날짜를 알려 주시거나 이 페이지의 달력을 확인해 주세요.",
    ja: "申し訳ございません。{date}は予約でいっぱいです。別の日付を教えていただくか、このページのカレンダーをご確認ください。",
    zh: "抱歉，{date} 已约满。请告诉我其他日期，或查看本页面上的日历。",
  },
  "{from} to {until} is open. Tap the button below to ask for a quotation for that date.": {
    ko: "{from}부터 {until}까지 예약 가능합니다. 아래 버튼을 눌러 해당 날짜로 견적을 요청해 주세요.",
    ja: "{from}から{until}まで空いています。下のボタンをタップして、この日程でお見積りをご依頼ください。",
    zh: "{from}至{until}可以预约。请点击下方按钮，按该日期申请报价。",
  },
  "{from} is open. Tap the button below to ask for a quotation for that date.": {
    ko: "{from}에 예약 가능합니다. 아래 버튼을 눌러 해당 날짜로 견적을 요청해 주세요.",
    ja: "{from}は空いています。下のボタンをタップして、この日付でお見積りをご依頼ください。",
    zh: "{from}可以预约。请点击下方按钮，按该日期申请报价。",
  },
  "Okay! Tell me the date you want to start, or use the quote form on this page.": {
    ko: "알겠습니다! 시작을 원하시는 날짜를 알려 주시거나, 이 페이지의 견적 요청 양식을 이용해 주세요.",
    ja: "承知しました！開始をご希望の日付を教えていただくか、このページの見積もり依頼フォームをご利用ください。",
    zh: "好的！请告诉我您希望的开工日期，或使用本页面的报价申请表单。",
  },
};

// ---- the chat asks for the visitor's language, and can switch the website ----

const ASK_LANGUAGE = { en: "What is your language?", fil: "Anong wika po ang gusto ninyo?", ko: "어떤 언어를 사용하시나요?", ja: "ご希望の言語は何ですか？", zh: "您使用哪种语言？" };

// How people name each language. "Hapon" also means afternoon, so it is not here.
const LANGUAGE_NAMES = {
  en: /\benglish\b|\bingl[eé]s\b|영어|英語|英语|英文/,
  fil: /\b(?:filipino|pilipino|(?:mag|nag|magta|nagta|pa)?tagalog|taglish)\b|필리핀어|타갈로그어?|フィリピン語|タガログ語|菲律宾语|菲律賓語|他加禄语/,
  ko: /\b(?:korean|koreano|hangul)\b|한국어|한국말|한글|韓国語|韩语|韓語|韩文|韓文/,
  ja: /\b(?:japanese|nihongo|hapones)\b|일본어|일본말|日本語|日语|日語|日文/,
  zh: /\b(?:chinese|mandarin|intsik)\b|중국어|중국말|中国語|中文|汉语|漢語|华语|華語|普通话|普通話|国语|國語|简体|簡體|繁体|繁體/,
};
const NAMED = `(?:${Object.values(LANGUAGE_NAMES).map(names => names.source).join("|")})`, ANY_LANGUAGE = new RegExp(NAMED, "g");
const OTHER_LANGUAGE = /\b(?:spanish|espa[ñn]ol|french|fran[cç]ais|german|deutsch|italiano?|portuguese|portugu[eê]s|russian|arabic|vietnamese|thai|indonesian|bahasa|bisaya|cebuano|ilocano|ilonggo)\b|русский|العربية|ภาษาไทย|tiếng việt/;
// The language a visitor does not want: "from Korean", "no Korean", "I do not speak English", "영어 못해요", "英語は話せません", "不要中文".
const BETWEEN = `(?:(?!${NAMED})[^,，、。.!?！？\\n])*?`;
const UNWANTED = new RegExp(`\\bfrom (?:the )?${NAMED}|(?:\\b(?:no|not|don'?t|can'?t|cannot|hindi|huwag|wag)\\b|不(?:会|會|懂|说|說|要|想|是|用|能)|[别別]用)${BETWEEN}${NAMED}`
  + `|${NAMED}${BETWEEN}(?:못|몰라|모르|아니|말고|싫|안 ?[돼되](?!나요|요? ?\\?)|ない(?!です|か)|ません(?!か)|ダメ|だめ|無理|苦手|[看听聽]不懂|不行)`, "g");
const SWITCH_BACK = /\b(?:switch|change|go|put|turn|set)\b.*\bback\b|\b(?:paki|buma)?i?balik\b|원래대로|되돌려|돌려|元に戻|もとに戻|戻して|换回|換回|切回|改回/;
// The other words of a request to change the language. "Do you have a Japanese brand?" has words that are not here, so it is not one.
const SWITCH_WORDS = [
  /\b(?:please|pls|plz|switch|change|translate|set|make|turn|put|go|return|back|to|in|into|the|this|that|it|site|website|web|page|chat|version|languages?|can|could|you|u|do|speak|talk|reply|answer|use|i'd|i'm|i'll|i|id|im|am|we|me|my|is|want|would|like|prefer|need|now|no|ok|okay|yes|yeah|hi|hello|again|only|just|let's|lets|and|a|what|which|have|other|another|different|thanks|thank|po|opo|sa|ng|ang|na|nga|lang|nalang|naman|muna|sana|ko|mo|ka|ako|tayo|pa|paki|pakipalit|pakiibalik|pakibalik|palitan|palit|ipalit|ibalik|balik|bumalik|dati|ilipat|gawing|gawin|gusto|gamitin|wika|iba|ibang|pwede|puwede|ba|bang|yung|mag|salamat)\b/g,
  /웹사이트|홈페이지|사이트|페이지|화면|다른|언어|원래대로|되돌려|돌려|돌아가|바꿔|바꾸|변경|전환|사용|번역|답변|말씀|말해|부탁|드려요|드립니다|합니다|습니다|할게요|씁니다|써요|쓸게요|겠어요|겠|주시겠어요|주실래요|주실|주세요|해줘|줘|싶어요|싶|입니다|이에요|예요|안녕하세요|가능|한가요|있나요|되나요|돼요|해요|아니요|아니오|아니|에서|수|다시|이제|저는|나는|으로|로|를|을|은|는|이|가|좀|해|하고|고|놔|요|네/g,
  /ウェブサイト|サイト|ページ|言語|切り替え|切替|変更|変え|戻し|戻す|もどし|表示|翻訳|話せます|話します|話せ|使い|お願い|大丈夫|いただけ|ください|下さい|くれません|くれます|もらえます|できます|したい|たい|します|して|です|ます|あり|から|ので|元|他|別|私|また|に|を|で|は|が|へ|の|も|と|て|か|い|し|す/g,
  /可不可以|网站|網站|网页|網頁|页面|頁面|语言|語言|不好意思|麻烦|麻煩|谢谢|謝謝|请问|請問|怎么|怎麼|其|它|原来|原來|原本|翻译|翻譯|一下|可以|切换|切換|请|請|把|将|將|用|说|說|讲|講|看|我|你|您|想|要|会|會|能|有|别|別|換|换|切|改|成|回|到|为|為|来|來|给|給|吧|吗|嗎|的|了|是|再|帮|幫|好/g,
];

// What a message asks for: the code of one of LANGUAGES, "ask" (a change, without saying to which language), "other" (a language the website
// does not have) or "" (not about the language at all). before: the language to switch back to.
function languageAsked(message, before) {
  const t = message.toLowerCase().normalize("NFC").replace(/[’‘]/g, "'").replace(/([会會是要想能])不\1/g, "$1").replace(UNWANTED, " "); // 能不能 is "can", not "cannot"
  const named = (t.match(ANY_LANGUAGE) || []).pop(); // "Korean to English": the last one
  const rest = SWITCH_WORDS.reduce((left, words) => left.replace(words, " "), t.replace(ANY_LANGUAGE, " ").replace(OTHER_LANGUAGE, " ")).replace(/[^\p{L}\p{N}]/gu, "");
  // With a language named, one leftover Korean, Japanese or Chinese letter is a word ending. Two are a word, like "address" in 英文地址.
  if (/\p{Script=Latin}|\p{N}/u.test(rest) || rest.length > (named ? 1 : 0)) return "";
  if (named) return Object.keys(LANGUAGE_NAMES).find(code => LANGUAGE_NAMES[code].test(named));
  if (before && SWITCH_BACK.test(t)) return before;
  return OTHER_LANGUAGE.test(t) ? "other" : /\blanguages?\b|\bwika\b|언어|言語|语言|語言/.test(t) ? "ask" : "";
}

// The language a message is written in, as far as its letters tell: "ko", "ja", "zh" or "". Chinese characters alone can be Japanese too.
// A few such letters in an English sentence, like a name, do not count.
function writtenIn(message, japanese) {
  const count = letters => (message.match(letters) || []).length;
  const korean = count(/\p{Script=Hangul}/gu), kana = count(/[\p{Script=Hiragana}\p{Script=Katakana}]/gu), han = count(/\p{Script=Han}/gu);
  if (!korean && !kana && !han || (korean + kana + han) * 3 < count(/\p{Script=Latin}/gu)) return "";
  return korean ? "ko" : kana || japanese ? "ja" : "zh";
}

// The online translator sometimes returns scrambled letters ("‚±‚ê") for Korean, Japanese or Chinese. Such a text is not shown.
const LETTERS = { ko: /\p{Script=Hangul}/u, ja: /[\p{Script=Hiragana}\p{Script=Katakana}\p{Script=Han}]/u, zh: /\p{Script=Han}/u };
// english: the line it translates. A Latin word it does not have ("WeChat fakeid") is not shown.
const readable = (text, to, english = "") => !LETTERS[to.slice(0, 2)] || LETTERS[to.slice(0, 2)].test(text)
  && (text.normalize("NFKC").match(/\p{Script=Latin}+/gu) || []).every(word => english.toLowerCase().includes(word.toLowerCase()));

if (typeof module !== "undefined") module.exports = { LANGUAGES, TEXT, ASK_LANGUAGE, LANGUAGE_NAMES, languageAsked, writtenIn, readable, CHAT_TEXT }; // lets test.js check the translations
