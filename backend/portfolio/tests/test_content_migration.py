import importlib

import pytest
from django.apps import apps

from portfolio.models import Experience, Project, SiteSettings, Skill

pytestmark = pytest.mark.django_db

migration = importlib.import_module("portfolio.migrations.0003_portfolio_content")
OLD_EN = migration.HEADLINE["hero_subtitle_en"][0]


@pytest.fixture
def live():
    """A database that already has the site's content, as on the live server."""
    SiteSettings.objects.update_or_create(pk=1, defaults={"hero_title_en": "Anas", "hero_subtitle_en": OLD_EN})
    Experience.objects.create(type="edu", title_ar="x")
    Skill.objects.create(name_ar="ق", name_en="Leadership")


def test_leaves_a_fresh_database_to_the_seed():
    migration.forwards(apps, None)
    assert not Project.objects.exists()
    assert not Skill.objects.exists()


def test_fills_a_live_database_once(live):
    migration.forwards(apps, None)
    migration.forwards(apps, None)  # a second run adds nothing
    assert Project.objects.count() == 3
    assert Project.objects.first().repo == "https://github.com/anas1-tech/manas"  # newest first
    assert Skill.objects.count() == 1 + len(migration.SKILLS)
    settings = SiteSettings.objects.get(pk=1)
    assert settings.github == migration.GITHUB
    assert settings.hero_subtitle_en == migration.HEADLINE["hero_subtitle_en"][1]


def test_keeps_what_the_admin_already_changed(live):
    Project.objects.create(title_ar="m", repo="https://github.com/anas1-tech/manas")
    Skill.objects.create(name_ar="ر", name_en="react")
    SiteSettings.objects.filter(pk=1).update(github="https://github.com/other", hero_subtitle_en="My own words")
    migration.forwards(apps, None)
    assert Project.objects.filter(repo__endswith="/manas").count() == 1
    assert Skill.objects.filter(name_en__iexact="react").count() == 1
    settings = SiteSettings.objects.get(pk=1)
    assert settings.github == "https://github.com/other"
    assert settings.hero_subtitle_en == "My own words"


def test_matches_the_seed():
    """The migration and seed/content.json describe the same projects and skills."""
    import json
    from pathlib import Path

    seed = json.loads((Path(__file__).resolve().parents[2] / "seed" / "content.json").read_text(encoding="utf-8"))
    assert {p["repo"] for p in seed["projects"]} == {p["repo"] for p in migration.PROJECTS}
    for p in migration.PROJECTS:
        assert p == {k: v for k, v in next(s for s in seed["projects"] if s["repo"] == p["repo"]).items() if k not in ("id", "image")}
    seed_skills = {s["name_en"] for s in seed["skills"]}
    assert all(s["name_en"] in seed_skills for s in migration.SKILLS)
    assert seed["settings"]["github"] == migration.GITHUB
    assert seed["settings"]["hero_subtitle_en"] == migration.HEADLINE["hero_subtitle_en"][1]


# --- 0004: experience, education and courses ---------------------------------------------------------

m4 = importlib.import_module("portfolio.migrations.0004_experience_and_courses")
from portfolio.models import Course  # noqa: E402


@pytest.fixture
def live_as_deployed():
    """The live database as it was: two experience rows and the three original courses."""
    SiteSettings.objects.update_or_create(pk=1, defaults={"hero_title_en": "Anas"})
    Experience.objects.create(type="exp", title_ar="م", title_en="Reception and Farewell Supervisor, Hajj season", date_en="Apr – Jul 2025")
    Experience.objects.create(type="edu", title_ar="ب", title_en=m4.BACHELOR, date_ar="حالياً", date_en="Now", place_en="My edit")
    for name in sorted(m4.ORIGINAL_COURSES):
        Course.objects.create(name_ar="x", name_en=name, date_en="2025")


def test_0004_leaves_a_fresh_database_to_the_seed():
    m4.forwards(apps, None)
    assert not Experience.objects.exists()
    assert not Course.objects.exists()


def test_0004_brings_a_live_database_in_line_with_the_seed(live_as_deployed):
    m4.forwards(apps, None)
    m4.forwards(apps, None)  # a second run changes nothing
    assert [e.title_en for e in Experience.objects.all()] == [r["title_en"] for r in m4.EXPERIENCES]
    assert [c.name_en for c in Course.objects.all()] == [r["name_en"] for r in m4.COURSES]
    bachelor = Experience.objects.get(title_en=m4.BACHELOR)
    assert (bachelor.date_en, bachelor.date_ar) == ("Expected 2027", "متوقع 2027")
    assert bachelor.place_en == "My edit"  # admin text survives the re-creation


def test_0004_only_adds_to_courses_the_admin_has_changed(live_as_deployed):
    Course.objects.create(name_ar="ي", name_en="My own course")
    m4.forwards(apps, None)
    names = list(Course.objects.values_list("name_en", flat=True))
    assert names[:4] == sorted(m4.ORIGINAL_COURSES) + ["My own course"]
    assert len(names) == 4 + len(m4.COURSES) - len(m4.ORIGINAL_COURSES & {r["name_en"] for r in m4.COURSES})


def test_a_fresh_install_lists_everything_in_the_order_visitors_first_see():
    """Importing the seed must give the API the same order as the built-in copy (fallback.json)."""
    import json
    from pathlib import Path

    from django.core.management import call_command

    path = Path(__file__).resolve().parents[2] / "seed" / "content.json"
    seed = json.loads(path.read_text(encoding="utf-8"))
    call_command("import_legacy", str(path))
    for model, key, field in [(Experience, "experiences", "title_en"), (Course, "courses", "name_en"), (Skill, "skills", "name_en"), (Project, "projects", "title_en")]:
        assert list(model.objects.values_list(field, flat=True)) == [r[field] for r in seed[key]], key
