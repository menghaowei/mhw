export const BASE = import.meta.env.BASE_URL.replace(/\/$/, "");
export const href = (p: string) => `${BASE}${p}`;

export type Lang = "zh" | "en";

export const profile = {
  nameZh: "孟浩巍",
  nameEn: "Haowei Meng",
  roleZh: "上海交通大学 药学院 · 长聘教轨副教授",
  roleEn: "Tenure-Track Associate Professor, School of Pharmacy, Shanghai Jiao Tong University",
  email: "meng_howard@126.com",
  github: "https://github.com/menghaowei",
  zhihu: "https://www.zhihu.com/people/meng_howard",
  scholar: "https://scholar.google.com/citations?user=cp01uzkAAAAJ",
  orcid: "",
};

export const nav = {
  zh: { about: "关于", cv: "简历", publications: "论文", blog: "博客", contact: "联系" },
  en: { about: "About", cv: "CV", publications: "Publications", blog: "Blog", contact: "Contact" },
};

export const routes = (lang: Lang) => {
  const p = lang === "zh" ? "" : "/en";
  return {
    about: `${p}/`,
    cv: `${p}/cv/`,
    publications: `${p}/publications/`,
    blog: `${p}/blog/`,
    contact: `${p}/contact/`,
    other: lang === "zh" ? "/en/" : "/",
  };
};

export const pubLabel = {
  zh: { selected: "代表性论文", all: "全部论文", doi: "DOI" },
  en: { selected: "Selected publications", all: "All publications", doi: "DOI" },
};
