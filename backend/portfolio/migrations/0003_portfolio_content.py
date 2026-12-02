from django.db import migrations

# Brings a database that is already live up to date with seed/content.json: the GitHub projects, the
# technical skills, the GitHub link and the sharper headline. It only fills in what is missing or still
# the old default, so nothing edited in the admin is overwritten.
#
# A brand-new database is left alone: it gets all of this from the seed, and adding anything here first
# would make the seed think the site already had content and skip everything else.

# Created oldest first, since the site lists projects newest first (ordering = ["-id"]).
PROJECTS = [
    {
        "title_ar": "رحّال: اكتشف المملكة",
        "title_en": "Rahal: Discover the Kingdom",
        "desc_ar": "مشروع جماعي: دليل سياحي للمملكة العربية السعودية. بنيت واجهة الخريطة التفاعلية للمناطق وبوصلة القبلة. يضم الموقع تصنيفاً للمعالم، وأدلة للمدن، وتقييمات الزوار، ومواقيت الصلاة.",
        "desc_en": "Team project: a tourism guide to Saudi Arabia. I built the front end of the interactive regions map and the Qibla compass. The site also has attractions sorted by type, city guides, visitor reviews and prayer times.",
        "techs": [
            "PHP",
            "MySQL",
            "JavaScript",
            "HTML & CSS"
        ],
        "url": "",
        "repo": "https://github.com/anas1-tech/Rahal_Project"
    },
    {
        "title_ar": "هذا الموقع",
        "title_en": "This portfolio",
        "desc_ar": "موقع شخصي بالعربية والإنجليزية، مع لوحة تحكم داخل الصفحة لتعديل كل قسم. الواجهة بـ React وTypeScript، والخلفية واجهة برمجية بـ Django.",
        "desc_en": "A bilingual Arabic and English portfolio with an on-page admin for editing every section. React and TypeScript on the front, a Django REST API behind it.",
        "techs": [
            "React",
            "TypeScript",
            "Django",
            "PostgreSQL"
        ],
        "url": "https://anas-albarnawi-portfolio.onrender.com",
        "repo": "https://github.com/anas1-tech/portfolio"
    },
    {
        "title_ar": "مأنس: حاسبة التكاليف",
        "title_en": "Manas: cost calculator",
        "desc_ar": "أداة تكاليف وتسعير للمقاهي: تحسب تكلفة كل كوب وربحه، وتقترح سعراً آمناً بعد الضريبة والإيجار وعمولات التطبيقات، وتقيس ربح العروض، وتنشر منيو مباشراً للزبائن.",
        "desc_en": "A costing and pricing tool for coffee shops. It works out the cost and profit of every cup, suggests safe prices after VAT, rent and delivery-app fees, checks whether a promotion pays off, and publishes a live menu for customers.",
        "techs": [
            "React",
            "JavaScript",
            "Supabase",
            "PWA"
        ],
        "url": "https://anas1-tech.github.io/manas/",
        "repo": "https://github.com/anas1-tech/manas"
    }
]

SKILLS = [
    {
        "name_ar": "JavaScript",
        "name_en": "JavaScript"
    },
    {
        "name_ar": "TypeScript",
        "name_en": "TypeScript"
    },
    {
        "name_ar": "Python",
        "name_en": "Python"
    },
    {
        "name_ar": "React",
        "name_en": "React"
    },
    {
        "name_ar": "Django",
        "name_en": "Django"
    },
    {
        "name_ar": "PHP",
        "name_en": "PHP"
    },
    {
        "name_ar": "SQL",
        "name_en": "SQL"
    },
    {
        "name_ar": "HTML و CSS",
        "name_en": "HTML & CSS"
    },
    {
        "name_ar": "Git و GitHub",
        "name_en": "Git & GitHub"
    }
]

GITHUB = "https://github.com/anas1-tech"

# Old default headline -> new one, per language. Replaced only if the admin has not changed it.
HEADLINE = {
    "hero_subtitle_ar": ("طالب علوم الحاسب والذكاء الاصطناعي في جامعة أم القرى بمكة المكرمة.", "طالب علوم الحاسب والذكاء الاصطناعي في جامعة أم القرى، أبني تطبيقات ويب متكاملة بـ React وDjango."),
    "hero_subtitle_en": ("Computer science and AI student at Umm Al-Qura University in Makkah.", "Computer science and AI student at Umm Al-Qura University, building full-stack web apps with React and Django."),
}


def is_live(apps):
    settings = apps.get_model("portfolio", "SiteSettings").objects.filter(pk=1).first()
    has_name = bool(settings and (settings.hero_title_ar or settings.hero_title_en))
    return has_name or apps.get_model("portfolio", "Experience").objects.exists()


def forwards(apps, schema_editor):
    if not is_live(apps):
        return
    Project = apps.get_model("portfolio", "Project")
    Skill = apps.get_model("portfolio", "Skill")
    SiteSettings = apps.get_model("portfolio", "SiteSettings")

    for row in PROJECTS:
        if not Project.objects.filter(repo=row["repo"]).exists():
            Project.objects.create(**row)

    for row in SKILLS:
        if not Skill.objects.filter(name_en__iexact=row["name_en"]).exists():
            Skill.objects.create(**row)

    settings = SiteSettings.objects.filter(pk=1).first()
    if settings:
        if not settings.github:
            settings.github = GITHUB
        for field, (old, new) in HEADLINE.items():
            if getattr(settings, field) == old:
                setattr(settings, field, new)
        settings.save()


def backwards(apps, schema_editor):
    apps.get_model("portfolio", "Project").objects.filter(repo__in=[r["repo"] for r in PROJECTS]).delete()
    apps.get_model("portfolio", "Skill").objects.filter(name_en__in=[r["name_en"] for r in SKILLS]).delete()


class Migration(migrations.Migration):
    dependencies = [("portfolio", "0002_contactmessage")]

    operations = [migrations.RunPython(forwards, backwards)]
