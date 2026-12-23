import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { splitBidiSegments } from './bidiText.ts';

describe('splitBidiSegments', () => {
  it('isolates classical planning tuple as math segment without scrambling', () => {
    const segs = splitBidiSegments('عرّف كل مكون في Π = ⟨S, A, γ, s₀, G⟩.');
    const mathSeg = segs.find((s) => s.kind === 'math');
    assert.ok(mathSeg, 'expected a math segment');
    assert.equal(mathSeg.text, 'Π = ⟨S, A, γ, s₀, G⟩');
  });

  it('isolates function calls like Escalate(A103) as tech segments', () => {
    const segs = splitBidiSegments('ليه فعل Escalate(A103) غير قابل للتطبيق في بداية الحالة s₀؟');
    assert.ok(segs.some((s) => s.kind === 'tech' && s.text === 'Escalate(A103)'));
    assert.ok(segs.some((s) => s.kind === 'math' && s.text === 's₀'));
  });

  it('leaves plain Arabic strings untouched', () => {
    const segs = splitBidiSegments('ده شرح بسيط بالعربي.');
    assert.equal(segs.length, 1);
    assert.equal(segs[0].kind, 'ar');
  });

  it('keeps full linear equations and multi-word arrow chains intact', () => {
    const eqSegs = splitBidiSegments('تطبّق معادلة الأولوية P = 0.40S + 0.25E + 0.20C + 0.15T.');
    assert.ok(eqSegs.some((s) => s.kind === 'math' && s.text === 'P = 0.40S + 0.25E + 0.20C + 0.15T'));

    const chainSegs = splitBidiSegments('الترتيب: Knowledge Representation → Reasoning → Planning → Scheduling.');
    assert.ok(chainSegs.some((s) => s.kind === 'math' && s.text === 'Knowledge Representation → Reasoning → Planning → Scheduling'));
  });

  it('does not split ordinary hyphenated identifiers like A-103 or rule-based', () => {
    const segs = splitBidiSegments('تنبيه A-103 مع أنظمة rule-based.');
    assert.equal(segs.length, 1);
    assert.equal(segs[0].kind, 'ar');
  });
});
