/* ==========================================================================
   أكلي — app.js
   كل حاجة في ملف واحد: المحتوى، الشاشات الأربعة، والتخزين المحلي.
   مفيش مكتبات ومفيش نت: اللي في الملف ده هو اللي بيشتغل.

   المحتوى كله من خطة "خطة أكلك من ١٠٠ كيلو" — نفس الأرقام ونفس الكلام،
   مفيش حاجة اتزودت ومفيش حاجة اتشالت.
   ========================================================================== */

/* ---------------------------- المحتوى ---------------------------- */

const PLAN = {
  // الأسبوع: ٤ وجبات في اليوم + سناك الليل الثابت
  week: [
    { name: 'السبت', meals: [
      ['٨:٣٠', '٣ بيض مسلوق ونص رغيف وخيار وطماطم'],
      ['١١:٣٠', 'تفاحة و٧ لوزات'],
      ['١:٣٠', 'كف إيد فراخ مشوية وكوباية رز وخضار سوتيه'],
      ['٦:٣٠', 'سمك مشوي وسلطة ونص رغيف'],
    ]},
    { name: 'الحد', meals: [
      ['٨:٣٠', 'بيضتين مسلوقين ونص رغيف و٤ معالق فول'],
      ['١١:٣٠', 'موزة'],
      ['١:٣٠', 'نص كوباية عدس وسلطة ونص رغيف وبيضة مسلوقة'],
      ['٦:٣٠', 'فراخ في الطاسة وسلطة ونص رغيف'],
    ]},
    { name: 'الاتنين', meals: [
      ['٨:٣٠', '٣ بيض مسلوق ونص رغيف ومعلقتين جبنة بطماطم'],
      ['١١:٣٠', 'بيضة مسلوقة وخيار'],
      ['١:٣٠', 'كشري صغير (كوباية ونص) وسلطة'],
      ['٦:٣٠', 'طاسة بيض بالطماطم ونص رغيف وخيار'],
    ]},
    { name: 'التلات', meals: [
      ['٨:٣٠', 'بيضتين مسلوقين ونص رغيف وطماطم'],
      ['١١:٣٠', 'تفاحة'],
      ['١:٣٠', 'كف إيد فراخ وكوباية رز وملوخية'],
      ['٦:٣٠', 'علبة من الفريزر: فراخ ورز وخضار، تتسخن وتتقدم'],
    ]},
    { name: 'الأربع', meals: [
      ['٨:٣٠', '٣ بيض مسلوق ونص رغيف و٤ معالق فول'],
      ['١١:٣٠', 'موزة و٧ لوزات'],
      ['١:٣٠', 'كف إيد سمك وكوباية رز وخضار'],
      ['٦:٣٠', 'عدس بجبة وبيضة مسلوقة وسلطة ونص رغيف'],
    ]},
    { name: 'الخميس', meals: [
      ['٨:٣٠', 'بيضتين مسلوقين ونص رغيف وجبنة بطماطم'],
      ['١١:٣٠', 'تفاحة'],
      ['١:٣٠', 'كف إيد فراخ وكوباية رز وخضار سوتيه'],
      ['٦:٣٠', 'عشا بره: فراخ مشوية وسلطة ورغيف واحد'],
    ]},
    { name: 'الجمعة', meals: [
      ['٨:٣٠', 'حبتين طعمية ونص رغيف وسلطة، من غير بطاطس'],
      ['١١:٣٠', 'مفيش، الفطار متأخر'],
      ['١:٣٠', 'غدا براحتك: طلب واحد ورغيف واحد، من غير بطاطس مقلية'],
      ['٦:٣٠', 'شوربة عدس ونص رغيف، أو جبنة قريش وسلطة'],
    ]},
  ],

  snack: ['٩:٣٠', 'لو لسه فيه جوع: تفاحة و٧ لوزات، أو كوباية لبن وموزة صغيرة، في طبق وانت قاعد على كرسي'],

  canteen: [
    { name: 'بيض مسلوق وفول', detail: 'من ٢ لـ ٣ بيضات، و٤ معالق فول لو موجود، ونص رغيف بلدي أو نص فينو. ده الفطار الأساسي.' },
    { name: 'بيض مسلوق وجبنة بطماطم', detail: 'بيضتين أو تلاتة، ومعلقتين جبنة بطماطم، ونص رغيف. الجبنة البيضاء مالحها عالي، فخليها مش كل يوم.' },
    { name: 'طعمية لوحدها', detail: 'حبتين طعمية ونص رغيف وسلطة، من غير بطاطس. بس في اليوم اللي مفيش فيه بيض.' },
    { name: 'بطاطس مقلية', detail: 'مش في الخطة خالص. لو نزلت جنب الأكل، سيبها على الترابيزة.' },
  ],

  eveningOutside: [
    'اطلب بروتين مشوي: فراخ مشوية، سمك مشوي، أو مشويات. كف إيد واحد بس.',
    'معاه رغيف واحد أو كوباية رز، وسلطة أو خضار مطبوخة.',
    'بلاش: بطاطس مقلية، طعمية، ساندوتشات جبنة، صوصات زي المايونيز والطرشي، عيش زيادة، مشروب سكري.',
    'كشري: كوباية ونص وسلطة، من غير زيادة.',
    'فول وطعمية: ٤ معالق فول وحبتين طعمية بالكتير ورغيف واحد.',
  ],

  eveningFrozen: [
    'اللي بيتجمد كويس: فراخ مشوية مقطعة، سمك مشوي، شوربة عدس، ملوخية، رز، وفاصوليا أو بامية أو جزر مطبوخ.',
    'اللي مايتجمدش: بطاطس مقلية، طعمية، مكرونة بالبشاميل.',
    'وقت الطبخ: قسّم على علب. كل علبة كف إيد بروتين ونص كوباية رز أو خضار، وكل علبة وجبة واحدة.',
    'وقت الأكل: طلّع علبة واحدة بس، سخّنها في طاسة أو ميكروويف، وزوّد عليها خيار وطماطم ونص رغيف وكوباية مية. الحاجة الطازة دي هي اللي بتشبع.',
    'متاكلش من البرطمان وانت قاعد. طبق، وبعدين شيل الباقي.',
  ],

  eveningTimeline: [
    ['٦:٣٠', 'وصلت: كوباية مية كبيرة، وهدوم البيت. أول حاجة تحط الأكل على النار أو في الميكروويف قبل ما تقعد. لو قعدت الأول، العشا بيتأخر والأكل بيكتر.'],
    ['٦:٤٥', 'العشا على الترابيزة أو الكرسي: بروتين (فراخ أو سمك أو بيض أو عدس) وخضار أو سلطة ونص رغيف.'],
    ['٧:٠٠', 'اقفل باب الأكل: غسل سنانك، وشيل الأكل من قدامك. الحلويات والاكل اللي مش في الخطة ميقعدوش جنبك.'],
    ['٧:١٥', 'الحركة: مشي ٢٥ لـ ٣٠ دقيقة بره، أو ١٢ دقيقة حركة في البيت لو الجو وحش.'],
    ['٨:٠٠', 'دش وهدوم البيت.'],
    ['٩:٣٠', 'لو لسه فيه جوع: الطبق الليلي الثابت، تفاحة و٧ لوزات أو كوباية لبن وموزة صغيرة، في طبق وانت قاعد على كرسي.'],
    ['١٠:٣٠', 'الموبايل على الشاحن بعيد عن السرير، والنور يوطى. النوم من ١٠:٣٠ لـ ١١.'],
  ],

  bedRules: [
    'السرير للنوم. الأكل على الترابيزة أو الكرسي، حتى لو حتة فاكهة.',
    'أي أكل وانت قاعد يبقى في طبق، مش من الكيس أو العلبة. الطبق هو اللي بيوقف الإيد.',
    'الطبق الليلي مكتوب في الخطة، فهو مش غلطة ومش هيفتح باب الأكل. اللي بيفرق هو الأكل العشوائي.',
    'حط جنبك طبق خيار وجزر وفشار من غير زبدة، لو إيدك بتحب تشتغل.',
    'لو أكلت حاجة مش في الخطة، سجلها في الموبايل في نفس اللحظة. التسجيل لوحده بيقلل اللي بتاكله الأسبوع اللي بعده.',
  ],

  dayTimeline: [
    ['٦:٠٠', 'صحيت: كوباية مية كبيرة. مفيش طبخ الصبح.'],
    ['٦:٤٥', 'الحركة: ١٠ دقايق في أوضة النوم.'],
    ['٧:٠٠', 'خرجت: لو معاك علبة الفطار خدها، ولو لأ الكانتين فيه بيض مسلوق.'],
    ['٨:٣٠', 'الفطار في الموقع: من ٢ لـ ٣ بيض مسلوق ونص رغيف، وفول أو جبنة بطماطم لو موجودين.'],
    ['١١:٣٠', 'سناك ومشي: تفاحة أو موزة، و١٠ دقايق مشي في البريك.'],
    ['١:٣٠', 'الغدا: علبة من البيت (فراخ ورز وخضار)، أو كشري صغير، أو عدس وسلطة.'],
    ['٤:٣٠', 'لو جعان: بيضة مسلوقة أو تفاحة أو ٧ لوزات. لو مش جعان، سيبه.'],
    ['٦:٣٠', 'العشا: بره بالقواعد، أو علبة من الفريزر تتسخن في ١٠ دقايق.'],
    ['٧:١٥', 'المشي: ٢٥ لـ ٣٠ دقيقة.'],
    ['١٠:٣٠', 'النوم.'],
  ],

  recipes: [
    { title: 'فراخ في الطاسة', sub: '١٠ دقايق، ومعاه نص رغيف وسلطة', steps: [
      'كف إيد صدور فراخ مقطعة شرايح رفيعة، وملح وكمون وبابريكا.',
      'طاسة سخنة على نار عالية، معلقة زيت زيتون واحدة بس.',
      'من ٥ لـ ٦ دقايق على الوشين لحد ما تتحمر.',
      'سلطة خيار وطماطم جنبها، ونص رغيف.',
    ]},
    { title: 'سمك في الفرن', sub: '١٥ دقيقة، ومعاه نص كوباية رز', steps: [
      'سمكة بلطي أو بوري مفتوحة، ملح وليمون وكمون.',
      'فرن على ٢٢٠ من فوق، من ١٢ لـ ١٥ دقيقة.',
      'جزر وفاصوليا في طاسة ٥ دقايق على نار عالية.',
      'نص كوباية رز جنبهم.',
    ]},
    { title: 'عدس بجبة', sub: '١٥ دقيقة بقدر الضغط، ومعاه بيضة وسلطة', steps: [
      'نص كوباية عدس مغسول وكوبايتين مية وبصلة مقطعة وملح وكمون.',
      'قدر الضغط ١٠ دقايق بعد ما يصفّر.',
      'من غير قدر ضغط: ٣٠ دقيقة على نار هادية، أو عدس من علبة مغسول بمية.',
      'بيضة مسلوقة وسلطة ونص رغيف جنبه. العدس بنص كوباية عشان معدتك ما تتعبش.',
    ]},
    { title: 'طاسة بيض بالطماطم', sub: '٨ دقايق، ومعاه نص رغيف وخيارة', steps: [
      'بصلة صغيرة و٢ طماطم في طاسة بمعلقة زيت، ٤ دقايق.',
      '٣ بيضات، ملح وكمون، ٣ دقايق على نار هادية.',
      'نص رغيف وخيارة.',
    ]},
  ],

  fallbacks: 'جبنة قريش بالطماطة: ٣ معالق جبنة وطماطة مقطعة ورشة كمون، دقيقتين، ومعاها نص رغيف وخيار. ومكرونة بالتونة: نص كوباية مكرونة مسلوقة وعلبة تونة في مية وطماطة، ١٠ دقايق.',

  breakfastBox: [
    'اسلق ٤ بيضات وحطهم في التلاجة، بيكفوا يومين.',
    'علبة صغيرة فيها ٣ معالق جبنة قريش، أو ٤ معالق فول.',
    'نص رغيف بلدي في كيس، وخيارة وطماطم مقطعة.',
    'موزة أو تفاحة في الشنطة.',
    'علبة مية لتر.',
  ],

  portions: [
    { name: 'رغيف بلدي وسط', detail: 'حوالي ٩٠ جرام', value: '٢٥٠ سعرة' },
    { name: 'نص رغيف', detail: 'حوالي ٤٥ جرام', value: '١٢٥ سعرة' },
    { name: 'كوباية رز مطبوخ', detail: 'حوالي ١٥٠ جرام', value: '٢٠٠ سعرة' },
    { name: 'كف إيد فراخ مشوية', detail: 'من ١٥٠ لـ ٢٠٠ جرام', value: 'من ٢٥٠ لـ ٣٣٠' },
    { name: 'كف إيد سمك مشوي', detail: 'حوالي ١٥٠ جرام', value: '٢٠٠ سعرة' },
    { name: 'بيضة مسلوقة', detail: 'حوالي ٥٠ جرام', value: '٧٠ سعرة' },
    { name: 'نص كوباية عدس مطبوخ', detail: 'حوالي ٩٠ جرام', value: '١١٥ سعرة' },
    { name: '٣ معالق جبنة قريش', detail: 'حوالي ١٠٠ جرام', value: '١١٠ سعرة' },
    { name: 'علبة تونة في مية', detail: 'حوالي ١٢٠ جرام مصفاة', value: '١٢٠ سعرة' },
    { name: 'كوباية لبن', detail: 'حوالي ٢٥٠ مل', value: '١٥٠ سعرة' },
    { name: 'معلقة زيت زيتون', detail: 'حوالي ٥ مل', value: '٤٥ سعرة' },
    { name: 'كوباية مكرونة مطبوخة', detail: 'حوالي ١٤٠ جرام', value: '٢٢٠ سعرة' },
  ],

  shop: [
    { group: 'بروتين', sub: 'بيض وجبنة ولبن', items: [
      'بيض: ٣٠ بيضة (بيضتين أو تلاتة في اليوم).',
      'جبنة قريش: كيلو.',
      'لبن: من ٣ لـ ٤ لتر.',
      'فراخ: كيلو ونص، صدور أو فراخ كاملة منزوعة الجلد.',
      'سمك بلطي أو بوري أو ماكريل: كيلو، مرتين في الأسبوع.',
      'تونة في مية: علبتين للاحتياط.',
    ]},
    { group: 'نشويات وعدس', sub: 'بتعيش أسبوعين', items: [
      'فول: كيلو أو علبتين.',
      'عدس: كيلو.',
      'رز: كيلو.',
      'مكرونة: نص كيلو.',
      'عيش بلدي: ٧ لـ ١٠ أرغفة، تتفزّن في الفريزر ويطلع منها رغيف بيومه.',
    ]},
    { group: 'خضار وفاكهة', sub: 'تتقطع وتتحط في التلاجة', items: [
      'طماطم وخيار وجزر: كيلو من كل نوع.',
      'فاصوليا أو بامية: كيلو، ولو هتتجمد خد كيلو زيادة.',
      'بصل وثوم وليمون.',
      'ملوخية: نص كيلو أو كيس مجمد.',
      'فاكهة: موز وتفاح وبرتقان، حوالي ٣ كيلو.',
    ]},
    { group: 'حاجات صغيرة', sub: 'بتفرق في السعرات', items: [
      'زيت زيتون: زجاجة، وبمعلقة مش بالعين.',
      'لوز أو فول سوداني نيء: ٢٥٠ جرام.',
      'فشار (ذرة فشار) من غير زبدة، للتسلية بالليل.',
      'علب بلاستيك للتقسيم: ٥ علب، عشان كل علبة تبقى وجبة.',
      'بهارات: كمون وفلفل وبابريكا وملح.',
    ]},
  ],

  movement: {
    good: [
      '٦:٤٥ قبل ما تخرج: ١٠ دقايق. ١٠ سكوات، ١٠ تمارين ضغط على الحيطة، بلانك ٢٠ ثانية مرتين.',
      'في الموقع: السلالم بدل الأسانسير، و١٠ دقايق مشي في بريك ١١:٣٠ في نفس الوقت كل يوم.',
      '٧:١٥ بالليل: مشي ٢٥ لـ ٣٠ دقيقة في الشارع أو على السطح.',
    ],
    min: [
      '٥ دقايق في البيت قبل ما تخرج: ١٠ سكوات و١٠ تمارين ضغط على الحيطة وبلانك ٢٠ ثانية.',
      '١٠ دقايق مشي في الموقع، لفة حوالين المبنى أو في الساحة، في أي وقت.',
      '١٠ دقايق حركة في البيت بعد العشا، أو مشي في الممر.',
      'ده الحد الأدنى. لو الأسبوع عدى من غير ولا حركة، الأكل لوحده لسه بينزّل، بس أبطأ وبعض العضل بيروح.',
    ],
    winter: 'تيشيرت وهودي وبنطلون رياضي، وامشي في الموقع أو في شارع هادي. لو الدنيا مطر، السلالم والممر بيعملوا الشغل.',
  },

  stomach: {
    normal: [
      'مقلي قليل: البطاطس اتشالت خالص، والطعمية حبتين مرة أو مرتين في الأسبوع.',
      'دهون أقل: معلقة زيت واحدة في الطاسة، وجبنة معتدلة، ومن غير سمنة أو زبدة.',
      'ألياف ثابتة: الفول والعدس بأجزاء معتدلة (٣ معالق فول، نص كوباية عدس)، والخضار مطبوخة أكتر من نية في الأول.',
      'مية من ٢.٥ لـ ٣ لتر في اليوم، وخصوصًا مع الفول والعدس.',
      'عشا هادي، ومفيش وجبة تقيلة قبل النوم.',
    ],
    bad: [
      'قلل الكمية: نص اللي بتاكله عادي، من غير ما تجوع نفسك.',
      'بلاش مقلي ودهون ولبن كتير في اليوم ده.',
      'رز أو مكرونة مسلوقة، فراخ أو سمك مشوي، شوربة، وجزر أو فاصوليا مسلوقة.',
      'اشرب مية على مدار اليوم، مش مرة واحدة.',
      'لو اليوم عدى وانت لسه تعبان، رجّع الأكل العادي بالتدريج مش مرة واحدة.',
    ],
    doctor: 'لو معدتك بتتعبك بشكل متكرر، أو الألم أو الإسهال مستمر أكتر من أسبوعين، أو حصل نزيف أو نزول وزن سريع من غير سبب، دي حاجة للدكتور. الخطة دي مش بتشخص حاجة ولا بتعالج حاجة، والأكل فيها مش دوا.',
  },

  supplements: 'المكملات مش هي اللي بتنزّل الوزن. اللي بينزّله الأكل والحركة والنوم، وأي حاجة تانية بتساعد بس مش بتعمل الشغل. وانت بتقول إن معدتك بتتعب من الأكل التقيل، فأي حاجة بتاخدها بانتظام — سواء تولانجو أو ليمتلس أو أي حاجة تانية — اعرضها على دكتورك قبل ما تكمل عليها. الخطة دي مش بتقيّم المنتجات دي ومش بتقولك توقفها.',

  numbers: {
    steps: [
      'المعادلة Mifflin-St Jeor للرجال: ١٠ × الوزن بالكيلو، زائد ٦.٢٥ × الطول بالسنتيمتر، ناقص ٥ × السن، زائد ٥.',
      '١٠٠٠ زائد ١١٥٦ ناقص ١٥٥ زائد ٥ = ٢٠٠٦ سعرة. ده جسمك وهو ساكن تمامًا اليوم كله.',
      'معامل الحركة ١.٤: شغل في الموقع ومشي بسيط من غير تمرين منظم. ٢٠٠٦ × ١.٤ = ٢٨٠٨، يعني حوالي ٢٨٠٠ سعرة في اليوم.',
    ],
    key: '٢٨٠٠ ناقص ٢١٠٠ = ٧٠٠ سعرة ناقصة في اليوم. في الأسبوع ٤٩٠٠ سعرة، والكيلو الدهن حوالي ٧٧٠٠ سعرة، يعني نزول ٠.٦ كيلو في الأسبوع.',
    facts: [
      ['الهدف اليومي', '٢١٠٠ سعرة'],
      ['البروتين', '١٦٠ جرام'],
      ['الدهون', 'حوالي ٦٥ جرام'],
      ['الكارب', 'حوالي ٢١٥ جرام'],
      ['المية', 'من ٢.٥ لـ ٣ لتر'],
    ],
    proteinWhy: 'وانت بتنزل، الجسم بيحرق عضل مع الدهن لو البروتين قليل. من ١.٦ لـ ٢.٢ جرام لكل كيلو هو المدى اللي بيحافظ على العضل في نزول الوزن، وقلب البروتين لـ١٦٠ جرام معناه إن ٣٠٪ من أكلك بروتين، وده اللي بيخليك مش جعان بعد الوجبة. لما توصل ٩٠ كيلو، خليها من ١٤٥ لـ١٥٠ جرام.',
    proteinSources: [
      { name: 'فراخ مشوية', detail: 'كف إيد، حوالي ٢٠٠ جرام', value: '٤٠ جرام' },
      { name: 'سمك مشوي', detail: 'كف إيد، حوالي ١٥٠ جرام', value: '٣٠ جرام' },
      { name: 'جبنة قريش', detail: '٢٠٠ جرام، ٦ معالق', value: '٢٦ جرام' },
      { name: 'تونة في مية', detail: 'علبة مصفاة', value: '٢٥ جرام' },
      { name: 'بيض', detail: '٣ بيضات، زي الفطار', value: '١٨ جرام' },
      { name: 'عيش بلدي', detail: 'رغيفين في اليوم', value: '١٦ جرام' },
      { name: 'عدس', detail: 'نص كوباية مطبوخة', value: '٩ جرام' },
      { name: 'لبن', detail: 'كوباية، حوالي ٢٥٠ مل', value: '٨ جرام' },
    ],
  },

  weigh: {
    how: [
      'يوم الجمعة الصبح، بعد الحمام وقبل أي أكل أو شرب.',
      'من غير هدوم تقيلة، وعلى نفس الميزان.',
      'سجل الرقم في الموبايل، حتى لو مش عاجبك.',
      'مش مهم رقم اليوم. المهم متوسط الأسبوع مقارنة بالأسبوع اللي قبله.',
    ],
    note: 'أول أسبوع ممكن تنزل من ١.٥ لـ ٢ كيلو، ومعظمه مية وأملاح. من الأسبوع التاني المعدل الحقيقي من ٠.٥ لـ ٠.٧٥ كيلو في الأسبوع.',
    stall: [
      'راجع الأجزاء الأول: الزيت بالمعلقة ولا بالعين؟ كام رغيف في اليوم؟ الطبق الليلي موجود ولا بقى أكتر؟',
      'لو الأجزاء مظبوطة، اقطع ٢٠٠ سعرة: نص الرغيف من العشا، أو الرز من كوباية لـ٣ أرباع، أو اللوز.',
      'لو لسه واقف بعد أسبوعين كمان، زوّد ٢٠ دقيقة مشي في اليوم.',
    ],
    limits: 'ما تنزلش تحت ١٨٠٠ سعرة في اليوم من غير دكتور. لو الوزن لسه واقف بعد ٤ أسابيع من اللي فوق، أو بتنزل أكتر من كيلو في الأسبوع لأسابيع، راجع دكتور.',
  },

  safety: 'دي مش نصيحة طبية. لو ظهر عندك سكر أو ضغط أو مشكلة في الغدة، أو بدأت دوا بانتظام، اعرض الأرقام دي والحركة على دكتورك الأول. الخطة مش بتشخص مرض ولا بتعالجه، والأكل فيها مش دوا.',
};

