"use client";

import { useParams, useRouter } from "next/navigation";
import { getTabName, getProjectName, getIndustryName } from "../../../../utils";

interface MonthlyProductData {
  month: string;
  shortTermLoan: string; // 短期产品放款
  shortTermBalance: string; // 短期产品余额
  longTermLoan: string; // 长期产品放款
  longTermBalance: string; // 长期产品余额
  balloonLoan: string; // 气球贷放款 (若有)
  balloonBalance: string; // 气球贷余额 (若有)
}

const mockMonthlyProductData: MonthlyProductData[] = [
  {
    month: "2023-01",
    shortTermLoan: "1000万",
    shortTermBalance: "5000万",
    longTermLoan: "200万",
    longTermBalance: "8000万",
    balloonLoan: "50万",
    balloonBalance: "2000万",
  },
  {
    month: "2023-02",
    shortTermLoan: "1100万",
    shortTermBalance: "5200万",
    longTermLoan: "220万",
    longTermBalance: "8300万",
    balloonLoan: "60万",
    balloonBalance: "2100万",
  },
  {
    month: "2023-03",
    shortTermLoan: "1200万",
    shortTermBalance: "5500万",
    longTermLoan: "250万",
    longTermBalance: "8600万",
    balloonLoan: "70万",
    balloonBalance: "2200万",
  },
];

interface MonthlyOverallProductMetrics {
  month: string;
  overallApprovalRate: string;
  overallWithdrawalApprovalRate: string;
  overallAveragePricing: string;
  overallAverageCreditLimit: string;
  overallPerTransactionAmount: string;
  overallEntryOverdueRate: string;
  overallRecoveryRate: string;
  shortTermApprovalRate: string;
  shortTermWithdrawalApprovalRate: string;
  shortTermAveragePricing: string;
  shortTermAverageCreditLimit: string;
  shortTermPerTransactionAmount: string;
  shortTermEntryOverdueRate: string;
  shortTermRecoveryRate: string;
  longTermApprovalRate: string;
  longTermWithdrawalApprovalRate: string;
  longTermAveragePricing: string;
  longTermAverageCreditLimit: string;
  longTermPerTransactionAmount: string;
  longTermEntryOverdueRate: string;
  longTermRecoveryRate: string;
}

const mockMonthlyOverallProductMetrics: MonthlyOverallProductMetrics[] = [
  {
    month: "2023-01",
    overallApprovalRate: "85%",
    overallWithdrawalApprovalRate: "90%",
    overallAveragePricing: "0.03%",
    overallAverageCreditLimit: "5000",
    overallPerTransactionAmount: "1000",
    overallEntryOverdueRate: "2%",
    overallRecoveryRate: "98%",
    shortTermApprovalRate: "88%",
    shortTermWithdrawalApprovalRate: "92%",
    shortTermAveragePricing: "0.04%",
    shortTermAverageCreditLimit: "3000",
    shortTermPerTransactionAmount: "800",
    shortTermEntryOverdueRate: "1.8%",
    shortTermRecoveryRate: "98.5%",
    longTermApprovalRate: "80%",
    longTermWithdrawalApprovalRate: "85%",
    longTermAveragePricing: "0.02%",
    longTermAverageCreditLimit: "10000",
    longTermPerTransactionAmount: "2000",
    longTermEntryOverdueRate: "2.5%",
    longTermRecoveryRate: "97%",
  },
  {
    month: "2023-02",
    overallApprovalRate: "86%",
    overallWithdrawalApprovalRate: "91%",
    overallAveragePricing: "0.031%",
    overallAverageCreditLimit: "5100",
    overallPerTransactionAmount: "1050",
    overallEntryOverdueRate: "1.9%",
    overallRecoveryRate: "98.2%",
    shortTermApprovalRate: "89%",
    shortTermWithdrawalApprovalRate: "93%",
    shortTermAveragePricing: "0.041%",
    shortTermAverageCreditLimit: "3100",
    shortTermPerTransactionAmount: "850",
    shortTermEntryOverdueRate: "1.7%",
    shortTermRecoveryRate: "98.7%",
    longTermApprovalRate: "81%",
    longTermWithdrawalApprovalRate: "86%",
    longTermAveragePricing: "0.021%",
    longTermAverageCreditLimit: "10100",
    longTermPerTransactionAmount: "2100",
    longTermEntryOverdueRate: "2.4%",
    longTermRecoveryRate: "97.2%",
  },
];

