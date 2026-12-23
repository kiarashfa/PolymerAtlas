// Checks src/lib/formula.ts. Run with: npm test
import { formulaHtml, atomCounts, sameAtoms } from '../../src/lib/formula.ts';

let pass = 0;
const fails = [];
const eq = (name, got, want) => {
  const g = JSON.stringify(got);
  const w = JSON.stringify(want);
  if (g === w) pass++;
  else fails.push(`${name}\n     got  ${g}\n     want ${w}`);
};

// ---- typesetting -----------------------------------------------------------
eq('homopolymer', formulaHtml('(C3H6)n'), '(C<sub>3</sub>H<sub>6</sub>)<sub>n</sub>');
eq(
  'copolymer',
  formulaHtml('(C8H8)x·(C4H6)y'),
  '(C<sub>8</sub>H<sub>8</sub>)<sub>x</sub>·(C<sub>4</sub>H<sub>6</sub>)<sub>y</sub>',
);
eq('structural', formulaHtml('[-CH2-CF2-]n'), '[-CH<sub>2</sub>-CF<sub>2</sub>-]<sub>n</sub>');
eq(
  'variable index',
  formulaHtml('[C6H7O2(OH)3-x(ONO2)x]n'),
  '[C<sub>6</sub>H<sub>7</sub>O<sub>2</sub>(OH)<sub>3-x</sub>(ONO<sub>2</sub>)<sub>x</sub>]<sub>n</sub>',
);
eq(
  'locant untouched',
  formulaHtml('cis-1,4-(C5H8)n'),
  'cis-1,4-(C<sub>5</sub>H<sub>8</sub>)<sub>n</sub>',
);
eq('escapes', formulaHtml('<b>&'), '&lt;b&gt;&amp;');

// ---- atom counting ---------------------------------------------------------
eq('count simple', atomCounts('(C3H6)n'), { C: 3, H: 6 });
eq('count structural', atomCounts('[-CH2-CF2-]n'), { C: 2, H: 2, F: 2 });
eq('count multiplier', atomCounts('[-NH-(CH2)6-NH-CO-(CH2)4-CO-]n'), { N: 2, H: 22, C: 12, O: 2 });
eq('count two-letter element', atomCounts('[-Si(CH3)2-O-]n'), { Si: 1, C: 2, H: 6, O: 1 });
eq('R group is uncountable', atomCounts('[R-CH-CH2-CO-O]n'), null);
eq('variable index uncountable', atomCounts('[C6H7O2(OH)3-x(ONO2)x]n'), null);

// ---- agreement -------------------------------------------------------------
eq('PVDF agrees', sameAtoms('(C2H2F2)n', '[-CH2-CF2-]n'), true);
eq('nylon 6,6 agrees', sameAtoms('(C12H22N2O2)n', '[-NH-(CH2)6-NH-CO-(CH2)4-CO-]n'), true);
eq('PDMS agrees', sameAtoms('(C2H6OSi)n', '[-Si(CH3)2-O-]n'), true);
eq('PET agrees', sameAtoms('(C10H8O4)n', '[-O-CH2-CH2-O-CO-C6H4-CO-]n'), true);
eq('a wrong hydrogen count is caught', sameAtoms('(C2H2F2)n', '[-CH2-CHF-]n'), false);
eq('uncountable yields null', sameAtoms('(C6H10O5)n', '[R-CH-CH2-CO-O]n'), null);

// Double bonds carry no atoms — polyaniline's emeraldine base has two quinoid
// rings written with =, and a diene rubber's repeat unit has a backbone double
// bond. Both must still count.
eq('emeraldine base agrees', sameAtoms('(C24H18N4)n', '[-NH-C6H4-NH-C6H4-N=C6H4=N-C6H4-]n'), true);
eq('polybutadiene agrees', sameAtoms('(C4H6)n', '[-CH2-CH=CH-CH2-]n'), true);
eq('polyisoprene agrees', sameAtoms('(C5H8)n', '[-CH2-C(CH3)=CH-CH2-]n'), true);

console.log(`${pass} passed, ${fails.length} failed`);
for (const f of fails) console.log('  FAIL ' + f);
process.exit(fails.length ? 1 : 0);
