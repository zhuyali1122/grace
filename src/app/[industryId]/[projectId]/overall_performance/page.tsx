"use client";

import { useParams, useRouter } from "next/navigation";
import { getTabName, getProjectName, getIndustryName } from "../../../../utils";

// Chart.js imports for Line chart
import { Chart as ChartJS, CategoryScale, LinearScale, PointElement, LineElement, Title, Tooltip, Legend } from 'chart.js';
import { Line } from 'react-chartjs-2';

ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, Title, Tooltip, Legend);

interface CurrentNodeData {
  investmentStartDate: string;
  totalLoanAmount: string;
  irr: string;
  totalReturnRate: string;
  volatility: string;
  totalOverdue: string;
}

const mockCurrentNodeData: CurrentNodeData = {
  investmentStartDate: "2022-01-01",
  totalLoanAmount: "2.5亿",
  irr: "8.5%",
  totalReturnRate: "9.2%",
  volatility: "1.8%",
  totalOverdue: "1500万",
};

interface OverallLoanPerformance {
  month: string;
  portfolioMarketValue: string; // 组合市值
  monthlyReturnRate: string; // 月收益率
  totalFinancingAmount: string; // 融资总量
  financingCost: string; // 融资成本
  leverageRatio: string; // 杠杆比例
}

const mockOverallLoanPerformance: OverallLoanPerformance[] = [
  {
    month: "2023-01",
    portfolioMarketValue: "1.5亿",
    monthlyReturnRate: "0.8%",
    totalFinancingAmount: "1.2亿",
    financingCost: "0.5%",
    leverageRatio: "2.5:1",
  },
  {
    month: "2023-02",
    portfolioMarketValue: "1.6亿",
    monthlyReturnRate: "0.85%",
    totalFinancingAmount: "1.3亿",
    financingCost: "0.52%",
    leverageRatio: "2.6:1",
  },
  {
    month: "2023-03",
    portfolioMarketValue: "1.7亿",
    monthlyReturnRate: "0.9%",
    totalFinancingAmount: "1.4亿",
    financingCost: "0.55%",
    leverageRatio: "2.7:1",
  },
  {
    month: "2023-04",
    portfolioMarketValue: "1.8亿",
    monthlyReturnRate: "0.92%",
    totalFinancingAmount: "1.5亿",
    financingCost: "0.53%",
    leverageRatio: "2.8:1",
  },
  {
    month: "2023-05",
    portfolioMarketValue: "1.9亿",
    monthlyReturnRate: "0.95%",
    totalFinancingAmount: "1.6亿",
    financingCost: "0.56%",
    leverageRatio: "2.9:1",
  },
  {
    month: "2023-06",
    portfolioMarketValue: "2.0亿",
    monthlyReturnRate: "0.98%",
    totalFinancingAmount: "1.7亿",
    financingCost: "0.58%",
    leverageRatio: "3.0:1",
  },
];

const overallPerformanceChartData = {
  labels: mockOverallLoanPerformance.map((data) => data.month),
  datasets: [
    {
      label: "组合市值",
      data: mockOverallLoanPerformance.map((data) => parseFloat(data.portfolioMarketValue.replace("亿", "")) * 100000000),
      borderColor: "#03A9F4", // Light Blue
      backgroundColor: "rgba(3, 169, 244, 0.2)",
      tension: 0.3,
      fill: false,
      yAxisID: "y",
    },
    {
      label: "月收益率",
      data: mockOverallLoanPerformance.map((data) => parseFloat(data.monthlyReturnRate.replace("%", ""))),
      borderColor: "#FF5722", // Deep Orange
      backgroundColor: "rgba(255, 87, 34, 0.2)",
      tension: 0.3,
      fill: false,
      yAxisID: "y1",
    },
    {
      label: "融资总量",
      data: mockOverallLoanPerformance.map((data) => parseFloat(data.totalFinancingAmount.replace("亿", "")) * 100000000),
      borderColor: "#8BC34A", // Light Green
      backgroundColor: "rgba(139, 195, 74, 0.2)",
      tension: 0.3,
      fill: false,
      yAxisID: "y",
    },
    {
      label: "融资成本",
      data: mockOverallLoanPerformance.map((data) => parseFloat(data.financingCost.replace("%", ""))),
      borderColor: "#FFEB3B", // Yellow
      backgroundColor: "rgba(255, 235, 59, 0.2)",
      tension: 0.3,
      fill: false,
      yAxisID: "y1",
    },
    {
      label: "杠杆比例",
      data: mockOverallLoanPerformance.map((data) => parseFloat(data.leverageRatio.split(":")[0])),
      borderColor: "#9C27B0", // Purple
      backgroundColor: "rgba(156, 39, 176, 0.2)",
      tension: 0.3,
      fill: false,
      yAxisID: "y1",
    },
  ],
};

