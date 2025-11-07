"use client";

import { useParams, useRouter } from "next/navigation";
import { getTabName, getProjectName, getIndustryName } from "../../../../utils";

interface BalanceRow {
  project: string;
  amount: string;
  dailyChange: string;
  monthlyChange: string;
  unmaturedAmount: string;
  unmaturedDailyChange: string;
  unmaturedMonthlyChange: string;
}

const mockBalanceData: BalanceRow[] = [
  {
    project: "待收余额总计",
    amount: "5000.55万",
    dailyChange: "↑30万",
    monthlyChange: "↑30万",
    unmaturedAmount: "4000.55万",
    unmaturedDailyChange: "↑30万",
    unmaturedMonthlyChange: "↑30万",
  },
  {
    project: "项目 A",
    amount: "**万",
    dailyChange: "↓10万",
    monthlyChange: "↓10万",
    unmaturedAmount: "**万",
    unmaturedDailyChange: "↓10万",
    unmaturedMonthlyChange: "↓10万",
  },
  {
    project: "项目 B",
    amount: "**万",
    dailyChange: "↑20万",
    monthlyChange: "↑20万",
    unmaturedAmount: "**万",
    unmaturedDailyChange: "↑20万",
    unmaturedMonthlyChange: "↑20万",
  },
  {
    project: "项目 C",
    amount: "**万",
    dailyChange: "↑40万",
    monthlyChange: "↑40万",
    unmaturedAmount: "**万",
    unmaturedDailyChange: "↑40万",
    unmaturedMonthlyChange: "↑40万",
  },
];

interface IncomeExpenseRow {
  project: string;
  income: string;
  expense: string;
  net: string;
  balance: string;
}

const mockIncomeExpenseData: IncomeExpenseRow[] = [
  {
    project: "项目 A",
    income: "100万",
    expense: "50万",
    net: "50万",
    balance: "1000万",
  },
  {
    project: "项目 B",
    income: "200万",
    expense: "80万",
    net: "120万",
    balance: "1120万",
  },
  {
    project: "项目 C",
    income: "50万",
    expense: "20万",
    net: "30万",
    balance: "1150万",
  },
  {
    project: "总计",
    income: "350万",
    expense: "150万",
    net: "200万",
    balance: "1150万",
  },
];

interface ScaleRow {
  time: string;
  dailyVolume: string;
  amount: string;
  perItem: string;
  newCustomerDailyVolume: string;
  newCustomerLoanAmount: string;
  newCustomerPerItem: string;
  oldCustomerDailyVolume: string;
  oldCustomerLoanAmount: string;
  oldCustomerPerItem: string;
}

const mockScaleData: ScaleRow[] = [
  {
    time: "今日",
    dailyVolume: "1000",
    amount: "840000",
    perItem: "-",
    newCustomerDailyVolume: "200",
    newCustomerLoanAmount: "40000",
    newCustomerPerItem: "-",
    oldCustomerDailyVolume: "800",
    oldCustomerLoanAmount: "800000",
    oldCustomerPerItem: "-",
  },
  {
    time: "昨日",
    dailyVolume: "1140",
    amount: "0",
    perItem: "-",
    newCustomerDailyVolume: "300",
    newCustomerLoanAmount: "0",
    newCustomerPerItem: "-",
    oldCustomerDailyVolume: "840",
    oldCustomerLoanAmount: "0",
    oldCustomerPerItem: "-",
  },
  {
    time: "最近7日平均",
    dailyVolume: "1230",
    amount: "0",
    perItem: "-",
    newCustomerDailyVolume: "350",
    newCustomerLoanAmount: "0",
    newCustomerPerItem: "-",
    oldCustomerDailyVolume: "880",
    oldCustomerLoanAmount: "0",
    oldCustomerPerItem: "-",
  },
  {
    time: "环比上周同一天",
    dailyVolume: "1300 (+30%)",
    amount: "↓30000 (-30%)",
    perItem: "-",
    newCustomerDailyVolume: "-",
    newCustomerLoanAmount: "-",
    newCustomerPerItem: "-",
    oldCustomerDailyVolume: "-",
    oldCustomerLoanAmount: "-",
    oldCustomerPerItem: "-",
  },
  {
    time: "同比上月同一天",
    dailyVolume: "1300 (+20%)",
    amount: "↓30000 (-20%)",
    perItem: "-",
    newCustomerDailyVolume: "-",
    newCustomerLoanAmount: "-",
    newCustomerPerItem: "-",
    oldCustomerDailyVolume: "-",
    oldCustomerLoanAmount: "-",
    oldCustomerPerItem: "-",
  },
];

