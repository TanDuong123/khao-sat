import { demo, issues, saveDemoVote } from './poll-data.js';

const poll = document.querySelector('#poll');
const fieldset = document.querySelector('#options');
const submit = document.querySelector('#submit');
const status = document.querySelector('#status');
const key = demo ? 'anpha-poll-demo' : 'anpha-poll';
let pending = false;
let ballot;

document.querySelector('#demo').hidden = !demo;

const options = issues.map(issue => {
  const label = document.createElement('label');
  const input = document.createElement('input');
  input.type = 'checkbox';
  input.name = 'issue';
  input.value = issue.id;
  const letter = document.createElement('b');
  letter.textContent = `${issue.letter}.`;
  const text = document.createElement('span');
  text.textContent = issue.text;
  label.append(input, letter, text);
  fieldset.append(label);
  return input;
});

function updateOptions() {
  const count = options.filter(option => option.checked).length;
  document.querySelector('#selection').textContent = `Đã chọn ${count}/2`;
  for (const option of options) {
    option.disabled = pending || Boolean(ballot) || (count >= 2 && !option.checked);
  }
  submit.disabled = pending || Boolean(ballot?.saved) || count === 0 || count > 2;
  submit.textContent = ballot?.saved ? 'Đã bình chọn' : 'Gửi bình chọn';
}

async function saveVote(vote) {
  if (demo) {
    saveDemoVote(vote);
    return;
  }
  const response = await fetch('/api/poll', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(vote)
  });
  if (!response.ok) throw new Error('Poll request failed');
}

poll.addEventListener('change', updateOptions);
poll.addEventListener('submit', async event => {
  event.preventDefault();
  const choices = options.filter(option => option.checked).map(option => Number(option.value));
  if (pending || ballot?.saved || choices.length < 1 || choices.length > 2) return;
  pending = true;
  updateOptions();
  status.textContent = 'Đang gửi bình chọn…';
  try {
    ballot ||= { id: crypto.randomUUID(), choices };
    localStorage.setItem(key, JSON.stringify(ballot));
    await saveVote({ id: ballot.id, choices: ballot.choices });
    ballot.saved = true;
    localStorage.setItem(key, JSON.stringify(ballot));
    status.textContent = 'Đã ghi nhận bình chọn của anh/chị.';
  } catch {
    status.textContent = 'Chưa xác nhận được bình chọn. Vui lòng thử lại.';
  } finally {
    pending = false;
    updateOptions();
  }
});

try {
  ballot = JSON.parse(localStorage.getItem(key) || 'null');
  if (ballot) {
    for (const option of options) option.checked = ballot.choices.includes(Number(option.value));
    status.textContent = ballot.saved ? 'Đã ghi nhận bình chọn của anh/chị.' : 'Phiếu đang chờ xác nhận. Anh/chị có thể gửi lại.';
  }
} catch {
  ballot = null;
}
updateOptions();
