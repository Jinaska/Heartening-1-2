/* =========================================================
   英単語データ  高校1年 1学期 中間テスト範囲
   Lesson 1 & Lesson 2（全91語）
   ---------------------------------------------------------
   ★ 単語の追加・修正はこのファイルだけ直せばOK ★
   pos（品詞）:  動 / 名 / 形 / 副 / 接 / 句
   句（イディオム）は ipa を "" にしてください。
   def: 英英定義（テストのマッチング問題に出たものだけ）
   ========================================================= */

const WORDS = [
  /* ===== Lesson 1 ===== */
  /* -- part 1 -- */
  { id: 1,  lesson: 1, part: 1, word: "fulfill",            ipa: "fulfíl",        pos: "動", ja: "～を実現させる、果たす",        def: "to do something that you really wanted to do" },
  { id: 2,  lesson: 1, part: 1, word: "longtime",           ipa: "lɔ́(ː)ŋtàim",   pos: "形", ja: "長年の" },
  { id: 3,  lesson: 1, part: 1, word: "operation",          ipa: "ɑ̀pəréiʃən",    pos: "名", ja: "手術" },
  { id: 4,  lesson: 1, part: 1, word: "sadly",              ipa: "sǽdli",         pos: "副", ja: "悲しそうに、悲しいことに" },
  { id: 5,  lesson: 1, part: 1, word: "recommend",          ipa: "rèkəménd",      pos: "動", ja: "推薦する、推奨する",            def: "to tell someone that something is good" },
  { id: 6,  lesson: 1, part: 1, word: "superstar",          ipa: "súːpərstɑ̀ːr",  pos: "名", ja: "大スター、スーパースター" },
  { id: 7,  lesson: 1, part: 1, word: "fascinate",          ipa: "fǽsənèit",      pos: "動", ja: "魅了する、興味をそそる",        def: "to attract someone very much" },
  { id: 8,  lesson: 1, part: 1, word: "dynamic",            ipa: "dainǽmik",      pos: "形", ja: "活動的な、力強い" },
  { id: 9,  lesson: 1, part: 1, word: "be able to do",      ipa: "",              pos: "句", ja: "～できる" },
  { id: 10, lesson: 1, part: 1, word: "catch one's eye",    ipa: "",              pos: "句", ja: "目を引く、人目を引く" },

  /* -- part 2 -- */
  { id: 11, lesson: 1, part: 2, word: "swing",              ipa: "swíŋ",          pos: "名", ja: "振り方、スイング" },
  { id: 12, lesson: 1, part: 2, word: "passion",            ipa: "pǽʃən",         pos: "名", ja: "情熱",                          def: "a very strong feeling of liking something" },
  { id: 13, lesson: 1, part: 2, word: "upset",              ipa: "ʌpsét",         pos: "形", ja: "取り乱して、動揺して",          def: "unhappy or worried" },
  { id: 14, lesson: 1, part: 2, word: "burst",              ipa: "bə́ːrst",       pos: "動", ja: "破裂する、爆発する" },
  { id: 15, lesson: 1, part: 2, word: "rank",               ipa: "rǽŋk",          pos: "動", ja: "位置づける、ランクづける" },
  { id: 16, lesson: 1, part: 2, word: "burst into tears",   ipa: "",              pos: "句", ja: "わっと泣き出す" },
  { id: 17, lesson: 1, part: 2, word: "that's a given",     ipa: "",              pos: "句", ja: "それは当然だ" },
  { id: 18, lesson: 1, part: 2, word: "pay off",            ipa: "",              pos: "句", ja: "報われる、実を結ぶ" },

  /* -- part 3 -- */
  { id: 19, lesson: 1, part: 3, word: "imitate",            ipa: "ímitèit",       pos: "動", ja: "～をまねる",                    def: "to copy what someone else does" },
  { id: 20, lesson: 1, part: 3, word: "afterward",          ipa: "ǽftərwərd",     pos: "副", ja: "あとで" },
  { id: 21, lesson: 1, part: 3, word: "thrill",             ipa: "θríl",          pos: "動", ja: "わくわく（どきどき）させる",    def: "to make someone very excited" },
  { id: 22, lesson: 1, part: 3, word: "play against A",     ipa: "",              pos: "句", ja: "Aと対戦する" },
  { id: 23, lesson: 1, part: 3, word: "focus on A",         ipa: "",              pos: "句", ja: "Aに集中する" },
  { id: 24, lesson: 1, part: 3, word: "have a chance to do",ipa: "",              pos: "句", ja: "～するチャンスがある" },
  { id: 25, lesson: 1, part: 3, word: "for the first time", ipa: "",              pos: "句", ja: "初めて" },
  { id: 26, lesson: 1, part: 3, word: "in the end",         ipa: "",              pos: "句", ja: "結局、最後には" },
  { id: 27, lesson: 1, part: 3, word: "hold A back",        ipa: "",              pos: "句", ja: "Aをこらえる、おさえる" },
  { id: 28, lesson: 1, part: 3, word: "be thrilled to do",  ipa: "",              pos: "句", ja: "～することにわくわくする" },

  /* -- part 4 -- */
  { id: 29, lesson: 1, part: 4, word: "sudden",             ipa: "sʌ́dn",         pos: "形", ja: "突然の" },
  { id: 30, lesson: 1, part: 4, word: "retire",             ipa: "ritáiər",       pos: "動", ja: "引退する",                      def: "to stop working, usually because one is older" },
  { id: 31, lesson: 1, part: 4, word: "legend",             ipa: "lédʒənd",       pos: "名", ja: "伝説、伝説的な人" },
  { id: 32, lesson: 1, part: 4, word: "baton",              ipa: "bətɑ́n",        pos: "名", ja: "バトン" },
  { id: 33, lesson: 1, part: 4, word: "retirement",         ipa: "ritáiərmənt",   pos: "名", ja: "引退" },
  { id: 34, lesson: 1, part: 4, word: "position",           ipa: "pəzíʃən",       pos: "名", ja: "地位、立場、位置" },
  { id: 35, lesson: 1, part: 4, word: "strongly",           ipa: "strɔ́(ː)ŋli",   pos: "副", ja: "強く" },
  { id: 36, lesson: 1, part: 4, word: "Grand Slam",         ipa: "grǽnd slǽm",    pos: "名", ja: "グランドスラム、四大大会" },
  { id: 37, lesson: 1, part: 4, word: "chapter",            ipa: "tʃǽptər",       pos: "名", ja: "章" },
  { id: 38, lesson: 1, part: 4, word: "inspiration",        ipa: "ìnspəréiʃən",   pos: "名", ja: "ひらめき、刺激（を与えるもの）",  def: "a feeling, person, or thing that makes you want to do something" },
  { id: 39, lesson: 1, part: 4, word: "whether",            ipa: "(h)wéðər",      pos: "接", ja: "～かどうか" },
  { id: 40, lesson: 1, part: 4, word: "disability",         ipa: "dìsəbíləti",    pos: "名", ja: "障害",                          def: "a physical or mental condition that limits a person's activities" },
  { id: 41, lesson: 1, part: 4, word: "pass the baton",     ipa: "",              pos: "句", ja: "バトンを渡す" },
  { id: 42, lesson: 1, part: 4, word: "face a challenge",   ipa: "",              pos: "句", ja: "難題に立ち向かう" },
  { id: 43, lesson: 1, part: 4, word: "whether ... or not", ipa: "",              pos: "句", ja: "～かどうか" },

  /* ===== Lesson 2 ===== */
  /* -- part 1 -- */
  { id: 44, lesson: 2, part: 1, word: "poodle",             ipa: "púːdl",         pos: "名", ja: "プードル" },
  { id: 45, lesson: 2, part: 1, word: "trainer",            ipa: "tréinər",       pos: "名", ja: "訓練する人、調教師" },
  { id: 46, lesson: 2, part: 1, word: "shelter",            ipa: "ʃéltər",        pos: "名", ja: "保護施設、避難所",              def: "a place that protects people or animals from danger" },
  { id: 47, lesson: 2, part: 1, word: "abandon",            ipa: "əbǽndən",       pos: "動", ja: "～を見捨てる、捨てる",          def: "to leave something, for example a dog, and give up responsibility for it" },
  { id: 48, lesson: 2, part: 1, word: "previous",           ipa: "príːviəs",      pos: "形", ja: "前の、以前の",                  def: "existing before now, or before the time you are talking about" },
  { id: 49, lesson: 2, part: 1, word: "German",             ipa: "dʒə́ːrmən",     pos: "形", ja: "ドイツの、ドイツ人の" },
  { id: 50, lesson: 2, part: 1, word: "shepherd",           ipa: "ʃépərd",        pos: "名", ja: "羊飼い、シェパード" },
  { id: 51, lesson: 2, part: 1, word: "be about to do",     ipa: "",              pos: "句", ja: "ちょうど～しようとする" },
  { id: 52, lesson: 2, part: 1, word: "put A down",         ipa: "",              pos: "句", ja: "Aを殺処分する" },
  { id: 53, lesson: 2, part: 1, word: "give A away",        ipa: "",              pos: "句", ja: "Aを譲る" },

  /* -- part 2 -- */
  { id: 54, lesson: 2, part: 2, word: "session",            ipa: "séʃən",         pos: "名", ja: "セッション、（活動の）期間",      def: "a period of time for a particular activity" },
  { id: 55, lesson: 2, part: 2, word: "eagerly",            ipa: "íːgərli",       pos: "副", ja: "熱心に、しきりに" },
  { id: 56, lesson: 2, part: 2, word: "obey",               ipa: "oubéi",         pos: "動", ja: "～に従う",                      def: "to do what you are told" },
  { id: 57, lesson: 2, part: 2, word: "hurdle",             ipa: "hə́ːrdl",       pos: "名", ja: "ハードル、障害" },
  { id: 58, lesson: 2, part: 2, word: "hawk",               ipa: "hɔ́ːk",         pos: "名", ja: "タカ" },
  { id: 59, lesson: 2, part: 2, word: "luckily",            ipa: "lʌ́kili",       pos: "副", ja: "運よく、幸運にも" },
  { id: 60, lesson: 2, part: 2, word: "spite",              ipa: "spáit",         pos: "名", ja: "悪意" },
  { id: 61, lesson: 2, part: 2, word: "happily",            ipa: "hǽpili",        pos: "副", ja: "幸せに、楽しそうに" },
  { id: 62, lesson: 2, part: 2, word: "wag",                ipa: "wǽg",           pos: "動", ja: "（尾を）振る" },
  { id: 63, lesson: 2, part: 2, word: "tail",               ipa: "téil",          pos: "名", ja: "尾、しっぽ" },
  { id: 64, lesson: 2, part: 2, word: "praise",             ipa: "préiz",         pos: "動", ja: "～をほめる",                    def: "to say that someone or something is good" },
  { id: 65, lesson: 2, part: 2, word: "for fun",            ipa: "",              pos: "句", ja: "楽しみで、面白半分に" },
  { id: 66, lesson: 2, part: 2, word: "search for A",       ipa: "",              pos: "句", ja: "Aを探す" },
  { id: 67, lesson: 2, part: 2, word: "in spite of A",      ipa: "",              pos: "句", ja: "Aにもかかわらず" },
  { id: 68, lesson: 2, part: 2, word: "give up",            ipa: "",              pos: "句", ja: "あきらめる" },

  /* -- part 3 -- */
  { id: 69, lesson: 2, part: 3, word: "clue",               ipa: "klúː",          pos: "名", ja: "手がかり、ヒント",              def: "something that helps to solve a problem or mystery" },
  { id: 70, lesson: 2, part: 3, word: "effective",          ipa: "iféktiv",       pos: "形", ja: "効果的な" },
  { id: 71, lesson: 2, part: 3, word: "typical",            ipa: "típikəl",       pos: "形", ja: "典型的な",                      def: "having the usual qualities of a particular group or thing" },
  { id: 72, lesson: 2, part: 3, word: "criminal",           ipa: "krímənl",       pos: "名", ja: "犯罪者、犯人" },
  { id: 73, lesson: 2, part: 3, word: "contrast",           ipa: "kɑ́ntræst",     pos: "名", ja: "対比、対照" },
  { id: 74, lesson: 2, part: 3, word: "attract",            ipa: "ətrǽkt",        pos: "動", ja: "～を引きつける、魅了する" },
  { id: 75, lesson: 2, part: 3, word: "task",               ipa: "tǽsk",          pos: "名", ja: "仕事、作業、課題",              def: "a piece of work to be done" },
  { id: 76, lesson: 2, part: 3, word: "missing",            ipa: "mísiŋ",         pos: "形", ja: "行方不明の、欠けている",          def: "lost, or not in the usual place" },
  { id: 77, lesson: 2, part: 3, word: "dementia",           ipa: "diménʃə",       pos: "名", ja: "認知症" },
  { id: 78, lesson: 2, part: 3, word: "scare",              ipa: "skéər",         pos: "動", ja: "～をこわがらせる、おびえさせる" },
  { id: 79, lesson: 2, part: 3, word: "unit",               ipa: "júːnit",        pos: "名", ja: "単位、ユニット" },
  { id: 80, lesson: 2, part: 3, word: "it is true that ... but ~", ipa: "",       pos: "句", ja: "…は事実だが～" },
  { id: 81, lesson: 2, part: 3, word: "play a role",        ipa: "",              pos: "句", ja: "役割を果たす" },
  { id: 82, lesson: 2, part: 3, word: "so ~ that ...",      ipa: "",              pos: "句", ja: "とても～なので…" },
  { id: 83, lesson: 2, part: 3, word: "in contrast",        ipa: "",              pos: "句", ja: "対照的に" },
  { id: 84, lesson: 2, part: 3, word: "scare A away",       ipa: "",              pos: "句", ja: "Aを怖がらせて追い払う" },

  /* -- part 4 -- */
  { id: 85, lesson: 2, part: 4, word: "inspiring",          ipa: "inspáiəriŋ",    pos: "形", ja: "奮い立たせる、やる気にさせる" },
  { id: 86, lesson: 2, part: 4, word: "achieve",            ipa: "ətʃíːv",        pos: "動", ja: "～を達成する、成し遂げる",        def: "to succeed in doing something good, especially by working hard" },
  { id: 87, lesson: 2, part: 4, word: "weakness",           ipa: "wíːknəs",       pos: "名", ja: "弱さ、弱点、欠点" },
  { id: 88, lesson: 2, part: 4, word: "strength",           ipa: "stréŋkθ",       pos: "名", ja: "強さ、力、体力" },
  { id: 89, lesson: 2, part: 4, word: "prove",              ipa: "prúːv",         pos: "動", ja: "～を証明する",                  def: "to show that something is true" },
  { id: 90, lesson: 2, part: 4, word: "even though ...",    ipa: "",              pos: "句", ja: "～だけれども" },
  { id: 91, lesson: 2, part: 4, word: "prove oneself",      ipa: "",              pos: "句", ja: "自分の力を証明する" }
];