interface UserGrowthRow {
  time: string;
  totalConsumption: string;
  newCustomerDownloads: string;
  newCustomerSubmissions: string;
  newCustomerCredit: string;
  newCustomerLoans: string;
  newCustomerTransactionCost: string;
}

const mockUserGrowthData: UserGrowthRow[] = [
  {
    time: "今日",
    totalConsumption: "",
    newCustomerDownloads: "",
    newCustomerSubmissions: "",
    newCustomerCredit: "",
    newCustomerLoans: "",
    newCustomerTransactionCost: "",
  },
  {
    time: "昨日",
    totalConsumption: "",
    newCustomerDownloads: "",
    newCustomerSubmissions: "",
    newCustomerCredit: "",
    newCustomerLoans: "",
    newCustomerTransactionCost: "",
  },
  {
    time: "最近7日平均",
    totalConsumption: "",
    newCustomerDownloads: "",
    newCustomerSubmissions: "",
    newCustomerCredit: "",
    newCustomerLoans: "",
    newCustomerTransactionCost: "",
  },
  {
    time: "环比上周同一天",
    totalConsumption: "",
    newCustomerDownloads: "",
    newCustomerSubmissions: "",
    newCustomerCredit: "",
    newCustomerLoans: "",
    newCustomerTransactionCost: "",
  },
  {
    time: "同比上月同一天",
    totalConsumption: "",
    newCustomerDownloads: "",
    newCustomerSubmissions: "",
    newCustomerCredit: "",
    newCustomerLoans: "",
    newCustomerTransactionCost: "",
  },
];

interface RiskIndicatorRow {
  time: string;
  expiredOrderVolume: string;
  orderD0OverdueRate: string;
  amountD0OverdueRate: string;
  newCustomerOrderD0OverdueRate: string;
  newCustomerAmountD0OverdueRate: string;
  oldCustomerOrderD0OverdueRate: string;
  oldCustomerAmountD0OverdueRate: string;
}

const mockRiskIndicatorData: RiskIndicatorRow[] = [
  {
    time: "今日",
    expiredOrderVolume: "",
    orderD0OverdueRate: "",
    amountD0OverdueRate: "",
    newCustomerOrderD0OverdueRate: "",
    newCustomerAmountD0OverdueRate: "",
    oldCustomerOrderD0OverdueRate: "",
    oldCustomerAmountD0OverdueRate: "",
  },
  {
    time: "昨日",
    expiredOrderVolume: "",
    orderD0OverdueRate: "",
    amountD0OverdueRate: "",
    newCustomerOrderD0OverdueRate: "",
    newCustomerAmountD0OverdueRate: "",
    oldCustomerOrderD0OverdueRate: "",
    oldCustomerAmountD0OverdueRate: "",
  },
  {
    time: "最近7日平均",
    expiredOrderVolume: "",
    orderD0OverdueRate: "",
    amountD0OverdueRate: "",
    newCustomerOrderD0OverdueRate: "",
    newCustomerAmountD0OverdueRate: "",
    oldCustomerOrderD0OverdueRate: "",
    oldCustomerAmountD0OverdueRate: "",
  },
  {
    time: "环比上周同一天",
    expiredOrderVolume: "",
    orderD0OverdueRate: "",
    amountD0OverdueRate: "",
    newCustomerOrderD0OverdueRate: "",
    newCustomerAmountD0OverdueRate: "",
    oldCustomerOrderD0OverdueRate: "",
    oldCustomerAmountD0OverdueRate: "",
  },
  {
    time: "同比上月同一天",
    expiredOrderVolume: "",
    orderD0OverdueRate: "",
    amountD0OverdueRate: "",
    newCustomerOrderD0OverdueRate: "",
    newCustomerAmountD0OverdueRate: "",
    oldCustomerOrderD0OverdueRate: "",
    oldCustomerAmountD0OverdueRate: "",
  },
];

