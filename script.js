const passwordInput = document.getElementById('passwordInput');
const strengthBar = document.getElementById('strengthBar');
const strengthLabel = document.getElementById('strengthLabel');
const feedbackList = document.getElementById('feedbackList');

passwordInput.addEventListener('input', () => {
  const pw = passwordInput.value;
  if (pw.length === 0) {
    updateUI({ score: 0, label: 'Very Weak', feedback: [] });
    return;
  }

  fetch('/check-password', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ password: pw })
  })
    .then((res) => res.json())
    .then((data) => {
      updateUI(data);
    })
    .catch((err) => {
      console.error('Error evaluating password:', err);
    });
});

function updateUI({ score, label, feedback }) {
  // map score to width percentage (assuming max score 6)
  const pct = Math.min((score / 6) * 100, 100);
  strengthBar.style.width = pct + '%';

  // color by label
  let color = '#e74c3c'; // red default
  switch (label) {
    case 'Very Weak':
      color = '#e74c3c';
      break;
    case 'Weak':
      color = '#f39c12';
      break;
    case 'Moderate':
      color = '#f1c40f';
      break;
    case 'Strong':
      color = '#2ecc71';
      break;
    case 'Very Strong':
      color = '#27ae60';
      break;
  }
  strengthBar.style.background = color;

  strengthLabel.textContent = `Strength: ${label}`;
  feedbackList.innerHTML = '';
  if (feedback && feedback.length > 0) {
    feedback.forEach((msg) => {
      const li = document.createElement('li');
      li.textContent = msg;
      feedbackList.appendChild(li);
    });
  }
}
