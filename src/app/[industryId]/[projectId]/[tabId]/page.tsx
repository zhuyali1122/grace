import { getTabName } from "../../../../utils";

interface ProjectTabDetailsPageProps {
  params: {
    industryId: string;
    projectId: string;
    tabId: string;
  };
}

export default function ProjectTabDetailsPage({
  params,
}: ProjectTabDetailsPageProps) {
  const { tabId } = params;
  const tabName = getTabName(tabId);

  return (
    <div style={{ padding: "20px", color: "var(--secondary-color)" }}>
      <h1 style={{ color: "var(--secondary-color)" }}>{tabName}</h1>
      <p>此 Tab 的详细内容尚未实现。</p>
    </div>
  );
}



