const poll = document.querySelector('#poll');
const options = [...poll.elements.issue];
const submit = document.querySelector('#submit');
const refresh = document.querySelector('#refresh');
const status = document.querySelector('#status');
const total = document.querySelector('#total');
const demo = new URLSearchParams(location.search).get('demo') === '1';
const key = demo ? 'anpha-poll-demo' : 'anpha-poll';
const percentFormat = new Intl.NumberFormat('vi-VN', {
  style: 'percent', maximumFractionDigits: 1
});
let pending = false;
let ballot;

document.querySelector('#demo').hidden = !demo;

function updateOptions() {
  const count = options.filter(option => option.checked).length;
  document.querySelector('#selection').textContent = `Đã chọn ${count}/2`;
  for (const option of options) {
    option.disabled = pending || Boolean(ballot) || (count >= 2 && !option.checked);
  }
  submit.disabled = pending || Boolean(ballot?.saved) || count === 0 || count > 2;
  submit.textContent = ballot?.saved ? 'Đã bình chọn' : 'Gửi bình chọn';
  refresh.disabled = pending;
}

async function requestResults(vote) {
  if (demo) {
    const votes = JSON.parse(localStorage.getItem('anpha-poll-demo-votes') || '[]');
    if (vote && !votes.some(item => item.id === vote.id)) {
      votes.push(vote);
      localStorage.setItem('anpha-poll-demo-votes', JSON.stringify(votes));
    }
    return {
      voters: votes.length,
      counts: options.map(option => votes.filter(item => item.choices.includes(Number(option.value))).length)
    };
  }
  const response = await fetch('/api/poll', vote && {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(vote)
  });
  if (!response.ok) throw new Error('Poll request failed');
  return response.json();
}

function showResults({ voters, counts }) {
  total.textContent = voters ? `${voters.toLocaleString('vi-VN')} người đã bình chọn` : 'Chưa có lượt bình chọn.';
  const chart = document.querySelector('#chart');
  const legend = document.querySelector('#legend');
  chart.replaceChildren();
  legend.replaceChildren();
  options.forEach((option, index) => {
    const ratio = voters ? counts[index] / voters : 0;
    const percent = percentFormat.format(ratio);
    const column = document.createElement('div');
    const value = document.createElement('strong');
    const plot = document.createElement('div');
    const bar = document.createElement('div');
    value.textContent = percent;
    plot.className = 'plot';
    bar.className = 'bar';
    bar.style.height = `${ratio * 100}%`;
    plot.append(bar);
    column.append(value, plot, String(index + 1));
    chart.append(column);

    const item = document.createElement('li');
    const detail = document.createElement('strong');
    detail.textContent = `${counts[index].toLocaleString('vi-VN')} lượt chọn · ${percent}`;
    item.append(option.nextElementSibling.textContent, detail);
    legend.append(item);
  });
  document.querySelector('#results').hidden = false;
}

async function loadResults() {
  if (pending) return;
  pending = true;
  updateOptions();
  total.textContent = 'Đang tải kết quả…';
  try {
    showResults(await requestResults());
  } catch {
    total.textContent = 'Không tải được kết quả. Vui lòng bấm Làm mới để thử lại.';
  } finally {
    pending = false;
    updateOptions();
  }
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
    const results = await requestResults({ id: ballot.id, choices: ballot.choices });
    ballot.saved = true;
    localStorage.setItem(key, JSON.stringify(ballot));
    showResults(results);
    status.textContent = 'Đã ghi nhận bình chọn của anh/chị.';
  } catch {
    status.textContent = 'Chưa xác nhận được bình chọn. Vui lòng thử lại.';
  } finally {
    pending = false;
    updateOptions();
  }
});

refresh.addEventListener('click', loadResults);
try {
  ballot = JSON.parse(localStorage.getItem(key) || 'null');
  if (ballot) {
    for (const option of options) option.checked = ballot.choices.includes(Number(option.value));
    status.textContent = ballot.saved ? 'Đã ghi nhận bình chọn của anh/chị.' : 'Phiếu đang chờ xác nhận. Anh/chị có thể gửi lại.';
  }
} catch {
  ballot = null;
}
loadResults();
