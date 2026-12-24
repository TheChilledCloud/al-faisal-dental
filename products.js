// The photo index selects a quadrant in each category image, in reading order.
// Give each item a stable ID so a saved list survives changes to the display order.
const categories = {
  all: ['All', 'الكل'],
  instruments: ['Instruments', 'أدوات'],
  equipment: ['Equipment', 'أجهزة'],
  consumables: ['Consumables', 'مستهلكات'],
  materials: ['Materials', 'مواد']
};

const products = [
  {
    id: 'mirror', category: 'instruments', photo: 0,
    name: ['Dental mirror', 'مرآة فحص'],
    description: ['A round mirror with an angled neck and a textured steel handle. Choose the mirror head size for your examination set.', 'مرآة دائرية بعنق مائل ومقبض فولاذي محزّز. اختر مقاس رأس المرآة المناسب لمجموعة الفحص.'],
    unit: ['1 mirror', 'مرآة واحدة'],
    variants: [['No. 4', 'رقم ٤'], ['No. 5', 'رقم ٥']],
    keywords: 'mouth examination steel مرايا فم'
  },
  {
    id: 'light', category: 'equipment', photo: 0,
    name: ['LED curing light', 'جهاز تصليب ضوئي'],
    description: ['A cordless curing light with a curved light guide and an amber shield. Choose the handpiece alone or a set with a charging base.', 'جهاز لاسلكي لتصليب الحشوات الضوئية، برأس منحنٍ وحاجب برتقالي. اختر الجهاز وحده أو مع قاعدة الشحن.'],
    unit: ['1 device', 'جهاز واحد'],
    variants: [['Device only', 'الجهاز فقط'], ['With base', 'مع القاعدة']],
    keywords: 'lamp composite light cure لايت كيور تصلب ضوء كومبوزيت'
  },
  {
    id: 'gloves', category: 'consumables', photo: 0,
    name: ['Nitrile gloves', 'قفازات نتريل'],
    description: ['Blue, powder-free examination gloves in a dispenser box. Add each size separately if you need a mix for your team.', 'قفازات فحص زرقاء خالية من البودرة في علبة سحب. يمكنك إضافة كل مقاس على حدة لتغطية احتياجات الفريق.'],
    unit: ['100 gloves', '١٠٠ قفاز'],
    variants: [['Small', 'صغير'], ['Medium', 'متوسط'], ['Large', 'كبير'], ['XL', 'كبير جدًا']],
    keywords: 'exam disposable كفوف نيتريل قفاز'
  },
  {
    id: 'resin', category: 'materials', photo: 0,
    name: ['Composite resin', 'حشوة كومبوزيت'],
    description: ['Light-cured restorative composite in a twist syringe. Select the shade for each syringe, or note a different shade in your list.', 'كومبوزيت للحشوات الضوئية في محقنة لولبية. اختر درجة اللون لكل محقنة أو أضف الدرجة التي تحتاجها في الملاحظات.'],
    unit: ['4 g syringe', 'محقنة ٤ غ'],
    variants: [['A1', 'A1'], ['A2', 'A2'], ['A3', 'A3'], ['B1', 'B1']],
    keywords: 'filling restorative dental syringe حشوات ترميم ضوئية كمبوزيت'
  },
  {
    id: 'silicone', category: 'materials', photo: 1,
    name: ['Impression putty', 'سيليكون الطبعات'],
    description: ['A two-part silicone impression material. The base and catalyst come in separate, colour-coded tubs.', 'مادة سيليكون لأخذ الطبعات، تتألف من معجون أساس ومادة محفّزة في عبوتين مختلفتي اللون.'],
    unit: ['2 tubs', 'عبوتان'],
    variants: [['Regular set', 'تصلّب عادي'], ['Fast set', 'تصلّب سريع']],
    keywords: 'silicone impression طبعة طبعات سيليكون سيلكون بوتي'
  },
  {
    id: 'forceps', category: 'instruments', photo: 1,
    name: ['College tweezers', 'ملقط قطني'],
    description: ['Angled steel tweezers with fine tips for handling cotton rolls and small accessories. Choose a smooth or serrated tip.', 'ملقط فولاذي بطرفين دقيقين مائلين لحمل اللفافات القطنية والقطع الصغيرة. يتوافر بطرف أملس أو مسنّن.'],
    unit: ['1 pair', 'ملقط واحد'],
    variants: [['Serrated', 'مسنّن'], ['Smooth', 'أملس']],
    keywords: 'pliers cotton forceps ملاقط قطن كوليج'
  },
  {
    id: 'turbine', category: 'equipment', photo: 1,
    name: ['Air turbine', 'قبضة توربين'],
    description: ['A high-speed dental handpiece with a compact metal body. Select the hose connection and include the unit model in your notes.', 'قبضة سنية عالية السرعة بهيكل معدني مدمج. اختر نوع وصلة الخرطوم واذكر طراز كرسي الأسنان في الملاحظات.'],
    unit: ['1 handpiece', 'قبضة واحدة'],
    variants: [['2-hole', 'فتحتان'], ['4-hole', 'أربع فتحات']],
    keywords: 'drill high speed handpiece turbine توربينة حفر قبضة سريعة توربين'
  },
  {
    id: 'cotton', category: 'consumables', photo: 1,
    name: ['Cotton rolls', 'لفافات قطنية'],
    description: ['White cylindrical rolls of dental cotton. Choose the roll size, then enter the number of packs you need.', 'لفافات أسطوانية من القطن الأبيض المخصّص لطب الأسنان. اختر مقاس اللفافة ثم حدّد عدد العبوات المطلوبة.'],
    unit: ['100 rolls', '١٠٠ لفافة'],
    variants: [['No. 1', 'رقم ١'], ['No. 2', 'رقم ٢'], ['No. 3', 'رقم ٣']],
    keywords: 'absorbent قطن رول رولات'
  },
  {
    id: 'scanner', category: 'equipment', photo: 2,
    name: ['Intraoral scanner', 'ماسح فموي'],
    description: ['A handheld scanner for digital impressions. List your computer model and preferred file format in the notes for a compatibility check.', 'ماسح محمول لأخذ الطبعات الرقمية داخل الفم. اذكر طراز الحاسوب وصيغة الملفات التي تفضّلها لنتحقّق من التوافق.'],
    unit: ['1 scanner', 'ماسح واحد'],
    variants: [['Wired', 'سلكي'], ['Wireless', 'لاسلكي']],
    keywords: 'intra oral scan digital 3d impression سكانر رقمي طبعات'
  },
  {
    id: 'shade', category: 'materials', photo: 2,
    name: ['Shade guide', 'دليل ألوان الأسنان'],
    description: ['A series of tooth-shaped shade tabs held in a display rack. List the shade system your laboratory uses in the notes.', 'عينات متدرّجة اللون على شكل أسنان ومرتّبة في حامل. اذكر في الملاحظات نظام الألوان المعتمد في مخبرك.'],
    unit: ['1 guide', 'دليل واحد'],
    variants: [['16 shades', '١٦ درجة'], ['Grouped shades', 'مجموعات لونية']],
    keywords: 'tooth colour color teeth shade tabs مسطرة ألوان درجات لون'
  },
  {
    id: 'bibs', category: 'consumables', photo: 2,
    name: ['Patient bibs', 'مراييل للمرضى'],
    description: ['Folded single-use bibs with a textured paper face and a backing layer. Choose a colour for each pack.', 'مراييل مطويّة للاستعمال مرة واحدة، بسطح ورقي بارز وطبقة خلفية. اختر اللون المطلوب لكل عبوة.'],
    unit: ['125 bibs', '١٢٥ مريلة'],
    variants: [['Mint', 'أخضر فاتح'], ['Sky blue', 'أزرق سماوي'], ['White', 'أبيض']],
    keywords: 'disposable towels apron مرايل مريول صدرية مريلة مناديل'
  },
  {
    id: 'explorer', category: 'instruments', photo: 2,
    name: ['Dental explorer', 'مسبار فحص'],
    description: ['A double-ended steel explorer with a curved tip at one end and an angled tip at the other. Choose your preferred handle diameter.', 'مسبار فولاذي مزدوج، بأحد طرفيه رأس معقوف وبالآخر رأس مائل. اختر سماكة المقبض التي تفضّلها.'],
    unit: ['1 explorer', 'مسبار واحد'],
    variants: [['Slim handle', 'مقبض رفيع'], ['Wide handle', 'مقبض عريض']],
    keywords: 'probe double ended hook سوند مسبر خطاف'
  },
  {
    id: 'pouches', category: 'consumables', photo: 3,
    name: ['Sterilization pouches', 'أكياس تعقيم'],
    description: ['Self-sealing pouches with a transparent front and a paper back. Select the pouch width and length for your instrument sets.', 'أكياس ذاتية الإغلاق بواجهة شفافة وظهر ورقي. اختر أبعاد الكيس بما يناسب مجموعات الأدوات لديك.'],
    unit: ['200 pouches', '٢٠٠ كيس'],
    variants: [['90 × 260 mm', '٩٠ × ٢٦٠ مم'], ['135 × 280 mm', '١٣٥ × ٢٨٠ مم']],
    keywords: 'autoclave bags sterilisation تعقيم كيس اكياس أوتوكلاف'
  },
  {
    id: 'trays', category: 'materials', photo: 3,
    name: ['Impression trays', 'طوابع طبعات'],
    description: ['A pair of perforated metal impression trays, one upper and one lower. Choose a size for the pair.', 'زوج من الطوابع المعدنية المثقّبة لأخذ الطبعات، أحدهما للفك العلوي والآخر للسفلي. اختر المقاس المطلوب للزوج.'],
    unit: ['2 trays', 'طابعان'],
    variants: [['Small', 'صغير'], ['Medium', 'متوسط'], ['Large', 'كبير']],
    keywords: 'steel tray metal طابع معدني طبعة ملاعق'
  },
  {
    id: 'probe', category: 'instruments', photo: 3,
    name: ['Periodontal probe', 'مسبار لثوي'],
    description: ['A graduated probe with a colour-coded grip. Specify the graduation pattern you want for your periodontal kit.', 'مسبار لثوي مدرّج بمقبض ملوّن. حدّد نمط التدريج المطلوب لمجموعة أدوات اللثة.'],
    unit: ['1 probe', 'مسبار واحد'],
    variants: [['UNC-15', 'UNC-15'], ['Williams', 'ويليامز']],
    keywords: 'perio gum graduated probe لثة لثوي مسبر مدرج'
  },
  {
    id: 'cleaner', category: 'equipment', photo: 3,
    name: ['Ultrasonic cleaner', 'حوض تنظيف'],
    description: ['A benchtop ultrasonic cleaner with a metal tank and a clear lid. Choose the tank capacity for your workspace.', 'حوض مكتبي للتنظيف بالأمواج فوق الصوتية، بخزان معدني وغطاء شفّاف. اختر سعة الخزان المناسبة لمساحة العمل لديك.'],
    unit: ['1 unit', 'جهاز واحد'],
    variants: [['2 litres', '٢ لتر'], ['3 litres', '٣ لترات']],
    keywords: 'bath tank ultrasound فوق صوتي أمواج تنظيف التراسونيك'
  }
];
