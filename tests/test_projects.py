import json
from pathlib import Path
import re
import unittest

ROOT = Path(__file__).parents[1]


def load_projects(path='projects.js'):
    source = (ROOT / path).read_text(encoding='utf-8')
    return json.loads(source[source.index('['):source.rindex(']') + 1])


class ProjectsTest(unittest.TestCase):
    """Homepage cards come from projects.js, grouped by app.js; keep both in step with the pages."""

    def setUp(self):
        self.projects = load_projects()

    def test_every_category_has_a_homepage_group(self):
        groups = re.findall(r"\{ id: '([a-z]+)', title:", (ROOT / 'app.js').read_text(encoding='utf-8'))
        self.assertTrue(groups)
        for project in self.projects:
            self.assertIn(project['category'], groups, project['id'])

    def test_ids_are_unique_and_do_not_shadow_homepage_sections(self):
        ids = [project['id'] for project in self.projects]
        self.assertEqual(len(ids), len(set(ids)))
        sections = set(re.findall(r'<section id="([^"]+)"', (ROOT / 'index.html').read_text(encoding='utf-8')))
        self.assertFalse(sections & set(ids))

    def test_detail_pages_exist_and_link_back_to_their_card(self):
        for project in self.projects:
            page = ROOT / 'projects' / project['id'] / 'index.html'
            self.assertEqual(project['url'], f"./projects/{project['id']}/")
            backs = re.findall(r'<a class="back-link" href="([^"]+)"', page.read_text(encoding='utf-8'))
            self.assertTrue(backs, project['id'])
            self.assertEqual(set(backs), {f"../../#{project['id']}"}, project['id'])


class EnglishTest(unittest.TestCase):
    """en/index.html shows en/projects.js; it must list the same cards, and every link must land on a real page."""

    def setUp(self):
        self.ko = load_projects()
        self.en = load_projects('en/projects.js')

    def test_same_cards_in_the_same_groups_and_order(self):
        self.assertEqual([(p['id'], p['category']) for p in self.en], [(p['id'], p['category']) for p in self.ko])

    def test_card_links_reach_a_page_and_say_when_it_is_korean(self):
        for project in self.en:
            page = (ROOT / 'en' / project['url'] / 'index.html').resolve()
            self.assertTrue(page.is_file(), project['id'])
            is_english = re.search(r'<html lang="en">', page.read_text(encoding='utf-8')) is not None
            self.assertEqual(project.get('detailLang') == 'ko', not is_english, project['id'])

    def test_english_detail_pages_link_back_to_the_english_card(self):
        for project in self.en:
            if project.get('detailLang') == 'ko':
                continue
            page = (ROOT / 'en' / project['url'] / 'index.html').resolve()
            backs = re.findall(r'<a class="back-link" href="([^"]+)"', page.read_text(encoding='utf-8'))
            self.assertEqual(set(backs), {f"../../../en/#{project['id']}"}, project['id'])

    def test_language_switch_links_point_to_existing_pages(self):
        for page in [ROOT / 'index.html', *ROOT.glob('en/index.html'), *ROOT.glob('projects/*/index.html'), *ROOT.glob('projects/*/en/index.html')]:
            for href in [h.split("?")[0] for h in re.findall(r'<a class="lang-link" href="([^"]+)"', page.read_text(encoding="utf-8"))]:
                self.assertTrue((page.parent / href / 'index.html').resolve().is_file(), f'{page}: {href}')


if __name__ == '__main__':
    unittest.main()
