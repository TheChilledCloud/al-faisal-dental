// Each entry has English on the left and Arabic on the right.
const guides = [
  {
    slug:'restocking', photo:0,
    title:['How many packs?', 'كم عبوة تحتاج؟'],
    intro:['Turn a count of individual items into a list of whole packs. Try the calculator below with your own quantities.', 'حوّل عدد القطع التي تحتاج إليها إلى عبوات كاملة. جرّب الحاسبة أدناه باستخدام الأرقام الفعلية لعيادتك.'],
    sections:[
      [['Count one size at a time','افصل المقاسات'],
       ['An open box of small gloves tells you little about your stock of medium ones. Start a separate line for each size. Count loose pieces and unopened boxes in the same unit.', 'لجرد القفازات، خصّص سطرًا لكل مقاس. احسب القطع المتبقية في العلبة المفتوحة وأضف إليها عدد القطع في العلب المغلقة من المقاس نفسه.']],
      [['Read the pack label','اقرأ ما على العبوة'],
       ['A box marked 100 gloves contains 50 pairs. If your stock sheet counts pairs, double the number before entering it as individual gloves. For rolls or pouches, enter the number of pieces directly.', 'علبة تضمّ ١٠٠ قفاز تعادل ٥٠ زوجًا. إذا كان سجلّك يعتمد الأزواج، فاضرب العدد في اثنين قبل إدخاله في الحاسبة. أما لفافات القطن وأكياس التعقيم فأدخل عدد القطع مباشرة.']],
      [['Round up once','قرّب النتيجة في النهاية'],
       ['Suppose you want 350 cotton rolls on the shelf and have 85 left. The gap is 265 rolls. With 100 in each pack, three packs bring your total to 385.', 'لنفرض أنك تريد الاحتفاظ بـ٣٥٠ لفافة قطن ولديك ٨٥ لفافة. ينقصك ٢٦٥، فإذا كانت العبوة تحتوي على ١٠٠ لفافة، تحتاج إلى ثلاث عبوات ليصبح المجموع ٣٨٥ لفافة.']]
    ],
    ids:['cotton','gloves','pouches','bibs']
  },
  {
    slug:'equipment-guide', photo:1,
    title:['Replacing equipment','استبدال الأجهزة'],
    intro:['A useful equipment inquiry starts with the model you already own. Here is what to record before comparing options.', 'ابدأ ببيانات الجهاز الموجود لديك. إليك ما يفيدك تدوينه قبل المقارنة بين البدائل.'],
    sections:[
      [['Copy the model exactly','دوّن الطراز كاملًا'],
       ['Record the brand, model and any letters that follow the model number. If you have the original invoice, include its item code. A family name alone can refer to several versions.', 'انقل اسم الشركة ورقم الطراز والحروف التي تليه كما هي. إن توفّرت الفاتورة القديمة، أضف رمز الصنف الوارد فيها، فقد يضمّ الاسم التجاري الواحد عدّة إصدارات.']],
      [['Describe the connection','صف نوع الوصلة'],
       ['For a turbine, note the chair model and hose connection. For a camera, list the display or computer and the available ports. Ask the supplier to confirm the exact pairing before you buy.', 'عند الاستفسار عن قبضة توربين، اذكر طراز الكرسي ونوع وصلة الخرطوم. وللكاميرا، دوّن نوع الشاشة أو الحاسوب والمنافذ المتاحة. اطلب تأكيد التوافق قبل الشراء.']],
      [['Compare the same contents','قارن محتويات العلبة'],
       ['One quote might cover a curing light alone and another might include the charging base. Ask for the contents of each box, then compare any extra costs for the accessories you need.', 'قد يتضمّن أحد العرضين جهاز التصليب وحده بينما يشمل الآخر قاعدة الشحن أيضًا. اطلب بيانًا بمحتويات كل علبة واحسب تكلفة الملحقات التي ستحتاج إليها.']]
    ],
    ids:['turbine','camera','motor','light']
  },
  {
    slug:'shade-orders', photo:2,
    title:['Ordering by shade','طلب درجات اللون'],
    intro:['A short, consistent description makes it easier to reorder the same material for your clinic or lab.', 'لإعادة طلب المادة نفسها، احتفظ بوصف موجز يجمع اسم المادة ودرجة اللون وشكل العبوة.'],
    sections:[
      [['Keep the product name','احتفظ باسم المنتج'],
       ['Copy the manufacturer and product line from the syringe or carton. Add the shade code exactly as printed, including any suffix. A code such as A2 alone leaves the product line open.', 'انقل اسم الشركة وسلسلة المنتج عن المحقنة أو العلبة. اكتب رمز الدرجة كاملًا بما فيه أي حروف إضافية، فالرمز A2 وحده لا يحدّد نوع المادة المطلوبة.']],
      [['Use a line for each shade','سطر لكل درجة'],
       ['For a request of two A2 syringes and one A3 syringe, select A2 and set the quantity to two. Return to the product, choose A3 and add one. Your list keeps the two shades separate.', 'إذا احتجت إلى محقنتين من درجة A2 وواحدة من درجة A3، اختر الأولى وأضف محقنتين ثم عد إلى المنتج وأضف محقنة من الدرجة الثانية. ستظهر كل درجة في سطر مستقل.']],
      [['Name the reference guide','حدّد دليل الألوان'],
       ['If the lab has specified a shade guide, record its full name. When requesting a replacement guide, say whether you need the complete rack or want to ask about a single tab.', 'إذا اعتمد المخبر دليل ألوان بعينه فاذكر اسمه كاملًا. وعند طلب بديل، وضّح إن كنت تحتاج إلى الدليل كاملًا أم تستفسر عن عيّنة لون واحدة.']]
    ],
    ids:['resin','shade','brushes','light']
  },
  {
    slug:'lab-guide', photo:3,
    title:['Lab supply lists','طلبات المخبر'],
    intro:['Organize a lab inquiry by the size, weight and quantity of each item. A few extra details can save a second round of questions.', 'رتّب طلب المخبر بحسب الأبعاد والأوزان والكميات. تساعد هذه التفاصيل على تحديد الأصناف المطلوبة من المرة الأولى.'],
    sections:[
      [['Specify the arch','حدّد الفك المطلوب'],
       ['A study model in this catalog represents one arch. A tray set includes two trays. For a matching pair of models, list one upper and one lower and ask about the available dimensions.', 'يمثّل المثال الدراسي في الدليل فكًا واحدًا، بينما تضمّ مجموعة الطوابع قطعتين. لطلب مثالين متقابلين، أضف واحدًا علويًا وآخر سفليًا واستفسر عن الأبعاد المتاحة.']],
      [['Include the units','أرفق وحدات القياس'],
       ['For a bowl, record the capacity in millilitres. For wax, note the box weight in grams and the sheet thickness in millimetres. If you know only the old product code, include it in the notes.', 'دوّن سعة وعاء الخلط بالملليلتر، ووزن علبة الشمع بالغرام وسماكة الصفيحة بالملليمتر. وإن لم يكن لديك سوى رمز الصنف القديم، فأضفه إلى الملاحظات.']],
      [['Separate tools and refills','افصل الأدوات عن المواد'],
       ['Keep items you expect to replenish, such as wax, on their own lines. Review the bowls, spatulas and frames already on the bench before adding new ones to the same inquiry.', 'خصّص سطورًا مستقلة للمواد التي تطلبها باستمرار مثل الشمع. راجع ما لديك من أوعية ومباسط ومُطبِقات قبل إضافة أدوات جديدة إلى القائمة.']]
    ],
    ids:['model','bowl','wax','articulator']
  }
];