/* ---------------------------- أدوات صغيرة ---------------------------- */

const AR_DIGITS = '٠١٢٣٤٥٦٧٨٩';
const ar = (v) => String(v).replace(/[0-9]/g, (d) => AR_DIGITS[+d]);
const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const $ = (sel) => document.querySelector(sel);

function read(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch (e) { return fallback; }
}
function write(key, value) {
  try { localStorage.setItem(key, JSON.stringify(value)); } catch (e) {}
}

const todayKey = () => {
  const d = new Date();
  return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
};
// الأسبوع في الخطة يبدأ بالسبت، و getDay في الجافاسكريبت يبدأ بالحد
const dayIndexToday = () => (new Date().getDay() + 1) % 7;

/* ---------------------------- الشاشة الأولى: النهاردة ---------------------------- */

function renderToday() {
  const date = todayKey();
  const planIndex = (read('akl-swap-v1', {})[date] ?? dayIndexToday());
  const day = PLAN.week[planIndex];
  const items = day.meals.concat([PLAN.snack]);
  const ticks = read('akl-ticks-v1', {})[date] || [];
  const done = ticks.length;

  const meals = items.map((meal, i) => {
    const isDone = ticks.indexOf(i) !== -1;
    return `
      <div class="meal" data-done="${isDone ? 1 : 0}">
        <span class="meal-time">${esc(meal[0])}</span>
        <div class="meal-body">
          <p class="meal-what">${esc(meal[1])}</p>
          <p class="meal-label">${['فطار', 'سناك', 'غدا', 'عشا', 'حاجة خفيفة'][i] || ''}</p>
        </div>
        <button class="tick" data-tick="${i}" aria-pressed="${isDone}" aria-label="علم على ${esc(meal[0])}">✓</button>
      </div>`;
  }).join('');

  return `
  <div class="screen">
    <div class="card">
      <div class="day-head">
        <div>
          <h2 class="day-name">${esc(day.name)}</h2>
          <p class="day-date">${ar(new Date().toLocaleDateString('ar-EG', { day: 'numeric', month: 'long' }))}</p>
        </div>
        <span class="progress">${ar(done)} من ${ar(items.length)}</span>
      </div>
      <div class="bar"><i style="width:${Math.round((done / items.length) * 100)}%"></i></div>
    </div>

    <div class="card">
      <span class="kicker">يومك</span>
      ${meals}
      <p class="hint">دوس على المربع عشان تعلم على اللي خلص. العلامات بتفضل لحد آخر اليوم، وبكرة بتبدأ من الأول.</p>
    </div>

    <div class="card card-press">
      <span class="kicker">٨:٣٠ في الشغل</span>
      <h3 class="card-title">فطار الكانتين بالترتيب</h3>
      <ol class="rank">
        ${PLAN.canteen.map((c, i) => `
          <li data-top="${i === 0 ? 1 : 0}" data-off="${i === 3 ? 1 : 0}">
            <span class="rank-n">${ar(i + 1)}</span>
            <div class="rank-b">
              <p class="rank-t">${esc(c.name)}</p>
              <p class="rank-d">${esc(c.detail)}</p>
            </div>
          </li>`).join('')}
      </ol>
    </div>

    <div class="card">
      <span class="kicker">الحركة</span>
      <h3 class="card-title">حركة في الموقع من غير جيم</h3>
      <p class="card-note">مستويين: مستوى للأسبوع الكويس، ومستوى أدنى للأسبوع الوحش.</p>
      <details class="day" style="margin-top:10px">
        <summary>المستوى الأول <span class="day-tag">أسبوع كويس</span></summary>
        <div class="day-body"><ul class="list">${PLAN.movement.good.map((m) => `<li>${esc(m)}</li>`).join('')}</ul></div>
      </details>
      <details class="day" style="margin-top:10px">
        <summary>المستوى الأدنى <span class="day-tag">أي أسبوع تاني</span></summary>
        <div class="day-body"><ul class="list">${PLAN.movement.min.map((m) => `<li>${esc(m)}</li>`).join('')}</ul></div>
      </details>
      <div class="callout" style="margin-top:12px">
        <span class="callout-t">برد الشتا</span>${esc(PLAN.movement.winter)}
      </div>
    </div>
  </div>`;
}

