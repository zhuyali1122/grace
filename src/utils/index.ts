export interface ProjectTab {
  id: 'credit_situation' | 'daily_repayment' | 'overall_performance';
  name: string;
}

export interface Project {
  id: string;
  name: string;
  tabs: ProjectTab[];
}

export interface Industry {
  id: 'consumption_credit' | 'e_commerce';
  name: string;
  projects: Project[];
}

export const mockProjects: Project[] = [
  {
    id: "project_cc_1",
    name: "快牛（KN）",
    tabs: [
      { id: "credit_situation", name: "信用情况" },
      { id: "daily_repayment", name: "每日回款" },
      { id: "overall_performance", name: "项目整体表现" },
    ],
  },
  {
    id: "project_cc_2",
    name: "Docking",
    tabs: [
      { id: "credit_situation", name: "信用情况" },
      { id: "daily_repayment", name: "每日回款" },
      { id: "overall_performance", name: "项目整体表现" },
    ],
  },
  {
    id: "project_ec_1",
    name: "电商项目 X",
    tabs: [
      { id: "credit_situation", name: "信用情况" },
      { id: "daily_repayment", name: "每日回款" },
      { id: "overall_performance", name: "项目整体表现" },
    ],
  },
];

export const mockIndustries: Industry[] = [
  {
    id: "consumption_credit",
    name: "消费信贷",
    projects: mockProjects.filter((p) => p.id.startsWith("project_cc")),
  },
  {
    id: "e_commerce",
    name: "电商",
    projects: mockProjects.filter((p) => p.id.startsWith("project_ec")),
  },
];

export function getTabName(tabId: string): string {
  switch (tabId) {
    case "credit_situation":
      return "信用情况";
    case "daily_repayment":
      return "每日回款";
    case "overall_performance":
      return "项目整体表现";
    default:
      return "未知 Tab";
  }
}

export function getProjectName(projectId: string): string {
  for (const industry of mockIndustries) {
    const project = industry.projects.find((p) => p.id === projectId);
    if (project) {
      return project.name;
    }
  }
  return "未知项目";
}

export function getIndustryName(industryId: string): string {
  const industry = mockIndustries.find((i) => i.id === industryId);
  return industry ? industry.name : "未知行业";
}

