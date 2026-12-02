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