const kits = [
  {slug:'exam',title:['Exam instruments','أدوات الفحص'],ids:['mirror','forceps','explorer','probe'],
    intro:['Count the instruments already in each set, then select only the pieces you want to replace.', 'راجع عدد الأدوات في كل مجموعة فحص، ثم حدّد القطع التي تريد استبدالها فقط.']},
  {slug:'daily',title:['Everyday supplies','احتياجات يومية'],ids:['gloves','masks','bibs','cotton','suction','pouches'],
    intro:['Choose box sizes and colours for the next restock. Add a second glove size from its product page.', 'اختر المقاسات والألوان للدفعة المقبلة. يمكنك إضافة مقاس آخر للقفازات من صفحة المنتج.']},
  {slug:'restorative',title:['Restorative supplies','مواد الترميم'],ids:['resin','brushes','shade','pad'],
    intro:['Start with a shade and applicator size. Leave out any tools your clinic already has.', 'ابدأ بدرجة اللون ومقاس فرشاة التطبيق. ألغِ اختيار الأدوات المتوفّرة لديك في العيادة.']},
  {slug:'bench',title:['Lab bench','طاولة المخبر'],ids:['bowl','spatula','wax','model','articulator'],
    intro:['Choose capacities, grades and model sizes for your bench. Use the inquiry notes for precise measurements.', 'اختر السعة ودرجة القساوة ومقاس المثال بحسب احتياجات المخبر. أضف القياسات الدقيقة في ملاحظات القائمة.']}
];

const questions = [
  [['Are the products in stock?', 'هل المنتجات متوفّرة حاليًا؟'],['The images and options are examples. Before ordering, confirm the manufacturer, exact specifications, pack size and current availability for each item.', 'الصور والخيارات المعروضة أمثلة توضيحية. قبل الطلب، تأكّد من الشركة المصنّعة والمواصفات الدقيقة وحجم العبوة وتوافر كل صنف.']],
  [['Can I mix sizes in one list?', 'كيف أضيف أكثر من مقاس؟'],['Add one size, then choose another on the same product page. Each size appears separately. Adding the same option twice combines the quantities.', 'أضف المقاس الأول ثم اختر المقاس الثاني من صفحة المنتج نفسها. يظهر كل مقاس على حدة، وتُجمع الكميات عند تكرار الخيار نفسه.']],
  [['Does the quantity mean pieces or boxes?', 'هل الكمية بالقطعة أم بالعلبة؟'],['Read the unit below the product name. For example, a quantity of two for a box of 50 masks means two boxes, or 100 masks in total.', 'راجع الوحدة تحت اسم المنتج. مثلًا، إذا كانت العلبة تحتوي على ٥٠ كمامة واخترت الكمية ٢، فهذا يعني علبتين بمجموع ١٠٠ كمامة.']],
  [['Can I print a PDF?', 'كيف أحفظ القائمة بصيغة PDF؟'],['Open your inquiry list and select Print. Choose Save as PDF if your device offers it. Save downloads a text file you can open on another device.', 'افتح قائمة الاستفسار واختر «طباعة»، ثم «حفظ بصيغة PDF» إذا كان هذا الخيار متاحًا على جهازك. ويمكنك اختيار «تنزيل» للحصول على ملف نصّي.']],
  [['How do I start a new list?', 'كيف أبدأ قائمة جديدة؟'],['Download the current one first if you need to keep it. Remove each line and clear your notes. Your browser will save those changes automatically when storage is available.', 'نزّل القائمة الحالية أولًا إذا أردت الاحتفاظ بها، ثم احذف الأصناف وامسح الملاحظات. يحفظ المتصفح التغييرات تلقائيًا إذا كان التخزين متاحًا.']]
];
module.exports = {guides,kits,questions};