interface MonthlyNewOldCustomerMetrics {
  month: string;
  newCustomerApprovalRate: string; // 仅新客
  newCustomerWithdrawalApprovalRate: string;
  newCustomerLoanVolume: string;
  newCustomerBalance: string;
  newCustomerAveragePricing: string;
  newCustomerPerTransactionAmount: string;
  newCustomerRiskVintage: string;
  newCustomerEntryOverdueRate: string;
  newCustomerRecoveryRate: string;
  oldCustomerWithdrawalApprovalRate: string;
  oldCustomerLoanVolume: string;
  oldCustomerBalance: string;
  oldCustomerAveragePricing: string;
  oldCustomerPerTransactionAmount: string;
  oldCustomerRiskVintage: string;
  oldCustomerEntryOverdueRate: string;
  oldCustomerRecoveryRate: string;
}

const mockMonthlyNewOldCustomerMetrics: MonthlyNewOldCustomerMetrics[] = [
  {
    month: "2023-01",
    newCustomerApprovalRate: "80%",
    newCustomerWithdrawalApprovalRate: "85%",
    newCustomerLoanVolume: "500万",
    newCustomerBalance: "2000万",
    newCustomerAveragePricing: "0.05%",
    newCustomerPerTransactionAmount: "900",
    newCustomerRiskVintage: "高",
    newCustomerEntryOverdueRate: "3%",
    newCustomerRecoveryRate: "96%",
    oldCustomerWithdrawalApprovalRate: "95%",
    oldCustomerLoanVolume: "1500万",
    oldCustomerBalance: "6000万",
    oldCustomerAveragePricing: "0.02%",
    oldCustomerPerTransactionAmount: "1500",
    oldCustomerRiskVintage: "中",
    oldCustomerEntryOverdueRate: "1%",
    oldCustomerRecoveryRate: "99%",
  },
  {
    month: "2023-02",
    newCustomerApprovalRate: "82%",
    newCustomerWithdrawalApprovalRate: "87%",
    newCustomerLoanVolume: "550万",
    newCustomerBalance: "2200万",
    newCustomerAveragePricing: "0.052%",
    newCustomerPerTransactionAmount: "920",
    newCustomerRiskVintage: "高",
    newCustomerEntryOverdueRate: "2.8%",
    newCustomerRecoveryRate: "96.5%",
    oldCustomerWithdrawalApprovalRate: "96%",
    oldCustomerLoanVolume: "1600万",
    oldCustomerBalance: "6200万",
    oldCustomerAveragePricing: "0.021%",
    oldCustomerPerTransactionAmount: "1550",
    oldCustomerRiskVintage: "中",
    oldCustomerEntryOverdueRate: "0.9%",
    oldCustomerRecoveryRate: "99.1%",
  },
];

interface MonthlyCostProfitMetrics {
  month: string;
  actualInterestFeeRate: string; // 实收息费率
  customerAcquisitionCost: string; // 获客成本
  fundCost: string; // 资金成本
  operationCost: string; // 运营成本
  riskControlCost: string; // 风控成本
  roa: string; // ROA
}

const mockMonthlyCostProfitMetrics: MonthlyCostProfitMetrics[] = [
  {
    month: "2023-01",
    actualInterestFeeRate: "5%",
    customerAcquisitionCost: "200万",
    fundCost: "100万",
    operationCost: "50万",
    riskControlCost: "30万",
    roa: "1.5%",
  },
  {
    month: "2023-02",
    actualInterestFeeRate: "5.1%",
    customerAcquisitionCost: "210万",
    fundCost: "105万",
    operationCost: "52万",
    riskControlCost: "31万",
    roa: "1.6%",
  },
  {
    month: "2023-03",
    actualInterestFeeRate: "5.2%",
    customerAcquisitionCost: "220万",
    fundCost: "110万",
    operationCost: "55万",
    riskControlCost: "32万",
    roa: "1.7%",
  },
];