function wireToday() {
  const date = todayKey();
  document.querySelectorAll('[data-tick]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const all = read('akl-ticks-v1', {});
      const list = all[date] || [];
      const i = Number(btn.dataset.tick);
      const at = list.indexOf(i);
      if (at === -1) list.push(i); else list.splice(at, 1);
      all[date] = list;
      write('akl-ticks-v1', all);
      render();
    });
  });
}

/* ---------------------------- الأسبوع ---------------------------- */

function renderWeek() {
  const date = todayKey();
  const planIndex = (read('akl-swap-v1', {})[date] ?? dayIndexToday());

  return `
  <div class="screen">
    <div class="card">
      <span class="kicker">الأسبوع</span>
      <h2 class="card-title">الأسبوع كله في صفحة واحدة</h2>
      <p class="card-note">الفطار ٨:٣٠ في الشغل، السناك ١١:٣٠، الغدا ١:٣٠، العشا ٦:٣٠. الكميات كلها بالأجزاء اللي في صفحة الأكل.</p>
      <p class="hint">دوس على أي يوم تشوف وجباته. ولو عايز تبدّل، خلي اليوم ده هو يومك.</p>
    </div>

    <div class="days">
      ${PLAN.week.map((d, i) => `
        <details class="day" ${i === planIndex ? 'open' : ''}>
          <summary>${esc(d.name)} ${i === planIndex ? '<span class="day-tag">النهاردة</span>' : ''}</summary>
          <div class="day-body">
            ${d.meals.map((m) => `<div class="day-meal"><span class="day-time">${esc(m[0])}</span><span>${esc(m[1])}</span></div>`).join('')}
            ${i === planIndex ? '' : `<button class="btn" data-swap="${i}">خليها النهاردة</button>`}
          </div>
        </details>`).join('')}
    </div>

    <div class="card">
      <span class="kicker">اليوم</span>
      <h3 class="card-title">اليوم من ٦ الصبح لـ ١١ بالليل</h3>
      <div class="rows">
        ${PLAN.dayTimeline.map((r) => `<div class="row"><span class="meal-time">${esc(r[0])}</span><div class="row-b"><p class="row-t" style="font-weight:400">${esc(r[1])}</p></div></div>`).join('')}
      </div>
    </div>
  </div>`;
}

