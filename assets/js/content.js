/* محتوى الموقع — عربي وإسباني
   المصادر: صفة الوضوء (إسلام سؤال وجواب 11497، نقلًا عن «الملخص الفقهي» للفوزان)
   وصفة الصلاة (إسلام سؤال وجواب 13340، نقلًا عن «صفة صلاة النبي» للألباني). */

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
      stepOf: (i, n) => `الخطوة ${i} من ${n}`,
      rakAhOf: (i, n) => `الركعة ${i} من ${n}`,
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
      audioPending: 'التعليق الصوتي لهذه الخطوة قيد التسجيل.', audioNote: 'تعليق صوتي بشري لكل خطوة، بلا موسيقى.', kicker3d: 'مشهد ثلاثي الأبعاد', hero3d: 'مجسّم على سجادة تلفّه بيدك ٣٦٠ درجة، خطوة بخطوة، مع تعليق صوتي لكل خطوة.', hintRotate: 'اسحب لتدوير المشهد، وإبعد بإصبعين للتقريب.', autoRotate: 'لفّ تلقائي', finish: 'أتممت',
      loading: 'جارٍ التحميل…'
    },
    wudu: {
      title: 'الوضوء',
      lead: 'الوضوء شرط لصحة الصلاة. وهذه صفته الكاملة كما ثبتت في السنّة، ووضوء الرجل والمرأة واحد.',
      steps: [
        {
          id: 'wudu-01', zoom: 1.0,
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
        'niyyah': {
          id: 'salah-01',
          title: 'استقبال القبلة والنيّة',
          text: 'استقبل القبلة قائمًا، وانوِ الصلاة التي تريدها بقلبك.',
          fig: 'qiyam'
        },
        'takbir': {
          id: 'salah-02',
          title: 'تكبيرة الإحرام',
          text: 'ارفع يديك حذو منكبيك أو أطراف أذنيك، وقل: الله أكبر. وبها تدخل في الصلاة.',
          fig: 'takbir',
          dua: 'الله أكبر'
        },
        'qiyam': {
          id: 'salah-03',
          title: 'القيام والقراءة',
          text: 'ضع يدك اليمنى على اليسرى على صدرك، واقرأ دعاء الاستفتاح ثم الفاتحة ثم سورة قصيرة.',
          fig: 'qiyam',
          dua: 'سبحانك اللهم وبحمدك، وتبارك اسمك، وتعالى جدّك، ولا إله غيرك.',
          tip: 'الفاتحة ركن في كل ركعة، ثم تقرأ بعدها ما تيسّر.'
        },
        'ruku': {
          id: 'salah-04',
          title: 'الركوع',
          text: 'كبّر واركع، وضع يديك على ركبتيك، وامدد ظهرك حتى يستوي، وقل: سبحان ربي العظيم، ثلاثًا.',
          fig: 'ruku'
        },
        'rise': {
          id: 'salah-05',
          title: 'الاعتدال من الركوع',
          text: 'ارفع رأسك وقل: سمع الله لمن حمده، فإذا استويت قائمًا قل: ربنا ولك الحمد.',
          fig: 'rise',
          dua: 'سمع الله لمن حمده، ربنا ولك الحمد'
        },
        'sujud': {
          id: 'salah-06',
          title: 'السجود',
          text: 'كبّر واسجد على سبعة أعضاء: الجبهة والأنف، والكفّين، والركبتين، وأطراف القدمين، وقل: سبحان ربي الأعلى، ثلاثًا.',
          fig: 'sujud',
          tip: 'تمكّن من الأرض واطمئن، ولا تقرأ القرآن ساجدًا.'
        },
        'jalsa': {
          id: 'salah-07',
          title: 'الجلوس بين السجدتين',
          text: 'كبّر واجلس مطمئنًا، وقل: رب اغفر لي.',
          fig: 'jalsa',
          dua: 'رب اغفر لي'
        },
        'sujud2': {
          id: 'salah-08',
          title: 'السجود الثاني',
          text: 'كبّر واسجد مرة أخرى، وقل فيه كما قلت في السجود الأول.',
          fig: 'sujud'
        },
        'standup': {
          id: 'salah-09',
          title: 'القيام للركعة التالية',
          text: 'كبّر وانهض إلى الركعة التالية، واقرأ الفاتحة، ولا تُعِد دعاء الاستفتاح.',
          fig: 'rise',
          tip: 'لا يُشرع رفع اليدين عند القيام لكل ركعة.'
        },
        'tashahhud1': {
          id: 'salah-10',
          title: 'التشهد الأول',
          text: 'اجلس مفترشًا، واقرأ التشهد سرًّا، ثم قم إلى الركعة الثالثة.',
          fig: 'jalsa',
          dua: 'التحيات لله، والصلوات، والطيبات، السلام عليك أيها النبي ورحمة الله وبركاته، السلام علينا وعلى عباد الله الصالحين، أشهد أن لا إله إلا الله، وأشهد أن محمدًا عبده ورسوله.'
        },
        'tashahhud2': {
          id: 'salah-11',
          title: 'التشهد الأخير والصلاة على النبي',
          text: 'اجلس متوركًا، واقرأ التشهد، ثم صلّ على النبي ﷺ.',
          fig: 'tashahhud',
          dua: 'اللهم صل على محمد وعلى آل محمد، كما صليت على إبراهيم وعلى آل إبراهيم، إنك حميد مجيد. اللهم بارك على محمد وعلى آل محمد، كما باركت على إبراهيم وعلى آل إبراهيم، إنك حميد مجيد.'
        },
        'dua': {
          id: 'salah-12',
          title: 'الدعاء قبل السلام',
          text: 'استعذ بالله من أربع، ثم ادعُ لنفسك بما شئت من الدعاء الوارد.',
          fig: 'tashahhud',
          dua: 'اللهم إني أعوذ بك من عذاب جهنم، ومن عذاب القبر، ومن فتنة المحيا والممات، ومن شر فتنة المسيح الدجال.'
        },
        'salam': {
          id: 'salah-13',
          title: 'التسليم',
          text: 'سلّم عن يمينك: السلام عليكم ورحمة الله، ثم عن يسارك مثل ذلك. وبها تخرج من الصلاة.',
          fig: 'salam',
          dua: 'السلام عليكم ورحمة الله'
        }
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
      audioPending: 'La narración de este paso se está grabando.', audioNote: 'Narración humana en cada paso, sin música.', kicker3d: 'Escena en 3D', hero3d: 'Una figura sobre la alfombra que giras con los dedos 360 grados, paso a paso, con voz en cada paso.', hintRotate: 'Arrastra para girar, pellizca para acercar.', autoRotate: 'Giro automático', finish: 'Terminar',
      loading: 'Cargando…'
    },
    wudu: {
      title: 'El wudu',
      lead: 'El wudu es condición para que la oración sea válida. Esta es su forma completa tal como se transmitió en la Sunna, y es igual para el hombre y la mujer.',
      steps: [
        {
          id: 'wudu-01',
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
        'niyyah': {
          id: 'salah-01',
          title: 'Orientarse a la qibla y la intención',
          text: 'Ponte de pie mirando a la qibla y ten en el corazón la intención de la oración que vas a hacer.',
          fig: 'qiyam'
        },
        'takbir': {
          id: 'salah-02',
          title: 'El takbir de apertura',
          text: 'Levanta las manos a la altura de los hombros o de las orejas y di: Allahu akbar. Con esto entras en la oración.',
          fig: 'takbir',
          dua: 'Allahu akbar'
        },
        'qiyam': {
          id: 'salah-03',
          title: 'De pie, la recitación',
          text: 'Coloca la mano derecha sobre la izquierda, sobre el pecho, y recita la súplica de apertura, luego la Fatiha y después una sura corta.',
          fig: 'qiyam',
          dua: 'Gloria a Ti, oh Allah, y alabanza; bendito es Tu nombre, y exaltado es Tu poder; no hay divinidad excepto Tú.',
          tip: 'La Fatiha es un pilar en cada rak\'a; después recitas lo que puedas.'
        },
        'ruku': {
          id: 'salah-04',
          title: 'La inclinación (ruku)',
          text: 'Di Allahu akbar e inclínate, con las manos sobre las rodillas y la espalda recta, y di: Subhana Rabbi al-Adhim, tres veces.',
          fig: 'ruku'
        },
        'rise': {
          id: 'salah-05',
          title: 'Levantarse de la inclinación',
          text: 'Levanta la cabeza y di: Sami\'a Allahu liman hamidah. Cuando estés erguido, di: Rabbana wa laka al-hamd.',
          fig: 'rise',
          dua: 'Sami\'a Allahu liman hamidah, Rabbana wa laka al-hamd'
        },
        'sujud': {
          id: 'salah-06',
          title: 'La prosternación (suyud)',
          text: 'Di Allahu akbar y prostérnate sobre siete partes: la frente y la nariz, las manos, las rodillas y las puntas de los pies. Di: Subhana Rabbi al-A\'la, tres veces.',
          fig: 'sujud',
          tip: 'Apóyate con firmeza y con calma; en la prosternación no se recita el Corán.'
        },
        'jalsa': {
          id: 'salah-07',
          title: 'Sentarse entre las dos prosternaciones',
          text: 'Di Allahu akbar y siéntate con calma, y di: Rabbi ighfir li.',
          fig: 'jalsa',
          dua: 'Rabbi ighfir li'
        },
        'sujud2': {
          id: 'salah-08',
          title: 'La segunda prosternación',
          text: 'Di Allahu akbar y prostérnate otra vez, diciendo lo mismo que en la primera.',
          fig: 'sujud'
        },
        'standup': {
          id: 'salah-09',
          title: 'Levantarse para la rak\'a siguiente',
          text: 'Di Allahu akbar y ponte de pie para la rak\'a siguiente; recita la Fatiha y no repitas la súplica de apertura.',
          fig: 'rise',
          tip: 'No se levantan las manos al ponerse de pie en cada rak\'a.'
        },
        'tashahhud1': {
          id: 'salah-10',
          title: 'El primer tashahhud',
          text: 'Siéntate y recita el tashahhud en silencio, luego ponte de pie para la tercera rak\'a.',
          fig: 'jalsa',
          dua: 'Las salutaciones son para Allah, y las oraciones y las cosas buenas. La paz sea contigo, oh Profeta, y la misericordia de Allah y Sus bendiciones. La paz sea con nosotros y con los siervos justos de Allah. Atestiguo que no hay divinidad excepto Allah y que Muhammad es Su siervo y Su mensajero.'
        },
        'tashahhud2': {
          id: 'salah-11',
          title: 'El último tashahhud y la oración por el Profeta',
          text: 'Siéntate y recita el tashahhud, luego pide bendiciones para el Profeta, que la paz y las bendiciones de Allah sean con él.',
          fig: 'tashahhud',
          dua: 'Oh Allah, bendice a Muhammad y a la familia de Muhammad, como bendijiste a Ibrahim y a la familia de Ibrahim. En verdad Tú eres digno de alabanza y glorioso. Oh Allah, colma de bendiciones a Muhammad y a su familia, como colmaste de bendiciones a Ibrahim y a su familia.'
        },
        'dua': {
          id: 'salah-12',
          title: 'La súplica antes del saludo',
          text: 'Busca refugio en Allah de cuatro cosas, y luego pide lo que quieras con las súplicas transmitidas.',
          fig: 'tashahhud',
          dua: 'Oh Allah, me refugio en Ti del castigo del infierno, del castigo de la tumba, de la prueba de la vida y de la muerte, y del mal de la prueba del falso mesías.'
        },
        'salam': {
          id: 'salah-13',
          title: 'El saludo final',
          text: 'Saluda a tu derecha: As-salamu alaykum wa rahmatu Allah, y luego a tu izquierda igual. Con esto sales de la oración.',
          fig: 'salam',
          dua: 'As-salamu alaykum wa rahmatu Allah'
        }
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
    } else {
      seq.push({ key: 'standup', rak: r });
    }
    seq.push({ key: 'qiyam', rak: r });
    seq.push({ key: 'ruku', rak: r });
    seq.push({ key: 'rise', rak: r });
    seq.push({ key: 'sujud', rak: r });
    seq.push({ key: 'jalsa', rak: r });
    seq.push({ key: 'sujud2', rak: r });
    if (r === 2 && rakaat > 2) seq.push({ key: 'tashahhud1', rak: r });
  }
  seq.push({ key: 'tashahhud2', rak: rakaat });
  seq.push({ key: 'dua', rak: rakaat });
  seq.push({ key: 'salam', rak: rakaat });
  return seq;
}

window.CONTENT = CONTENT;
window.buildSalahSequence = buildSalahSequence;
if (typeof module !== 'undefined') module.exports = { CONTENT, buildSalahSequence };
