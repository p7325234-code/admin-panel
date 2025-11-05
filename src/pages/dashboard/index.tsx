import { useList } from "@refinedev/core";
import { Card, Col, Row, Statistic } from "antd";
import { UserOutlined, CheckCircleOutlined, TeamOutlined, TrophyOutlined } from "@ant-design/icons";
import { Area, Column } from "@ant-design/plots";

interface Performance {
  date: string;
  points: number;
}

interface Company {
  name: string;
  employeeCount: number;
}

interface Task {
  status: string;
}

export const DashboardPage = () => {
  const { data: employees } = useList({
    resource: "employees",
  });

  const { data: tasks } = useList<Task>({
    resource: "tasks",
  });

  const { data: performances } = useList<Performance>({
    resource: "performances",
  });

  const { data: companies } = useList<Company>({
    resource: "companies",
  });

  const totalEmployees = employees?.total ?? 0;
  const completedTasks = tasks?.data?.filter((task) => task.status === "completed").length ?? 0;
  const averagePerformance = performances?.data
    ? performances.data.reduce((acc, curr) => acc + curr.points, 0) / performances.data.length
    : 0;
  const totalCompanies = companies?.total ?? 0;

  return (
    <div style={{ padding: "24px" }}>
      <Row gutter={[16, 16]}>
        <Col span={6}>
          <Card>
            <Statistic title="Total Employees" value={totalEmployees} prefix={<UserOutlined />} />
          </Card>
        </Col>
        <Col span={6}>
          <Card>
            <Statistic title="Tasks Completed" value={completedTasks} prefix={<CheckCircleOutlined />} />
          </Card>
        </Col>
        <Col span={6}>
          <Card>
            <Statistic
              title="Average Performance"
              value={averagePerformance}
              precision={2}
              prefix={<TrophyOutlined />}
              suffix="points"
            />
          </Card>
        </Col>
        <Col span={6}>
          <Card>
            <Statistic title="Total Companies" value={totalCompanies} prefix={<TeamOutlined />} />
          </Card>
        </Col>
      </Row>

      <Row gutter={[16, 16]} style={{ marginTop: "24px" }}>
        <Col span={12}>
          <Card title="Performance Trends">
            <Area
              data={
                performances?.data?.map((p: any) => ({
                  date: p.date,
                  value: p.points,
                })) ?? []
              }
              xField="date"
              yField="value"
            />
          </Card>
        </Col>
        <Col span={12}>
          <Card title="Company Distribution">
            <Column
              data={
                companies?.data?.map((c: any) => ({
                  name: c.name,
                  employees: c.employeeCount,
                })) ?? []
              }
              xField="name"
              yField="employees"
            />
          </Card>
        </Col>
      </Row>
    </div>
  );
};
