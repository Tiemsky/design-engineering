import importlib.util
import tempfile
import unittest
from pathlib import Path
spec=importlib.util.spec_from_file_location('installer',Path(__file__).resolve().parents[1]/'tools/install.py')
i=importlib.util.module_from_spec(spec);spec.loader.exec_module(i)
class InstallerTest(unittest.TestCase):
 def test_each_host_dry_run_idempotence_and_contract_preservation(self):
  for host in i.HOSTS:
   with self.subTest(host=host),tempfile.TemporaryDirectory() as d:
    p=Path(d);(p/'DESIGN.md').write_text('Existing product identity')
    r=i.install(p,host);self.assertEqual(r['status'],'dry_run');self.assertFalse((p/'.design-engineering').exists())
    r=i.install(p,host,True);self.assertEqual(r['status'],'installed');self.assertTrue((p/'.design-engineering/skills/design-engineering/SKILL.md').exists())
    self.assertEqual((p/'DESIGN.md').read_text(),'Existing product identity')
    self.assertEqual(i.install(p,host,True)['writes'],[])
    if host=='codex':
     import subprocess,sys
     check=subprocess.run([sys.executable,str(p/'.design-engineering/tools/validate-toolkit.py')],capture_output=True,text=True)
     self.assertEqual(check.returncode,0,check.stdout+check.stderr)
 def test_conflict_preflight_leaves_product_unchanged(self):
  with tempfile.TemporaryDirectory() as d:
   p=Path(d);conf=p/'.codex/agents/design-reviewer.toml';conf.parent.mkdir(parents=True);conf.write_text('user content')
   self.assertEqual(i.install(p,'codex',True)['status'],'conflict');self.assertFalse((p/'.design-engineering').exists());self.assertEqual(conf.read_text(),'user content')
 def test_symlink_destination_rejected(self):
  with tempfile.TemporaryDirectory() as d,tempfile.TemporaryDirectory() as outside:
   p=Path(d);(p/'.codex').symlink_to(outside,target_is_directory=True)
   with self.assertRaisesRegex(ValueError,'Symlink'):i.install(p,'codex',True)
   self.assertEqual(list(Path(outside).iterdir()),[])
 def test_quoted_path_and_ancestor_conflict(self):
  import tomllib
  with tempfile.TemporaryDirectory() as d:
   p=Path(d)/'product-😀-"quoted';p.mkdir();i.install(p,'codex',True)
   for f in (p/'.codex/agents').glob('*.toml'):self.assertIn(str(p),tomllib.loads(f.read_text())['developer_instructions'])
   self.assertTrue((p/'.design-engineering/tests/unit.test.mjs').exists())
   self.assertTrue((p/'.design-engineering/AGENTS.md').exists())
  with tempfile.TemporaryDirectory() as d:
   p=Path(d);(p/'.codex').write_text('existing')
   with self.assertRaisesRegex(ValueError,'Non-directory'):i.install(p,'codex',True)
   self.assertFalse((p/'.design-engineering').exists())
if __name__=='__main__':unittest.main()
