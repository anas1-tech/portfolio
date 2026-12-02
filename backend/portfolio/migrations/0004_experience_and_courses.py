from django.db import migrations

# Brings a live database's experience, education and courses up to date with seed/content.json, and sets
# the expected graduation year. Like 0003 it leaves a brand-new database to the seed, and it never
# overwrites text edited in the admin.
#
# Order matters: experiences are listed by id, highest first, and courses by id, lowest first.

# Display order (newest first). Matched to existing rows by English title.
EXPERIENCES = [
    {
        "type": "exp",
        "title_ar": "عضو فريق خدمة الحجاج، موسم حج 1447هـ",
        "title_en": "Pilgrim services team member, Hajj season 1447",
        "place_ar": "هوليداي إن مكة، مركز تفويج الحجاج",
        "place_en": "Holiday Inn Makkah, pilgrim dispatch centre",
        "date_ar": "موسم حج 2026",
        "date_en": "Hajj season 2026"
    },
    {
        "type": "exp",
        "title_ar": "مشرف استقبال وتوديع الحجاج",
        "title_en": "Reception and Farewell Supervisor, Hajj season",
        "place_ar": "هوليداي إن مكة",
        "place_en": "Holiday Inn Makkah",
        "date_ar": "أبريل – يوليو 2025",
        "date_en": "Apr – Jul 2025"
    },
    {
        "type": "edu",
        "title_ar": "بكالوريوس علوم الحاسب والذكاء الاصطناعي",
        "title_en": "Bachelor of Computer Science and Artificial Intelligence",
        "place_ar": "جامعة أم القرى، كلية الحاسبات",
        "place_en": "Umm Al-Qura University, College of Computing",
        "date_ar": "متوقع 2027",
        "date_en": "Expected 2027"
    },
    {
        "type": "edu",
        "title_ar": "شهادة إتمام الثانوية العامة",
        "title_en": "General Secondary School Certificate",
        "place_ar": "الإدارة العامة للتعليم بمنطقة مكة المكرمة",
        "place_en": "Makkah Region Education Directorate",
        "date_ar": "2021 – 2022",
        "date_en": "2021 – 2022"
    },
    {
        "type": "edu",
        "title_ar": "المرحلة المتوسطة",
        "title_en": "Intermediate school",
        "place_ar": "متوسطة الوليد بن عبدالملك، تبوك",
        "place_en": "Alwaled Bin Abdulmalek Intermediate School, Tabuk",
        "date_ar": "2016 – 2019",
        "date_en": "2016 – 2019"
    },
    {
        "type": "edu",
        "title_ar": "المرحلة الابتدائية",
        "title_en": "Primary school",
        "place_ar": "ابتدائية عباد بن بشر، تبوك",
        "place_en": "Abad Bin Beshr Primary School, Tabuk",
        "date_ar": "2012 – 2016",
        "date_en": "2012 – 2016"
    }
]