const overallPerformanceChartOptions = {
  responsive: true,
  plugins: {
    legend: {
      position: "top" as const,
      labels: {
        color: "var(--secondary-color)",
      },
    },
    title: {
      display: true,
      text: "历史绩效数据趋势",
      color: "var(--secondary-color)",
    },
  },
  scales: {
    x: {
      ticks: {
        color: "var(--secondary-color)",
      },
      grid: {
        color: "rgba(var(--secondary-color-rgb), 0.2)",
      },
    },
    y: {
      type: "linear" as const,
      display: true,
      position: "left" as const,
      ticks: {
        color: "var(--secondary-color)",
        callback: function (value: string | number) {
          return value.toLocaleString(); // For monetary values
        },
      },
      grid: {
        color: "rgba(var(--secondary-color-rgb), 0.2)",
      },
    },
    y1: {
      type: "linear" as const,
      display: true,
      position: "right" as const,
      ticks: {
        color: "var(--secondary-color)",
        callback: function (value: string | number) {
          return parseFloat(value.toString()).toFixed(2) + "%";
        },
      },
      grid: {
        drawOnChartArea: false, // Only draw grid lines for the first y-axis
        color: "rgba(var(--secondary-color-rgb), 0.2)",
      },
    },
  },
};

interface LeverageSituation {
  priorityVoucher: string; // 优先凭证名称
  issueDate: string; // 发行日期
  issueAmount: string; // 发行金额
  repaymentProgress: string; // 回款进度
  outstandingBalance: string; // 未偿还余额
  leverageRatio: string; // 杠杆比例 (例如，优先级/劣后级)
}

const mockLeverageSituation: LeverageSituation[] = [
  {
    priorityVoucher: "优先凭证 A",
    issueDate: "2022-01-01",
    issueAmount: "5000万",
    repaymentProgress: "70%",
    outstandingBalance: "1500万",
    leverageRatio: "3:1",
  },
  {
    priorityVoucher: "优先凭证 B",
    issueDate: "2022-06-15",
    issueAmount: "3000万",
    repaymentProgress: "40%",
    outstandingBalance: "1800万",
    leverageRatio: "2:1",
  },
];

