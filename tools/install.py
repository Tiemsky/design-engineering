#!/usr/bin/env python3
"""Project-only, non-overwriting installer. No shell commands or global config edits."""
import argparse
import hashlib
import json
import os
from pathlib import Path
import sys
ROOT=Path(__file__).resolve().parents[1]
HOSTS=('codex','claude-code','cursor','opencode','antigravity')
def install(project,host,apply=False):
    project=Path(project).resolve()
    if any(c in str(project) for c in ('\n','\r')): raise ValueError('Project path cannot contain line breaks')
    if not project.is_dir(): raise ValueError('Project must be an existing directory')
    bundle=project/'.design-engineering'
    if project==ROOT or ROOT in project.parents: raise ValueError('Install into a separate product, not the toolkit source')
    desired={}
    for folder in ('skills','agents','references','profiles','templates','rules','schemas','tools','adapters','examples','docs','tests'):
        for p in sorted((ROOT/folder).rglob('*')):
            if p.is_file() and '__pycache__' not in p.parts and not p.is_symlink():desired[Path('.design-engineering')/p.relative_to(ROOT)]=p.read_bytes()
    for f in ('README.md','CHANGELOG.md','package.json','package-lock.json','AGENTS.md'):
        desired[Path('.design-engineering')/f]=(ROOT/f).read_bytes()
    for p in (ROOT/f'adapters/{host}/native').rglob('*'):
        if p.is_file():
            replacement=json.dumps(str(bundle),ensure_ascii=False)[1:-1] if p.suffix=='.toml' else str(bundle)
            desired[p.relative_to(ROOT/f'adapters/{host}/native')]=p.read_text().replace('__TOOLKIT_ROOT__',replacement).encode()
    for target,source in [('DESIGN.md','templates/DESIGN.md'),('design-quality.json','rules/quality.yaml')]:
        if not (project/target).exists():desired[Path(target)]=(ROOT/source).read_bytes()
    conflicts=[];writes=[]
    for rel,content in desired.items():
        dest=project/rel
        for parent in [dest,*dest.parents]:
            if parent==project:break
            if parent.is_symlink():raise ValueError(f'Symlink destination refused: {parent}')
            if parent!=dest and parent.exists() and not parent.is_dir():raise ValueError(f'Non-directory ancestor: {parent}')
        if dest.exists():
            if not dest.is_file() or dest.read_bytes()!=content:conflicts.append(str(rel))
        else:writes.append(rel)
    if conflicts:return {'status':'conflict','conflicts':conflicts,'writes':[]}
    if apply:
        created=[]
        try:
            for rel in writes:
                dest=project/rel;dest.parent.mkdir(parents=True,exist_ok=True)
                with dest.open('xb') as f:
                    created.append(rel)
                    f.write(desired[rel])
        except OSError:
            for rel in reversed(created):
                dest=project/rel
                if dest.is_file() and dest.read_bytes()==desired[rel]: dest.unlink()
            raise
    return {'status':'installed' if apply else 'dry_run','host':host,'project':str(project),'writes':[str(p) for p in writes],'preserved':['Existing DESIGN.md and design-quality.json are never overwritten'],'sha256':{str(p):hashlib.sha256(v).hexdigest() for p,v in desired.items() if not str(p).startswith('.design-engineering/')}}
if __name__=='__main__':
    parser=argparse.ArgumentParser(description=__doc__);parser.add_argument('project');parser.add_argument('--host',required=True,choices=HOSTS);parser.add_argument('--apply',action='store_true');args=parser.parse_args()
    try:
        result=install(args.project,args.host,args.apply);print(json.dumps(result,indent=2));sys.exit(3 if result['status']=='conflict' else 0)
    except (ValueError,OSError) as e:
        print(json.dumps({'status':'error','message':str(e)}),file=sys.stderr);sys.exit(2)
