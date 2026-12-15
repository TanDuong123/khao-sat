export const issues = [
  { id: 1, letter: 'a', text: 'Công ty bận rộn nhưng kết quả kinh doanh vẫn dậm chân tại chỗ.' },
  { id: 2, letter: 'b', text: 'Sếp vẫn phải tự tay làm hoặc tự xử lý phần lớn việc khó.' },
  { id: 3, letter: 'c', text: 'Nhân viên làm xong việc nhưng kết quả vẫn không như sếp mong đợi.' },
  { id: 4, letter: 'd', text: 'Giao việc nhưng không có thước đo chung nên sếp và nhân sự đánh giá lệch nhau.' },
  { id: 5, letter: 'e', text: 'Không rõ KPI nào đang ảnh hưởng đến kết quả của công ty.' },
  { id: 6, letter: 'f', text: 'Càng đông người, vận hành càng rối, sếp càng mất kiểm soát.' }
];

export const demo = new URLSearchParams(location.search).get('demo') === '1';
const demoVotesKey = 'anpha-poll-demo-votes';

export function readDemoVotes() {
  return JSON.parse(localStorage.getItem(demoVotesKey) || '[]');
}

export function clearDemoVotes() {
  localStorage.removeItem(demoVotesKey);
  localStorage.removeItem('anpha-poll-demo');
}

export function saveDemoVote(vote) {
  const votes = readDemoVotes();
  if (votes.some(item => item.id === vote.id)) return;
  votes.push(vote);
  localStorage.setItem(demoVotesKey, JSON.stringify(votes));
}
