import { useTranslation } from "react-i18next";
import { HiUsers } from "react-icons/hi2";
import PieChart, { PieChartDatum } from "../../components/reuse/PieChart";
import BarChart from "../../components/reuse/BarChart";
import DashboardStandingsSkeleton from "../../components/reuse/DashboardStandingsSkeleton";
import useFetchDashboardStatistics from "../../hooks/dashboardStatistics/DashboardStatistics";
import { Card } from "antd";

const Dashboard = () => {
    const { t } = useTranslation();
    const { data: dashboardStatistics, isLoading: fetchStatisticsLoadingState } = useFetchDashboardStatistics();

    const ProjectspieData: PieChartDatum[] = [
        {
            id: "Completed",
            label: "Completed",
            value: dashboardStatistics?.projects_completed ?? 0,
            color: "#1FC16B", // Green
        },
        {
            id: "In_progress",
            label: "in_progress",
            value: dashboardStatistics?.projects_in_progress ?? 0,
            color: "#FF9F40", // Orange
        },
        {
            id: "Pending",
            label: "Pending",
            value: dashboardStatistics?.projects_pending ?? 0,
            color: "#FFDB43 ", // Yellow
        },
        {
            id: "Canceled",
            label: "completed",
            value: dashboardStatistics?.projects_canceled ?? 0,
            color: "#FB3748 ", // red
        },
    ];

    const TaskspieData: PieChartDatum[] = [
        {
            id: "Completed",
            label: "Completed",
            value: dashboardStatistics?.tasks_completed ?? 0,
            color: "#1FC16B", // Green
        },
        {
            id: "In_progress",
            label: "in_progress",
            value: dashboardStatistics?.tasks_in_progress ?? 0,
            color: "#FF9F40", // Orange
        },
        {
            id: "Pending",
            label: "Pending",
            value: dashboardStatistics?.tasks_pending ?? 0,
            color: "#FFDB43 ", // Yellow
        },
        {
            id: "Canceled",
            label: "completed",
            value: dashboardStatistics?.tasks_canceled ?? 0,
            color: "#FB3748 ", // red
        },
    ];

    return (
        <div>
            <div className="flex flex-col gap-y-4">
                <h1 className="title">{t("home:title")}</h1>
                <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
                    {fetchStatisticsLoadingState ? (
                        <>
                            <DashboardStandingsSkeleton />
                            <DashboardStandingsSkeleton />
                            <DashboardStandingsSkeleton />
                        </>
                    ) : (
                        <>
                            <div className="group relative overflow-hidden rounded-xl border border-gray-200 bg-white p-6 shadow-sm transition-all duration-300 hover:border-gray-300 hover:shadow-lg">
                                <div className="mb-4 flex items-center gap-3">
                                    <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-gradient-to-r from-blue-500 to-blue-600 transition-transform duration-300 group-hover:scale-110">
                                        <HiUsers className="h-6 w-6 text-white" />
                                    </div>
                                    <div className="font-semibold text-gray-700">Total employees</div>
                                </div>
                                <h2 className="mb-4 text-4xl font-bold text-gray-900">{dashboardStatistics?.emploiyees_count}</h2>
                                <div className="flex items-center justify-between">
                                    <div className="text-sm text-gray-500">Compared to last year</div>
                                    <div className="rounded-lg border border-emerald-200 bg-emerald-50 px-3 py-1 text-sm font-semibold text-emerald-700">
                                        +10%
                                    </div>
                                </div>
                            </div>

                            <div className="group relative overflow-hidden rounded-xl border border-gray-200 bg-white p-6 shadow-sm transition-all duration-300 hover:border-gray-300 hover:shadow-lg">
                                <div className="mb-4 flex items-center gap-3">
                                    <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-gradient-to-r from-purple-500 to-purple-600 transition-transform duration-300 group-hover:scale-110">
                                        <HiUsers className="h-6 w-6 text-white" />
                                    </div>
                                    <div className="font-semibold text-gray-700">Total Clients</div>
                                </div>
                                <h2 className="mb-4 text-4xl font-bold text-gray-900">{dashboardStatistics?.clients_count}</h2>
                                <div className="flex items-center justify-between">
                                    <div className="text-sm text-gray-500">Compare with last Day</div>
                                    <div className="rounded-lg border border-red-200 bg-red-50 px-3 py-1 text-sm font-semibold text-red-700">
                                        -10%
                                    </div>
                                </div>
                            </div>

                            <div className="group relative overflow-hidden rounded-xl border border-gray-200 bg-white p-6 shadow-sm transition-all duration-300 hover:border-gray-300 hover:shadow-lg">
                                <div className="mb-4 flex items-center gap-3">
                                    <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-gradient-to-r from-amber-500 to-amber-600 transition-transform duration-300 group-hover:scale-110">
                                        <HiUsers className="h-6 w-6 text-white" />
                                    </div>
                                    <div className="font-semibold text-gray-700">Requested permissions</div>
                                </div>
                                <h2 className="mb-4 text-4xl font-bold text-gray-900">{dashboardStatistics?.permission_requests}</h2>
                                <div className="flex items-center justify-between">
                                    <div className="text-sm text-gray-500">Compare with last Day</div>
                                    <div className="rounded-lg border border-emerald-200 bg-emerald-50 px-3 py-1 text-sm font-semibold text-emerald-700">
                                        +10%
                                    </div>
                                </div>
                            </div>
                        </>
                    )}
                </div>
            </div>

            <div className="mt-8 rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
                <div className="mb-6">
                    <div className="flex items-center gap-3">
                        <div className="h-1 w-8 rounded-full bg-gradient-to-r from-blue-500 to-purple-600"></div>
                        <div className="text-2xl font-bold text-gray-900">Projects statistics</div>
                    </div>
                </div>

                <div className="flex w-full flex-col gap-4 md:w-full md:flex-row">
                    <Card className="w-full md:w-1/2">
                        <BarChart
                            completed={dashboardStatistics?.monthly_completed_projects ?? 0}
                            uncompleted={dashboardStatistics?.monthly_uncompleted_projects ?? 0}
                        />
                    </Card>
                    <Card className="w-full md:w-1/2">
                        <PieChart
                            data={ProjectspieData}
                            middleWord="Completed"
                            percentage={
                                dashboardStatistics && dashboardStatistics.total_projects
                                    ? Number(((dashboardStatistics.projects_completed / dashboardStatistics.total_projects) * 100).toFixed(1))
                                    : 0
                            }
                        />
                    </Card>
                </div>
            </div>

            <div className="mt-8 rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
                <div className="flex items-center gap-3">
                    <div className="h-1 w-8 rounded-full bg-gradient-to-r from-blue-500 to-purple-600"></div>
                    <div className="text-2xl font-bold text-gray-900">Tasks statistics</div>
                </div>

                <div className="flex w-full flex-col gap-4 md:flex-row">
                    <Card className="w-full md:w-1/2">
                        <PieChart
                            data={TaskspieData}
                            middleWord="Completed"
                            percentage={
                                dashboardStatistics && dashboardStatistics.total_tasks
                                    ? Number(((dashboardStatistics.tasks_completed / dashboardStatistics.total_tasks) * 100).toFixed(1))
                                    : 0
                            }
                        />
                    </Card>
                </div>
            </div>
        </div>
    );
};

export default Dashboard;
