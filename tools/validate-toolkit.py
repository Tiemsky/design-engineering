#!/usr/bin/env python3
"""Validate the maintained toolkit's structure, local links and JSON/YAML subset."""
import json
import re
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
errors = []

def unique_pairs(pairs):
    result = {}
    for key, value in pairs:
        if key in result:
            raise ValueError(f'duplicate key: {key}')
        result[key] = value
    return result

files = [p for directory in ('skills', 'agents', 'references', 'templates', 'profiles', 'rules', 'adapters', 'tests', 'tools', 'schemas', 'docs', 'examples')
         for p in (ROOT / directory).rglob('*') if p.is_file() and '__pycache__' not in p.parts]
files += [ROOT / 'README.md', ROOT / 'AGENTS.md', ROOT / 'CHANGELOG.md']
for p in files:
    if not p.exists():
        errors.append(f'Missing {p.relative_to(ROOT)}')
        continue
    if p.suffix in ('.json', '.yaml'):
        try:
            doc = json.loads(p.read_text(), object_pairs_hook=unique_pairs)
            if p.parent.name == 'profiles' and not all(k in doc for k in ('domain', 'journeys', 'risks', 'suggested_checks', 'information_density', 'color_semantics', 'typography_considerations', 'component_conventions', 'trust_requirements')):
                raise ValueError('incomplete domain profile')
            if p.parent.name == 'rules' and doc.get('version') != 1:
                raise ValueError('unsupported rules version')
        except (ValueError, TypeError) as exc:
            errors.append(f'{p.relative_to(ROOT)}: {exc}')
    if p.suffix == '.toml':
        try:
            import tomllib
            agent = tomllib.loads(p.read_text())
            if not all(k in agent for k in ('name', 'description', 'developer_instructions')): raise ValueError('incomplete native agent')
        except (ValueError, ImportError) as exc:
            errors.append(f'{p.relative_to(ROOT)}: {exc}')
    if p.suffix == '.md':
        text = p.read_text()
        for link in re.findall(r'\[[^\]]*\]\(([^)]+)\)', text):
            if re.match(r'^[a-zA-Z][\w+.-]*:', link) or link.startswith('#'):
                continue
            target = link.split('#')[0]
            if target and not (p.parent / target).exists():
                errors.append(f'{p.relative_to(ROOT)}: missing link {target}')
        if p.name == 'SKILL.md':
            match = re.match(r'^---\n(.*?)\n---\n', text, re.S)
            if not match:
                errors.append(f'{p.relative_to(ROOT)}: missing frontmatter')
            else:
                fields = dict(re.findall(r'^(name|description): (.+)$', match.group(1), re.M))
                if fields.get('name') != p.parent.name or not fields.get('description'):
                    errors.append(f'{p.relative_to(ROOT)}: invalid name/description')
                if not re.fullmatch(r'[a-z0-9-]{1,64}', fields.get('name', '')):
                    errors.append(f'{p.relative_to(ROOT)}: invalid skill name')
skills = list((ROOT / 'skills').glob('*/SKILL.md'))
if len(skills) != 13:
    errors.append(f'Expected master + 12 specialists, found {len(skills)}')
roles = list((ROOT / 'agents').glob('design-*.md'))
if len(roles) != 5:
    errors.append(f'Expected 5 role contracts, found {len(roles)}')
print(json.dumps({'status': 'fail' if errors else 'pass', 'skills': len(skills), 'agents': len(roles), 'errors': errors}, indent=2))
sys.exit(bool(errors))
