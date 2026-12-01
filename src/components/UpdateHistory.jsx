const updates = [
  {
    date: '2026-12-02',
    changes: [
      '첫 화면과 홈에서 최근 업데이트 날짜와 변경 내역을 볼 수 있어요.',
      '반과 학생을 열거나 삭제하는 버튼을 누르기 쉽게 고쳤어요.',
      '엑셀 파일을 여는 도구의 보안 업데이트를 적용했어요.',
    ],
  },
  { date: '2026-04-10', changes: ['학생 추가 버튼을 학생 목록 위로 옮겼어요.'] },
];

export default function UpdateHistory() {
  return (
    <details className="rounded-[16px] bg-bg/80 border border-tag-noise/50 px-3 text-left text-xs text-text">
      <summary className="cursor-pointer py-2.5 font-bold">
        최근 업데이트: <time dateTime={updates[0].date}>{updates[0].date}</time>
      </summary>
      <ol className="space-y-2 pb-3">
        {updates.map(({ date, changes }) => (
          <li key={date}>
            <time dateTime={date} className="font-bold">{date}</time>
            <ul className="ml-4 list-disc space-y-1 pt-1">
              {changes.map(change => <li key={change}>{change}</li>)}
            </ul>
          </li>
        ))}
      </ol>
    </details>
  );
}
