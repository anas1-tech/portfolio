from django.db import migrations

# Adds the Holiday Inn IT cooperative training, and the skills from it, to a database that is already live. Created last, so it is
# the newest entry and leads the list (ordering = ["-id"]). A brand-new database is left to the seed.

IT_TRAINING = {
    "type": "exp",
    "title_ar": "متدرب تقنية المعلومات (تدريب تعاوني)",
    "title_en": "IT Trainee (cooperative training)",
    "place_ar": "هوليداي إن مكة، قسم تقنية المعلومات",
    "place_en": "Holiday Inn Makkah, IT Department",
    "date_ar": "يناير – أكتوبر 2026",
    "date_en": "Jan – Oct 2026"
}


SKILLS = [
    {
        "name_ar": "الدعم الفني (Windows و macOS)",
        "name_en": "IT support (Windows & macOS)"
    },
    {
        "name_ar": "الشبكات والواي فاي",
        "name_en": "Networking & Wi-Fi"
    },
    {
        "name_ar": "نظام Opera لإدارة الفنادق",
        "name_en": "Opera PMS"
    }
]


def is_live(apps):
    settings = apps.get_model("portfolio", "SiteSettings").objects.filter(pk=1).first()
    has_name = bool(settings and (settings.hero_title_ar or settings.hero_title_en))
    return has_name or apps.get_model("portfolio", "Experience").objects.exists()


def forwards(apps, schema_editor):
    if not is_live(apps):
        return
    Experience = apps.get_model("portfolio", "Experience")
    if not Experience.objects.filter(title_en=IT_TRAINING["title_en"]).exists():
        Experience.objects.create(**IT_TRAINING)
    Skill = apps.get_model("portfolio", "Skill")
    for row in SKILLS:
        if not Skill.objects.filter(name_en__iexact=row["name_en"]).exists():
            Skill.objects.create(**row)


def backwards(apps, schema_editor):
    apps.get_model("portfolio", "Experience").objects.filter(title_en=IT_TRAINING["title_en"]).delete()
    apps.get_model("portfolio", "Skill").objects.filter(name_en__in=[r["name_en"] for r in SKILLS]).delete()


class Migration(migrations.Migration):
    dependencies = [("portfolio", "0005_live_projects")]

    operations = [migrations.RunPython(forwards, backwards)]