function wireWeek() {
  document.querySelectorAll('[data-swap]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const swaps = read('akl-swap-v1', {});
      swaps[todayKey()] = Number(btn.dataset.swap);
      write('akl-swap-v1', swaps);
      location.hash = '#/today';
    });
  });
}

/* ---------------------------- الأكل ---------------------------- */

function renderFood() {
  return `
  <div class="screen">
    <div class="card">
      <span class="kicker">الفطار</span>
      <h2 class="card-title">فطارك في الشغل: بيض وعيش</h2>
      <p class="card-note">الكانتين فيه بيض مسلوق وطعمية وبطاطس، وفول ساعات، وجبنة بطماطم. الفطار بيتبني من دول بالترتيب اللي تحت، فمش محتاج تطبخ الصبح ولا تحمل حاجة.</p>
      <ol class="rank" style="margin-top:10px">
        ${PLAN.canteen.map((c, i) => `
          <li data-top="${i === 0 ? 1 : 0}" data-off="${i === 3 ? 1 : 0}">
            <span class="rank-n">${ar(i + 1)}</span>
            <div class="rank-b">
              <p class="rank-t">${esc(c.name)}</p>
              <p class="rank-d">${esc(c.detail)}</p>
            </div>
          </li>`).join('')}
      </ol>
    </div>

    <div class="card">
      <span class="kicker">احتياط</span>
      <h3 class="card-title">علبة الفطار — أقل من ١٠ دقايق بالليل</h3>
      <p class="card-note">لليوم اللي الكانتين فيه مقفول أو مفيش فيه بيض. بتتعمل بالليل وانت واقف في المطبخ، والبيض بيتسلق وانت بتعمل حاجة تانية.</p>
      <ul class="list" style="margin-top:8px">${PLAN.breakfastBox.map((b) => `<li>${esc(b)}</li>`).join('')}</ul>
    </div>

    <div class="card">
      <span class="kicker">العشا</span>
      <h3 class="card-title">العشا واللي بعده</h3>
      <p class="card-note">العشا ليه شكلين، وكل واحد ليه قواعده. اللي بيتحكم في الوزن مش العشا نفسه، اللي بيحصل بعده: من بعد العشا لحد النوم وانت على السرير، والإيد بتبقى فاضية.</p>

      <h4 class="recipe-t" style="margin-top:12px">الشكل الأول: أكل من بره</h4>
      <ul class="list">${PLAN.eveningOutside.map((b) => `<li>${esc(b)}</li>`).join('')}</ul>

      <h4 class="recipe-t" style="margin-top:14px">الشكل التاني: علبة من البيت</h4>
      <ul class="list">${PLAN.eveningFrozen.map((b) => `<li>${esc(b)}</li>`).join('')}</ul>

      <h4 class="recipe-t" style="margin-top:14px">من ٦:٣٠ لـ ١٠:٣٠</h4>
      <div class="rows">
        ${PLAN.eveningTimeline.map((r) => `<div class="row"><span class="meal-time">${esc(r[0])}</span><div class="row-b"><p class="row-t" style="font-weight:400">${esc(r[1])}</p></div></div>`).join('')}
      </div>

      <h4 class="recipe-t" style="margin-top:14px">قواعد السرير</h4>
      <ul class="list">${PLAN.bedRules.map((b) => `<li>${esc(b)}</li>`).join('')}</ul>
    </div>

    <div class="card">
      <span class="kicker">العشا</span>
      <h3 class="card-title">٤ عشوات في ١٥ دقيقة</h3>
      <p class="card-note">كلهم طاسة أو قدر واحد، وكلهم ينفعوا يتعملوا مرة واحدة وتتقسم علب للفريزر.</p>
      <div style="margin-top:10px">
        ${PLAN.recipes.map((r) => `
          <div class="recipe">
            <p class="recipe-t">${esc(r.title)}</p>
            <p class="recipe-s">${esc(r.sub)}</p>
            <ol class="steps">${r.steps.map((s) => `<li>${esc(s)}</li>`).join('')}</ol>
          </div>`).join('')}
      </div>
      <div class="callout" style="margin-top:6px"><span class="callout-t">لو مستعجل أكتر</span>${esc(PLAN.fallbacks)}</div>
    </div>

    <div class="card">
      <span class="kicker">الأجزاء</span>
      <h3 class="card-title">الأجزاء اللي في إيدك</h3>
      <p class="card-note">كل أرقام الخطة بالجزء ده. لو الأكل اتعمل بزيت أكتر من معلقة، السعرات بتزيد من غير ما تحس.</p>
      <div class="rows" style="margin-top:8px">
        ${PLAN.portions.map((p) => `
          <div class="row">
            <div class="row-b"><p class="row-t">${esc(p.name)}</p><p class="row-d">${esc(p.detail)}</p></div>
            <span class="row-v">${esc(p.value)}</span>
          </div>`).join('')}
      </div>
      <p class="hint">السعرات تقديرية، وممكن تفرق ١٠٪ لـ ١٥٪ حسب الطبخ والماركة.</p>
    </div>

    <div class="card">
      <span class="kicker">الشرا</span>
      <h3 class="card-title">مشتريات الأسبوع</h3>
      <p class="card-note">لشخص واحد، وتكفي أسبوع. الفول والعدس والرز والعيش بيكفوا أكتر من أسبوع، فمش هتشتريهم كل جمعة.</p>
      ${PLAN.shop.map((g, gi) => `
        <h4 class="recipe-t" style="margin-top:14px">${esc(g.group)} <span class="recipe-s">${esc(g.sub)}</span></h4>
        <ul class="shop">
          ${g.items.map((item, ii) => {
            const id = gi + '-' + ii;
            return `<li><input type="checkbox" id="shop-${id}" data-shop="${id}"><label for="shop-${id}">${esc(item)}</label></li>`;
          }).join('')}
        </ul>`).join('')}
    </div>
  </div>`;
}

