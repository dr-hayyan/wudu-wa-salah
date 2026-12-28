/* محتوى الموقع — عربي وإسباني
   المصادر: صفة الوضوء (إسلام سؤال وجواب 11497، نقلًا عن «الملخص الفقهي» للفوزان)
   وصفة الصلاة (إسلام سؤال وجواب 13340، نقلًا عن «صفة صلاة النبي» للألباني). */

/* أرقام عربية-هندية مع علامات عزل حتى لا يقلب bidi ترتيب الأرقام في RTL */
const AR_DIGITS = ['٠','١','٢','٣','٤','٥','٦','٧','٨','٩'];
function toArNum(n) { return String(n).split('').map(c => /[0-9]/.test(c) ? AR_DIGITS[+c] : c).join(''); }
const RLM = '\u200F';

const CONTENT = {
  ar: {
    code: 'ar',
    dir: 'rtl',
    htmlLang: 'ar',
    brand: 'الوضوء والصلاة',
    brandSub: 'دليل عملي مصوّر',
    switchLabel: 'Español',
    switchCode: 'es',
    hero: {
      kicker: 'دليل عملي مصوّر',
      title: 'الوضوء والصلاة',
      lead: 'خطوات الوضوء والصلاة كما جاءت في السنّة، مشروحة بالصوت والصورة، خطوة بخطوة.',
      note: 'بلا تسجيل دخول، وبلا أي بيانات شخصية.'
    },
    choose: {
      wudu: { title: 'الوضوء', desc: 'من النيّة إلى الدعاء بعد الوضوء.' },
      salah: { title: 'الصلاة', desc: 'من تكبيرة الإحرام إلى التسليم.' }
    },
    ui: {
      start: 'ابدأ',
      next: 'التالي',
      prev: 'السابق',
      listen: 'استمع',
      stop: 'إيقاف',
      stepOf: (i, n) => `${RLM}الخطوة ${toArNum(i)} من ${toArNum(n)}${RLM}`,
      rakAhOf: (i, n) => `${RLM}الركعة ${toArNum(i)} من ${toArNum(n)}${RLM}`,
      restart: 'أعد من البداية',
      resume: 'تابع من حيث توقفت',
      home: 'الرئيسية',
      sources: 'المصادر والتنبيه',
      back: 'رجوع',
      dua: 'ما يقال',
      tip: 'تنبيه',
      done: 'أتممت الخطوات',
      doneSub: 'تقبّل الله منك.',
      again: 'ابدأ من جديد',
      menu: 'الأقسام',
      close: 'إغلاق',
      wuduShort: 'الوضوء',
      salahShort: 'الصلاة',
      figTitle: 'الشكل التوضيحي',
      male: 'رجل',
      female: 'امرأة',
      choosePrayer: 'أي صلاة تريد أن تتعلّم؟',
      prayerNote: 'عدد الركعات',
      audioPending: 'التعليق الصوتي لهذه الخطوة غير متاح بعد.', audioNote: 'تعليق صوتي على كل خطوة، بدون موسيقى.', kicker3d: 'مشهد ثلاثي الأبعاد', hero3d: 'مجسّم على سجادة تلفّه بيدك ٣٦٠ درجة، خطوة بخطوة، مع تعليق صوتي لكل خطوة.', hintRotate: 'اسحب لتدوير المشهد، وإبعد بإصبعين للتقريب.', autoRotate: 'لفّ تلقائي', finish: 'أتممت',
      loading: 'جارٍ التحميل…'
    },
    wudu: {
      title: 'الوضوء',
      lead: 'الوضوء شرط لصحة الصلاة. وهذه صفته الكاملة كما ثبتت في السنّة، ووضوء الرجل والمرأة واحد.',
      steps: [
        {
          id: 'prep-01', zoom: 1.0, section: 'prep',
          title: 'الاستنجاء: تعريفه وحكمه',
          text: 'الاستنجاء هو إزالة ما خرج من السبيلين من بول أو غائط بالماء، حتى تزول النجاسة وأثرها. وهو واجب عند خروج البول أو الغائط، ولا يجب من الريح وحدها. ومحلّه ما وصلته النجاسة من الظاهر، لا داخل البدن.',
          fig: 'niyyah'
        },
        {
          id: 'prep-02', zoom: 1.0, section: 'prep',
          title: 'صفة الاستنجاء بالماء',
          text: 'تستعمل يدك اليسرى وحدها في التنظيف، ولا تستعمل اليمنى. تصبّ الماء بيمينك على المحل، وتغسل باليسرى حتى تنقي، ثم تغسل يدك بعده. ولا تسرف في الماء؛ فقد كان النبي صلى الله عليه وسلم يتوضأ بالمُدّ، وهو ما تملأ به كفّاك.',
          fig: 'hands'
        },
        {
          id: 'prep-03', zoom: 1.0, section: 'prep',
          title: 'الاستجمار: الأحجار والمناديل',
          text: 'الاستجمار هو التنظيف بالأحجار أو المناديل أو ما يقوم مقامها. وشروطه: أن يكون طاهرًا مباحًا منقّيًا، وألا يكون عظمًا ولا روثًا ولا طعامًا، وأن تكون ثلاث مسحات فأكثر، ويُستحبّ أن يوتِر. قال النبي صلى الله عليه وسلم: ومن استجمر فليوتر. ونهى أن يُستنجى بأقلّ من ثلاثة أحجار.',
          fig: 'hands'
        },
        {
          id: 'prep-04', zoom: 1.0, section: 'prep',
          title: 'الماء أم الأحجار؟',
          text: 'الماء أفضل من الأحجار والمناديل، لأنه يزيل النجاسة وأثرها. ويجزئ الاستجمار وحده إذا أنقى المكان، ولا خلاف بين الصحابة في جوازه. والأكمل أن تجمع بينهما: تبدأ بالمناديل ثم تغسل بالماء، وهذا أطهر وأطيب.',
          fig: 'hands'
        },
        {
          id: 'prep-05', zoom: 1.0, section: 'prep',
          title: 'آداب الخلاء والاستنجاء',
          text: 'ادخل بالرجل اليسرى وقل: اللهم إني أعوذ بك من الخبث والخبائث. واخرج بالرجل اليمنى وقل: غفرانك. ولا تستعمل يمينك في التنظيف، ولا تتكلم ولا تذكر الله في الخلاء، ولا تتعجّل حتى تنقي المكان.',
          fig: 'niyyah'
        },
        {
          id: 'wudu-01', zoom: 1.0, section: 'wudu',
          title: 'النيّة والتسمية',
          text: 'انوِ الطهارة بقلبك، ولا يُشرع التلفّظ بالنيّة. ثم قل: بسم الله.',
          fig: 'niyyah',
          tip: 'النيّة محلّها القلب، والتسمية سنّة عند جمهور العلماء.'
        },
        {
          id: 'wudu-02', zoom: 1.26,
          title: 'غسل الكفّين ثلاثًا',
          text: 'اغسل كفّيك ثلاث مرات، وخلّل بين أصابعهما، قبل أن تُدخلهما في إناء الماء.',
          fig: 'hands'
        },
        {
          id: 'wudu-03', zoom: 1.34,
          title: 'المضمضة',
          text: 'خُذ ماءً في فمك وأدره فيه ثم أخرجه، ثلاث مرات.',
          fig: 'mouth'
        },
        {
          id: 'wudu-04', zoom: 1.34,
          title: 'الاستنشاق والاستنثار',
          text: 'أدخل الماء في أنفك بيدك اليمنى، ثم أخرجه باليسرى، ثلاث مرات، بلا مبالغة إن كنت صائمًا.',
          fig: 'nose'
        },
        {
          id: 'wudu-05', zoom: 1.3,
          title: 'غسل الوجه ثلاثًا',
          text: 'من منابت شعر الرأس إلى ما انحدر من اللحيين والذقن، ومن الأذن اليمنى إلى الأذن اليسرى، ثلاث مرات، وتخلّل شعر اللحية إن كانت كثيفة.',
          fig: 'face'
        },
        {
          id: 'wudu-06', zoom: 1.2,
          title: 'غسل الذراعين إلى المرفقين',
          text: 'ابدأ باليمنى ثم اليسرى، ثلاث مرات، ومعها المرفقان والكفّان.',
          fig: 'arms'
        },
        {
          id: 'wudu-07', zoom: 1.16,
          title: 'مسح الرأس',
          text: 'امسح رأسك كلَّه مرة واحدة: بلّل يديك، وابدأ من مقدّم الرأس إلى القفا، ثم ارجع إلى حيث بدأت.',
          fig: 'head',
          tip: 'المرأة تمسح على شعرها من مقدّم الرأس إلى منابت الشعر عند الرقبة.'
        },
        {
          id: 'wudu-08', zoom: 1.16,
          title: 'مسح الأذنين',
          text: 'أدخل السبّابتين في صماخ الأذنين، وامسح ظاهرهما بالإبهامين، مرة واحدة.',
          fig: 'ears'
        },
        {
          id: 'wudu-09', zoom: 1.22,
          title: 'غسل القدمين إلى الكعبين',
          text: 'ابدأ باليمنى ثم اليسرى، ثلاث مرات، مع الكعبين وتخليل أصابع القدمين.',
          fig: 'feet'
        },
        {
          id: 'wudu-10', zoom: 1.02,
          title: 'الدعاء بعد الوضوء',
          text: 'إذا فرغت من الوضوء فقل الدعاء الوارد، ففيه فضل عظيم.',
          fig: 'dua',
          dua: 'أشهد أن لا إله إلا الله وحده لا شريك له، وأشهد أن محمدًا عبده ورسوله. اللهم اجعلني من التوّابين، واجعلني من المتطهّرين.'
        }
      ],
      notesTitle: 'من فقه الوضوء',
      notes: [
        { h: 'فرائضه', p: 'غسل الوجه، وغسل اليدين إلى المرفقين، ومسح الرأس، وغسل الرجلين مع الكعبين، مع الترتيب والموالاة.' },
        { h: 'نواقضه', p: 'الخارج من السبيلين، وزوال العقل بنوم أو غيره، وما ذكره أهل العلم من النواقض.' },
        { h: 'الرجل والمرأة', p: 'لا فرق بين وضوء الرجل ووضوء المرأة في الصفة.' },
        { h: 'قبل الوضوء', p: 'أزل ما يمنع وصول الماء إلى البشرة أو الأظافر، كالعجين أو الطلاء.' }
      ]
    },
    salah: {
      title: 'الصلاة',
      lead: 'هذه صفة الصلاة من تكبيرة الإحرام إلى التسليم. اختر الصلاة التي تريد تعلّمها، ثم تابع الخطوات بالترتيب.',
      choosePrayer: 'أي صلاة تريد أن تتعلّم؟',
      prayers: [
        { id: 'fajr', name: 'الفجر', rakaat: 2, note: 'ركعتان، يُجهر فيهما بالقراءة' },
        { id: 'dhuhr', name: 'الظهر', rakaat: 4, note: 'أربع ركعات، يُسرّ فيها بالقراءة' },
        { id: 'asr', name: 'العصر', rakaat: 4, note: 'أربع ركعات، يُسرّ فيها بالقراءة' },
        { id: 'maghrib', name: 'المغرب', rakaat: 3, note: 'ثلاث ركعات، يُجهر في الأوليين' },
        { id: 'isha', name: 'العشاء', rakaat: 4, note: 'أربع ركعات، يُجهر في الأوليين' },
        { id: 'two', name: 'مثال: ركعتان', rakaat: 2, note: 'كتطوّع أو سنّة' },
        { id: 'four', name: 'مثال: أربع ركعات', rakaat: 4, note: 'كتطوّع أو سنّة' }
      ],
      steps: {
        'niyyah': { id: 'salah-01', title: 'استقبال القبلة والنية', text: 'استقبل القبلة قائمًا، وانوِ الصلاة التي تريدها بقلبك، ولا تنطق النية.', fig: 'qiyam' },
        'takbir': { id: 'salah-02', title: 'تكبيرة الإحرام', text: 'ارفع يديك حذو منكبيك أو أطراف أذنيك، وبطن الكفين إلى القبلة، وقل: الله أكبر.', fig: 'takbir', dua: 'الله أكبر' },
        'hands': { id: 'salah-03', title: 'وضع اليدين على الصدر', text: 'ضع كفّك اليمنى على كفّك اليسرى، وضعهما على صدرك.', fig: 'qiyam' },
        'istiftah': { id: 'salah-04', title: 'دعاء الاستفتاح', text: 'اقرأ دعاء الاستفتاح سرًّا قبل القراءة.', fig: 'qiyam', dua: 'سبحانك اللهم وبحمدك، وتبارك اسمك، وتعالى جدّك، ولا إله غيرك.' },
        'taawwudh': { id: 'salah-05', title: 'الاستعاذة والبسملة', text: 'قل سرًّا: أعوذ بالله من الشيطان الرجيم، ثم: بسم الله الرحمن الرحيم.', fig: 'qiyam' },
        'fatiha': { id: 'salah-06', title: 'قراءة الفاتحة همسًا', text: 'اقرأ الفاتحة آية آية بهمس، فإذا وصلت إلى آخرها قل: آمين.', fig: 'qiyam', tip: 'الفاتحة ركن في كل ركعة، والقراءة تكون همسًا في الصلاة السرّية.' },
        'surah': { id: 'salah-07', title: 'قراءة سورة قصيرة', text: 'اقرأ بعد الفاتحة سورة قصيرة، مثل سورة الإخلاص أو الكوثر.', fig: 'qiyam' },
        'ruku': { id: 'salah-08', title: 'الركوع', text: 'كبّر واركع، وضع كفّيك على ركبتيك، وفرّج أصابعك، وامدد ظهرك حتى يستوي.', fig: 'ruku' },
        'tasbihRuku': { id: 'salah-09', title: 'تسبيح الركوع', text: 'قل في ركوعك ثلاثًا، واطمئن فيه.', fig: 'ruku', dua: 'سبحان ربي العظيم' },
        'rise': { id: 'salah-10', title: 'الرفع من الركوع', text: 'ارفع رأسك من الركوع قائلًا، وارفع يديك حذو منكبيك.', fig: 'takbir', dua: 'سمع الله لمن حمده' },
        'itidal': { id: 'salah-11', title: 'الاعتدال والاطمئنان', text: 'استوِ قائمًا مطمئنًا حتى يعود كل عضو إلى مكانه.', fig: 'qiyam', dua: 'ربنا ولك الحمد' },
        'sujud': { id: 'salah-12', title: 'السجود', text: 'كبّر واسجد على سبعة أعظم: الجبهة والأنف، والكفّين، والركبتين، وأطراف القدمين. والكفان حذو المنكبين، وفرّج بين فخذيك، ولا ترفع ذراعيك عن الأرض.', fig: 'sujud', tip: 'تمكّن من الأرض واطمئن، ولا تقرأ القرآن ساجدًا.' },
        'tasbihSujud': { id: 'salah-13', title: 'تسبيح السجود', text: 'قل في سجودك ثلاثًا.', fig: 'sujud', dua: 'سبحان ربي الأعلى' },
        'jalsa': { id: 'salah-14', title: 'الجلوس بين السجدتين', text: 'كبّر واجلس مطمئنًا: افرش رجلك اليسرى وانصب اليمنى، وضع يديك على فخذيك.', fig: 'jalsa', dua: 'رب اغفر لي' },
        'sujud2': { id: 'salah-15', title: 'السجود الثاني', text: 'كبّر واسجد مرة أخرى كالسجود الأول، وقل فيه كما قلت.', fig: 'sujud' },
        'standup': { id: 'salah-16', title: 'القيام للركعة التالية', text: 'كبّر وانهض إلى الركعة التالية، واقرأ الفاتحة، ولا تُعِد دعاء الاستفتاح.', fig: 'qiyam', tip: 'لا يُشرع رفع اليدين عند القيام لكل ركعة.' },
        'tashahhud1': { id: 'salah-17', title: 'التشهد الأول', text: 'اجلس مفترشًا، وضع يدك اليمنى على فخذك الأيمن واقبض أصابعك إلا السبابة تشير بها، واليسرى على فخذك الأيسر، واقرأ التشهد سرًّا.', fig: 'tashahhud', dua: 'التحيات لله، والصلوات، والطيبات، السلام عليك أيها النبي ورحمة الله وبركاته، السلام علينا وعلى عباد الله الصالحين، أشهد أن لا إله إلا الله، وأشهد أن محمدًا عبده ورسوله.' },
        'tashahhud2': { id: 'salah-18', title: 'التشهد الأخير والإشارة بالسبابة', text: 'اجلس متوركًا في التشهد الأخير، واقرأ التشهد كاملًا، وأشر بالسبابة عند الدعاء.', fig: 'tashahhud', dua: 'التحيات لله، والصلوات، والطيبات، السلام عليك أيها النبي ورحمة الله وبركاته، السلام علينا وعلى عباد الله الصالحين، أشهد أن لا إله إلا الله، وأشهد أن محمدًا عبده ورسوله.' },
        'ibrahimiyya': { id: 'salah-19', title: 'الصلاة الإبراهيمية', text: 'صلّ على النبي ﷺ بعد التشهد كما ورد.', fig: 'tashahhud', dua: 'اللهم صل على محمد وعلى آل محمد، كما صليت على إبراهيم وعلى آل إبراهيم، إنك حميد مجيد. اللهم بارك على محمد وعلى آل محمد، كما باركت على إبراهيم وعلى آل إبراهيم، إنك حميد مجيد.' },
        'dua': { id: 'salah-20', title: 'الدعاء قبل السلام', text: 'استعذ بالله من أربع، ثم ادعُ لنفسك بما شئت من الدعاء الوارد.', fig: 'tashahhud', dua: 'اللهم إني أعوذ بك من عذاب جهنم، ومن عذاب القبر، ومن فتنة المحيا والممات، ومن شر فتنة المسيح الدجال.' },
        'salamR': { id: 'salah-21', title: 'السلام عن اليمين', text: 'التفت عن يمينك وقل: السلام عليكم ورحمة الله.', fig: 'salamR' },
        'salamL': { id: 'salah-22', title: 'السلام عن اليسار', text: 'ثم التفت عن يسارك وقل مثل ذلك، وبها تخرج من الصلاة.', fig: 'salamL' }
      },
      notesTitle: 'من فقه الصلاة',
      notes: [
        { h: 'النية', p: 'محلّها القلب، والتلفّظ بها بدعة.' },
        { h: 'القراءة', p: 'يُجهر في الفجر، وفي الأوليين من المغرب والعشاء، ويُسرّ في الظهر والعصر والثالثة من المغرب والأخيرتين من العشاء.' },
        { h: 'الاطمئنان', p: 'الطمأنينة في كل ركن ركن، فتمكّن في ركوعك وسجودك.' },
        { h: 'المرأة', p: 'تصلي كما يصلي الرجل في الأركان والواجبات. وعند جمهور الفقهاء تتورّك في جميع الجلسات وتضمّ أعضاءها، وتخفض صوتها إن كان حولها رجال أجانب.' }
      ]
    },
    sources: {
      title: 'المصادر والتنبيه',
      lead: 'صيغت الخطوات في هذا الموقع من مصادر أهل السنّة المعتمدة.',
      items: [
        { t: 'صفة الوضوء', d: 'الإسلام سؤال وجواب، جواب رقم ١١٤٩٧، نقلًا عن «الملخص الفقهي» للشيخ صالح الفوزان.' },
        { t: 'صفة الصلاة', d: 'الإسلام سؤال وجواب، جواب رقم ١٣٣٤٠، نقلًا عن «صفة صلاة النبي ﷺ» للشيخ محمد ناصر الدين الألباني.' }
      ],
      warn: 'هذا الموقع محاكاة تعليمية للخطوات، وليس عبادة، ولا يغني عن سؤال أهل العلم، ولا عن تعلّم الصلاة على يد مدرّب.',
      privacy: 'الموقع لا يجمع أي بيانات، ولا يطلب تسجيل دخول، ولا يحفظ شيئًا إلا تقدّمك على جهازك.'
    }
  },

  es: {
    code: 'es',
    dir: 'ltr',
    htmlLang: 'es',
    brand: 'El wudu y la oración',
    brandSub: 'Guía práctica ilustrada',
    switchLabel: 'العربية',
    switchCode: 'ar',
    hero: {
      kicker: 'Guía práctica ilustrada',
      title: 'El wudu y la oración',
      lead: 'Los pasos del wudu y de la oración tal como vienen en la Sunna, explicados con voz e imagen, paso a paso.',
      note: 'Sin registro y sin ningún dato personal.'
    },
    choose: {
      wudu: { title: 'El wudu', desc: 'Desde la intención hasta la súplica final.' },
      salah: { title: 'La oración', desc: 'Desde el takbir inicial hasta el saludo final.' }
    },
    ui: {
      start: 'Empezar',
      next: 'Siguiente',
      prev: 'Anterior',
      listen: 'Escuchar',
      stop: 'Detener',
      stepOf: (i, n) => `Paso ${i} de ${n}`,
      rakAhOf: (i, n) => `Rak'a ${i} de ${n}`,
      restart: 'Volver al inicio',
      resume: 'Continuar donde lo dejaste',
      home: 'Inicio',
      sources: 'Fuentes y aviso',
      back: 'Volver',
      dua: 'Qué se dice',
      tip: 'Nota',
      done: 'Has completado los pasos',
      doneSub: 'Que Allah lo acepte de ti.',
      again: 'Empezar de nuevo',
      menu: 'Secciones',
      close: 'Cerrar',
      wuduShort: 'El wudu',
      salahShort: 'La oración',
      figTitle: 'Figura',
      male: 'Hombre',
      female: 'Mujer',
      choosePrayer: '¿Qué oración quieres aprender?',
      prayerNote: 'Número de rak\'as',
      audioPending: 'La narración de este paso aún no está disponible.', audioNote: 'Narración en cada paso, sin música.', kicker3d: 'Escena en 3D', hero3d: 'Una figura sobre la alfombra que giras con los dedos 360 grados, paso a paso, con voz en cada paso.', hintRotate: 'Arrastra para girar, pellizca para acercar.', autoRotate: 'Giro automático', finish: 'Terminar',
      loading: 'Cargando…'
    },
    wudu: {
      title: 'El wudu',
      lead: 'El wudu es condición para que la oración sea válida. Esta es su forma completa tal como se transmitió en la Sunna, y es igual para el hombre y la mujer.',
      steps: [
        {
          id: 'prep-01', section: 'prep',
          title: 'El istinyá: definición y norma',
          text: 'El istinyá es limpiar con agua lo que sale de los dos orificios, orina o heces, hasta que desaparezca la impureza y su rastro. Es obligatorio cuando sale orina o heces; el viento solo no lo exige. Se limpia la parte exterior que alcanzó la impureza, no el interior del cuerpo.',
          fig: 'niyyah'
        },
        {
          id: 'prep-02', section: 'prep',
          title: 'Cómo se hace el istinyá con agua',
          text: 'Usa solo la mano izquierda para limpiarte, nunca la derecha. Vierte el agua con la derecha sobre la zona y limpia con la izquierda hasta que quede limpia; después lava tu mano. No derroches agua: el Profeta, que la paz sea con él, hacía el wudu con un mudd, lo que cabe en las dos manos juntas.',
          fig: 'hands'
        },
        {
          id: 'prep-03', section: 'prep',
          title: 'El istiymar: piedras y papel',
          text: 'El istiymar es limpiarse con piedras, papel o algo que haga su función. Sus condiciones: que sea puro, lícito y limpiante; que no sea hueso, excremento ni comida; y que sean tres pasadas o más, y es preferible un número impar. El Profeta, que la paz sea con él, dijo: quien haga istiymar, que use un número impar; y prohibió limpiarse con menos de tres piedras.',
          fig: 'hands'
        },
        {
          id: 'prep-04', section: 'prep',
          title: '¿Agua o piedras?',
          text: 'El agua es mejor que las piedras o el papel, porque quita la impureza y su rastro. El istiymar solo basta si deja limpia la zona, y no hubo discrepancia entre los compañeros en que es válido. Lo más completo es juntar los dos: empiezas con el papel y luego lavas con agua; eso es más limpio y más puro.',
          fig: 'hands'
        },
        {
          id: 'prep-05', section: 'prep',
          title: 'Buenas maneras en el baño',
          text: 'Entra con el pie izquierdo y di: Al-lahumma inni a\'udhu bika min al-jubuzi wal-jabaiz. Sal con el pie derecho y di: Gufranak. No uses la mano derecha para limpiarte, no hables ni menciones a Allah en el baño, y no tengas prisa hasta dejar la zona limpia.',
          fig: 'niyyah'
        },
        {
          id: 'wudu-01', section: 'wudu',
          title: 'La intención y el nombre de Allah',
          text: 'Ten la intención en el corazón; no se pronuncia con la lengua. Luego di: Bismillah.',
          fig: 'niyyah',
          tip: 'La intención está en el corazón. Decir Bismillah es una sunna según la mayoría de los sabios.'
        },
        {
          id: 'wudu-02',
          title: 'Lavar las manos tres veces',
          text: 'Lava tus manos tres veces y haz pasar el agua entre los dedos, antes de meterlas en el recipiente.',
          fig: 'hands'
        },
        {
          id: 'wudu-03',
          title: 'Enjuagar la boca',
          text: 'Toma agua en la boca, muévela dentro y arrójala. Tres veces.',
          fig: 'mouth'
        },
        {
          id: 'wudu-04',
          title: 'La nariz: aspirar y sonarse',
          text: 'Aspira agua por la nariz con la mano derecha y arrójala con la izquierda. Tres veces, sin exagerar si estás ayunando.',
          fig: 'nose'
        },
        {
          id: 'wudu-05',
          title: 'Lavar el rostro tres veces',
          text: 'Desde el nacimiento del cabello hasta la parte baja de las mandíbulas y el mentón, y de una oreja a la otra. Tres veces, y haz pasar el agua por la barba si es espesa.',
          fig: 'face'
        },
        {
          id: 'wudu-06',
          title: 'Lavar los brazos hasta los codos',
          text: 'Empieza por el derecho y luego el izquierdo. Tres veces, incluyendo codos y manos.',
          fig: 'arms'
        },
        {
          id: 'wudu-07',
          title: 'Pasar la mano por la cabeza',
          text: 'Pasa las manos mojadas por toda la cabeza una sola vez: desde la frente hasta la nuca, y vuelve al punto de partida.',
          fig: 'head',
          tip: 'La mujer pasa las manos por su cabello desde la frente hasta donde nace el cabello en la nuca.'
        },
        {
          id: 'wudu-08',
          title: 'Las orejas',
          text: 'Mete los índices en los oídos y pasa los pulgares por detrás de las orejas. Una sola vez.',
          fig: 'ears'
        },
        {
          id: 'wudu-09',
          title: 'Lavar los pies hasta los tobillos',
          text: 'Empieza por el derecho y luego el izquierdo. Tres veces, incluyendo los tobillos y entre los dedos.',
          fig: 'feet'
        },
        {
          id: 'wudu-10',
          title: 'La súplica después del wudu',
          text: 'Al terminar, di la súplica transmitida; en ella hay una gran recompensa.',
          fig: 'dua',
          dua: 'Atestiguo que no hay divinidad excepto Allah, Único, sin asociado, y que Muhammad es Su siervo y Su mensajero. Oh Allah, hazme de los que se arrepienten y de los que se purifican.'
        }
      ],
      notesTitle: 'Sobre el wudu',
      notes: [
        { h: 'Obligaciones', p: 'Lavar el rostro, lavar los brazos hasta los codos, pasar la mano por la cabeza y lavar los pies hasta los tobillos, en orden y sin interrupciones largas.' },
        { h: 'Lo que lo anula', p: 'Lo que sale de los dos orificios y la pérdida del juicio por sueño o desmayo, y lo que detallan los sabios.' },
        { h: 'Hombre y mujer', p: 'No hay diferencia entre el wudu del hombre y el de la mujer.' },
        { h: 'Antes de empezar', p: 'Quita lo que impide que el agua llegue a la piel o a las uñas, como masa o pintura.' }
      ]
    },
    salah: {
      title: 'La oración',
      lead: 'Esta es la forma de la oración desde el takbir inicial hasta el saludo final. Elige la oración que quieres aprender y sigue los pasos en orden.',
      choosePrayer: '¿Qué oración quieres aprender?',
      prayers: [
        { id: 'fajr', name: 'Fajr', rakaat: 2, note: 'Dos rak\'as, recitación en voz alta' },
        { id: 'dhuhr', name: 'Dhuhr', rakaat: 4, note: 'Cuatro rak\'as, recitación en silencio' },
        { id: 'asr', name: 'Asr', rakaat: 4, note: 'Cuatro rak\'as, recitación en silencio' },
        { id: 'maghrib', name: 'Maghrib', rakaat: 3, note: 'Tres rak\'as, en voz alta las dos primeras' },
        { id: 'isha', name: 'Isha', rakaat: 4, note: 'Cuatro rak\'as, en voz alta las dos primeras' },
        { id: 'two', name: 'Ejemplo: dos rak\'as', rakaat: 2, note: 'Como oración voluntaria' },
        { id: 'four', name: 'Ejemplo: cuatro rak\'as', rakaat: 4, note: 'Como oración voluntaria' }
      ],
      steps: {
        'niyyah': { id: 'salah-01', title: 'Orientarse a la qibla y la intención', text: 'Ponte de pie mirando a la qibla y ten en el corazón la intención de la oración que vas a hacer; la intención no se pronuncia.', fig: 'qiyam' },
        'takbir': { id: 'salah-02', title: 'El takbir inicial', text: 'Sube las manos a la altura de los hombros o de las orejas, con las palmas hacia la qibla, y di: «Al-lahu akbar».', fig: 'takbir', dua: 'Al-lahu akbar' },
        'hands': { id: 'salah-03', title: 'Las manos sobre el pecho', text: 'Coloca la mano derecha sobre la izquierda, ambas sobre el pecho.', fig: 'qiyam' },
        'istiftah': { id: 'salah-04', title: 'La súplica de apertura', text: 'Recita en silencio la súplica de apertura antes de la recitación.', fig: 'qiyam', dua: 'Subhanaka Al-lahumma wa bihamdika, wa tabaraka ismuka, wa ta\'ala yadduka, wa la ilaha gairuk.' },
        'taawwudh': { id: 'salah-05', title: 'La protección y la basmala', text: 'Di en silencio: «A\'udhu bil-lahi min ash-shaitani ar-rayim», y luego: «Bismil-lahi ar-Rahmani ar-Rahim».', fig: 'qiyam' },
        'fatiha': { id: 'salah-06', title: 'Recitar Al-Fátiha en voz baja', text: 'Recita Al-Fátiha verso por verso, sin alzar la voz, y al terminar di: «Amín».', fig: 'qiyam', tip: 'Al-Fátiha es un pilar en cada rak\'a, y en la oración silenciosa se recita en voz baja.' },
        'surah': { id: 'salah-07', title: 'Recitar una sura corta', text: 'Después de Al-Fátiha recita una sura corta, como Al-Ijlás o Al-Kawzar.', fig: 'qiyam' },
        'ruku': { id: 'salah-08', title: 'La inclinación (rukú)', text: 'Di el takbir e inclínate: las manos sobre las rodillas, los dedos separados y la espalda recta.', fig: 'ruku' },
        'tasbihRuku': { id: 'salah-09', title: 'La alabanza en el rukú', text: 'Di tres veces, con calma en la postura.', fig: 'ruku', dua: 'Subhana Rabbi al-\'Azim' },
        'rise': { id: 'salah-10', title: 'Levantarse del rukú', text: 'Levanta la cabeza diciendo, y sube las manos a la altura de los hombros.', fig: 'takbir', dua: 'Sami\'a Al-lahu liman hamidah' },
        'itidal': { id: 'salah-11', title: 'Ponerse recto con calma', text: 'Ponte completamente recto y quieto, hasta que cada miembro vuelva a su lugar.', fig: 'qiyam', dua: 'Rabbaná wa laka al-hamd' },
        'sujud': { id: 'salah-12', title: 'La prosternación (suyud)', text: 'Di el takbir y prostérnate sobre siete miembros: la frente y la nariz, las manos, las rodillas y las puntas de los pies. Las manos a la altura de los hombros, los muslos separados y los brazos sin pegarse al suelo.', fig: 'sujud', tip: 'Apóyate firmemente en el suelo y quédate quieto; no se recita el Corán en la prosternación.' },
        'tasbihSujud': { id: 'salah-13', title: 'La alabanza en el suyud', text: 'Di tres veces.', fig: 'sujud', dua: 'Subhana Rabbi al-A\'la' },
        'jalsa': { id: 'salah-14', title: 'Sentarse entre las dos prosternaciones', text: 'Di el takbir y siéntate con calma: el pie izquierdo extendido y el derecho erguido, las manos sobre los muslos.', fig: 'jalsa', dua: 'Rabbi igfir li' },
        'sujud2': { id: 'salah-15', title: 'La segunda prosternación', text: 'Di el takbir y prostérnate otra vez como la primera, con la misma alabanza.', fig: 'sujud' },
        'standup': { id: 'salah-16', title: 'Levantarse para la rak\'a siguiente', text: 'Di el takbir y levántate para la rak\'a siguiente; recita Al-Fátiha y no repitas la súplica de apertura.', fig: 'qiyam', tip: 'No se suben las manos al levantarse en cada rak\'a.' },
        'tashahhud1': { id: 'salah-17', title: 'El primer tashahhud', text: 'Siéntate con el pie izquierdo extendido; mano derecha sobre el muslo derecho con los dedos cerrados salvo el índice, y la izquierda sobre el muslo izquierdo. Recita el tashahhud en silencio.', fig: 'tashahhud', dua: 'At-tahiyyatu lil-lahi was-salawatu wat-tayyibat, as-salamu \'alaika ayyuha an-nabiyyu wa rahmatu Al-lahi wa barakatuh, as-salamu \'alaina wa \'ala \'ibadi Al-lahi as-salihin, ash-hadu an la ilaha illa Al-lah, wa ash-hadu anna Muhammadan \'abduhu wa rasuluh.' },
        'tashahhud2': { id: 'salah-18', title: 'El tashahhud final y el índice', text: 'En el tashahhud final siéntate con la pierna derecha erguida y la izquierda bajo la derecha; recita el tashahhud completo y señala con el índice al suplicar.', fig: 'tashahhud', dua: 'At-tahiyyatu lil-lahi was-salawatu wat-tayyibat, as-salamu \'alaika ayyuha an-nabiyyu wa rahmatu Al-lahi wa barakatuh, as-salamu \'alaina wa \'ala \'ibadi Al-lahi as-salihin, ash-hadu an la ilaha illa Al-lah, wa ash-hadu anna Muhammadan \'abduhu wa rasuluh.' },
        'ibrahimiyya': { id: 'salah-19', title: 'La súplica de Ibrahim', text: 'Pide bendiciones por el Profeta, que la paz y las bendiciones de Al-lah sean con él, después del tashahhud.', fig: 'tashahhud', dua: 'Al-lahumma salli \'ala Muhammad wa \'ala ali Muhammad, kama sallaita \'ala Ibrahim wa \'ala ali Ibrahim, innaka hamidun mayid. Al-lahumma barik \'ala Muhammad wa \'ala ali Muhammad, kama barakta \'ala Ibrahim wa \'ala ali Ibrahim, innaka hamidun mayid.' },
        'dua': { id: 'salah-20', title: 'La súplica antes del saludo', text: 'Busca refugio en Al-lah de cuatro cosas y luego suplica lo que quieras de las súplicas transmitidas.', fig: 'tashahhud', dua: 'Al-lahumma inni a\'udhu bika min \'adhabi yahannam, wa min \'adhabi al-qabr, wa min fitnati al-mahya wa al-mamat, wa min sharri fitnati al-masih ad-dayyal.' },
        'salamR': { id: 'salah-21', title: 'El saludo a la derecha', text: 'Gira la cara a la derecha y di: «As-salamu \'alaikum wa rahmatu Al-lah».', fig: 'salamR' },
        'salamL': { id: 'salah-22', title: 'El saludo a la izquierda', text: 'Luego gira a la izquierda y di lo mismo; con ello sales de la oración.', fig: 'salamL' }
      },
      notesTitle: 'Sobre la oración',
      notes: [
        { h: 'La intención', p: 'Está en el corazón; pronunciarla con la lengua es una innovación.' },
        { h: 'Recitación en voz alta', p: 'En voz alta en Fajr y en las dos primeras de Maghrib e Isha; en silencio en Dhuhr, Asr, la tercera de Maghrib y las dos últimas de Isha.' },
        { h: 'La calma', p: 'La tranquilidad en cada postura es un pilar: quédate firme en la inclinación y en la prosternación.' },
        { h: 'La mujer', p: 'Reza igual que el hombre en pilares y obligaciones. Según la mayoría de los sabios, se sienta con ambas piernas hacia la derecha en todas las sentadas, recoge sus miembros y baja la voz si hay hombres no mahram cerca.' }
      ]
    },
    sources: {
      title: 'Fuentes y aviso',
      lead: 'Los pasos de este sitio se han tomado de fuentes reconocidas de la gente de la Sunna.',
      items: [
        { t: 'La descripción del wudu', d: 'Islam Q&A, respuesta n.º 11497, tomada de «Al-Mulajjas al-Fiqhi» del sheij Salih al-Fawzan.' },
        { t: 'La descripción de la oración', d: 'Islam Q&A, respuesta n.º 13340, tomada de «Sifat Salat an-Nabi» del sheij Muhammad Nasir ad-Din al-Albani.' }
      ],
      warn: 'Este sitio es una simulación educativa de los pasos; no es una adoración y no sustituye la consulta a los sabios ni el aprendizaje de la oración con un maestro.',
      privacy: 'El sitio no recoge datos, no pide registro y no guarda nada salvo tu progreso en tu propio dispositivo.'
    }
  }
};

