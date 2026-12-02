from django.db import migrations

# Adds Falcons of Hijaz and Al-Barnawi Financial (live sites only, their code is private) and Rahal's live address to a database that is
# already live. Like 0003 it leaves a brand-new database to the seed and keeps anything edited in the admin.

FALCONS = {
    "title_ar": "صقور الحجاز",
    "title_en": "Falcons of Hijaz",
    "desc_ar": "منصة كاملة لأكاديمية ونادي كرة الصالات في مكة المكرمة: موقع عام بالعربية والإنجليزية، ولوحات تحكم للمشرف والمدرب واللاعب وولي الأمر تشمل التسجيل والحضور والتقييمات والفواتير والرسائل، مع الدفع عبر متجر سلة.",
    "desc_en": "A full platform for a futsal academy and club in Makkah: a bilingual public site, plus dashboards for admins, coaches, players and parents covering registration, attendance, evaluations, invoices and messages, with payments through a Salla store.",
    "techs": [
        "React",
        "TypeScript",
        "Django",
        "PostgreSQL"
    ],
    "url": "https://hijaz-falcons.com",
    "repo": ""
}

FINANCIAL = {
    "title_ar": "البرناوي المالي",
    "title_en": "Al-Barnawi Financial",
    "desc_ar": "موقع للمالية الشخصية بالعربية والإنجليزية: لكل مستخدم حساب خاص يتابع فيه الدخل والمصروفات والديون وأقساط السيارة والميزانيات والمدفوعات المتكررة، مع تقارير شهرية وتصدير Excel وإشعارات على الجوال.",
    "desc_en": "A personal finance site in Arabic and English. Each user gets a private account to track income, expenses, debts, car installments, budgets and recurring payments, with monthly reports, Excel export and phone notifications.",
    "techs": [
        "React",
        "Django",
        "PostgreSQL",
        "PWA"
    ],
    "url": "https://albarnawi-financial.onrender.com/login",
    "repo": ""
}

RAHAL_REPO = "https://github.com/anas1-tech/Rahal_Project"
RAHAL_URL = "https://rahal-f4fj.onrender.com/index.php"


def is_live(apps):
    settings = apps.get_model("portfolio", "SiteSettings").objects.filter(pk=1).first()
    has_name = bool(settings and (settings.hero_title_ar or settings.hero_title_en))
    return has_name or apps.get_model("portfolio", "Experience").objects.exists()


def forwards(apps, schema_editor):
    if not is_live(apps):
        return
    Project = apps.get_model("portfolio", "Project")
    # Created last, so they are the newest and lead the list (ordering = ["-id"]).
    for row in (FALCONS, FINANCIAL):
        if not Project.objects.filter(url=row["url"]).exists():
            Project.objects.create(**row)
    Project.objects.filter(repo=RAHAL_REPO, url="").update(url=RAHAL_URL)


def backwards(apps, schema_editor):
    apps.get_model("portfolio", "Project").objects.filter(url__in=[FALCONS["url"], FINANCIAL["url"]], repo="").delete()


class Migration(migrations.Migration):
    dependencies = [("portfolio", "0004_experience_and_courses")]

    operations = [migrations.RunPython(forwards, backwards)]