function wireFood() {
  const saved = read('akl-shop-v1', {});
  document.querySelectorAll('[data-shop]').forEach((box) => {
    box.checked = !!saved[box.dataset.shop];
    box.addEventListener('change', () => {
      const all = read('akl-shop-v1', {});
      if (box.checked) all[box.dataset.shop] = 1; else delete all[box.dataset.shop];
      write('akl-shop-v1', all);
    });
  });
}

/* ---------------------------- المتابعة ---------------------------- */

function renderFollow() {
  const readings = read('akl-weigh-v1', []).slice(-8).reverse();
  const points = read('akl-weigh-v1', []).slice(-14);

  let spark = '';
  if (points.length > 1) {
    const ws = points.map((p) => p.w);
    const min = Math.min.apply(null, ws), max = Math.max.apply(null, ws);
    const span = Math.max(0.5, max - min);
    const step = 300 / (points.length - 1);
    const d = points.map((p, i) => `${i ? 'L' : 'M'}${(i * step).toFixed(1)} ${(70 - ((p.w - min) / span) * 60).toFixed(1)}`).join(' ');
    spark = `<svg class="spark" viewBox="0 0 300 74" preserveAspectRatio="none" aria-hidden="true">
      <path d="${d}" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linejoin="round" stroke-linecap="round"/>
    </svg>`;
  }

  return `
  <div class="screen">
    <div class="card card-press">
      <span class="kicker">الميزان</span>
      <h2 class="card-title">وزنك كل جمعة</h2>
      <div class="weigh-form" style="margin-top:10px">
        <div class="field">
          <label for="w-value">الوزن بالكيلو</label>
          <input id="w-value" type="number" inputmode="decimal" step="0.1" min="40" max="250" placeholder="١٠٠">
        </div>
        <div class="field">
          <label for="w-date">التاريخ</label>
          <input id="w-date" type="date" value="${todayKey()}">
        </div>
        <button class="btn btn-primary" id="w-save">سجل</button>
      </div>
      ${spark}
      ${readings.length
        ? `<ul class="readings">${readings.map((r) => `<li><span>${esc(r.d)}</span><b>${ar(r.w.toFixed(1))} كيلو</b></li>`).join('')}</ul>`
        : '<p class="hint">لسه مفيش قراءات. أول قراءة يوم الجمعة الصبح، بعد الحمام وقبل أي أكل أو شرب.</p>'}
    </div>

    <div class="card">
      <span class="kicker">الميزان</span>
      <h3 class="card-title">إزاي تقيس</h3>
      <ul class="list" style="margin-top:8px">${PLAN.weigh.how.map((w) => `<li>${esc(w)}</li>`).join('')}</ul>
      <p class="card-note" style="margin-top:8px">${esc(PLAN.weigh.note)}</p>
    </div>

    <div class="card">
      <span class="kicker">الميزان</span>
      <h3 class="card-title">لو الوزن وقف أسبوعين ورا بعض</h3>
      <ol class="steps" style="margin-top:8px">${PLAN.weigh.stall.map((s) => `<li>${esc(s)}</li>`).join('')}</ol>
      <div class="callout callout-red" style="margin-top:12px"><span class="callout-t">حدود</span>${esc(PLAN.weigh.limits)}</div>
    </div>

    <div class="card">
      <span class="kicker">المعدة</span>
      <h3 class="card-title">لو معدتك تعبت</h3>
      <p class="card-note">المقلي والدهن التقيل من أكتر الحاجات اللي بتزعج المعدة الحساسة، وكانوا في فطارك كل يوم. الخطة دي بتشيلهم من الأساس، وبتخلي الألياف معتدلة وثابتة مش بتزيد مرة واحدة.</p>
      <h4 class="recipe-t" style="margin-top:12px">الأكل العادي</h4>
      <ul class="list">${PLAN.stomach.normal.map((s) => `<li>${esc(s)}</li>`).join('')}</ul>
      <h4 class="recipe-t" style="margin-top:14px">لو اليوم وحش</h4>
      <ul class="list">${PLAN.stomach.bad.map((s) => `<li>${esc(s)}</li>`).join('')}</ul>
      <div class="callout" style="margin-top:12px"><span class="callout-t">دكتور</span>${esc(PLAN.stomach.doctor)}</div>
    </div>

    <div class="card">
      <span class="kicker">المكملات</span>
      <h3 class="card-title">المكملات</h3>
      <p class="card-note">${esc(PLAN.supplements)}</p>
    </div>

    <div class="card">
      <span class="kicker">الأرقام</span>
      <h3 class="card-title">منين جت الـ٢١٠٠ سعرة</h3>
      <ul class="list" style="margin-top:8px">${PLAN.numbers.steps.map((s) => `<li>${esc(s)}</li>`).join('')}</ul>
      <div class="callout" style="margin-top:12px">${esc(PLAN.numbers.key)}</div>
      <div class="rows" style="margin-top:10px">
        ${PLAN.numbers.facts.map((f) => `<div class="row"><div class="row-b"><p class="row-t">${esc(f[0])}</p></div><span class="row-v">${esc(f[1])}</span></div>`).join('')}
      </div>
      <h4 class="recipe-t" style="margin-top:14px">ليه ١٦٠ جرام بروتين</h4>
      <p class="card-note">${esc(PLAN.numbers.proteinWhy)}</p>
      <div class="rows" style="margin-top:8px">
        ${PLAN.numbers.proteinSources.map((p) => `
          <div class="row">
            <div class="row-b"><p class="row-t">${esc(p.name)}</p><p class="row-d">${esc(p.detail)}</p></div>
            <span class="row-v">${esc(p.value)}</span>
          </div>`).join('')}
      </div>
      <p class="hint">البروتين في يوم عادي من الخطة بيقرب من ١٦٠ جرام من غير مكملات.</p>
    </div>

    <div class="callout callout-red"><span class="callout-t">قبل ما تبدأ</span>${esc(PLAN.safety)}</div>
  </div>`;
}

