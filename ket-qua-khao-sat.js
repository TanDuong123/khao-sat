import { clearDemoVotes, demo, issues, readDemoVotes } from './poll-data.js';

const accessForm = document.querySelector('#admin-access');
const codeInput = document.querySelector('#admin-code');
const unlock = accessForm.querySelector('button');
const refresh = document.querySelector('#refresh');
const clear = document.querySelector('#clear-results');
const status = document.querySelector('#status');
const total = document.querySelector('#total');
const results = document.querySelector('#results');
const chart = document.querySelector('#chart');
let adminCode = '';
let pending = false;

function requireAdminCode() {
  adminCode = '';
  results.hidden = true;
  refresh.hidden = true;
  clear.hidden = true;
  accessForm.hidden = false;
  status.textContent = 'Mã quản trị không đúng. Vui lòng nhập lại.';
  codeInput.focus();
}

function showResults({ voters, counts }) {
  total.textContent = voters ? `${voters.toLocaleString('vi-VN')} người đã bình chọn` : 'Chưa có lượt bình chọn.';
  chart.replaceChildren();
  for (const { id, letter, text } of issues) {
    const count = counts[id - 1];
    const countLabel = count.toLocaleString('vi-VN');
    const column = document.createElement('div');
    const value = document.createElement('strong');
    const plot = document.createElement('div');
    const bar = document.createElement('div');
    value.textContent = countLabel;
    plot.className = 'plot';
    bar.className = 'bar';
    bar.style.height = `${voters ? count / voters * 100 : 0}%`;
    plot.append(bar);
    column.setAttribute('role', 'img');
    column.setAttribute('aria-label', `${letter}. ${text} ${countLabel} người chọn.`);
    column.title = text;
    column.append(value, plot, letter);
    chart.append(column);
  }
  results.hidden = false;
}

async function loadResults() {
  if (pending || (!demo && !adminCode)) return;
  pending = true;
  unlock.disabled = true;
  refresh.disabled = true;
  clear.disabled = true;
  status.textContent = 'Đang tải kết quả…';
  try {
    if (demo) {
      const votes = readDemoVotes();
      showResults({
        voters: votes.length,
        counts: issues.map(({ id }) => votes.filter(vote => vote.choices.includes(id)).length)
      });
    } else {
      const response = await fetch('/api/poll', {
        cache: 'no-store',
        headers: { Authorization: `Bearer ${adminCode}` }
      });
      if (response.status === 401) {
        requireAdminCode();
        return;
      }
      if (!response.ok) throw new Error('Poll request failed');
      showResults(await response.json());
    }
    accessForm.hidden = true;
    const firstLoad = refresh.hidden;
    refresh.hidden = false;
    clear.hidden = false;
    if (firstLoad && !demo) {
      refresh.disabled = false;
      refresh.focus();
    }
    status.textContent = 'Đã cập nhật kết quả.';
  } catch {
    status.textContent = 'Không tải được kết quả. Vui lòng thử lại.';
  } finally {
    pending = false;
    unlock.disabled = false;
    refresh.disabled = false;
    clear.disabled = false;
  }
}

accessForm.addEventListener('submit', event => {
  event.preventDefault();
  adminCode = codeInput.value.trim();
  codeInput.value = '';
  if (!adminCode) {
    status.textContent = 'Vui lòng nhập mã quản trị.';
    codeInput.focus();
    return;
  }
  loadResults();
});
refresh.addEventListener('click', loadResults);
clear.addEventListener('click', async () => {
  if (pending || (!demo && !adminCode)) return;
  const message = demo
    ? 'Xóa toàn bộ phiếu dùng thử trên trình duyệt này?'
    : 'Xóa vĩnh viễn toàn bộ phiếu bình chọn đã lưu?';
  if (!window.confirm(message)) return;

  pending = true;
  refresh.disabled = true;
  clear.disabled = true;
  status.textContent = 'Đang xóa dữ liệu…';
  try {
    if (demo) {
      clearDemoVotes();
    } else {
      const response = await fetch('/api/poll', {
        method: 'DELETE',
        headers: { Authorization: `Bearer ${adminCode}` }
      });
      if (response.status === 401) {
        requireAdminCode();
        return;
      }
      if (!response.ok) throw new Error('Poll deletion failed');
    }
    showResults({ voters: 0, counts: issues.map(() => 0) });
    status.textContent = 'Đã xóa dữ liệu bình chọn.';
  } catch {
    status.textContent = 'Chưa xác nhận được việc xóa. Vui lòng bấm Làm mới để kiểm tra.';
  } finally {
    pending = false;
    refresh.disabled = false;
    clear.disabled = false;
  }
});

if (demo) {
  accessForm.hidden = true;
  refresh.hidden = false;
  document.querySelector('#demo').hidden = false;
  document.querySelector('#survey-link').href = 'khao-sat.html?demo=1';
  loadResults();
}
