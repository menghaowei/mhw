export type CvItem = { when: string; what: string; where?: string; note?: string };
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
      { when: "2021.07 — 至今", what: "博士后", where: "北京大学 · 导师：伊成器 教授" },
      { when: "2015.09 — 2021.06", what: "生物化学与分子生物学 博士", where: "北京大学 · 导师：伊成器 教授" },
      { when: "2011.09 — 2015.06", what: "生物技术 学士", where: "西北农林科技大学" },
    ],
  },
  {
    id: "honors",
    zh: "荣誉与奖励",
    en: "Honors & awards",
    items: [
      { when: "2022", what: "拜耳博士后奖", where: "Bayer Postdoc Award" },
      { when: "2021", what: "北京大学博雅博士后", where: "Peking University Boya Postdoctoral Fellowship" },
      { when: "2021", what: "北京大学优秀毕业生" },
      { when: "2021", what: "张景钺奖", where: "北京大学生命科学学院" },
      { when: "2020", what: "庭芳奖", where: "北京大学生命科学学院" },
      { when: "2015", what: "Sheng Gong Scholarship", where: "北京大学生命科学学院" },
      { when: "2012", what: "国家奖学金", where: "西北农林科技大学" },
    ],
  },
  {
    id: "grants",
    zh: "科研项目",
    en: "Grants",
    items: [
      { when: "2025", what: "国家自然科学基金 青年科学基金项目（C 类）", where: "主持 · 32501329" },
      { when: "2025", what: "国家重点研发计划", where: "参与 · 2025YFA1309503" },
      { when: "2022", what: "国家重点研发计划", where: "参与 · 2022YFC3400203" },
      { when: "2021", what: "中国博士后科学基金", where: "主持 · 2021M700238" },
    ],
  },
  {
    id: "service",
    zh: "学术团体",
    en: "Society affiliations",
    items: [
      { when: "2021 — 至今", what: "中国化学会", where: "会员" },
      { when: "2017 — 至今", what: "中国生物化学与分子生物学会", where: "会员" },
    ],
  },
];