function wireFollow() {
  const save = $('#w-save');
  if (!save) return;
  save.addEventListener('click', () => {
    const value = parseFloat($('#w-value').value.replace(',', '.'));
    const date = $('#w-date').value || todayKey();
    if (!isFinite(value) || value < 30 || value > 300) {
      $('#w-value').focus();
      return;
    }
    const all = read('akl-weigh-v1', []).filter((r) => r.d !== date);
    all.push({ d: date, w: Math.round(value * 10) / 10 });
    all.sort((a, b) => (a.d < b.d ? -1 : 1));
    write('akl-weigh-v1', all);
    render();
  });
}

/* ---------------------------- التنقل ---------------------------- */

const SCREENS = {
  today: { render: renderToday, wire: wireToday },
  week: { render: renderWeek, wire: wireWeek },
  food: { render: renderFood, wire: wireFood },
  follow: { render: renderFollow, wire: wireFollow },
};

function currentTab() {
  const name = (location.hash || '#/today').replace('#/', '');
  return SCREENS[name] ? name : 'today';
}

function render() {
  const tab = currentTab();
  $('#view').innerHTML = SCREENS[tab].render();
  document.querySelectorAll('.tabs a').forEach((a) => {
    if (a.dataset.tab === tab) a.setAttribute('aria-current', 'page');
    else a.removeAttribute('aria-current');
  });
  SCREENS[tab].wire();
  window.scrollTo(0, 0);
}

window.addEventListener('hashchange', render);
render();
