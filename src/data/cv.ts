export type CvItem = {
  when: string;
  whenEn: string;
  what: string;
  whatEn: string;
  where?: string;
  whereEn?: string;
};
export type CvSection = { id: string; zh: string; en: string; items: CvItem[] };

export const interests = {
  zh: ["基因编辑", "生物分子工程 AI", "临床治疗"],
  en: ["Genome editing", "AI for biomolecular engineering", "Clinical therapy"],
};

export const cv: CvSection[] = [
  {
    id: "education",
    zh: "教育与工作经历",
    en: "Education & employment",
    items: [
      { when: "2026.11 — 至今", whenEn: "2026.11 — present", what: "长聘教轨副教授", whatEn: "Tenure-Track Associate Professor", where: "上海交通大学 药学院", whereEn: "School of Pharmacy, Shanghai Jiao Tong University" },
      { when: "2021.07 — 2026.10", whenEn: "2021.07 — 2026.10", what: "博士后", whatEn: "Postdoctoral Researcher", where: "北京大学 · 导师：伊成器 教授", whereEn: "Peking University · Advisor: Prof. Chengqi Yi" },
      { when: "2015.09 — 2021.06", whenEn: "2015.09 — 2021.06", what: "生物化学与分子生物学 博士", whatEn: "Ph.D., Biochemistry & Molecular Biology", where: "北京大学 · 导师：伊成器 教授", whereEn: "Peking University · Advisor: Prof. Chengqi Yi" },
      { when: "2011.09 — 2015.06", whenEn: "2011.09 — 2015.06", what: "生物技术 学士", whatEn: "B.S., Biotechnology", where: "西北农林科技大学", whereEn: "Northwest A&F University" },
    ],
  },
  {
    id: "service",
    zh: "学术团体",
    en: "Society affiliations",
    items: [
      { when: "2021 — 至今", whenEn: "2021 — present", what: "中国化学会", whatEn: "Chinese Chemical Society", where: "会员", whereEn: "Member" },
      { when: "2017 — 至今", whenEn: "2017 — present", what: "中国生物化学与分子生物学会", whatEn: "Chinese Society of Biochemistry and Molecular Biology", where: "会员", whereEn: "Member" },
    ],
  },
];