export default function OverallPerformancePage() {
  const params = useParams();
  const router = useRouter();
  const tabName = getTabName("overall_performance"); // Explicitly set for this specific page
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

      <h2 style={{ color: "var(--secondary-color)", fontSize: "1.8em", marginBottom: "30px", borderBottom: "1px solid var(--secondary-color)", paddingBottom: "10px" }}>项目整体表现</h2>

      {/* Section 1: 整体投资Loan的绩效数据 - 静态当前节点数据 */}
      <section style={{ marginBottom: "40px" }}>
        <h3 style={{ color: "var(--secondary-color)", fontSize: "1.5em", marginBottom: "15px" }}>1. 整体投资Loan的绩效数据 (当前节点)</h3>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: "20px", backgroundColor: "var(--primary-color)", padding: "20px", borderRadius: "8px", border: "1px solid var(--secondary-color)" }}>
          <div style={{ padding: "10px", border: "1px solid var(--secondary-color)", borderRadius: "5px", backgroundColor: "var(--primary-color)", color: "var(--secondary-color)" }}>
            <strong>投资开始时间:</strong> {mockCurrentNodeData.investmentStartDate}
          </div>
          <div style={{ padding: "10px", border: "1px solid var(--secondary-color)", borderRadius: "5px", backgroundColor: "var(--primary-color)", color: "var(--secondary-color)" }}>
            <strong>贷款总额:</strong> {mockCurrentNodeData.totalLoanAmount}
          </div>
          <div style={{ padding: "10px", border: "1px solid var(--secondary-color)", borderRadius: "5px", backgroundColor: "var(--primary-color)", color: "var(--secondary-color)" }}>
            <strong>IRR:</strong> {mockCurrentNodeData.irr}
          </div>
          <div style={{ padding: "10px", border: "1px solid var(--secondary-color)", borderRadius: "5px", backgroundColor: "var(--primary-color)", color: "var(--secondary-color)" }}>
            <strong>总收益率:</strong> {mockCurrentNodeData.totalReturnRate}
          </div>
          <div style={{ padding: "10px", border: "1px solid var(--secondary-color)", borderRadius: "5px", backgroundColor: "var(--primary-color)", color: "var(--secondary-color)" }}>
            <strong>波动率:</strong> {mockCurrentNodeData.volatility}
          </div>
          <div style={{ padding: "10px", border: "1px solid var(--secondary-color)", borderRadius: "5px", backgroundColor: "var(--primary-color)", color: "var(--secondary-color)" }}>
            <strong>总逾期:</strong> {mockCurrentNodeData.totalOverdue}
          </div>
        </div>
      </section>

      {/* Section 2: 历史绩效数据 (按月) */}
      <section style={{ marginBottom: "40px" }}>
        <h3 style={{ color: "var(--secondary-color)", fontSize: "1.5em", marginBottom: "15px" }}>2. 历史绩效数据 (按月)</h3>
        <div style={{ display: "flex", justifyContent: "space-between", gap: "20px", alignItems: "flex-start" }}>
          {/* Table for Overall Loan Performance (Left) */}
          <div style={{ flex: 1, overflowX: "auto" }}>
            <table style={{ width: "100%", borderCollapse: "collapse", color: "var(--secondary-color)", backgroundColor: "var(--primary-color)" }}>
              <thead>
                <tr style={{ backgroundColor: "var(--secondary-color)", color: "var(--primary-color)" }}>
                  <th style={{ border: "1px solid var(--primary-color)", padding: "10px", textAlign: "left" }}>月份</th>
                  <th style={{ border: "1px solid var(--primary-color)", padding: "10px", textAlign: "left" }}>组合市值</th>
                  <th style={{ border: "1px solid var(--primary-color)", padding: "10px", textAlign: "left" }}>月收益率</th>
                  <th style={{ border: "1px solid var(--primary-color)", padding: "10px", textAlign: "left" }}>融资总量</th>
                  <th style={{ border: "1px solid var(--primary-color)", padding: "10px", textAlign: "left" }}>融资成本</th>
                  <th style={{ border: "1px solid var(--primary-color)", padding: "10px", textAlign: "left" }}>杠杆比例</th>
                </tr>
              </thead>
              <tbody>
                {mockOverallLoanPerformance.map((row, index) => (
                  <tr key={index} style={{ borderBottom: "1px solid var(--secondary-color)" }}>
                    <td style={{ border: "1px solid var(--primary-color)", padding: "10px" }}>{row.month}</td>
                    <td style={{ border: "1px solid var(--primary-color)", padding: "10px" }}>{row.portfolioMarketValue}</td>
                    <td style={{ border: "1px solid var(--primary-color)", padding: "10px" }}>{row.monthlyReturnRate}</td>
                    <td style={{ border: "1px solid var(--primary-color)", padding: "10px" }}>{row.totalFinancingAmount}</td>
                    <td style={{ border: "1px solid var(--primary-color)", padding: "10px" }}>{row.financingCost}</td>
                    <td style={{ border: "1px solid var(--primary-color)", padding: "10px" }}>{row.leverageRatio}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          {/* Chart for Overall Loan Performance (Right) */}
          <div style={{ flex: 1, overflowX: "auto", height: "100%", minHeight: "300px" }}> {/* Increased minHeight for better chart display */}
            <Line data={overallPerformanceChartData} options={{...overallPerformanceChartOptions, maintainAspectRatio: false }} />
          </div>
        </div>
      </section>

      {/* Section 3: 杠杆情况 */}
      <section style={{ marginBottom: "40px" }}>
        <h3 style={{ color: "var(--secondary-color)", fontSize: "1.5em", marginBottom: "15px" }}>3. 杠杆情况</h3>
        <div style={{ overflowX: "auto" }}>
          <table style={{ width: "100%", borderCollapse: "collapse", color: "var(--secondary-color)", backgroundColor: "var(--primary-color)" }}>
            <thead>
              <tr style={{ backgroundColor: "var(--secondary-color)", color: "var(--primary-color)" }}>
                <th style={{ border: "1px solid var(--primary-color)", padding: "10px", textAlign: "left" }}>优先凭证名称</th>
                <th style={{ border: "1px solid var(--primary-color)", padding: "10px", textAlign: "left" }}>发行日期</th>
                <th style={{ border: "1px solid var(--primary-color)", padding: "10px", textAlign: "left" }}>发行金额</th>
                <th style={{ border: "1px solid var(--primary-color)", padding: "10px", textAlign: "left" }}>回款进度</th>
                <th style={{ border: "1px solid var(--primary-color)", padding: "10px", textAlign: "left" }}>未偿余额</th>
                <th style={{ border: "1px solid var(--primary-color)", padding: "10px", textAlign: "left" }}>杠杆比例</th>
              </tr>
            </thead>
            <tbody>
              {mockLeverageSituation.map((row, index) => (
                <tr key={index} style={{ borderBottom: "1px solid var(--secondary-color)" }}>
                  <td style={{ border: "1px solid var(--primary-color)", padding: "10px" }}>{row.priorityVoucher}</td>
                  <td style={{ border: "1px solid var(--primary-color)", padding: "10px" }}>{row.issueDate}</td>
                  <td style={{ border: "1px solid var(--primary-color)", padding: "10px" }}>{row.issueAmount}</td>
                  <td style={{ border: "1px solid var(--primary-color)", padding: "10px" }}>{row.repaymentProgress}</td>
                  <td style={{ border: "1px solid var(--primary-color)", padding: "10px" }}>{row.outstandingBalance}</td>
                  <td style={{ border: "1px solid var(--primary-color)", padding: "10px" }}>{row.leverageRatio}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
