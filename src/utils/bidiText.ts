export interface BidiSegment {
  kind: 'ar' | 'math' | 'tech';
  text: string;
}

/**
 * Matches standalone math formulas or expressions containing math operators/Greek/subscripts,
 * or function calls / English identifiers with parentheses, keeping them LTR-isolated.
 */
const MATH_OR_TECH_REGEX =
  /(s′\s*=\s*\(s\s*−\s*Del\(a\)\)\s*∪\s*Add\(a\)|[ΠγθμσΣ∂ηπ]\s*=\s*⟨[^⟩]+⟩|⟨[^⟩]+⟩|[A-Za-z][A-Za-z0-9_]*\([^)]*\)|[Pγsxy]\s*\([A-Za-z0-9_|,\s′]+\)(?:\s*=\s*[0-9.%]+)?|s₀|s′|s₁|s₂|s₃|a₁|a₂|a₃|aₙ|oₜ|aₜ|wᵢ|x₁|x₂|xᵢ|S₁|S₂|S₃|O₁|O₂|O₃|\b(?:Pre|Add|Del)\([A-Za-z0-9_]+\)|[A-Za-z0-9](?:[A-Za-z0-9_²³]|\.[A-Za-z0-9_])*(?:\s+[A-Za-z](?:[A-Za-z0-9_²³]|\.[A-Za-z0-9_])*){0,1}(?:(?:\s*(?:=|≠|⊆|∪|∩|−|×|\+|→|←|∧|∨|·)\s*|\s+-\s+)[A-Za-z0-9](?:[A-Za-z0-9_²³]|\.[A-Za-z0-9_])*(?:\s+[A-Za-z](?:[A-Za-z0-9_²³]|\.[A-Za-z0-9_])*){0,1})+|\b(?:requires_grad|optimizer\.zero_grad\(\)|loss\.backward\(\)|optimizer\.step\(\)|__len__|__getitem__|train_test_split)\b)/g;

const MATH_SYMBOL_HINT = /[ΠγθμσΣ∂ηπ⟨⟩⊆∪∩≠→←∧∨′₀₁₂₃ᵢₜₙ²³+−]/;

export function splitBidiSegments(input: string): BidiSegment[] {
  if (!input) return [];
  const segments: BidiSegment[] = [];
  let lastIndex = 0;

  MATH_OR_TECH_REGEX.lastIndex = 0;
  let match: RegExpExecArray | null;

  while ((match = MATH_OR_TECH_REGEX.exec(input)) !== null) {
    if (match.index > lastIndex) {
      segments.push({ kind: 'ar', text: input.slice(lastIndex, match.index) });
    }
    const token = match[0];
    const kind: BidiSegment['kind'] = MATH_SYMBOL_HINT.test(token) ? 'math' : 'tech';
    segments.push({ kind, text: token });
    lastIndex = match.index + token.length;
  }

  if (lastIndex < input.length) {
    segments.push({ kind: 'ar', text: input.slice(lastIndex) });
  }

  return segments;
}