interface KeyEfficiencyRow {
  time: string;
  completionRate: string;
  newCustomerApprovalRate: string;
  newCustomerOrderConfirmationRate: string;
  oldCustomerApprovalRate: string;
  repaidOrderD0ReborrowingRate: string;
}

const mockKeyEfficiencyData: KeyEfficiencyRow[] = [
  {
    time: "今日",
    completionRate: "",
    newCustomerApprovalRate: "",
    newCustomerOrderConfirmationRate: "",
    oldCustomerApprovalRate: "",
    repaidOrderD0ReborrowingRate: "",
  },
  {
    time: "昨日",
    completionRate: "",
    newCustomerApprovalRate: "",
    newCustomerOrderConfirmationRate: "",
    oldCustomerApprovalRate: "",
    repaidOrderD0ReborrowingRate: "",
  },
  {
    time: "最近7日平均",
    completionRate: "",
    newCustomerApprovalRate: "",
    newCustomerOrderConfirmationRate: "",
    oldCustomerApprovalRate: "",
    repaidOrderD0ReborrowingRate: "",
  },
  {
    time: "环比上周同一天",
    completionRate: "",
    newCustomerApprovalRate: "",
    newCustomerOrderConfirmationRate: "",
    oldCustomerApprovalRate: "",
    repaidOrderD0ReborrowingRate: "",
  },
  {
    time: "同比上月同一天",
    completionRate: "",
    newCustomerApprovalRate: "",
    newCustomerOrderConfirmationRate: "",
    oldCustomerApprovalRate: "",
    repaidOrderD0ReborrowingRate: "",
  },
];

