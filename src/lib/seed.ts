import type { DemoState } from "./types";

export function fallbackState(): DemoState {
  return {
    users: [
      { id: "u-group", name: "集团业务人员", role: "group", org: "xxx集团" },
      { id: "u-holding", name: "金控业务人员", role: "holding", org: "金控公司" },
      { id: "u-inst", name: "机构填报人员", role: "institution", org: "xxx资管A" }
    ],
    orgs: [
      { id: "group", name: "xxx集团", scope: "group" },
      { id: "holding", name: "金控公司 / 国资公司", scope: "holding" },
      { id: "amc", name: "xxx资管A", scope: "institution" },
      { id: "pufa", name: "xxx银行A", scope: "institution" }
    ],
    operatingMetrics: [],
    tasks: [],
    rechecks: [],
    warnings: [],
    validationIssues: [],
    reports: [],
    accountingBatches: [],
    messages: [],
    audit: []
  };
}
