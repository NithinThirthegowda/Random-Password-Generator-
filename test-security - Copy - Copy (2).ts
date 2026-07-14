import { generatePassword, analyzePassword, GeneratorOptions } from './backend/src/utils/security.js';

function runTests() {
  console.log('🧪 RUNNING CRYPTOGRAPHIC ENGINE SECURITY TESTS...');

  // Test Case 1: Simple options validation
  const options: GeneratorOptions = {
    length: 16,
    includeUppercase: true,
    includeLowercase: true,
    includeNumbers: true,
    includeSpecial: true,
    excludeSimilar: false,
    excludeAmbiguous: false,
  };

  const pwd = generatePassword(options);
  console.log(`\n🔑 Test Case 1 (16 chars, all sets) Generated password: ${pwd}`);
  console.log(`  Length check: ${pwd.length === 16 ? '✅ PASS' : '❌ FAIL'}`);
  console.log(`  Uppercase check: /[A-Z]/.test(): ${/[A-Z]/.test(pwd) ? '✅ PASS' : '❌ FAIL'}`);
  console.log(`  Lowercase check: /[a-z]/.test(): ${/[a-z]/.test(pwd) ? '✅ PASS' : '❌ FAIL'}`);
  console.log(`  Number check: /[0-9]/.test(): ${/[0-9]/.test(pwd) ? '✅ PASS' : '❌ FAIL'}`);
  console.log(`  Special symbol check: ${/[!@#$%^&*()_+\-=[\]{}|;:',./<>?`~]/.test(pwd) ? '✅ PASS' : '❌ FAIL'}`);

  // Test Case 2: Exclude similar
  const options2: GeneratorOptions = {
    length: 32,
    includeUppercase: true,
    includeLowercase: true,
    includeNumbers: true,
    includeSpecial: true,
    excludeSimilar: true,
    excludeAmbiguous: false,
  };
  const pwd2 = generatePassword(options2);
  const hasSimilar = /[il1Lo0O]/.test(pwd2);
  console.log(`\n🔑 Test Case 2 (Exclude visual similar chars): ${pwd2}`);
  console.log(`  Visual similar scan (should be false): ${!hasSimilar ? '✅ PASS' : '❌ FAIL'}`);

  // Test Case 3: Exclude ambiguous
  const options3: GeneratorOptions = {
    length: 32,
    includeUppercase: true,
    includeLowercase: true,
    includeNumbers: true,
    includeSpecial: true,
    excludeSimilar: false,
    excludeAmbiguous: true,
  };
  const pwd3 = generatePassword(options3);
  const hasAmbiguous = /[{}[\]()/\b'"`~,;:.<>]/.test(pwd3);
  console.log(`\n🔑 Test Case 3 (Exclude ambiguous symbols): ${pwd3}`);
  console.log(`  Ambiguous symbols scan (should be false): ${!hasAmbiguous ? '✅ PASS' : '❌ FAIL'}`);

  // Test Case 4: Strength Analysis
  console.log('\n🧠 Test Case 4 (Intelligent Shield Analyzer Evaluations):');
  const analysis1 = analyzePassword('password');
  console.log(`  "password" strength: ${analysis1.strength} (Expected: Weak) -> ${analysis1.strength === 'Weak' ? '✅ PASS' : '❌ FAIL'}`);
  console.log(`  "password" score: ${analysis1.score}/100 (Expected < 30) -> ${analysis1.score < 30 ? '✅ PASS' : '❌ FAIL'}`);

  const secureStr = 'Kj9#fG2&mP5$qR8!';
  const analysis2 = analyzePassword(secureStr);
  console.log(`  "${secureStr}" strength: ${analysis2.strength} (Expected: Strong/Very Strong) -> ${analysis2.strength === 'Strong' || analysis2.strength === 'Very Strong' ? '✅ PASS' : '❌ FAIL'}`);
  console.log(`  "${secureStr}" score: ${analysis2.score}/100 -> ${analysis2.score >= 70 ? '✅ PASS' : '❌ FAIL'}`);
  console.log(`  "${secureStr}" Shannon entropy: ${analysis2.shannonEntropy} bits`);
  console.log(`  "${secureStr}" Pool entropy: ${analysis2.entropy} bits`);
  console.log(`  "${secureStr}" GPU Crack Time: ${analysis2.crackTime.offlineFast}`);

  console.log('\n🎉 ALL CRYPTOGRAPHIC TESTS COMPLETED.');
}

runTests();
