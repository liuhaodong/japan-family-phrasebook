// Japan Family Master Itinerary Data (Dec 5, 2026 – Jan 10, 2027)
// Synced with latest Gmail & Google Calendar bookings (as of Nov 30, 2026)
window.TRIP_ITINERARY = {
  title: "日本家庭35晚长假全场景行程与日语手册",
  subtitle: "2026年12月5日 – 2027年1月10日 · 成田 · 东京高轮 · 轻井泽滑雪 · 银座保育园周 & 纪念日 · 福冈博多 · 由布院龟之井别庄 · 东京浜松町跨年",
  family: [
    { name: "刘浩东 (Haodong Liu)", role: "爸爸 · Google SWE Manager", jpName: "劉 浩東（りゅう こうとう / リュウ）" },
    { name: "滕帅帅 (Sherry Teng)", role: "妈妈 · Software Engineer", jpName: "シェリー（滕 帥帥）" },
    { name: "Jinny (静怡)", role: "大女儿 · 6岁半 (未就学児 / 小学生料金需确认)", jpName: "ジニー（6歳半・ろくさいはん）" },
    { name: "Jaycie", role: "小女儿 · 2岁半 (婴儿车 / 纸尿裤 / 6岁以下免费)", jpName: "ジェイシー（2歳半・にさいはん）" }
  ],

  // International & Domestic Flights (ZIPAIR + ANA)
  flights: [
    {
      direction: "国际去程 Outbound",
      date: "2026-12-05 (周六) → 12-06 (周日)",
      airline: "ZIPAIR Tokyo",
      flightNo: "ZG025",
      confCode: "CYBNOT",
      depAirport: "SFO (旧金山国际机场)",
      depTime: "15:35 PST (12/5)",
      arrAirport: "NRT T1 (东京成田第一航站楼)",
      arrTime: "19:55 JST (12/6)",
      seats: "18C, 19E, 19G",
      baggage: "2件托运行李 × 30 kg (Checked Bags: 2× 30 kg)",
      note: "抵达 NRT T1 后，若需寄送雪具/大件行李，1F 到达大厅 Yamato 黑猫宅急便 & JAL ABC 柜台营业至 22:30；随后前往 1F 16号巴士站搭乘日航成田免费接驳车。"
    },
    {
      direction: "日本国内 Domestic",
      date: "2026-12-19 (周六)",
      airline: "ANA 全日空",
      flightNo: "NH253",
      confCode: "FXTJ65",
      depAirport: "HND T2 (东京羽田机场第2航站楼)",
      depTime: "12:40 JST (已调晚10分钟)",
      arrAirport: "FUK (福冈机场国内线)",
      arrTime: "14:40 JST",
      seats: "Economy K · 4人已确认",
      baggage: "ANA 国内线标准托运行李",
      note: "11:00 前从新高轮格兰王子大饭店退房前往羽田 T2；抵达福冈机场后打车约 15 分钟直达博多运河城旁的福冈君悦酒店。"
    },
    {
      direction: "日本国内 Domestic",
      date: "2026-12-27 (周日)",
      airline: "ANA 全日空",
      flightNo: "NH254",
      confCode: "E2Z36O",
      depAirport: "FUK Term D (福冈机场国内线)",
      depTime: "13:25 JST (已调晚10分钟)",
      arrAirport: "HND (东京羽田机场)",
      arrTime: "15:05 JST",
      seats: "Economy K · 4人已确认",
      baggage: "ANA 国内线标准托运行李",
      note: "约 11:00–11:15 从福冈君悦退房打车 15 分钟赴机场，可在 FUK 3F 拉面滑行道吃告别拉面；落地羽田后乘东京单轨电车 15 分钟直达浜松町，步行 3 分钟到 Airbnb。"
    },
    {
      direction: "国际返程 Inbound",
      date: "2027-01-10 (周日)",
      airline: "ZIPAIR Tokyo",
      flightNo: "ZG026",
      confCode: "CYBNOT",
      depAirport: "NRT T1 (东京成田第一航站楼)",
      depTime: "21:25 JST (1/10)",
      arrAirport: "SFO (旧金山国际机场)",
      arrTime: "13:45 PST (1/10 同日抵达)",
      seats: "19G, 18J, 18H",
      baggage: "2件托运行李 × 30 kg (Checked Bags: 2× 30 kg)",
      note: "1/10 白天可在东京享受完整最后一天，16:30–17:00 左右从大门站（都营浅草线/京成Sky Access直达）或品川/东京站（JR N'EX）前往成田 T1。"
    }
  ],

  // 3 Smart Luggage Hacks across the 35 nights
  luggageHacks: [
    {
      date: "12/6 (周日) 晚 19:55 – 22:30",
      title: "锦囊 1 · 成田 T1 机场黑猫宅急便 (可选)",
      route: "成田 T1 1F 到达大厅 → 后续酒店",
      icon: "📦",
      detail: "成田 T1 1F 到达大厅的 Yamato (黑猫宅急便) 与 JAL ABC 柜台营业至 22:30。如果有暂时不用的大件衣物或装备，可在出关后直接寄往后续酒店。",
      phraseModuleId: 15
    },
    {
      date: "12/9 (周三) 退房时",
      title: "锦囊 2 · 高轮王子酒店群「同园跨楼寄存」神操作",
      route: "樱花塔王子酒店 (退房) ➔ 新高轮格兰王子大饭店 (寄存至12/12)",
      icon: "🧳",
      detail: "The Prince Sakura Tower 与 Grand Prince Hotel Shin Takanawa 共享同一个高轮日本庭园！12/9 退房去轻井泽前，请樱花塔礼宾部将大行李箱直接转存至隔壁「新高轮格兰王子」保管至 12/12 入住，全家仅背 3 天轻便包坐北陆新干线去轻井泽滑雪！",
      phraseModuleId: 3
    },
    {
      date: "12/21 (周一) 退房时",
      title: "锦囊 3 · 福冈君悦寄存大箱 ➔ 轻装去由布院温泉",
      route: "福冈君悦酒店 (寄存1晚) ➔ 由布院龟之井别庄 ➔ 12/22 回福冈君悦",
      icon: "♨️",
      detail: "在福冈君悦分为两段入住 (12/19–21 及 12/22–27)。12/21 乘 JR 由布3号前往由布院「龟之井别庄」时，将所有大行李箱留在福冈君悦礼宾部寄存，仅带 1 晚过夜包去泡温泉！",
      phraseModuleId: 3
    }
  ],

  // 6 Major Trip Legs with full schedule, timeline items, and coordinates
  legs: [
    {
      id: "all",
      shortTitle: "全部行程 (All 35晚)",
      dates: "12/5 – 1/10",
      icon: "🗾",
      modules: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18],
      mapCenter: [35.2, 136.0],
      mapZoom: 5
    },
    {
      id: "leg1",
      shortTitle: "Leg 1 · 成田抵达",
      dates: "12/5 – 12/7 (1晚)",
      nights: 1,
      city: "千叶成田 (Narita)",
      hotel: "Hotel Nikko Narita (ホテル日航成田)",
      hotelConf: "Conf #25050SH056067 · One Harmony #302035054",
      roomType: "Comfort Triple Non-Smoking (本馆 · 3张140×200cm双人床) · ¥19,170 (含税)",
      icon: "✈️",
      color: "#2563eb",
      summary: "ZIPAIR ZG025 19:55 抵达成田T1 → 1F 16号巴士站免费接驳车 → 日航成田酒店休整缓冲",
      mapCenter: [35.774, 140.383],
      mapZoom: 13,
      modules: [1, 2, 3, 4, 10, 12, 17, 18],
      schedule: [
        {
          time: "12/5 15:35 → 12/6 19:55",
          tag: "✈️ 国际航班",
          title: "ZIPAIR ZG025 (SFO → NRT T1)",
          desc: "预约号 #CYBNOT · 座位 18C, 19E, 19G · 托运行李 2×30kg。19:55 降落成田第一航站楼 (Terminal 1)。"
        },
        {
          time: "12/6 20:20 – 22:40",
          tag: "🚌 免费接驳巴士",
          title: "成田 T1 1F 16号巴士站 (Bus Stop #16) → 日航成田酒店",
          desc: "晚间班次每20分钟一班：20:20, 20:40, 21:00, 21:20, 21:40, 22:00, 22:20, 22:40（车程约 5–10 分钟直达酒店大堂）。"
        },
        {
          time: "12/6 21:00 – 23:00",
          tag: "🍜 深夜晚餐 & 补给",
          title: "1F Serena 餐厅 或 本馆 1F 24小时 Lawson 便利店",
          desc: "• Casual Resort Dining Serena (1F)：自助晚餐至 22:00 (L.O. 21:30)；单点热食与客房送餐至 23:00 (L.O. 22:30)。\n• 24小时 Lawson (本馆1F大厅内)：热炸鸡块(からあげクン)、肉包、乌冬/拉面、饭团、三明治、鲜奶、酸奶、切块水果一应俱全。"
        },
        {
          time: "12/7 05:30 – 10:00",
          tag: "🥐 周一早餐优惠",
          title: "Serena 1F 早餐 (出示 One Harmony 会员卡享折扣)",
          desc: "Walk-in One Harmony 会员价：成人 ¥2,700/人，小学生 (6–12岁) ¥1,350，学龄前儿童 (6岁以下) 免费！"
        }
      ]
    },
    {
      id: "leg2",
      shortTitle: "Leg 2 · 东京高轮缓冲",
      dates: "12/7 – 12/9 (2晚)",
      nights: 2,
      city: "东京品川 / 高轮 (Shinagawa / Takanawa)",
      hotel: "The Prince Sakura Tower Tokyo (ザ・プリンス さくらタワー東京)",
      hotelConf: "Amex #20260723210203269 · Deluxe Twin w/ Extra Bed ($1,092.08)",
      roomType: "港区高轮 3-13-1 · 入住 15:00 / 退房 12:00 · 含桑拿 & Amex $100 消费额咨询中",
      icon: "🗼",
      color: "#4f46e5",
      summary: "N'EX 成田特快直达品川站 → 樱花塔王子酒店调时差、采买防寒打底与 SPA → 12/9 跨楼寄存大箱",
      mapCenter: [35.6272, 139.7368],
      mapZoom: 15,
      modules: [1, 2, 3, 4, 8, 10, 15, 16, 17, 18],
      schedule: [
        {
          time: "12/7 上午",
          tag: "🚆 机场进城直达",
          title: "日航成田免费巴士 → 成田 T1 → JR 成田特快 (N'EX) 直达品川站",
          desc: "乘10分钟接驳车回成田 T1，换乘 JR Narita Express (全车指定席，约70分钟) 直达品川站 (Shinagawa)。从高轮口 (Takanawa Exit) 过马路步行3分钟即达樱花塔王子酒店。"
        },
        {
          time: "12/7 – 12/8",
          tag: "🌸 倒时差 & 滑雪行前采买",
          title: "高轮日本庭园散步、Uniqlo 保暖打底采买 & SPA THE SAKURA",
          desc: "• 顺手在 Uniqlo 买齐全家 Heattech 极暖/超极暖打底衣裤、抓绒/轻羽绒中层与足底暖宝宝（靴下用カイロ），顺便备好 Jinny 的薄棉室内手套。\n• 已致信酒店礼宾部咨询 Amex The Hotel Collection $100 消费额用于 SPA THE SAKURA。"
        },
        {
          time: "12/9 11:30 退房",
          tag: "🧳 关键行李操作",
          title: "礼宾部跨楼转存大行李箱 → 新高轮格兰王子大饭店",
          desc: "因为樱花塔与新高轮格兰王子共享同一片高轮日本庭园，退房时请礼宾部将沉重的大行李箱直接转交并寄存在「Grand Prince Hotel Shin Takanawa」至 12/12 入住！"
        }
      ]
    },
    {
      id: "leg3",
      shortTitle: "Leg 3 · 轻井泽滑雪",
      dates: "12/9 – 12/12 (3晚)",
      nights: 3,
      city: "长野轻井泽 (Karuizawa)",
      hotel: "Karuizawa Prince Hotel East (軽井沢プリンスホテル イースト)",
      hotelConf: "Ref #43764SG072561 · Forest Twin 含早餐 (¥158,865)",
      roomType: "长野县北佐久郡轻井泽町 1016-75 · 入住 15:00 / 退房 12:00",
      icon: "⛷️",
      color: "#0284c7",
      summary: "北陆新干线轻装直达 → 轻井泽王子东馆 → 12/10 Jinny Pandaruman 中文私教课 (#3253496)、爸妈轮班滑雪、雪人乐园与奥莱",
      mapCenter: [36.341, 138.638],
      mapZoom: 14,
      modules: [1, 2, 3, 4, 5, 8, 10, 12, 17, 18],
      schedule: [
        {
          time: "12/9 (周三) 下午",
          tag: "🚄 北陆新干线 & 奥莱采买",
          title: "品川/东京 → 轻井泽站 → 东馆入住 & 奥莱买齐滑雪配件",
          desc: "• 只背 3 天轻便行李乘北陆新干线直达轻井泽站，南口坐免费接驳车或打车到东馆。\n• 步行 5 分钟至轻井泽王子购物广场（奥莱）买齐全家防水滑雪手套、雪镜、脖套、厚滑雪袜（雪场不租贴身小件）。\n• 提前 2 天以上在 Wakuwaku Rental 东馆店网上预约雪服/成人雪具租赁，并注册 Seibu Prince 会员享缆车优惠。"
        },
        {
          time: "12/10 (周四) 10:30 – 12:30",
          tag: "⛷️ ✅已预约 #3253496",
          title: "Jinny 1对1 中文滑雪私教课 · Pandaruman 东馆小屋",
          desc: "• 预订号 #3253496（2小时中文私教 · ¥40,000，课内免费含儿童双板、雪鞋、头盔，无需另租）。\n• ⚠️ 务必提前 20–30 分钟（10:00）穿好雪服、上完厕所并戴好薄室内手套到东馆门口小屋签到。\n• 同步安排：浩东上午爽滑 2 小时，Sherry 陪 Jaycie 坐免费园内巴士去日归雪人乐园（Higaeri Snowman Park，未满 3 岁免费）。"
        },
        {
          time: "12/11 (周五) 全天",
          tag: "❄️ 轮班滑雪 & 森林温泉",
          title: "Sherry 上午滑雪 + 亲子玩雪 · 下午森林温泉与圣诞点灯",
          desc: "• 上午 Sherry 租雪具滑雪，浩东带姐妹俩去日归雪人乐园玩雪盆或东馆缓坡练习（Jinny 小学生以下缆车免费）。\n• 傍晚享东馆专属 Forest Hot Spring 森林温泉与圣诞森林点灯。"
        },
        {
          time: "12/12 (周六) 下午",
          tag: "🚄 返回东京品川",
          title: "12:00 退房 → 轻井泽站 → 东京/品川 → 入住新高轮格兰王子",
          desc: "乘北陆新干线返回东京，入住「Grand Prince Hotel Shin Takanawa」(#43779SG130173)，领取 12/9 寄存的大行李箱。"
        }
      ]
    },
    {
      id: "leg4",
      shortTitle: "Leg 4 · 保育园 & 银座纪念日",
      dates: "12/12 – 12/19 (7晚)",
      nights: 7,
      city: "东京高轮 & 银座 (Takanawa & Ginza)",
      hotel: "Grand Prince Hotel Shin Takanawa (グランドプリンスホテル新高輪)",
      hotelConf: "Ref #43779SG130173 · Superior Natural Triple (¥250,806)",
      roomType: "港区高轮 3-13-1 · 入住 14:00 / 退房 11:00 · 领取 12/9 转存大箱",
      icon: "🍣",
      color: "#db2777",
      summary: "Jinny & Jaycie 就读「銀座インターナショナル保育園 あんふぁにぃ」(12/14–12/17) · 湘南美容诊所 & 银座结婚7周年午餐",
      mapCenter: [35.669, 139.764],
      mapZoom: 15,
      modules: [1, 2, 4, 6, 7, 8, 10, 12, 15, 16, 17, 18],
      schedule: [
        {
          time: "12/14 (周一) – 12/17 (周四) 09:30–17:30",
          tag: "👧👶 ✅姐妹同园已确认",
          title: "銀座インターナショナル保育園 あんふぁにぃ (Enfant Ginza)",
          desc: "• 地址：中央区銀座 2-12-3 ライトビル 2F · TEL 03-6278-7858 · 设施长：佐々木翔（原まほうの保育園已于 11/30 取消）。\n• 费用：¥1,600/小时 + ¥860/天 Pack（含午餐/尿裤/饮品）每人，最后一天 12/17 园内【现金】结账（不收信用卡）。\n• 每日必带：护照、换洗衣物1套、吃饭围兜、户外鞋袜、帽子；首日另带午睡毯（不午睡可画画涂色）。\n• ⚠️ 12/18(周五) 因园内活动无法托管，请确认是否使用ママズスマイル銀座店备选或调整当日安排。"
        },
        {
          time: "12/14 (周一) 11:00 – 12:30",
          tag: "🏥 ✅已预约",
          title: "湘南美容クリニック 新橋銀座口院 (Shonan Beauty Clinic)",
          desc: "面诊与当日施术预约（Profhilo Structura / Botox）。地址：港区新橋 1-12-9 A-PLACE 新橋駅前 9F。⚠️ 如需改期或取消请至少提前 2 天，勿带学龄前儿童同行。"
        },
        {
          time: "12/15 (周二) 11:30 – 13:15",
          tag: "🥂 7周年午餐 · ✅已预约",
          title: "銀座 よこ田 (Ginza Yokota) · Tabelog #TD6NPNPJZH",
          desc: "天冨良と鮨 昼会席 (16品 · 90分钟) · 2名 · ¥6,900 + 10%服务费 = ¥7,590/人 (2人共 ¥15,180) · 到店付款 · 銀座 5-5-11 塚本不動産ビル 5F-B。"
        },
        {
          time: "12/16 (周三) 12:00 – 14:00",
          tag: "🥂 7周年午餐 · ✅已预约",
          title: "銀座 山科 (Ginza Yamashina) · Tabelog #899X3CQLAL",
          desc: "完全個室(禁烟包厢) · 早割『克』夏多布里昂炸牛排套餐 (13品 · 2小时) · 2人含税服共 ¥33,000 + 每人必点1杯饮品。💡含生肉料理，入座时可请主厨帮 Sherry 炙烤/做熟。"
        },
        {
          time: "12/17 (周四) 全天",
          tag: "🛍️ 保育园最终日",
          title: "银座自由二人世界 & あんふぁにぃ 17:30 现金结账接娃",
          desc: "原订秋田牛铁板烧银座五明 (#JSZXLQDDQV) 已于 11/18 取消。当日可轻松逛银座/表参道并随性觅食，17:30 接娃时备足日元现金支付 4 天保育费。"
        },
        {
          time: "12/18 (周五) 12:00 – 14:00",
          tag: "🥂 7周年收官 · ✅已预约 (⚠️核对托育)",
          title: "銀座 kappou ukai 肉匠 · Tabelog #E3YXY4QXVN",
          desc: "吧台禁烟 · おまかせランチコース (2小时) · ¥13,200 + 15%服务费 = 2人共 ¥30,360 (饮品另计) · 銀座 8-9-15 ジュエルボックス銀座 B1F。\n⚠️ 注意：あんふぁにぃ 12/18 不可托管，请提前确认当日托育安排（免费取消截止日为 12/16 周三）。"
        }
      ]
    },
    {
      id: "leg5",
      shortTitle: "Leg 5 · 福冈 & 由布院温泉",
      dates: "12/19 – 12/27 (8晚)",
      nights: 8,
      city: "九州福冈博多 & 大分由布院 (Fukuoka & Yufuin)",
      hotel: "Grand Hyatt Fukuoka (2晚+5晚) & 由布院 亀の井別荘 (1晚)",
      hotelConf: "Stay1 Amex #9089133907446 · 龟之井 #3357 8番馆 · Stay2 #14908492",
      roomType: "12/21 将大箱寄存福冈君悦，乘 JR 由布3号轻装去由布院 1 晚",
      icon: "♨️",
      color: "#ea580c",
      summary: "ANA NH253 飞福冈 → 面包超人博物馆 → JR由布3号 & 龟之井别庄8番馆 → 由布院之森回福冈 → 平安夜博多みやちく & 玩具美术馆",
      mapCenter: [33.42, 130.88],
      mapZoom: 9,
      modules: [1, 2, 3, 4, 8, 9, 10, 12, 13, 15, 16, 17, 18],
      schedule: [
        {
          time: "12/19 (周六) 12:40 → 14:40",
          tag: "✈️ ANA NH253 (#FXTJ65)",
          title: "羽田 T2 → 福冈机场 → 入住福冈君悦酒店 (Stay 1: 12/19–21)",
          desc: "Amex 预约号 #9089133907446（2 Twin Beds · $999.70 · 15:00 入住）。福冈机场打车约 15 分钟即达博多运河城旁的 Grand Hyatt Fukuoka。晚餐享博多豚骨拉面！"
        },
        {
          time: "12/20 (周日) 10:00 – 16:00",
          tag: "🎈 ✅已购票 #976c3e83128b",
          title: "福冈面包超人儿童博物馆 (Fukuoka Anpanman Children's Museum)",
          desc: "CLOUD PASS 4张票已付 ¥8,800（2大2小 · 10:00–16:00 自由入场、当日可再入场）。地址：博多リバレインモール 5F–6F。⚠️ 截图无效，入场须现场打开 Gmail 实时电子票链接！"
        },
        {
          time: "12/21 (周一) 12:14 → 14:39",
          tag: "🚂 ✅JR由布3号 + ♨️龟之井别庄",
          title: "寄存大箱 → JR 特急ゆふ3号 (#61552) → 14:39 旅馆接驳 → 亀の井別荘 8番館",
          desc: "• JR-KYUSHU #61552（识别号 1993）：博多 12:14 → 由布院 14:39，3号车 8AB、9A（¥14,070）。⚠️ 乘车前务必携订票信用卡到 JR 车站取实体票！\n• 14:39 龟之井别庄专车在由布院站接站（已由堤谦太郎先生确认）。\n• 亀の井別荘 Res #3357：离栋 8番館（带私汤露天风吕、房内怀石晚/早餐 · ¥178,090 · TEL 0977-84-3166）。"
        },
        {
          time: "12/22 (周二) 11:00 → 14:19",
          tag: "🚂 ✅由布院之森2号 (#64797)",
          title: "11:00 旅馆送站 → JR ゆふいんの森2号 → 返回福冈君悦 (Stay 2: 12/22–27)",
          desc: "• 11:00 龟之井别庄专车送至由布院站。\n• JR-KYUSHU #64797（识别号 1993）：由布院 12:01 → 博多 14:19，1号车 12BCD（¥15,320）；可去餐车盖纪念章、买冰淇淋！\n• 抵达博多后打车回福冈君悦领取大箱，入住 Stay 2（Conf #14908492 · 圣诞周连住 5 晚）。"
        },
        {
          time: "12/24 (周四) 18:00 – 19:45",
          tag: "🥩 平安夜大餐 · ✅已预约 #6NEQVVS2R4",
          title: "博多みやちく (Hakata Miyachiku) 宫崎牛铁板烧",
          desc: "Tabelog #6NEQVVS2R4 · 全家 4 人（2大2小，儿童不计套餐费，已备注儿童椅）。套餐：Premium Course ヒレテイト【限定】100g（¥14,800/成人 = 2人 ¥29,600 含税无服务费）。地址：博多区中洲 5-2-1 ジェイパーク中洲ビル 2F（TEL 092-262-2914）。"
        },
        {
          time: "12/26 (周六) 10:00 – 17:00",
          tag: "🧸 ✅已购票 #38443932",
          title: "福冈玩具美术馆 (Fukuoka Toy Museum · LaLaport 福冈 1F)",
          desc: "e-tix Order #38443932 · 4张票已付 ¥5,600（2成人 + 1名0–2岁 + 1名3–6岁 · 不限时游玩，出示条码电子票）。地址：LaLaport 福岡 1F オーバルパーク（12/26 09:00 前可免费取消）。顺路可看门口 1:1 实物大高达立像！"
        }
      ]
    },
    {
      id: "leg6",
      shortTitle: "Leg 6 · 东京浜松町跨年",
      dates: "12/27 – 1/10 (14晚)",
      nights: 14,
      city: "东京浜松町 / 大门 (Hamamatsucho / Daimon)",
      hotel: "Airbnb: 001｜浜松町・大門｜徒歩3分｜空港直結｜東京タワー近く",
      hotelConf: "连住14晚温馨公寓 · 浜松町站/大门站步行3分钟",
      roomType: "东京都港区浜松町2丁目 (近东京塔 & 增上寺)",
      icon: "⛩️",
      color: "#059669",
      summary: "ANA NH254 福冈飞羽田 → 单轨15分钟直达浜松町 → 14晚东京生活、增上寺/东京塔跨年与新年初诣 → 1/10 晚 ZIPAIR 返程旧金山",
      mapCenter: [35.6565, 139.752],
      mapZoom: 15,
      modules: [1, 2, 3, 8, 10, 11, 12, 14, 15, 16, 17, 18],
      schedule: [
        {
          time: "12/27 (周日) 13:25 → 15:05",
          tag: "✈️ ANA NH254 (#E2Z36O) & 🚝单轨直达",
          title: "福冈 (FUK Term D) → 羽田 (HND) → 东京单轨电车直达浜松町站",
          desc: "11:00–11:15 从福冈君悦出发赴机场（在 FUK 3F 吃告别拉面）；15:05 落地羽田后乘 Tokyo Monorail 约 15 分钟直达终点站「浜松町 (Hamamatsucho)」，步行 3 分钟即达 Airbnb 公寓。"
        },
        {
          time: "12/31 除夕 – 1/3 元旦",
          tag: "⛩️ 增上寺跨年 & 初诣",
          title: "步行前往东京塔 & 增上寺 (Zojoji Temple) 新年参拜 (初詣)",
          desc: "公寓步行即可到达增上寺与芝公园游乐场！体验日本大晦日跨年氛围、新年初诣祈福、求御守与神签 (おみくじ)、品尝年越荞麦面与百货公司新年福袋 (初売り)。"
        },
        {
          time: "1/10 (周日) 16:30 → 21:25",
          tag: "✈️ 圆满返程旧金山",
          title: "浜松町/大门 → 成田 T1 → ZIPAIR ZG026 (21:25 起飞 → 同日 13:45 抵 SFO)",
          desc: "享受完整的最后一天东京时光！16:30–17:00 左右从大门站搭乘都营浅草线/京成 Sky Access 直达成田 T1（或从品川/东京站乘 JR N'EX），搭乘 21:25 ZG026 (#CYBNOT · 座位 19G, 18J, 18H) 飞回旧金山。"
        }
      ]
    }
  ],

  // 7 Accommodations with exact Lat/Lng for Interactive Map & Taxi Cards
  accommodations: [
    {
      id: "hotel-1",
      legId: "leg1",
      dates: "12/6 – 12/7 (1晚)",
      name: "Hotel Nikko Narita",
      jpName: "ホテル日航成田",
      address: "〒286-0106 千葉県成田市取香500",
      lat: 35.7825,
      lng: 140.3802,
      note: "Conf #25050SH056067 · One Harmony #302035054 · Comfort Triple (¥19,170) · 成田T1 1F 16号站每20分钟免费接驳",
      taxiDriverText: "運転手さん、こちらの「ホテル日航成田」（成田市取香500）までお願いします。"
    },
    {
      id: "hotel-2",
      legId: "leg2",
      dates: "12/7 – 12/9 (2晚)",
      name: "The Prince Sakura Tower Tokyo",
      jpName: "ザ・プリンス さくらタワー東京",
      address: "〒108-8612 東京都港区高輪 3-13-1",
      lat: 35.6267,
      lng: 139.7361,
      note: "Amex #20260723210203269 ($1,092.08) · 品川站高轮口步行3分钟 · 入住 15:00 / 退房 12:00 · 12/9 退房时把大箱转去隔壁新高轮格兰王子寄存",
      taxiDriverText: "運転手さん、品川駅高輪口の「ザ・プリンス さくらタワー東京」（港区高輪3-13-1）の正面玄関までお願いします。"
    },
    {
      id: "hotel-3",
      legId: "leg3",
      dates: "12/9 – 12/12 (3晚)",
      name: "Karuizawa Prince Hotel East",
      jpName: "軽井沢プリンスホテル イースト",
      address: "〒389-0193 長野県北佐久郡軽井沢町大字軽井沢 1016-75",
      lat: 36.3402,
      lng: 138.6416,
      note: "Ref #43764SG072561 (¥158,865 含早餐) · 12/10 10:30 Pandaruman 东馆私教 #3253496 · 紧邻森林温泉与奥莱",
      taxiDriverText: "運転手さん、「軽井沢プリンスホテル イースト」（イースト館のロビー）までお願いします。"
    },
    {
      id: "hotel-4",
      legId: "leg4",
      dates: "12/12 – 12/19 (7晚)",
      name: "Grand Prince Hotel Shin Takanawa",
      jpName: "グランドプリンスホテル新高輪",
      address: "〒108-8612 東京都港区高輪 3-13-1",
      lat: 35.6258,
      lng: 139.7347,
      note: "Ref #43779SG130173 (¥250,806) · 保育园周与银座纪念日驻地 · 入住时领取 12/9 从樱花塔转存过来的大行李箱",
      taxiDriverText: "運転手さん、品川の「グランドプリンスホテル新高輪」（港区高輪3-13-1）の正面玄関までお願いします。"
    },
    {
      id: "hotel-5",
      legId: "leg5",
      dates: "12/19 – 12/21 & 12/22 – 12/27 (2晚+5晚)",
      name: "Grand Hyatt Fukuoka",
      jpName: "グランドハイアット福岡",
      address: "〒812-0018 福岡県福岡市博多区住吉 1-2-82（キャナルシティ博多）",
      lat: 33.5902,
      lng: 130.4111,
      note: "Stay1 Amex #9089133907446 ($999.70) · Stay2 #14908492 · 12/21 退房时将大行李寄存至 12/22 回来连住5晚",
      taxiDriverText: "運転手さん、キャナルシティ博多の「グランドハイアット福岡」（博多区住吉1-2-82）の正面玄関までお願いします。"
    },
    {
      id: "hotel-6",
      legId: "leg5",
      dates: "12/21 – 12/22 (1晚)",
      name: "Yufuin Kamenoi Bessou",
      jpName: "由布院 亀の井別荘（かめのいべっそう）",
      address: "〒879-5102 大分県由布市湯布院町川上 2633-1",
      lat: 33.2669,
      lng: 131.3688,
      note: "Res #3357 · 離れ 8番館 (¥178,090 一泊二食) · 已确认 12/21 14:39 由布院站接站 & 12/22 11:00 送站 · TEL 0977-84-3166",
      taxiDriverText: "運転手さん、金鱗湖の近くの「亀の井別荘」（湯布院町川上2633-1）までお願いします。"
    },
    {
      id: "hotel-7",
      legId: "leg6",
      dates: "12/27 – 1/10 (14晚)",
      name: "Airbnb 001｜浜松町・大門",
      jpName: "浜松町・大門 Airbnb（港区浜松町2丁目）",
      address: "〒105-0013 東京都港区浜松町2丁目（浜松町駅・大門駅 徒歩3分）",
      lat: 35.6554,
      lng: 139.7547,
      note: "近东京塔、增上寺、芝公园 · 12/27 羽田单轨直达浜松町 (15分钟) / 1/10 都营浅草线大门站直达成田",
      taxiDriverText: "運転手さん、JR浜松町駅の近くの「港区浜松町2丁目」のこちらの住所までお願いします。"
    }
  ],

  // 3 Confirmed Ginza 7th Marriage Anniversary Lunches (Dec 15, 16, 18, 2026)
  // (Dec 17 Ginza Gomei #JSZXLQDDQV cancelled Nov 18; Dec 14 switched to Shonan Beauty Clinic)
  ginzaLunches: [
    {
      id: "ginza-2",
      legId: "leg4",
      date: "12/15 (周二) 11:30",
      status: "booked",
      statusLabel: "✅ 已预约 (BOOKED)",
      name: "Ginza Yokota (銀座 よこ田)",
      jpName: "銀座 よこ田",
      address: "東京都中央区銀座 5-5-11 塚本不動産ビル 5F-B",
      lat: 35.6712,
      lng: 139.7646,
      course: "天冨良と鮨 昼会席 (16品 · 90分钟 · 2名)",
      price: "¥6,900 + 10%服务费 = ¥7,590/人 · 2人共 ¥15,180 (到店付款)",
      resCode: "Tabelog #TD6NPNPJZH",
      cancelPolicy: "前一天取消收 50%，当天取消收 100%",
      highlight: "米其林星级传承天妇罗与寿司双享套餐 · あんふぁにぃ保育园 Day 2 期间"
    },
    {
      id: "ginza-3",
      legId: "leg4",
      date: "12/16 (周三) 12:00",
      status: "booked",
      statusLabel: "✅ 已预约 (BOOKED · 完全個室)",
      name: "Ginza Yamashina (銀座 山科)",
      jpName: "銀座 山科",
      address: "東京都中央区銀座 6-4-3 GICROS GINZA GEMS 7F",
      lat: 35.6708,
      lng: 139.7634,
      course: "完全個室(禁烟包厢) · 早割『克』夏多布里昂炸牛排套餐 (13品 · 2小时)",
      price: "¥15,000 + 10%服/包厢费 = 2人共 ¥33,000 (另需每人必点1杯饮品)",
      resCode: "Tabelog #899X3CQLAL",
      cancelPolicy: "前一天取消收 100%，当天取消收 100%",
      highlight: "名物夏多布里昂炸牛排 · 💡 含生肉料理（可请主厨帮 Sherry 炙烤/做熟）· 需每人点1杯饮料"
    },
    {
      id: "ginza-5",
      legId: "leg4",
      date: "12/18 (周五) 12:00",
      status: "booked",
      statusLabel: "✅ 已预约 (⚠️确认当天托育)",
      name: "Kappou Ukai Nikusho (銀座 kappou ukai 肉匠)",
      jpName: "銀座 kappou ukai 肉匠",
      address: "東京都中央区銀座 8-9-15 ジュエルボックス銀座 B1F",
      lat: 35.6672,
      lng: 139.7621,
      course: "カウンター禁煙 (吧台禁烟 · 2小时) · おまかせランチコース",
      price: "¥13,200 + 15%服务费 = ¥15,180/人 · 2人共 ¥30,360 (饮品另计)",
      resCode: "Tabelog #E3YXY4QXVN",
      cancelPolicy: "12/16(周三)前免费取消；前一天 50%，当天 100%",
      highlight: "Ukai集团顶级割烹板前 · ⚠️ あんふぁにぃ 12/18 因活动不可托管，请提前确认当日托育安排"
    }
  ],

  // Additional Key Transit, Daycare, Dining & Landmark Pins for the Interactive Map
  landmarks: [
    {
      id: "lm-nrt",
      legId: "leg1",
      category: "airport",
      icon: "✈️",
      name: "成田国际机场 T1 (Narita Terminal 1)",
      jpName: "成田国際空港 第1ターミナル",
      address: "千葉県成田市三里塚御料牧場1-1",
      lat: 35.7647,
      lng: 140.3863,
      note: "12/6 19:55 ZG025 抵达 (1F 16号站乘日航酒店巴士) · 1/10 21:25 ZG026 返程"
    },
    {
      id: "lm-shinagawa",
      legId: "leg2",
      category: "transit",
      icon: "🚆",
      name: "JR 品川站 高轮口 (Shinagawa Station Takanawa Exit)",
      jpName: "品川駅 高輪口",
      address: "東京都港区高輪3丁目",
      lat: 35.6284,
      lng: 139.7387,
      note: "N'EX 成田特快直达站 · 过马路步行3分钟即达樱花塔与新高轮格兰王子大饭店"
    },
    {
      id: "lm-karuizawa-ski",
      legId: "leg3",
      category: "attraction",
      icon: "⛷️",
      name: "轻井泽王子滑雪场 · Pandaruman 东馆 & 奥莱",
      jpName: "軽井沢プリンスホテルスキー場 イースト",
      address: "長野県北佐久郡軽井沢町軽井沢",
      lat: 36.3418,
      lng: 138.6348,
      note: "12/10 10:30 Jinny 1对1中文私教 (#3253496) · 日归雪人乐园(未满3岁免费) · 轻井泽王子购物广场奥莱"
    },
    {
      id: "lm-enfant-ginza",
      legId: "leg4",
      category: "attraction",
      icon: "🏫",
      name: "银座国际保育园 あんふぁにぃ (Enfant Ginza)",
      jpName: "銀座インターナショナル保育園 あんふぁにぃ",
      address: "〒104-0061 東京都中央区銀座2-12-3 ライトビル2F",
      lat: 35.6725,
      lng: 139.7706,
      note: "12/14(周一)–12/17(周四) 09:30–17:30 · Jinny & Jaycie 姐妹同园已确认 · TEL 03-6278-7858 · 12/17 现金结账"
    },
    {
      id: "lm-shonan-clinic",
      legId: "leg4",
      category: "attraction",
      icon: "🏥",
      name: "湘南美容诊所 新桥银座口院 (Shonan Beauty Clinic)",
      jpName: "湘南美容クリニック 新橋銀座口院",
      address: "〒105-0004 東京都港区新橋1-12-9 A-PLACE新橋駅前9F",
      lat: 35.6673,
      lng: 139.7592,
      note: "12/14(周一) 11:00–12:30 面诊及当日施术预约（Profhilo Structura / Botox）"
    },
    {
      id: "lm-hnd",
      legId: "leg5",
      category: "airport",
      icon: "✈️",
      name: "东京羽田机场 (Haneda Airport)",
      jpName: "羽田空港 (東京国際空港)",
      address: "東京都大田区羽田空港",
      lat: 35.5494,
      lng: 139.7798,
      note: "12/19 12:40 ANA NH253 (#FXTJ65) 飞福冈 · 12/27 15:05 ANA NH254 (#E2Z36O) 抵羽田换乘东京单轨15分钟直达浜松町"
    },
    {
      id: "lm-fuk",
      legId: "leg5",
      category: "airport",
      icon: "✈️",
      name: "福冈机场 (Fukuoka Airport)",
      jpName: "福岡空港",
      address: "福岡県福岡市博多区下臼井778-1",
      lat: 33.5859,
      lng: 130.4507,
      note: "距博多市区极近，打车15分钟直达福冈君悦 · 12/27 返程前可在 3F 拉面滑行道吃告别拉面"
    },
    {
      id: "lm-anpanman-fuk",
      legId: "leg5",
      category: "attraction",
      icon: "🎈",
      name: "福冈面包超人儿童博物馆 (Anpanman Museum)",
      jpName: "福岡アンパンマンこどもミュージアムinモール",
      address: "福岡県福岡市博多区下川端町3-1 博多リバレインモール5F・6F",
      lat: 33.5947,
      lng: 130.4055,
      note: "12/20(周日) 10:00–16:00 · CLOUD PASS #976c3e83128b (4人 ¥8,800 已付 · 现场开实时电子票链接)"
    },
    {
      id: "lm-hakata-miyachiku",
      legId: "leg5",
      category: "attraction",
      icon: "🥩",
      name: "博多みやちく (Hakata Miyachiku · 平安夜铁板烧)",
      jpName: "博多みやちく",
      address: "福岡県福岡市博多区中洲5-2-1 ジェイパーク中洲ビル2F",
      lat: 33.5934,
      lng: 130.4042,
      note: "12/24(周四) 18:00 · Tabelog #6NEQVVS2R4 · 全家4人(2大2小 · Premium Course ¥14,800×2 · TEL 092-262-2914)"
    },
    {
      id: "lm-toy-museum-fuk",
      legId: "leg5",
      category: "attraction",
      icon: "🧸",
      name: "福冈玩具美术馆 (Fukuoka Toy Museum · LaLaport)",
      jpName: "福岡おもちゃ美術館（ららぽーと福岡 1F）",
      address: "福岡県福岡市博多区那珂6-23-1 ららぽーと福岡 1F オーバルパーク",
      lat: 33.5651,
      lng: 130.4408,
      note: "12/26(周六) 10:00–17:00 · e-tix #38443932 (4人 ¥5,600 已付 · 出示条码电子票)"
    },
    {
      id: "lm-zojoji",
      legId: "leg6",
      category: "attraction",
      icon: "⛩️",
      name: "增上寺 & 东京塔 (Zojoji Temple & Tokyo Tower)",
      jpName: "増上寺・東京タワー・芝公園",
      address: "東京都港区芝公園 4-7-35",
      lat: 35.6574,
      lng: 139.7482,
      note: "距离浜松町 Airbnb 步行可达 · 跨年与元旦新年初诣参拜、芝公园儿童游乐场"
    }
  ]
};