/* تسلسل خطوات الصلاة حسب عدد الركعات */
function buildSalahSequence(rakaat) {
  const seq = [];
  for (let r = 1; r <= rakaat; r++) {
    if (r === 1) {
      seq.push({ key: 'niyyah', rak: 1 });
      seq.push({ key: 'takbir', rak: 1 });
      seq.push({ key: 'hands', rak: 1 });
      seq.push({ key: 'istiftah', rak: 1 });
      seq.push({ key: 'taawwudh', rak: 1 });
      seq.push({ key: 'fatiha', rak: 1 });
      seq.push({ key: 'surah', rak: 1 });
    } else {
      seq.push({ key: 'standup', rak: r });
      seq.push({ key: 'fatiha', rak: r });
      if (r === 2) seq.push({ key: 'surah', rak: r });
    }
    seq.push({ key: 'ruku', rak: r });
    seq.push({ key: 'tasbihRuku', rak: r });
    seq.push({ key: 'rise', rak: r });
    seq.push({ key: 'itidal', rak: r });
    seq.push({ key: 'sujud', rak: r });
    seq.push({ key: 'tasbihSujud', rak: r });
    seq.push({ key: 'jalsa', rak: r });
    seq.push({ key: 'sujud2', rak: r });
    if (r === 2 && rakaat > 2) seq.push({ key: 'tashahhud1', rak: r });
  }
  seq.push({ key: 'tashahhud2', rak: rakaat });
  seq.push({ key: 'ibrahimiyya', rak: rakaat });
  seq.push({ key: 'dua', rak: rakaat });
  seq.push({ key: 'salamR', rak: rakaat });
  seq.push({ key: 'salamL', rak: rakaat });
  return seq;
}

window.CONTENT = CONTENT;
window.buildSalahSequence = buildSalahSequence;
if (typeof module !== 'undefined') module.exports = { CONTENT, buildSalahSequence };
