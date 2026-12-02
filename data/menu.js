/* =====================================================
   قهوتي مزاجي — بيانات المنيو والصور
   ⚠️ روابط الصور هنا هي الأماكن الوحيدة اللي محتاج تغيّرها
   لو عايز تحط صور كافيهك الحقيقية: حطها في فولدر images/
   واكتب المسار مثلاً 'images/cappuccino.jpg'
   ===================================================== */

/* مكتبة صور فوتوغرافية حقيقية من Unsplash: كل مفتاح = صورة مناسبة لنوع الصنف. غيّر الرابط وهيتغير في كل الأصناف اللي بتستخدمه. */
const U = (id, w = 700) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&q=75`;

const IMG = {
  espresso:   U('photo-1514432324607-a09d9b4aefdd'),
  latte:      U('photo-1461023058943-07fcbe16d735'),
  cappuccino: U('photo-1495474472287-4d71bcdd2085'),
  coffee:     U('photo-1509042239860-f550ce710b93'),
  beans:      U('photo-1447933601403-0c6688de566e'),
  pour:       U('photo-1541167760496-1628856ab772'),
  iced:       U('photo-1517701604599-bb29b565090c'),
  icedLatte:  U('photo-1570968915860-54d5c301fa9f'),
  mojito:     U('photo-1544145945-f90425340c7e'),
  shake:      U('photo-1572490122747-3968b75cc699'),
  smoothie:   U('photo-1505252585461-04db1eb84625'),
  juice:      U('photo-1600271886742-f049cd451bba'),
  tea:        U('photo-1576092768241-dec231879fc3'),
  herbal:     U('photo-1597481499750-3e6b22637e12'),
  croissant:  U('photo-1555507036-ab1f4038808a'),
  cake:       U('photo-1578985545062-69928b1d9587'),
  cheesecake: U('photo-1533134242443-d4fd215305ad'),
  donut:      U('photo-1551024601-bec78aea704b'),
  cookie:     U('photo-1499636136210-6f4ee915583e'),
  pancake:    U('photo-1567620905732-2d1ec7ab7445'),
  sandwich:   U('photo-1528735602780-2552fd46c7af'),
  burger:     U('photo-1568901346375-23c9450c58cd'),
  fries:      U('photo-1573080496219-bb080dd4f877'),
  breakfast:  U('photo-1525351484163-7529414344d8'),
  avocado:    U('photo-1482049016688-2d3e1b311543'),
  // صور الأقسام العامة
  hero:       U('photo-1509042239860-f550ce710b93', 1200),
  barista:    U('photo-1559496417-e7f25cb247f3', 900),
  interior:   U('photo-1554118811-1e0d58224f24', 900),
  story:      U('photo-1442512595331-e89e73853f31', 900)
};

/* صورة احتياطية لو أي رابط فشل (حسب القسم) */
const FALLBACK_BY_CAT = {
  hot: 'coffee', cold: 'iced', espresso: 'espresso', filter: 'pour', shake: 'shake',
  fresh: 'juice', tea: 'tea', sweet: 'cake', snack: 'sandwich', breakfast: 'breakfast'
};

/* الأقسام */
const CATEGORIES = [
  { id: 'all',       name: 'الكل' },
  { id: 'hot',       name: 'مشروبات ساخنة' },
  { id: 'espresso',  name: 'إسبريسو بار' },
  { id: 'cold',      name: 'مشروبات باردة' },
  { id: 'filter',    name: 'فلتر وكولد برو' },
  { id: 'shake',     name: 'ميلك شيك وسموذي' },
  { id: 'fresh',     name: 'موهيتو وعصائر' },
  { id: 'tea',       name: 'شاي وأعشاب' },
  { id: 'sweet',     name: 'حلويات وكيك' },
  { id: 'snack',     name: 'سناكس وساندويتشات' },
  { id: 'breakfast', name: 'فطار' }
];

/* الإضافات حسب نوع القسم (السعر بالجنيه) */
const ADDONS = {
  drink: [
    { id: 'shot',   name: 'شوت إسبريسو زيادة', price: 20 },
    { id: 'syrup',  name: 'سيرب (فانيليا / كراميل / بندق)', price: 15 },
    { id: 'oat',    name: 'لبن شوفان', price: 20 },
    { id: 'almond', name: 'لبن لوز', price: 25 },
    { id: 'cream',  name: 'كريمة مخفوقة', price: 10 }
  ],
  food: [
    { id: 'cheese', name: 'جبنة زيادة', price: 15 },
    { id: 'sauce',  name: 'صوص إضافي', price: 8 },
    { id: 'choc',   name: 'صوص شوكولاتة', price: 15 }
  ]
};

/*
  كل صنف:
  sizes: [سعر S, سعر M, سعر L]  أو  price: سعر واحد
  tags: veg (Vegan) | sf (Sugar-Free) | top (الأكثر طلباً) | new (جديد)
  addon: 'drink' | 'food' | null
*/
const MENU = [
  /* ---------- مشروبات ساخنة ---------- */
  { id: 1, cat: 'hot', ar: 'كابتشينو', en: 'Cappuccino', img: 'cappuccino', sizes: [55, 65, 75],
    desc: 'إسبريسو مضبوط مع لبن مبخّر ورغوة كثيفة ناعمة.', ing: 'إسبريسو، لبن، رغوة', cal: 120, tags: ['top'], addon: 'drink' },
  { id: 2, cat: 'hot', ar: 'لاتيه', en: 'Caffè Latte', img: 'latte', sizes: [60, 70, 80],
    desc: 'قهوة ناعمة بلبن كتير ولاتيه آرت على الوش.', ing: 'إسبريسو، لبن مبخّر', cal: 150, tags: ['top'], addon: 'drink' },
  { id: 3, cat: 'hot', ar: 'فلات وايت', en: 'Flat White', img: 'latte', sizes: [65, 75, 85],
    desc: 'دبل ريستريتو بلبن حريري، طعم قهوة أقوى من اللاتيه.', ing: 'دبل ريستريتو، لبن', cal: 130, tags: [], addon: 'drink' },
  { id: 4, cat: 'hot', ar: 'موكا', en: 'Caffè Mocha', img: 'coffee', sizes: [70, 80, 90],
    desc: 'قهوة وشوكولاتة داكنة ولبن مبخّر وكريمة.', ing: 'إسبريسو، شوكولاتة، لبن، كريمة', cal: 290, tags: [], addon: 'drink' },
  { id: 5, cat: 'hot', ar: 'هوت شوكليت', en: 'Hot Chocolate', img: 'coffee', sizes: [60, 70, 80],
    desc: 'شوكولاتة بلجيكية سايحة مع لبن ومارشميلو.', ing: 'شوكولاتة، لبن، مارشميلو', cal: 310, tags: [], addon: 'drink' },
  { id: 6, cat: 'hot', ar: 'قهوة تركي', en: 'Turkish Coffee', img: 'coffee', sizes: [35, 45, 55],
    desc: 'بن محوّج على الرمل، سادة أو مظبوط أو زيادة.', ing: 'بن تركي، سكر حسب الطلب', cal: 15, tags: ['veg', 'top'], addon: null },
  { id: 7, cat: 'hot', ar: 'قهوة فرنساوي', en: 'French Coffee', img: 'coffee', sizes: [40, 50, 60],
    desc: 'بن فرنساوي بالكريمة والبندق، تقيلة ومريحة.', ing: 'بن، كريمة، بندق', cal: 90, tags: [], addon: 'drink' },
  { id: 8, cat: 'hot', ar: 'سبانش لاتيه', en: 'Spanish Latte', img: 'latte', sizes: [70, 80, 90],
    desc: 'لاتيه محلّى بلبن مكثف، حلو ومتوازن.', ing: 'إسبريسو، لبن، لبن مكثف', cal: 230, tags: ['top', 'new'], addon: 'drink' },

  /* ---------- إسبريسو بار ---------- */
  { id: 9, cat: 'espresso', ar: 'إسبريسو سنجل', en: 'Single Espresso', img: 'espresso', price: 40,
    desc: 'شوت واحد مركّز بكريما ذهبية.', ing: 'إسبريسو', cal: 5, tags: ['veg', 'sf'], addon: 'drink' },
  { id: 10, cat: 'espresso', ar: 'إسبريسو دبل', en: 'Double Espresso', img: 'espresso', price: 55,
    desc: 'شوتين لمحبّي القهوة القوية.', ing: 'إسبريسو × ٢', cal: 10, tags: ['veg', 'sf'], addon: 'drink' },
  { id: 11, cat: 'espresso', ar: 'ماكياتو', en: 'Macchiato', img: 'espresso', price: 50,
    desc: 'إسبريسو بنقطة رغوة لبن.', ing: 'إسبريسو، رغوة لبن', cal: 20, tags: [], addon: 'drink' },
  { id: 12, cat: 'espresso', ar: 'كورتادو', en: 'Cortado', img: 'espresso', price: 60,
    desc: 'إسبريسو ولبن بنسب متساوية، متوازن وناعم.', ing: 'إسبريسو، لبن دافئ', cal: 60, tags: [], addon: 'drink' },
  { id: 13, cat: 'espresso', ar: 'أمريكانو', en: 'Americano', img: 'coffee', sizes: [45, 55, 65],
    desc: 'إسبريسو بماء ساخن، خفيف وصافي.', ing: 'إسبريسو، ماء', cal: 10, tags: ['veg', 'sf'], addon: 'drink' },
  { id: 14, cat: 'espresso', ar: 'أفوجاتو', en: 'Affogato', img: 'espresso', price: 75,
    desc: 'كورة آيس كريم فانيليا غرقانة في إسبريسو سخن.', ing: 'آيس كريم فانيليا، إسبريسو', cal: 220, tags: ['new'], addon: 'drink' },

  /* ---------- مشروبات باردة ---------- */
  { id: 15, cat: 'cold', ar: 'آيس لاتيه', en: 'Iced Latte', img: 'icedLatte', sizes: [65, 75, 85],
    desc: 'إسبريسو على تلج ولبن بارد.', ing: 'إسبريسو، لبن، تلج', cal: 130, tags: ['top'], addon: 'drink' },
  { id: 16, cat: 'cold', ar: 'آيس أمريكانو', en: 'Iced Americano', img: 'iced', sizes: [50, 60, 70],
    desc: 'إسبريسو مع ماء بارد وتلج، منعش.', ing: 'إسبريسو، ماء، تلج', cal: 10, tags: ['veg', 'sf'], addon: 'drink' },
  { id: 17, cat: 'cold', ar: 'آيس موكا', en: 'Iced Mocha', img: 'icedLatte', sizes: [75, 85, 95],
    desc: 'شوكولاتة وقهوة ولبن بارد وكريمة.', ing: 'إسبريسو، شوكولاتة، لبن، كريمة', cal: 300, tags: [], addon: 'drink' },
  { id: 18, cat: 'cold', ar: 'آيس سبانش لاتيه', en: 'Iced Spanish Latte', img: 'icedLatte', sizes: [75, 85, 95],
    desc: 'النسخة الباردة من السبانش لاتيه، أكتر طلب في الصيف.', ing: 'إسبريسو، لبن، لبن مكثف، تلج', cal: 240, tags: ['top'], addon: 'drink' },
  { id: 19, cat: 'cold', ar: 'فرابتشينو كراميل', en: 'Caramel Frappe', img: 'iced', sizes: [80, 90, 100],
    desc: 'مشروب مثلّج مخفوق بصوص الكراميل والكريمة.', ing: 'قهوة، لبن، كراميل، كريمة، تلج', cal: 350, tags: [], addon: 'drink' },

  /* ---------- فلتر وكولد برو ---------- */
  { id: 20, cat: 'filter', ar: 'كولد برو', en: 'Cold Brew', img: 'iced', sizes: [65, 75, 85],
    desc: 'قهوة منقوعة على البارد ١٦ ساعة، ناعمة وحلاوتها طبيعية.', ing: 'بن، ماء، تلج', cal: 5, tags: ['veg', 'sf', 'top'], addon: 'drink' },
  { id: 21, cat: 'filter', ar: 'نيتروكولد برو', en: 'Nitro Cold Brew', img: 'iced', sizes: [80, 90, 100],
    desc: 'كولد برو بنيتروجين، قوام كريمي من غير لبن.', ing: 'كولد برو، نيتروجين', cal: 5, tags: ['veg', 'sf', 'new'], addon: null },
  { id: 22, cat: 'filter', ar: 'V60', en: 'V60 Pour Over', img: 'pour', price: 85,
    desc: 'قهوة مُقطّرة يدوي، تظهر نكهات البن الأصلية.', ing: 'بن مختص، ماء', cal: 5, tags: ['veg', 'sf'], addon: null },
  { id: 23, cat: 'filter', ar: 'كيمكس', en: 'Chemex', img: 'pour', price: 110,
    desc: 'تحضير يدوي بطيء لكوبين، نظيف ومنعش.', ing: 'بن مختص، ماء', cal: 10, tags: ['veg', 'sf'], addon: null },
  { id: 24, cat: 'filter', ar: 'قهوة فلتر اليوم', en: 'Batch Brew', img: 'pour', sizes: [40, 50, 60],
    desc: 'قهوة فلتر طازة، البن بيتغيّر كل يوم.', ing: 'بن اليوم، ماء', cal: 5, tags: ['veg', 'sf'], addon: null },

  /* ---------- ميلك شيك وسموذي ---------- */
  { id: 25, cat: 'shake', ar: 'ميلك شيك شوكولاتة', en: 'Chocolate Shake', img: 'shake', sizes: [70, 80, 90],
    desc: 'آيس كريم وشوكولاتة بلجيكي وكريمة.', ing: 'آيس كريم، شوكولاتة، لبن', cal: 450, tags: ['top'], addon: 'drink' },
  { id: 26, cat: 'shake', ar: 'ميلك شيك أوريو', en: 'Oreo Shake', img: 'shake', sizes: [70, 80, 90],
    desc: 'أوريو مطحون مع آيس كريم فانيليا.', ing: 'أوريو، آيس كريم، لبن', cal: 480, tags: [], addon: 'drink' },
  { id: 27, cat: 'shake', ar: 'ميلك شيك فراولة', en: 'Strawberry Shake', img: 'shake', sizes: [70, 80, 90],
    desc: 'فراولة طازة وآيس كريم.', ing: 'فراولة، آيس كريم، لبن', cal: 380, tags: [], addon: 'drink' },
  { id: 28, cat: 'shake', ar: 'سموذي مانجو', en: 'Mango Smoothie', img: 'smoothie', sizes: [65, 75, 85],
    desc: 'مانجو مثلّجة مخفوقة بزبادي خفيف.', ing: 'مانجو، زبادي، عسل', cal: 210, tags: [], addon: null },
  { id: 29, cat: 'shake', ar: 'سموذي توت وموز', en: 'Berry Banana Smoothie', img: 'smoothie', sizes: [70, 80, 90],
    desc: 'توت مشكّل مع موز ولبن لوز.', ing: 'توت، موز، لبن لوز', cal: 190, tags: ['veg', 'new'], addon: null },

  /* ---------- موهيتو وعصائر ---------- */
  { id: 30, cat: 'fresh', ar: 'موهيتو كلاسيك', en: 'Classic Mojito', img: 'mojito', sizes: [55, 65, 75],
    desc: 'ليمون ونعناع طازة وصودا بتلج.', ing: 'ليمون، نعناع، سكر، صودا', cal: 110, tags: ['veg', 'top'], addon: null },
  { id: 31, cat: 'fresh', ar: 'موهيتو فراولة', en: 'Strawberry Mojito', img: 'mojito', sizes: [60, 70, 80],
    desc: 'موهيتو بمهروس الفراولة الطازة.', ing: 'فراولة، ليمون، نعناع، صودا', cal: 130, tags: ['veg'], addon: null },
  { id: 32, cat: 'fresh', ar: 'موهيتو ريد بول', en: 'Red Bull Mojito', img: 'mojito', sizes: [75, 85, 95],
    desc: 'موهيتو بطاقة زيادة.', ing: 'ليمون، نعناع، ريد بول', cal: 160, tags: [], addon: null },
  { id: 33, cat: 'fresh', ar: 'عصير برتقال طازة', en: 'Fresh Orange Juice', img: 'juice', sizes: [50, 60, 70],
    desc: 'برتقال متعصّر على الطلب من غير سكر.', ing: 'برتقال', cal: 110, tags: ['veg', 'sf'], addon: null },
  { id: 34, cat: 'fresh', ar: 'عصير ليمون بالنعناع', en: 'Lemon Mint', img: 'juice', sizes: [45, 55, 65],
    desc: 'ليمون ونعناع مخفوق، فريش جداً.', ing: 'ليمون، نعناع، سكر', cal: 90, tags: ['veg'], addon: null },

  /* ---------- شاي وأعشاب ---------- */
  { id: 35, cat: 'tea', ar: 'شاي بلدي', en: 'Classic Tea', img: 'tea', price: 25,
    desc: 'شاي كشري بلدي بالنعناع لو حبيت.', ing: 'شاي، نعناع اختياري', cal: 5, tags: ['veg', 'sf'], addon: null },
  { id: 36, cat: 'tea', ar: 'شاي ماتشا لاتيه', en: 'Matcha Latte', img: 'tea', sizes: [75, 85, 95],
    desc: 'ماتشا يابانية مع لبن مبخّر.', ing: 'ماتشا، لبن', cal: 160, tags: ['new'], addon: 'drink' },
  { id: 37, cat: 'tea', ar: 'ينسون وقرفة', en: 'Anise & Cinnamon', img: 'herbal', price: 30,
    desc: 'مشروب أعشاب دافي للشتا.', ing: 'ينسون، قرفة', cal: 5, tags: ['veg', 'sf'], addon: null },
  { id: 38, cat: 'tea', ar: 'كركديه ساخن / بارد', en: 'Hibiscus', img: 'herbal', price: 35,
    desc: 'كركديه طبيعي بالسكر المظبوط.', ing: 'كركديه، سكر', cal: 40, tags: ['veg'], addon: null },

  /* ---------- حلويات وكيك ---------- */
  { id: 39, cat: 'sweet', ar: 'كرواسون زبدة', en: 'Butter Croissant', img: 'croissant', price: 55,
    desc: 'طبقات هشّة بزبدة فرنساوي، بيخرج سخن كل ساعة.', ing: 'عجينة، زبدة', cal: 270, tags: ['top'], addon: 'food' },
  { id: 40, cat: 'sweet', ar: 'كرواسون شوكولاتة', en: 'Chocolate Croissant', img: 'croissant', price: 70,
    desc: 'كرواسون محشي شوكولاتة داكنة.', ing: 'عجينة، زبدة، شوكولاتة', cal: 340, tags: [], addon: 'food' },
  { id: 41, cat: 'sweet', ar: 'براونيز', en: 'Fudgy Brownie', img: 'cake', price: 65,
    desc: 'براونيز غنية ولزجة من جوّه، بالجوز.', ing: 'شوكولاتة، زبدة، جوز', cal: 380, tags: ['top'], addon: 'food' },
  { id: 42, cat: 'sweet', ar: 'تشيز كيك', en: 'New York Cheesecake', img: 'cheesecake', price: 85,
    desc: 'تشيز كيك كريمي بقاعدة بسكويت وصوص توت.', ing: 'جبنة كريمي، بسكويت، توت', cal: 420, tags: [], addon: 'food' },
  { id: 43, cat: 'sweet', ar: 'كيكة شوكولاتة', en: 'Chocolate Cake', img: 'cake', price: 80,
    desc: 'طبقات كيك شوكولاتة بغناش داكن.', ing: 'كاكاو، دقيق، غناش', cal: 450, tags: [], addon: 'food' },
  { id: 44, cat: 'sweet', ar: 'دونات', en: 'Glazed Donut', img: 'donut', price: 45,
    desc: 'دونات طري بتغطية جلازور.', ing: 'عجينة، جلازور', cal: 300, tags: [], addon: 'food' },
  { id: 45, cat: 'sweet', ar: 'كوكيز شوكولاتة', en: 'Choco Chip Cookie', img: 'cookie', price: 40,
    desc: 'كوكيز مقرمش من برة وطري من جوّه.', ing: 'دقيق، زبدة، شوكولاتة', cal: 280, tags: [], addon: 'food' },

  /* ---------- سناكس وساندويتشات ---------- */
  { id: 46, cat: 'snack', ar: 'كلوب ساندويتش', en: 'Club Sandwich', img: 'sandwich', price: 120,
    desc: 'فراخ مشوية وجبنة وخس وطماطم على توست محمّص.', ing: 'فراخ، جبنة، خس، طماطم، توست', cal: 520, tags: ['top'], addon: 'food' },
  { id: 47, cat: 'snack', ar: 'ساندويتش جبنة رومي', en: 'Roumy Cheese Panini', img: 'sandwich', price: 95,
    desc: 'بانيني بجبنة رومي وطماطم مجففة.', ing: 'جبنة رومي، طماطم مجففة، خبز', cal: 430, tags: [], addon: 'food' },
  { id: 48, cat: 'snack', ar: 'برجر لحم', en: 'Beef Burger', img: 'burger', price: 150,
    desc: 'قطعة لحم ١٥٠ جم بجبنة شيدر وصوص خاص.', ing: 'لحم، شيدر، خس، صوص', cal: 640, tags: [], addon: 'food' },
  { id: 49, cat: 'snack', ar: 'بطاطس مقرمشة', en: 'Crispy Fries', img: 'fries', price: 55,
    desc: 'بطاطس ذهبية بتتبيلة خاصة.', ing: 'بطاطس، توابل', cal: 360, tags: ['veg'], addon: 'food' },

  /* ---------- فطار ---------- */
  { id: 50, cat: 'breakfast', ar: 'أفوكادو توست', en: 'Avocado Toast', img: 'avocado', price: 110,
    desc: 'توست سوردو بأفوكادو مهروس وبيض مسلوق.', ing: 'سوردو، أفوكادو، بيض', cal: 380, tags: ['new'], addon: 'food' },
  { id: 51, cat: 'breakfast', ar: 'بيض أومليت', en: 'Cheese Omelette', img: 'breakfast', price: 85,
    desc: 'أومليت ٣ بيضات بالجبنة والأعشاب مع توست.', ing: 'بيض، جبنة، أعشاب، توست', cal: 400, tags: [], addon: 'food' },
  { id: 52, cat: 'breakfast', ar: 'بان كيك', en: 'Fluffy Pancakes', img: 'pancake', price: 95,
    desc: 'ثلاث طبقات بان كيك بالعسل والتوت.', ing: 'دقيق، لبن، عسل، توت', cal: 520, tags: ['top'], addon: 'food' },
  { id: 53, cat: 'breakfast', ar: 'فطار قهوتي مزاجي', en: 'Mazaji Breakfast Plate', img: 'breakfast', price: 140,
    desc: 'بيض وجبنة وزيتون وعسل ومربى وعيش طازة، لشخصين.', ing: 'بيض، جبنة، زيتون، عسل، مربى، عيش', cal: 700, tags: [], addon: 'food' }
];

/* ---------- حبوب القهوة ---------- */
const BEANS = [
  { name: 'برازيل سانتوس', origin: 'البرازيل', roast: 'وسط', notes: 'شوكولاتة، مكسرات، حموضة خفيفة', price: 650, img: 'beans' },
  { name: 'إثيوبيا يرجاشيف', origin: 'إثيوبيا', roast: 'فاتح', notes: 'ورد، توت، حمضيات', price: 900, img: 'pour' },
  { name: 'كولومبيا سوبريمو', origin: 'كولومبيا', roast: 'وسط', notes: 'كراميل، فواكه حمراء', price: 780, img: 'beans' },
  { name: 'بلند مزاجي', origin: 'مخلوط خاص', roast: 'غامق', notes: 'قوي، كاكاو، توابل — خلطة البيت', price: 600, img: 'espresso' }
];

/* ---------- معرض الصور (استبدلها بصور كافيهك الحقيقية) ---------- */
const GALLERY = [
  { img: 'barista',   alt: 'باريستا بيحضّر القهوة', cls: 'tall' },
  { img: 'interior',  alt: 'ركن الجلسات في الكافيه', cls: 'wide' },
  { img: 'latte',     alt: 'لاتيه آرت', cls: '' },
  { img: 'beans',     alt: 'حبوب قهوة محمصة', cls: '' },
  { img: 'croissant', alt: 'كرواسون طازة', cls: 'tall' },
  { img: 'pour',      alt: 'تحضير قهوة مقطّرة', cls: '' },
  { img: 'iced',      alt: 'قهوة مثلّجة', cls: 'wide' }
];
