export interface Partner {
  id: number;
  timestamp: string;
  distributionStatus: '済' | '未' | '保留';
  availability: '可' | '条件有' | '不可';
  type: '両方' | '案件保有' | '要員保有';
  email: string;
  companyName: string;
  flag?: number;
  personInCharge: string;
  exchangeDestination: string; // 交流先
  notes: string; // 備考
  meeting?: string; // 打合わせ
}

export const mockPartners: Partner[] = [];
