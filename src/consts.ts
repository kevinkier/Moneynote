export const SITE = {
  name: '머니노트',
  nameEn: 'MoneyNote',
  tagline: '생활금융·경제·지원제도, 숫자로 정리합니다',
  description:
    '머니노트는 2027년 제도 변경, 세금, 지원금, 주거·대출, 보험, 자산관리를 공식 자료의 숫자로 정리하는 블로그입니다. 카드뉴스로 본 내용을 표와 계산으로 더 자세히 확인하세요.',
  author: '머니노트',
  email: 'kiermaier7@gmail.com',
  kakao: 'https://open.kakao.com/o/siZLKyqh',
  instagram: 'https://www.instagram.com/moneyshift.team',
  threads: 'https://www.threads.com/@moneyshift.team',
  navBlog: 'https://blog.naver.com/maier7',
};

export type CategoryKey =
  | 'policy'
  | 'tax'
  | 'salary'
  | 'support'
  | 'housing'
  | 'insurance'
  | 'transport'
  | 'saving'
  | 'business';

export const CATEGORIES: Record<CategoryKey, { label: string; description: string }> = {
  policy: {
    label: '제도변경',
    description: '2027년부터 달라지는 제도를 내 통장에 닿는 숫자만 골라 정리했습니다.',
  },
  tax: {
    label: '세금',
    description: '연말정산, 양도세·종부세, 자동차 세금까지 기한과 금액 중심으로 정리했습니다.',
  },
  salary: {
    label: '연봉·급여',
    description: '연봉별 실수령액과 4대보험료 변화를 표로 비교합니다.',
  },
  support: {
    label: '지원금·복지',
    description: '지원금, 수당, 연금, 급여 제도의 대상과 신청 시기를 정리했습니다.',
  },
  housing: {
    label: '주거·대출',
    description: '전세대출, 월세 지원, 주거급여 등 집에 드는 돈을 정리했습니다.',
  },
  insurance: {
    label: '보험',
    description: '건강보험, 실손보험, 장기요양보험의 보험료와 보장 변화를 다룹니다.',
  },
  transport: {
    label: '교통',
    description: '교통비 공제와 환급 카드, 이동비를 줄이는 방법을 정리했습니다.',
  },
  saving: {
    label: '자산·저축',
    description: 'ISA, 청년 적금, 연금저축 등 목돈 만드는 제도를 비교합니다.',
  },
  business: {
    label: '자영업·소상공인',
    description: '자영업자 세금과 소상공인 자금·대환 지원을 정리했습니다.',
  },
};

export function categoryLabel(key: string): string {
  return CATEGORIES[key as CategoryKey]?.label ?? key;
}
