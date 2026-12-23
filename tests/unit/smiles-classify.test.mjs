// Which side of the name/SMILES line does a given string fall on? The tool
// pages accept both in one field, and a wrong guess is a wrong answer.
import { looksLikeSmiles } from '../../src/lib/chem-api.ts';

const names = [
  'styrene',
  'benzene',
  'methyl methacrylate',
  'vinyl chloride',
  'bisphenol A',
  'epsilon-caprolactone',
  '100-42-5',
  'PPBRXRYQALVLMV-UHFFFAOYSA-N',
  'polystyrene',
  'acrylonitrile',
  'ethylene glycol',
  'caprolactam',
];
const smiles = [
  'C=Cc1ccccc1',
  'c1ccccc1',
  'C=C',
  'C=CCl',
  'COC(=O)C(C)=C',
  'OC(=O)C=C',
  'CCO',
  '*CC(c1ccccc1)*',
  'ClC=C',
  'N',
  'O=C1CCCCCO1',
  'CC(=O)OC=C',
];

let bad = 0;
for (const n of names) if (looksLikeSmiles(n)) (console.log('NAME read as SMILES:', n), bad++);
for (const s of smiles) if (!looksLikeSmiles(s)) (console.log('SMILES read as name:', s), bad++);
console.log(
  bad === 0 ? `all ${names.length + smiles.length} classified correctly` : `${bad} misclassified`,
);
process.exit(bad === 0 ? 0 : 1);