export default function DailyRepaymentPage() {
  const params = useParams();
  const router = useRouter();
  const tabName = getTabName("daily_repayment");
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

      <section style={{ marginBottom: "40px" }}>
        <h2 style={{ color: "var(--secondary-color)", fontSize: "1.5em", marginBottom: "15px" }}>一、余额</h2>
        <div style={{ overflowX: "auto" }}>
          <table style={{ width: "100%", borderCollapse: "collapse", color: "var(--secondary-color)", backgroundColor: "var(--primary-color)" }}>
            <thead>
              <tr style={{ backgroundColor: "var(--secondary-color)", color: "var(--primary-color)" }}>
                <th style={{ border: "1px solid var(--primary-color)", padding: "10px", textAlign: "left" }} rowSpan={2}>项目</th>
                <th style={{ border: "1px solid var(--primary-color)", padding: "10px", textAlign: "left" }} colSpan={3}>金额</th>
                <th style={{ border: "1px solid var(--primary-color)", padding: "10px", textAlign: "left" }} colSpan={3}>未到期金额</th>
              </tr>
              <tr style={{ backgroundColor: "var(--secondary-color)", color: "var(--primary-color)" }}>
                <th style={{ border: "1px solid var(--primary-color)", padding: "10px", textAlign: "left" }}>金额</th>
                <th style={{ border: "1px solid var(--primary-color)", padding: "10px", textAlign: "left" }}>较前一日</th>
                <th style={{ border: "1px solid var(--primary-color)", padding: "10px", textAlign: "left" }}>较上月同期</th>
                <th style={{ border: "1px solid var(--primary-color)", padding: "10px", textAlign: "left" }}>金额</th>
                <th style={{ border: "1px solid var(--primary-color)", padding: "10px", textAlign: "left" }}>较前一日</th>
                <th style={{ border: "1px solid var(--primary-color)", padding: "10px", textAlign: "left" }}>较上月同期</th>
              </tr>
            </thead>
            <tbody>
              {mockBalanceData.map((row, index) => (
                <tr key={index} style={{ borderBottom: "1px solid var(--secondary-color)" }}>
                  <td style={{ border: "1px solid var(--primary-color)", padding: "10px" }}>{row.project}</td>
                  <td style={{ border: "1px solid var(--primary-color)", padding: "10px" }}>{row.amount}</td>
                  <td style={{ border: "1px solid var(--primary-color)", padding: "10px" }}>{row.dailyChange}</td>
                  <td style={{ border: "1px solid var(--primary-color)", padding: "10px" }}>{row.monthlyChange}</td>
                  <td style={{ border: "1px solid var(--primary-color)", padding: "10px" }}>{row.unmaturedAmount}</td>
                  <td style={{ border: "1px solid var(--primary-color)", padding: "10px" }}>{row.unmaturedDailyChange}</td>
                  <td style={{ border: "1px solid var(--primary-color)", padding: "10px" }}>{row.unmaturedMonthlyChange}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p style={{ marginTop: "15px", fontSize: "0.9em" }}>数据日期: t-1日</p>
      </section>

      <section style={{ marginBottom: "40px" }}>
        <h2 style={{ color: "var(--secondary-color)", fontSize: "1.5em", marginBottom: "15px" }}>二、支收</h2>
        <div style={{ marginBottom: "15px", display: "flex", alignItems: "center" }}>
          <label htmlFor="date-picker" style={{ marginRight: "10px" }}>日期:</label>
          <input
            type="text"
            id="date-picker"
            defaultValue="昨日"
            style={{
              padding: "8px",
              border: "1px solid var(--secondary-color)",
              borderRadius: "5px",
              backgroundColor: "var(--primary-color)",
              color: "var(--secondary-color)",
            }}
          />
        </div>
        <div style={{ overflowX: "auto" }}>
          <table style={{ width: "100%", borderCollapse: "collapse", color: "var(--secondary-color)", backgroundColor: "var(--primary-color)" }}>
            <thead>
              <tr style={{ backgroundColor: "var(--secondary-color)", color: "var(--primary-color)" }}>
                <th style={{ border: "1px solid var(--primary-color)", padding: "10px", textAlign: "left" }}>项目</th>
                <th style={{ border: "1px solid var(--primary-color)", padding: "10px", textAlign: "left" }}>收款</th>
                <th style={{ border: "1px solid var(--primary-color)", padding: "10px", textAlign: "left" }}>付款</th>
                <th style={{ border: "1px solid var(--primary-color)", padding: "10px", textAlign: "left" }}>收款-付款</th>
                <th style={{ border: "1px solid var(--primary-color)", padding: "10px", textAlign: "left" }}>余额</th>
              </tr>
            </thead>
            <tbody>
              {mockIncomeExpenseData.map((row, index) => (
                <tr key={index} style={{ borderBottom: "1px solid var(--secondary-color)" }}>
                  <td style={{ border: "1px solid var(--primary-color)", padding: "10px" }}>{row.project}</td>
                  <td style={{ border: "1px solid var(--primary-color)", padding: "10px" }}>{row.income}</td>
                  <td style={{ border: "1px solid var(--primary-color)", padding: "10px" }}>{row.expense}</td>
                  <td style={{ border: "1px solid var(--primary-color)", padding: "10px" }}>{row.net}</td>
                  <td style={{ border: "1px solid var(--primary-color)", padding: "10px" }}>{row.balance}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section style={{ marginBottom: "40px" }}>
        <h2 style={{ color: "var(--secondary-color)", fontSize: "1.5em", marginBottom: "15px" }}>三、规模</h2>
        <div style={{ marginBottom: "15px", display: "flex", alignItems: "center" }}>
          <label htmlFor="country-select" style={{ marginRight: "10px" }}>筛选项: 国家</label>
          <select
            id="country-select"
            style={{
              padding: "8px",
              border: "1px solid var(--secondary-color)",
              borderRadius: "5px",
              backgroundColor: "var(--primary-color)",
              color: "var(--secondary-color)",
            }}
          >
            <option value="china">中国</option>
            <option value="other">其他</option>
          </select>
        </div>
        <div style={{ overflowX: "auto" }}>
          <table style={{ width: "100%", borderCollapse: "collapse", color: "var(--secondary-color)", backgroundColor: "var(--primary-color)" }}>
            <thead>
              <tr style={{ backgroundColor: "var(--secondary-color)", color: "var(--primary-color)" }}>
                <th style={{ border: "1px solid var(--primary-color)", padding: "10px", textAlign: "left" }} rowSpan={2}>时间</th>
                <th style={{ border: "1px solid var(--primary-color)", padding: "10px", textAlign: "left" }} colSpan={3}></th>
                <th style={{ border: "1px solid var(--primary-color)", padding: "10px", textAlign: "left" }} colSpan={3}>新户</th>
                <th style={{ border: "1px solid var(--primary-color)", padding: "10px", textAlign: "left" }} colSpan={3}>老户</th>
              </tr>
              <tr style={{ backgroundColor: "var(--secondary-color)", color: "var(--primary-color)" }}>
                <th style={{ border: "1px solid var(--primary-color)", padding: "10px", textAlign: "left" }}>单量</th>
                <th style={{ border: "1px solid var(--primary-color)", padding: "10px", textAlign: "left" }}>金额</th>
                <th style={{ border: "1px solid var(--primary-color)", padding: "10px", textAlign: "left" }}>件均</th>
                <th style={{ border: "1px solid var(--primary-color)", padding: "10px", textAlign: "left" }}>单量</th>
                <th style={{ border: "1px solid var(--primary-color)", padding: "10px", textAlign: "left" }}>放款金额</th>
                <th style={{ border: "1px solid var(--primary-color)", padding: "10px", textAlign: "left" }}>件均</th>
                <th style={{ border: "1px solid var(--primary-color)", padding: "10px", textAlign: "left" }}>单量</th>
                <th style={{ border: "1px solid var(--primary-color)", padding: "10px", textAlign: "left" }}>放款金额</th>
                <th style={{ border: "1px solid var(--primary-color)", padding: "10px", textAlign: "left" }}>件均</th>
              </tr>
            </thead>
            <tbody>
              {mockScaleData.map((row, index) => (
                <tr key={index} style={{ borderBottom: "1px solid var(--secondary-color)" }}>
                  <td style={{ border: "1px solid var(--primary-color)", padding: "10px" }}>{row.time}</td>
                  <td style={{ border: "1px solid var(--primary-color)", padding: "10px" }}>{row.dailyVolume}</td>
                  <td style={{ border: "1px solid var(--primary-color)", padding: "10px" }}>{row.amount}</td>
                  <td style={{ border: "1px solid var(--primary-color)", padding: "10px" }}>{row.perItem}</td>
                  <td style={{ border: "1px solid var(--primary-color)", padding: "10px" }}>{row.newCustomerDailyVolume}</td>
                  <td style={{ border: "1px solid var(--primary-color)", padding: "10px" }}>{row.newCustomerLoanAmount}</td>
                  <td style={{ border: "1px solid var(--primary-color)", padding: "10px" }}>{row.newCustomerPerItem}</td>
                  <td style={{ border: "1px solid var(--primary-color)", padding: "10px" }}>{row.oldCustomerDailyVolume}</td>
                  <td style={{ border: "1px solid var(--primary-color)", padding: "10px" }}>{row.oldCustomerLoanAmount}</td>
                  <td style={{ border: "1px solid var(--primary-color)", padding: "10px" }}>{row.oldCustomerPerItem}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section style={{ marginBottom: "40px" }}>
        <h2 style={{ color: "var(--secondary-color)", fontSize: "1.5em", marginBottom: "15px" }}>四、用户增长</h2>
        <div style={{ marginBottom: "15px", display: "flex", alignItems: "center" }}>
          <label htmlFor="country-select-user-growth" style={{ marginRight: "10px" }}>筛选项: 国家</label>
          <select
            id="country-select-user-growth"
            style={{
              padding: "8px",
              border: "1px solid var(--secondary-color)",
              borderRadius: "5px",
              backgroundColor: "var(--primary-color)",
              color: "var(--secondary-color)",
            }}
          >
            <option value="china">中国</option>
            <option value="other">其他</option>
          </select>
        </div>
        <div style={{ overflowX: "auto" }}>
          <table style={{ width: "100%", borderCollapse: "collapse", color: "var(--secondary-color)", backgroundColor: "var(--primary-color)" }}>
            <thead>
              <tr style={{ backgroundColor: "var(--secondary-color)", color: "var(--primary-color)" }}>
                <th style={{ border: "1px solid var(--primary-color)", padding: "10px", textAlign: "left" }}>时间</th>
                <th style={{ border: "1px solid var(--primary-color)", padding: "10px", textAlign: "left" }}>总消耗</th>
                <th style={{ border: "1px solid var(--primary-color)", padding: "10px", textAlign: "left" }}>新户下载量</th>
                <th style={{ border: "1px solid var(--primary-color)", padding: "10px", textAlign: "left" }}>新户进件量</th>
                <th style={{ border: "1px solid var(--primary-color)", padding: "10px", textAlign: "left" }}>新户授信量</th>
                <th style={{ border: "1px solid var(--primary-color)", padding: "10px", textAlign: "left" }}>新户放款量</th>
                <th style={{ border: "1px solid var(--primary-color)", padding: "10px", textAlign: "left" }}>新户交易成本</th>
              </tr>
            </thead>
            <tbody>
              {mockUserGrowthData.map((row, index) => (
                <tr key={index} style={{ borderBottom: "1px solid var(--secondary-color)" }}>
                  <td style={{ border: "1px solid var(--primary-color)", padding: "10px" }}>{row.time}</td>
                  <td style={{ border: "1px solid var(--primary-color)", padding: "10px" }}>{row.totalConsumption}</td>
                  <td style={{ border: "1px solid var(--primary-color)", padding: "10px" }}>{row.newCustomerDownloads}</td>
                  <td style={{ border: "1px solid var(--primary-color)", padding: "10px" }}>{row.newCustomerSubmissions}</td>
                  <td style={{ border: "1px solid var(--primary-color)", padding: "10px" }}>{row.newCustomerCredit}</td>
                  <td style={{ border: "1px solid var(--primary-color)", padding: "10px" }}>{row.newCustomerLoans}</td>
                  <td style={{ border: "1px solid var(--primary-color)", padding: "10px" }}>{row.newCustomerTransactionCost}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section style={{ marginBottom: "40px" }}>
        <h2 style={{ color: "var(--secondary-color)", fontSize: "1.5em", marginBottom: "15px" }}>五、风险指标</h2>
        <div style={{ marginBottom: "15px", display: "flex", alignItems: "center" }}>
          <label htmlFor="country-select-risk-indicator" style={{ marginRight: "10px" }}>筛选项: 国家</label>
          <select
            id="country-select-risk-indicator"
            style={{
              padding: "8px",
              border: "1px solid var(--secondary-color)",
              borderRadius: "5px",
              backgroundColor: "var(--primary-color)",
              color: "var(--secondary-color)",
            }}
          >
            <option value="china">中国</option>
            <option value="other">其他</option>
          </select>
        </div>
        <div style={{ overflowX: "auto" }}>
          <table style={{ width: "100%", borderCollapse: "collapse", color: "var(--secondary-color)", backgroundColor: "var(--primary-color)" }}>
            <thead>
              <tr style={{ backgroundColor: "var(--secondary-color)", color: "var(--primary-color)" }}>
                <th style={{ border: "1px solid var(--primary-color)", padding: "10px", textAlign: "left" }}>时间</th>
                <th style={{ border: "1px solid var(--primary-color)", padding: "10px", textAlign: "left" }}>到期订单量</th>
                <th style={{ border: "1px solid var(--primary-color)", padding: "10px", textAlign: "left" }} colSpan={2}>订单d0逾期率</th>
                <th style={{ border: "1px solid var(--primary-color)", padding: "10px", textAlign: "left" }} colSpan={2}>新户订单d0逾期率</th>
                <th style={{ border: "1px solid var(--primary-color)", padding: "10px", textAlign: "left" }} colSpan={2}>老户订单d0逾期率</th>
              </tr>
              <tr style={{ backgroundColor: "var(--secondary-color)", color: "var(--primary-color)" }}>
                <th style={{ border: "1px solid var(--primary-color)", padding: "10px", textAlign: "left" }}></th> {/* Empty cell for alignment */}
                <th style={{ border: "1px solid var(--primary-color)", padding: "10px", textAlign: "left" }}>订单d0逾期率</th>
                <th style={{ border: "1px solid var(--primary-color)", padding: "10px", textAlign: "left" }}>金额d0逾期率</th>
                <th style={{ border: "1px solid var(--primary-color)", padding: "10px", textAlign: "left" }}>新户订单d0逾期率</th>
                <th style={{ border: "1px solid var(--primary-color)", padding: "10px", textAlign: "left" }}>新户金额d0逾期率</th>
                <th style={{ border: "1px solid var(--primary-color)", padding: "10px", textAlign: "left" }}>老户订单d0逾期率</th>
                <th style={{ border: "1px solid var(--primary-color)", padding: "10px", textAlign: "left" }}>老户金额d0逾期率</th>
              </tr>
            </thead>
            <tbody>
              {mockRiskIndicatorData.map((row, index) => (
                <tr key={index} style={{ borderBottom: "1px solid var(--secondary-color)" }}>
                  <td style={{ border: "1px solid var(--primary-color)", padding: "10px" }}>{row.time}</td>
                  <td style={{ border: "1px solid var(--primary-color)", padding: "10px" }}>{row.expiredOrderVolume}</td>
                  <td style={{ border: "1px solid var(--primary-color)", padding: "10px" }}>{row.orderD0OverdueRate}</td>
                  <td style={{ border: "1px solid var(--primary-color)", padding: "10px" }}>{row.amountD0OverdueRate}</td>
                  <td style={{ border: "1px solid var(--primary-color)", padding: "10px" }}>{row.newCustomerOrderD0OverdueRate}</td>
                  <td style={{ border: "1px solid var(--primary-color)", padding: "10px" }}>{row.newCustomerAmountD0OverdueRate}</td>
                  <td style={{ border: "1px solid var(--primary-color)", padding: "10px" }}>{row.oldCustomerOrderD0OverdueRate}</td>
                  <td style={{ border: "1px solid var(--primary-color)", padding: "10px" }}>{row.oldCustomerAmountD0OverdueRate}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section style={{ marginBottom: "40px" }}>
        <h2 style={{ color: "var(--secondary-color)", fontSize: "1.5em", marginBottom: "15px" }}>六、关键效率</h2>
        <div style={{ marginBottom: "15px", display: "flex", alignItems: "center" }}>
          <label htmlFor="country-select-key-efficiency" style={{ marginRight: "10px" }}>筛选项: 国家</label>
          <select
            id="country-select-key-efficiency"
            style={{
              padding: "8px",
              border: "1px solid var(--secondary-color)",
              borderRadius: "5px",
              backgroundColor: "var(--primary-color)",
              color: "var(--secondary-color)",
            }}
          >
            <option value="china">中国</option>
            <option value="other">其他</option>
          </select>
        </div>
        <div style={{ overflowX: "auto" }}>
          <table style={{ width: "100%", borderCollapse: "collapse", color: "var(--secondary-color)", backgroundColor: "var(--primary-color)" }}>
            <thead>
              <tr style={{ backgroundColor: "var(--secondary-color)", color: "var(--primary-color)" }}>
                <th style={{ border: "1px solid var(--primary-color)", padding: "10px", textAlign: "left" }}>时间</th>
                <th style={{ border: "1px solid var(--primary-color)", padding: "10px", textAlign: "left" }}>完件率</th>
                <th style={{ border: "1px solid var(--primary-color)", padding: "10px", textAlign: "left" }}>新户审核通过率</th>
                <th style={{ border: "1px solid var(--primary-color)", padding: "10px", textAlign: "left" }}>新户订单确认率</th>
                <th style={{ border: "1px solid var(--primary-color)", padding: "10px", textAlign: "left" }}>老户审核通过率</th>
                <th style={{ border: "1px solid var(--primary-color)", padding: "10px", textAlign: "left" }}>已还款订单d0复借率</th>
              </tr>
            </thead>
            <tbody>
              {mockKeyEfficiencyData.map((row, index) => (
                <tr key={index} style={{ borderBottom: "1px solid var(--secondary-color)" }}>
                  <td style={{ border: "1px solid var(--primary-color)", padding: "10px" }}>{row.time}</td>
                  <td style={{ border: "1px solid var(--primary-color)", padding: "10px" }}>{row.completionRate}</td>
                  <td style={{ border: "1px solid var(--primary-color)", padding: "10px" }}>{row.newCustomerApprovalRate}</td>
                  <td style={{ border: "1px solid var(--primary-color)", padding: "10px" }}>{row.newCustomerOrderConfirmationRate}</td>
                  <td style={{ border: "1px solid var(--primary-color)", padding: "10px" }}>{row.oldCustomerApprovalRate}</td>
                  <td style={{ border: "1px solid var(--primary-color)", padding: "10px" }}>{row.repaidOrderD0ReborrowingRate}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
