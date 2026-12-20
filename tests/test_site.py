"""Automated hygiene, accessibility, and structure checks for heathrowandrews.dev."""
import re
import unittest
import xml.etree.ElementTree as ET
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
SITE = ROOT / 'site'
ALLOWED_URLS = {'https://github.com/Thalia-Bloom/usage-hud'}
FORBIDDEN = [
    r'goodbid',
    r'tail0513ff',
    r'\bthalia bloom\b',
    r'\bneon\b',
    r'\bglyph\b',
    r'\bkeel\b',
    r'\bsofia\b',
    r'\bphil\b',
    r'\bkate\b',
    r'\bjustin\b',
    r'\bjosh\b',
    r'/Users/thalia',
    r'~/\.bloom',
    r'\bLLC\b',
    r'fonts\.googleapis\.com',
    r'fonts\.gstatic\.com',
    r'unpkg\.com',
    r'jsdelivr\.net',
]


class SiteTests(unittest.TestCase):
    def test_required_files_exist(self):
        for rel in ('index.html', 'styles.css', 'app.js', 'robots.txt', 'sitemap.xml', 'llms.txt'):
            self.assertTrue((SITE / rel).is_file(), f'Missing site/{rel}')

    def test_no_forbidden_terms_or_external_cdns(self):
        pattern = re.compile('|'.join(FORBIDDEN), re.I)
        hits = []
        for path in SITE.rglob('*'):
            if not path.is_file():
                continue
            text = path.read_text(encoding='utf-8')
            for allowed in ALLOWED_URLS:
                text = text.replace(allowed, '')
            match = pattern.search(text)
            if match:
                hits.append(f'{path.name}: {match.group(0)}')
        self.assertEqual(hits, [], 'Forbidden matches: ' + ', '.join(hits))

    def test_valid_sitemap_xml(self):
        tree = ET.parse(SITE / 'sitemap.xml')
        locs = [el.text for el in tree.getroot().iter() if el.tag.endswith('loc')]
        self.assertIn('https://heathrowandrews.dev/', locs)
        self.assertIn('https://heathrowandrews.dev/llms.txt', locs)

    def test_native_modern_web_primitives_present(self):
        html = (SITE / 'index.html').read_text(encoding='utf-8')
        js = (SITE / 'app.js').read_text(encoding='utf-8')
        self.assertIn('popover="auto"', html)
        self.assertIn('closedby="any"', html)
        self.assertIn('role="tablist"', html)
        self.assertIn('hidden="until-found"', html)
        self.assertIn('startViewTransition', js)
        self.assertIn('beforematch', js)
        self.assertNotIn('role="dialog"', html)
        self.assertNotIn('aria-modal', html)

    def test_hidden_tabpanels_disable_pointer_events(self):
        css = (SITE / 'styles.css').read_text(encoding='utf-8')
        self.assertRegex(
            css,
            r'\.tab-panels\s*>\s*\[role="tabpanel"\]\[hidden\][^{]*\{[^}]*pointer-events:\s*none',
        )

    def test_dialog_grid_prevents_horizontal_clipping(self):
        css = (SITE / 'styles.css').read_text(encoding='utf-8')
        self.assertRegex(css, r'dialog\.app-dialog\[open\][^{]*\{[^}]*minmax\(0,\s*1fr\)')
        self.assertRegex(css, r'\.dialog-body[^{]*\{[^}]*minmax\(0,\s*1fr\)')

    def test_no_em_dashes_in_site_or_readme(self):
        hits = []
        for path in [ROOT / 'README.md', *SITE.rglob('*')]:
            if path.is_file() and '\u2014' in path.read_text(encoding='utf-8'):
                hits.append(str(path.relative_to(ROOT)))
        self.assertEqual(hits, [], 'Found em dashes in: ' + ', '.join(hits))

    def test_smp_featured_on_site(self):
        js = (SITE / 'app.js').read_text(encoding='utf-8')
        llms = (SITE / 'llms.txt').read_text(encoding='utf-8')
        self.assertIn('slime-mold-protocol', js)
        self.assertIn('Slime Mold', js)
        self.assertIn('slime-mold-protocol', llms)
        self.assertIn('Slime Mold', llms)


if __name__ == '__main__':
    unittest.main()