export default function CreditSituationPage() {
  const params = useParams();
  const router = useRouter();
  const tabName = getTabName("credit_situation"); // Explicitly set for this specific page
  const projectName = getProjectName(params.projectId as string);
  const industryName = getIndustryName(params.industryId as string);

  const handleBackClick = () => {
    router.back();
  };

  return (
    <div style={{ padding: "20px 40px", color: "var(--secondary-color)" }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "20px" }}>
        <h1 style={{ color: "var(--secondary-color)" }}>{industryName} - {projectName} - {tabName}</h1>
        <button
          onClick={handleBackClick}
          style={{
            padding: "8px 15px",
            backgroundColor: "var(--secondary-color)",
            color: "var(--primary-color)",
            border: "none",
            borderRadius: "5px",
            cursor: "pointer",
            fontSize: "1em",
          }}
        >
          返回
        </button>
      </div>

      <h2 style={{ color: "var(--secondary-color)", fontSize: "1.8em", marginBottom: "30px", borderBottom: "1px solid var(--secondary-color)", paddingBottom: "10px" }}>定量数据分析</h2>

      {/* Table 1: 按月分产品的放款和余额结构 */}
      <section style={{ marginBottom: "40px" }}>
        <h3 style={{ color: "var(--secondary-color)", fontSize: "1.5em", marginBottom: "15px" }}>1. 按月分产品的放款和余额结构</h3>
        <div style={{ overflowX: "auto" }}>
          <table style={{ width: "100%", borderCollapse: "collapse", color: "var(--secondary-color)", backgroundColor: "var(--primary-color)" }}>
            <thead>
              <tr style={{ backgroundColor: "var(--secondary-color)", color: "var(--primary-color)" }}>
                <th style={{ border: "1px solid var(--primary-color)", padding: "10px", textAlign: "left", whiteSpace: "nowrap" }} rowSpan={2}>月份</th>
                <th style={{ border: "1px solid var(--primary-color)", padding: "10px", textAlign: "left", whiteSpace: "nowrap" }} colSpan={2}>短期产品</th>
                <th style={{ border: "1px solid var(--primary-color)", padding: "10px", textAlign: "left", whiteSpace: "nowrap" }} colSpan={2}>长期产品</th>
                <th style={{ border: "1px solid var(--primary-color)", padding: "10px", textAlign: "left", whiteSpace: "nowrap" }} colSpan={2}>气球贷 (若有)</th>
              </tr>
              <tr style={{ backgroundColor: "var(--secondary-color)", color: "var(--primary-color)" }}>
                <th style={{ border: "1px solid var(--primary-color)", padding: "10px", textAlign: "left", whiteSpace: "nowrap" }}>放款</th>
                <th style={{ border: "1px solid var(--primary-color)", padding: "10px", textAlign: "left", whiteSpace: "nowrap" }}>余额</th>
                <th style={{ border: "1px solid var(--primary-color)", padding: "10px", textAlign: "left", whiteSpace: "nowrap" }}>放款</th>
                <th style={{ border: "1px solid var(--primary-color)", padding: "10px", textAlign: "left", whiteSpace: "nowrap" }}>余额</th>
                <th style={{ border: "1px solid var(--primary-color)", padding: "10px", textAlign: "left", whiteSpace: "nowrap" }}>放款</th>
                <th style={{ border: "1px solid var(--primary-color)", padding: "10px", textAlign: "left", whiteSpace: "nowrap" }}>余额</th>
              </tr>
            </thead>
            <tbody>
              {mockMonthlyProductData.map((row, index) => (
                <tr key={index} style={{ borderBottom: "1px solid var(--secondary-color)" }}>
                  <td style={{ border: "1px solid var(--primary-color)", padding: "10px", whiteSpace: "nowrap" }}>{row.month}</td>
                  <td style={{ border: "1px solid var(--primary-color)", padding: "10px", whiteSpace: "nowrap" }}>{row.shortTermLoan}</td>
                  <td style={{ border: "1px solid var(--primary-color)", padding: "10px", whiteSpace: "nowrap" }}>{row.shortTermBalance}</td>
                  <td style={{ border: "1px solid var(--primary-color)", padding: "10px", whiteSpace: "nowrap" }}>{row.longTermLoan}</td>
                  <td style={{ border: "1px solid var(--primary-color)", padding: "10px", whiteSpace: "nowrap" }}>{row.longTermBalance}</td>
                  <td style={{ border: "1px solid var(--primary-color)", padding: "10px", whiteSpace: "nowrap" }}>{row.balloonLoan}</td>
                  <td style={{ border: "1px solid var(--primary-color)", padding: "10px", whiteSpace: "nowrap" }}>{row.balloonBalance}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Table 2: 按月总体、分产品的关键指标 */}
      <section style={{ marginBottom: "40px" }}>
        <h3 style={{ color: "var(--secondary-color)", fontSize: "1.5em", marginBottom: "15px" }}>2. 按月总体、分产品的：授信审批通过率、提现审批通过率、平均定价、平均授信额度、笔均提现交易金额、入逾率、回收率</h3>
        <div style={{ overflowX: "auto" }}>
          <table style={{ width: "100%", borderCollapse: "collapse", color: "var(--secondary-color)", backgroundColor: "var(--primary-color)" }}>
            <thead>
              <tr style={{ backgroundColor: "var(--secondary-color)", color: "var(--primary-color)" }}>
                <th style={{ border: "1px solid var(--primary-color)", padding: "10px", textAlign: "left", whiteSpace: "nowrap" }} rowSpan={3}>月份</th>
                <th style={{ border: "1px solid var(--primary-color)", padding: "10px", textAlign: "left", whiteSpace: "nowrap" }} colSpan={7}>总体</th>
                <th style={{ border: "1px solid var(--primary-color)", padding: "10px", textAlign: "left", whiteSpace: "nowrap" }} colSpan={7}>短期产品</th>
                <th style={{ border: "1px solid var(--primary-color)", padding: "10px", textAlign: "left", whiteSpace: "nowrap" }} colSpan={7}>长期产品</th>
              </tr>
              <tr style={{ backgroundColor: "var(--secondary-color)", color: "var(--primary-color)" }}>
                <th style={{ border: "1px solid var(--primary-color)", padding: "10px", textAlign: "left", whiteSpace: "nowrap" }} colSpan={2}>审批通过率</th>
                <th style={{ border: "1px solid var(--primary-color)", padding: "10px", textAlign: "left", whiteSpace: "nowrap" }} colSpan={3}>定价及额度</th>
                <th style={{ border: "1px solid var(--primary-color)", padding: "10px", textAlign: "left", whiteSpace: "nowrap" }} colSpan={2}>风险</th>
                <th style={{ border: "1px solid var(--primary-color)", padding: "10px", textAlign: "left", whiteSpace: "nowrap" }} colSpan={2}>审批通过率</th>
                <th style={{ border: "1px solid var(--primary-color)", padding: "10px", textAlign: "left", whiteSpace: "nowrap" }} colSpan={3}>定价及额度</th>
                <th style={{ border: "1px solid var(--primary-color)", padding: "10px", textAlign: "left", whiteSpace: "nowrap" }} colSpan={2}>风险</th>
                <th style={{ border: "1px solid var(--primary-color)", padding: "10px", textAlign: "left", whiteSpace: "nowrap" }} colSpan={2}>审批通过率</th>
                <th style={{ border: "1px solid var(--primary-color)", padding: "10px", textAlign: "left", whiteSpace: "nowrap" }} colSpan={3}>定价及额度</th>
                <th style={{ border: "1px solid var(--primary-color)", padding: "10px", textAlign: "left", whiteSpace: "nowrap" }} colSpan={2}>风险</th>
              </tr>
              <tr style={{ backgroundColor: "var(--secondary-color)", color: "var(--primary-color)" }}>
                <th style={{ border: "1px solid var(--primary-color)", padding: "10px", textAlign: "left", whiteSpace: "nowrap" }}>授信</th>
                <th style={{ border: "1px solid var(--primary-color)", padding: "10px", textAlign: "left", whiteSpace: "nowrap" }}>提现</th>
                <th style={{ border: "1px solid var(--primary-color)", padding: "10px", textAlign: "left", whiteSpace: "nowrap" }}>平均定价</th>
                <th style={{ border: "1px solid var(--primary-color)", padding: "10px", textAlign: "left", whiteSpace: "nowrap" }}>平均授信额度</th>
                <th style={{ border: "1px solid var(--primary-color)", padding: "10px", textAlign: "left", whiteSpace: "nowrap" }}>笔均提现交易金额</th>
                <th style={{ border: "1px solid var(--primary-color)", padding: "10px", textAlign: "left", whiteSpace: "nowrap" }}>入逾率</th>
                <th style={{ border: "1px solid var(--primary-color)", padding: "10px", textAlign: "left", whiteSpace: "nowrap" }}>回收率</th>

                <th style={{ border: "1px solid var(--primary-color)", padding: "10px", textAlign: "left", whiteSpace: "nowrap" }}>授信</th>
                <th style={{ border: "1px solid var(--primary-color)", padding: "10px", textAlign: "left", whiteSpace: "nowrap" }}>提现</th>
                <th style={{ border: "1px solid var(--primary-color)", padding: "10px", textAlign: "left", whiteSpace: "nowrap" }}>平均定价</th>
                <th style={{ border: "1px solid var(--primary-color)", padding: "10px", textAlign: "left", whiteSpace: "nowrap" }}>平均授信额度</th>
                <th style={{ border: "1px solid var(--primary-color)", padding: "10px", textAlign: "left", whiteSpace: "nowrap" }}>笔均提现交易金额</th>
                <th style={{ border: "1px solid var(--primary-color)", padding: "10px", textAlign: "left", whiteSpace: "nowrap" }}>入逾率</th>
                <th style={{ border: "1px solid var(--primary-color)", padding: "10px", textAlign: "left", whiteSpace: "nowrap" }}>回收率</th>

                <th style={{ border: "1px solid var(--primary-color)", padding: "10px", textAlign: "left", whiteSpace: "nowrap" }}>授信</th>
                <th style={{ border: "1px solid var(--primary-color)", padding: "10px", textAlign: "left", whiteSpace: "nowrap" }}>提现</th>
                <th style={{ border: "1px solid var(--primary-color)", padding: "10px", textAlign: "left", whiteSpace: "nowrap" }}>平均定价</th>
                <th style={{ border: "1px solid var(--primary-color)", padding: "10px", textAlign: "left", whiteSpace: "nowrap" }}>平均授信额度</th>
                <th style={{ border: "1px solid var(--primary-color)", padding: "10px", textAlign: "left", whiteSpace: "nowrap" }}>笔均提现交易金额</th>
                <th style={{ border: "1px solid var(--primary-color)", padding: "10px", textAlign: "left", whiteSpace: "nowrap" }}>入逾率</th>
                <th style={{ border: "1px solid var(--primary-color)", padding: "10px", textAlign: "left", whiteSpace: "nowrap" }}>回收率</th>
              </tr>
            </thead>
            <tbody>
              {mockMonthlyOverallProductMetrics.map((row, index) => (
                <tr key={index} style={{ borderBottom: "1px solid var(--secondary-color)" }}>
                  <td style={{ border: "1px solid var(--primary-color)", padding: "10px", whiteSpace: "nowrap" }}>{row.month}</td>
                  <td style={{ border: "1px solid var(--primary-color)", padding: "10px", whiteSpace: "nowrap" }}>{row.overallApprovalRate}</td>
                  <td style={{ border: "1px solid var(--primary-color)", padding: "10px", whiteSpace: "nowrap" }}>{row.overallWithdrawalApprovalRate}</td>
                  <td style={{ border: "1px solid var(--primary-color)", padding: "10px", whiteSpace: "nowrap" }}>{row.overallAveragePricing}</td>
                  <td style={{ border: "1px solid var(--primary-color)", padding: "10px", whiteSpace: "nowrap" }}>{row.overallAverageCreditLimit}</td>
                  <td style={{ border: "1px solid var(--primary-color)", padding: "10px", whiteSpace: "nowrap" }}>{row.overallPerTransactionAmount}</td>
                  <td style={{ border: "1px solid var(--primary-color)", padding: "10px", whiteSpace: "nowrap" }}>{row.overallEntryOverdueRate}</td>
                  <td style={{ border: "1px solid var(--primary-color)", padding: "10px", whiteSpace: "nowrap" }}>{row.overallRecoveryRate}</td>

                  <td style={{ border: "1px solid var(--primary-color)", padding: "10px", whiteSpace: "nowrap" }}>{row.shortTermApprovalRate}</td>
                  <td style={{ border: "1px solid var(--primary-color)", padding: "10px", whiteSpace: "nowrap" }}>{row.shortTermWithdrawalApprovalRate}</td>
                  <td style={{ border: "1px solid var(--primary-color)", padding: "10px", whiteSpace: "nowrap" }}>{row.shortTermAveragePricing}</td>
                  <td style={{ border: "1px solid var(--primary-color)", padding: "10px", whiteSpace: "nowrap" }}>{row.shortTermAverageCreditLimit}</td>
                  <td style={{ border: "1px solid var(--primary-color)", padding: "10px", whiteSpace: "nowrap" }}>{row.shortTermPerTransactionAmount}</td>
                  <td style={{ border: "1px solid var(--primary-color)", padding: "10px", whiteSpace: "nowrap" }}>{row.shortTermEntryOverdueRate}</td>
                  <td style={{ border: "1px solid var(--primary-color)", padding: "10px", whiteSpace: "nowrap" }}>{row.shortTermRecoveryRate}</td>

                  <td style={{ border: "1px solid var(--primary-color)", padding: "10px", whiteSpace: "nowrap" }}>{row.longTermApprovalRate}</td>
                  <td style={{ border: "1px solid var(--primary-color)", padding: "10px", whiteSpace: "nowrap" }}>{row.longTermWithdrawalApprovalRate}</td>
                  <td style={{ border: "1px solid var(--primary-color)", padding: "10px", whiteSpace: "nowrap" }}>{row.longTermAveragePricing}</td>
                  <td style={{ border: "1px solid var(--primary-color)", padding: "10px", whiteSpace: "nowrap" }}>{row.longTermAverageCreditLimit}</td>
                  <td style={{ border: "1px solid var(--primary-color)", padding: "10px", whiteSpace: "nowrap" }}>{row.longTermPerTransactionAmount}</td>
                  <td style={{ border: "1px solid var(--primary-color)", padding: "10px", whiteSpace: "nowrap" }}>{row.longTermEntryOverdueRate}</td>
                  <td style={{ border: "1px solid var(--primary-color)", padding: "10px", whiteSpace: "nowrap" }}>{row.longTermRecoveryRate}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Table 3: 按月分新客、老客的：授信审批通过率（仅新客）、提现审批通过率（新、老客）放款规模、余额、平均定价、笔均提现交易金额、风险vintage、入逾率、回收率 */}
      <section style={{ marginBottom: "40px" }}>
        <h3 style={{ color: "var(--secondary-color)", fontSize: "1.5em", marginBottom: "15px" }}>3. 按月分新客、老客的：授信审批通过率（仅新客）、提现审批通过率（新、老客）放款规模、余额、平均定价、笔均提现交易金额、风险vintage、入逾率、回收率</h3>
        <div style={{ overflowX: "auto" }}>
          <table style={{ width: "100%", borderCollapse: "collapse", color: "var(--secondary-color)", backgroundColor: "var(--primary-color)" }}>
            <thead>
              <tr style={{ backgroundColor: "var(--secondary-color)", color: "var(--primary-color)" }}>
                <th style={{ border: "1px solid var(--primary-color)", padding: "10px", textAlign: "left", whiteSpace: "nowrap" }} rowSpan={3}>月份</th>
                <th style={{ border: "1px solid var(--primary-color)", padding: "10px", textAlign: "left", whiteSpace: "nowrap" }} colSpan={9}>新客</th>
                <th style={{ border: "1px solid var(--primary-color)", padding: "10px", textAlign: "left", whiteSpace: "nowrap" }} colSpan={8}>老客</th>
              </tr>
              <tr style={{ backgroundColor: "var(--secondary-color)", color: "var(--primary-color)" }}>
                <th style={{ border: "1px solid var(--primary-color)", padding: "10px", textAlign: "left", whiteSpace: "nowrap" }} rowSpan={2}>授信审批通过率</th>
                <th style={{ border: "1px solid var(--primary-color)", padding: "10px", textAlign: "left", whiteSpace: "nowrap" }} colSpan={2}>提现</th>
                <th style={{ border: "1px solid var(--primary-color)", padding: "10px", textAlign: "left", whiteSpace: "nowrap" }} colSpan={4}>放款及余额</th>
                <th style={{ border: "1px solid var(--primary-color)", padding: "10px", textAlign: "left", whiteSpace: "nowrap" }} colSpan={2}>风险</th>
                <th style={{ border: "1px solid var(--primary-color)", padding: "10px", textAlign: "left", whiteSpace: "nowrap" }} colSpan={2}>提现</th>
                <th style={{ border: "1px solid var(--primary-color)", padding: "10px", textAlign: "left", whiteSpace: "nowrap" }} colSpan={4}>放款及余额</th>
                <th style={{ border: "1px solid var(--primary-color)", padding: "10px", textAlign: "left", whiteSpace: "nowrap" }} colSpan={2}>风险</th>
              </tr>
              <tr style={{ backgroundColor: "var(--secondary-color)", color: "var(--primary-color)" }}>
                <th style={{ border: "1px solid var(--primary-color)", padding: "10px", textAlign: "left", whiteSpace: "nowrap" }}>审批通过率</th>
                <th style={{ border: "1px solid var(--primary-color)", padding: "10px", textAlign: "left", whiteSpace: "nowrap" }}>笔均交易金额</th>
                <th style={{ border: "1px solid var(--primary-color)", padding: "10px", textAlign: "left", whiteSpace: "nowrap" }}>放款规模</th>
                <th style={{ border: "1px solid var(--primary-color)", padding: "10px", textAlign: "left", whiteSpace: "nowrap" }}>余额</th>
                <th style={{ border: "1px solid var(--primary-color)", padding: "10px", textAlign: "left", whiteSpace: "nowrap" }}>平均定价</th>
                <th style={{ border: "1px solid var(--primary-color)", padding: "10px", textAlign: "left", whiteSpace: "nowrap" }}>笔均提现交易金额</th>
                <th style={{ border: "1px solid var(--primary-color)", padding: "10px", textAlign: "left", whiteSpace: "nowrap" }}>入逾率</th>
                <th style={{ border: "1px solid var(--primary-color)", padding: "10px", textAlign: "left", whiteSpace: "nowrap" }}>回收率</th>
                
                <th style={{ border: "1px solid var(--primary-color)", padding: "10px", textAlign: "left", whiteSpace: "nowrap" }}>审批通过率</th>
                <th style={{ border: "1px solid var(--primary-color)", padding: "10px", textAlign: "left", whiteSpace: "nowrap" }}>笔均交易金额</th>
                <th style={{ border: "1px solid var(--primary-color)", padding: "10px", textAlign: "left", whiteSpace: "nowrap" }}>放款规模</th>
                <th style={{ border: "1px solid var(--primary-color)", padding: "10px", textAlign: "left", whiteSpace: "nowrap" }}>余额</th>
                <th style={{ border: "1px solid var(--primary-color)", padding: "10px", textAlign: "left", whiteSpace: "nowrap" }}>平均定价</th>
                <th style={{ border: "1px solid var(--primary-color)", padding: "10px", textAlign: "left", whiteSpace: "nowrap" }}>笔均提现交易金额</th>
                <th style={{ border: "1px solid var(--primary-color)", padding: "10px", textAlign: "left", whiteSpace: "nowrap" }}>入逾率</th>
                <th style={{ border: "1px solid var(--primary-color)", padding: "10px", textAlign: "left", whiteSpace: "nowrap" }}>回收率</th>
              </tr>
            </thead>
            <tbody>
              {mockMonthlyNewOldCustomerMetrics.map((row, index) => (
                <tr key={index} style={{ borderBottom: "1px solid var(--secondary-color)" }}>
                  <td style={{ border: "1px solid var(--primary-color)", padding: "10px", whiteSpace: "nowrap" }}>{row.month}</td>
                  <td style={{ border: "1px solid var(--primary-color)", padding: "10px", whiteSpace: "nowrap" }}>{row.newCustomerApprovalRate}</td>
                  <td style={{ border: "1px solid var(--primary-color)", padding: "10px", whiteSpace: "nowrap" }}>{row.newCustomerWithdrawalApprovalRate}</td>
                  <td style={{ border: "1px solid var(--primary-color)", padding: "10px", whiteSpace: "nowrap" }}>{row.newCustomerLoanVolume}</td>
                  <td style={{ border: "1px solid var(--primary-color)", padding: "10px", whiteSpace: "nowrap" }}>{row.newCustomerBalance}</td>
                  <td style={{ border: "1px solid var(--primary-color)", padding: "10px", whiteSpace: "nowrap" }}>{row.newCustomerAveragePricing}</td>
                  <td style={{ border: "1px solid var(--primary-color)", padding: "10px", whiteSpace: "nowrap" }}>{row.newCustomerPerTransactionAmount}</td>
                  <td style={{ border: "1px solid var(--primary-color)", padding: "10px", whiteSpace: "nowrap" }}>{row.newCustomerRiskVintage}</td>
                  <td style={{ border: "1px solid var(--primary-color)", padding: "10px", whiteSpace: "nowrap" }}>{row.newCustomerEntryOverdueRate}</td>
                  <td style={{ border: "1px solid var(--primary-color)", padding: "10px", whiteSpace: "nowrap" }}>{row.newCustomerRecoveryRate}</td>
                  
                  <td style={{ border: "1px solid var(--primary-color)", padding: "10px", whiteSpace: "nowrap" }}>{row.oldCustomerWithdrawalApprovalRate}</td>
                  <td style={{ border: "1px solid var(--primary-color)", padding: "10px", whiteSpace: "nowrap" }}>{row.oldCustomerLoanVolume}</td>
                  <td style={{ border: "1px solid var(--primary-color)", padding: "10px", whiteSpace: "nowrap" }}>{row.oldCustomerBalance}</td>
                  <td style={{ border: "1px solid var(--primary-color)", padding: "10px", whiteSpace: "nowrap" }}>{row.oldCustomerAveragePricing}</td>
                  <td style={{ border: "1px solid var(--primary-color)", padding: "10px", whiteSpace: "nowrap" }}>{row.oldCustomerPerTransactionAmount}</td>
                  <td style={{ border: "1px solid var(--primary-color)", padding: "10px", whiteSpace: "nowrap" }}>{row.oldCustomerRiskVintage}</td>
                  <td style={{ border: "1px solid var(--primary-color)", padding: "10px", whiteSpace: "nowrap" }}>{row.oldCustomerEntryOverdueRate}</td>
                  <td style={{ border: "1px solid var(--primary-color)", padding: "10px", whiteSpace: "nowrap" }}>{row.oldCustomerRecoveryRate}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Table 4: 按月的实收息费率、获客成本、资金成本、运营成本、风控成本、ROA */}
      <section style={{ marginBottom: "40px" }}>
        <h3 style={{ color: "var(--secondary-color)", fontSize: "1.5em", marginBottom: "15px" }}>4. 按月的实收息费率、获客成本、资金成本、运营成本（营销运营促动、风险的数据成本等，不含人员工资类成本）、风控成本、ROA（实收息费-获客成本-资金成本-运营成本-风险成本）</h3>
        <div style={{ overflowX: "auto" }}>
          <table style={{ width: "100%", borderCollapse: "collapse", color: "var(--secondary-color)", backgroundColor: "var(--primary-color)" }}>
            <thead>
              <tr style={{ backgroundColor: "var(--secondary-color)", color: "var(--primary-color)" }}>
                <th style={{ border: "1px solid var(--primary-color)", padding: "10px", textAlign: "left", whiteSpace: "nowrap" }}>月份</th>
                <th style={{ border: "1px solid var(--primary-color)", padding: "10px", textAlign: "left", whiteSpace: "nowrap" }}>实收息费率</th>
                <th style={{ border: "1px solid var(--primary-color)", padding: "10px", textAlign: "left", whiteSpace: "nowrap" }}>获客成本</th>
                <th style={{ border: "1px solid var(--primary-color)", padding: "10px", textAlign: "left", whiteSpace: "nowrap" }}>资金成本</th>
                <th style={{ border: "1px solid var(--primary-color)", padding: "10px", textAlign: "left", whiteSpace: "nowrap" }}>运营成本</th>
                <th style={{ border: "1px solid var(--primary-color)", padding: "10px", textAlign: "left", whiteSpace: "nowrap" }}>风控成本</th>
                <th style={{ border: "1px solid var(--primary-color)", padding: "10px", textAlign: "left", whiteSpace: "nowrap" }}>ROA</th>
              </tr>
            </thead>
            <tbody>
              {mockMonthlyCostProfitMetrics.map((row, index) => (
                <tr key={index} style={{ borderBottom: "1% solid var(--secondary-color)" }}>
                  <td style={{ border: "1px solid var(--primary-color)", padding: "10px", whiteSpace: "nowrap" }}>{row.month}</td>
                  <td style={{ border: "1px solid var(--primary-color)", padding: "10px", whiteSpace: "nowrap" }}>{row.actualInterestFeeRate}</td>
                  <td style={{ border: "1px solid var(--primary-color)", padding: "10px", whiteSpace: "nowrap" }}>{row.customerAcquisitionCost}</td>
                  <td style={{ border: "1px solid var(--primary-color)", padding: "10px", whiteSpace: "nowrap" }}>{row.fundCost}</td>
                  <td style={{ border: "1px solid var(--primary-color)", padding: "10px", whiteSpace: "nowrap" }}>{row.operationCost}</td>
                  <td style={{ border: "1px solid var(--primary-color)", padding: "10px", whiteSpace: "nowrap" }}>{row.riskControlCost}</td>
                  <td style={{ border: "1px solid var(--primary-color)", padding: "10px", whiteSpace: "nowrap" }}>{row.roa}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* 定性分析 */}
      <section style={{ marginBottom: "40px" }}>
        <h3 style={{ color: "var(--secondary-color)", fontSize: "1.5em", marginBottom: "15px" }}>定性分析</h3>
        <p style={{ lineHeight: "1.6", color: "var(--secondary-color)" }}>
          [公司名称] 成立于 [年份]，是一家专注于 [行业] 的金融科技公司。在发展历程中，公司经历了 [重大事件1，例如A轮融资]，[重大事件2，例如与B公司达成战略合作]，并在 [年份] 成功推出了 [核心产品]。公司始终秉持 [核心价值观]，致力于为用户提供 [服务宗旨]。
        </p>
      </section>

      {/* 风险提示 */}
      <section style={{ marginBottom: "40px" }}>
        <h3 style={{ color: "var(--secondary-color)", fontSize: "1.5em", marginBottom: "15px" }}>风险提示</h3>
        <ul style={{ listStyleType: "disc", marginLeft: "20px", color: "var(--secondary-color)" }}>
          <li style={{ marginBottom: "8px" }}>潜在风险1：单一大股东，可能导致决策失衡或利益冲突。</li>
          <li style={{ marginBottom: "8px" }}>潜在风险2：历史中存在负面新闻或监管处罚，可能影响公司声誉和业务发展。</li>
          <li style={{ marginBottom: "8px" }}>潜在风险3：市场竞争激烈，可能面临同类产品的竞争压力。</li>
          <li style={{ marginBottom: "8px" }}>潜在风险4：宏观经济波动，可能影响用户消费能力及还款意愿。</li>
          <li style={{ marginBottom: "8px" }}>潜在风险5：技术风险，例如数据安全漏洞或系统稳定性问题。</li>
        </ul>
      </section>
    </div>
  );
}