# Display order (newest first). Matched to existing rows by English name.
COURSES = [
    {
        "name_ar": "محترف معتمد من أدوبي: التصميم المرئي باستخدام Photoshop (Adobe)",
        "name_en": "Adobe Certified Professional: Visual Design Using Photoshop (Adobe)",
        "date_ar": "يوليو 2026",
        "date_en": "Jul 2026"
    },
    {
        "name_ar": "العامل في خدمة ضيوف الرحمن، ١٥ ساعة (وزارة الحج والعمرة)",
        "name_en": "Hospitality Worker in the Service of Pilgrims, 15 h (Ministry of Hajj and Umrah)",
        "date_ar": "أبريل 2026",
        "date_en": "Apr 2026"
    },
    {
        "name_ar": "Microsoft Office Specialist: Excel 2019 Associate (مايكروسوفت)",
        "name_en": "Microsoft Office Specialist: Excel 2019 Associate (Microsoft)",
        "date_ar": "فبراير 2026",
        "date_en": "Feb 2026"
    },
    {
        "name_ar": "أساسيات مايكروسوفت أوفيس، ١٥ ساعة (معهد الخوارزمي)",
        "name_en": "Microsoft Office essentials, 15 h (Al-Khwarizmi Institute)",
        "date_ar": "1447 هـ",
        "date_en": "1447 AH"
    },
    {
        "name_ar": "التدريب على شهادة محترف أدوبي في التصميم المرئي، ٣٠ ساعة (معهد الخوارزمي)",
        "name_en": "Training for the Adobe Certified Professional in visual design, 30 h (Al-Khwarizmi Institute)",
        "date_ar": "1447 هـ",
        "date_en": "1447 AH"
    },
    {
        "name_ar": "أساسيات Power BI لتحليل البيانات (العطاء الرقمي)",
        "name_en": "Power BI data analysis fundamentals (Digital Attaa)",
        "date_ar": "نوفمبر 2025",
        "date_en": "Nov 2025"
    },
    {
        "name_ar": "مهارات التحليل البياني بواسطة Excel (العطاء الرقمي)",
        "name_en": "Excel chart analysis (Digital Attaa)",
        "date_ar": "نوفمبر 2025",
        "date_en": "Nov 2025"
    },
    {
        "name_ar": "تصميم المحتوى الرقمي باستخدام الذكاء الاصطناعي (العطاء الرقمي)",
        "name_en": "Digital content design with AI (Digital Attaa)",
        "date_ar": "أكتوبر 2025",
        "date_en": "Oct 2025"
    },
    {
        "name_ar": "ورشة إعداد السيرة الذاتية (صندوق تنمية الموارد البشرية)",
        "name_en": "CV writing workshop (Human Resources Development Fund)",
        "date_ar": "أكتوبر 2025",
        "date_en": "Oct 2025"
    },
    {
        "name_ar": "ترحاب، ٥ ساعات (وزارة الحج والعمرة)",
        "name_en": "Tarhab hospitality programme, 5 h (Ministry of Hajj and Umrah)",
        "date_ar": "أبريل 2025",
        "date_en": "Apr 2025"
    },
    {
        "name_ar": "مهارات التسويق الحديث، ٢٠ ساعة (مركز وسم المعرفة)",
        "name_en": "Modern marketing skills, 20 h (Wasm Al-Marefa Training Centre)",
        "date_ar": "1446 هـ",
        "date_en": "1446 AH"
    },
    {
        "name_ar": "إدارة وخدمة المؤتمرات (AHLEI، برنامج رواد السياحة)",
        "name_en": "Convention Management and Service (AHLEI, Tourism Pioneers programme)",
        "date_ar": "أكتوبر 2022",
        "date_en": "Oct 2022"
    },
    {
        "name_ar": "سلامة الأغذية وإدارة الجودة (AHLEI، برنامج رواد السياحة)",
        "name_en": "Food Safety and Quality Management (AHLEI, Tourism Pioneers programme)",
        "date_ar": "أكتوبر 2022",
        "date_en": "Oct 2022"
    },
    {
        "name_ar": "أمن المعلومات، ٣ ساعات (stc، دروب)",
        "name_en": "Cyber security, 3 h (stc, Doroob)",
        "date_ar": "أكتوبر 2020",
        "date_en": "Oct 2020"
    },
    {
        "name_ar": "الزميل الإشاري (لغة الإشارة)، ٣ ساعات (دروب)",
        "name_en": "Sign language, 3 h (Doroob)",
        "date_ar": "أكتوبر 2020",
        "date_en": "Oct 2020"
    },
    {
        "name_ar": "إجراءات الوقاية ومكافحة العدوى من فيروس كورونا، ساعتان (أثر، دروب)",
        "name_en": "Coronavirus infection prevention and control, 2 h (ATHAR, Doroob)",
        "date_ar": "أكتوبر 2020",
        "date_en": "Oct 2020"
    },
    {
        "name_ar": "كيف تكتشف ميولك المهنية؟ ساعتان (دروب)",
        "name_en": "How to discover your career preferences, 2 h (Doroob)",
        "date_ar": "أكتوبر 2020",
        "date_en": "Oct 2020"
    }
]

# The three courses the site started with. If they are all that is there, they are replaced by the
# full, renamed and dated list above rather than left at the top of it.
ORIGINAL_COURSES = {"Digital content design with AI", "Excel chart analysis", "Power BI data analysis fundamentals"}

BACHELOR = "Bachelor of Computer Science and Artificial Intelligence"
GRADUATION = {("date_ar", "حالياً"): "متوقع 2027", ("date_en", "Now"): "Expected 2027"}


def is_live(apps):
    settings = apps.get_model("portfolio", "SiteSettings").objects.filter(pk=1).first()
    has_name = bool(settings and (settings.hero_title_ar or settings.hero_title_en))
    return has_name or apps.get_model("portfolio", "Experience").objects.exists()


def sync_experiences(Experience):
    # Walk oldest to newest so each entry ends up with a higher id than the ones before it. A row that is
    # already there but would sit out of order is re-created at the end, keeping its current text.
    last_id = 0
    for row in reversed(EXPERIENCES):
        current = Experience.objects.filter(title_en=row["title_en"]).first()
        if current is None:
            current = Experience.objects.create(**row)
        elif current.id < last_id:
            fields = {f.name: getattr(current, f.name) for f in current._meta.fields if f.name != "id"}
            current.delete()
            current = Experience.objects.create(**fields)
        last_id = current.id

    bachelor = Experience.objects.filter(title_en=BACHELOR).first()
    if bachelor:
        for (field, old), new in GRADUATION.items():
            if getattr(bachelor, field) == old:
                setattr(bachelor, field, new)
        bachelor.save()


def sync_courses(Course):
    names = set(Course.objects.values_list("name_en", flat=True))
    if names and names <= ORIGINAL_COURSES:
        Course.objects.all().delete()
        names = set()
    for row in COURSES:
        if row["name_en"] not in names:
            Course.objects.create(**row)


def forwards(apps, schema_editor):
    if not is_live(apps):
        return
    sync_experiences(apps.get_model("portfolio", "Experience"))
    sync_courses(apps.get_model("portfolio", "Course"))


class Migration(migrations.Migration):
    dependencies = [("portfolio", "0003_portfolio_content")]

    # Going back leaves the content in place: it is ordinary data the admin may have edited since.
    operations = [migrations.RunPython(forwards, migrations.RunPython.noop)]
