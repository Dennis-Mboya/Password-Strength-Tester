// passwordEvaluator.js
// Contains the logic for scoring a password and providing feedback.

const commonPasswords = new Set([
  'password',
  '123456',
  '123456789',
  'qwerty',
  'abc123',
  'letmein',
  'welcome',
  'admin'
]);

function evaluatePassword(pw) {
  const feedback = [];
  let score = 0;

  const length = pw.length;

  // length requirements
  if (length === 0) {
    return { score: 0, label: 'Very Weak', feedback: ['Password is empty'] };
  }
  if (length < 8) {
    feedback.push('Password should be at least 8 characters long');
  } else {
    score += 1;
  }
  if (length > 12) {
    score += 1; // bonus for long password
  }

  // character types
  if (/[A-Z]/.test(pw)) {
    score += 1;
  } else {
    feedback.push('Add uppercase letters');
  }
  if (/[a-z]/.test(pw)) {
    score += 1;
  } else {
    feedback.push('Add lowercase letters');
  }
  if (/[0-9]/.test(pw)) {
    score += 1;
  } else {
    feedback.push('Add numbers');
  }
  if (/[^A-Za-z0-9]/.test(pw)) {
    score += 1;
  } else {
    feedback.push('Add special characters');
  }

  // common password check
  if (commonPasswords.has(pw.toLowerCase())) {
    score = Math.max(score - 3, 0);
    feedback.push('Avoid using common passwords');
  }

  // repeated characters penalty
  if (/([A-Za-z0-9])\1\1/.test(pw)) {
    score = Math.max(score - 1, 0);
    feedback.push('Avoid repeated characters');
  }

  // sequential characters penalty (3 or more)
  const seqPenalty = hasSequential(pw);
  if (seqPenalty) {
    score = Math.max(score - 1, 0);
    feedback.push('Avoid sequential characters');
  }

  // map score to label
  const label = getLabel(score);

  return { score, label, feedback };
}

function getLabel(score) {
  if (score <= 1) return 'Very Weak';
  if (score === 2) return 'Weak';
  if (score === 3) return 'Moderate';
  if (score === 4) return 'Strong';
  return 'Very Strong';
}

function hasSequential(str) {
  // check for numeric or alphabetic sequences of length >=3
  const s = str.toLowerCase();
  let seqCount = 1;
  for (let i = 1; i < s.length; i++) {
    const prev = s.charCodeAt(i - 1);
    const curr = s.charCodeAt(i);
    if (curr === prev + 1) {
      seqCount += 1;
      if (seqCount >= 3) {
        return true;
      }
    } else {
      seqCount = 1;
    }
  }
  return false;
}

module.exports = { evaluatePassword };
