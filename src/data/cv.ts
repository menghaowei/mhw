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
      { when: "2021.07 — 至今", whenEn: "2021.07 — present", what: "博士后", whatEn: "Postdoctoral Researcher", where: "北京大学 · 导师：伊成器 教授", whereEn: "Peking University · Advisor: Prof. Chengqi Yi" },
      { when: "2015.09 — 2021.06", whenEn: "2015.09 — 2021.06", what: "生物化学与分子生物学 博士", whatEn: "Ph.D., Biochemistry & Molecular Biology", where: "北京大学 · 导师：伊成器 教授", whereEn: "Peking University · Advisor: Prof. Chengqi Yi" },
      { when: "2011.09 — 2015.06", whenEn: "2011.09 — 2015.06", what: "生物技术 学士", whatEn: "B.S., Biotechnology", where: "西北农林科技大学", whereEn: "Northwest A&F University" },
    ],
  },
  {
    id: "honors",
    zh: "荣誉与奖励",
    en: "Honors & awards",
    items: [
      { when: "2022", whenEn: "2022", what: "拜耳博士后奖", whatEn: "Bayer Postdoc Award" },
      { when: "2021", whenEn: "2021", what: "北京大学博雅博士后", whatEn: "Peking University Boya Postdoctoral Fellowship" },
      { when: "2021", whenEn: "2021", what: "北京大学优秀毕业生", whatEn: "Outstanding Graduate, Peking University" },
      { when: "2021", whenEn: "2021", what: "张景钺奖", whatEn: "Zhang Jingyue Award", where: "北京大学生命科学学院", whereEn: "School of Life Sciences, PKU" },
      { when: "2020", whenEn: "2020", what: "庭芳奖", whatEn: "Ting Fang Award", where: "北京大学生命科学学院", whereEn: "School of Life Sciences, PKU" },
      { when: "2015", whenEn: "2015", what: "Sheng Gong Scholarship", whatEn: "Sheng Gong Scholarship", where: "北京大学生命科学学院", whereEn: "School of Life Sciences, PKU" },
      { when: "2012", whenEn: "2012", what: "国家奖学金", whatEn: "National Scholarship", where: "西北农林科技大学", whereEn: "Northwest A&F University" },
    ],
  },
  {
    id: "grants",
    zh: "科研项目",
    en: "Grants",
    items: [
      { when: "2025", whenEn: "2025", what: "国家自然科学基金 青年科学基金（C 类）", whatEn: "NSFC Young Scientists Fund (Class C)", where: "主持 · 32501329", whereEn: "Host · 32501329" },
      { when: "2025", whenEn: "2025", what: "国家重点研发计划", whatEn: "National Key R&D Program of China", where: "参与 · 2025YFA1309503", whereEn: "Participant · 2025YFA1309503" },
      { when: "2022", whenEn: "2022", what: "国家重点研发计划", whatEn: "National Key R&D Program of China", where: "参与 · 2022YFC3400203", whereEn: "Participant · 2022YFC3400203" },
      { when: "2021", whenEn: "2021", what: "中国博士后科学基金", whatEn: "China Postdoctoral Science Foundation", where: "主持 · 2021M700238", whereEn: "Host · 2021M700238" },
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
