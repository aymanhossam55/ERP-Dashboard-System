import { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import { Card, Checkbox, Typography, Button, Space, Divider, Modal, message } from "antd";
import Loader from "../../components/reuse/Loader";
import useUpdateEmployeePermissions from "../../hooks/updateRolePermissions/updateEmployeePermissions";
import useFetchSystemAllPermissions from "../../hooks/systemAllPermissions/useFetchSystemAllPermissions";
import { toast } from "react-toastify";

const { Title } = Typography;

// === Partial keyword mapping ===
const groupKeywordMapping: Record<string, string> = {
    admin: "Admins",
    archive: "Archives",
    attendance: "Attendance",
    branch: "Branches",
    client: "Clients",
    country: "Countries",
    department: "Departments",
    employee: "Employees",
    faq: "FAQs",
    position: "Positions",
    project: "Projects",
    reward: "Rewards",
    setting: "Settings",
    shift: "Shifts",
    slider: "Sliders",
    task: "Tasks",
    team: "Teams",
    leave: "Leave",
    permission: "Permission",
    role_and_permission: "Role & Permissions",
    static_page: "Static Pages",
    report: "Reports",
    invoice: "Invoices",
};

// === Grouping logic ===
const getGroupName = (permission: string): string => {
    const lowerPermission = permission.toLowerCase();
    for (const [keyword, groupName] of Object.entries(groupKeywordMapping)) {
        if (lowerPermission.includes(keyword.toLowerCase())) {
            return groupName;
        }
    }
    return "Other";
};

const AssignPermissionToEmployee = () => {
    const [selectedPermissions, setSelectedPermissions] = useState<string[]>([]);
    const location = useLocation();
    const { guard_name, selectedEmployee_ID, selectedEmployee_Permissions = [] } = location.state || {};

    const { mutate: updateEmployeePermissionsMutate, isPending } = useUpdateEmployeePermissions();
    const { data, isLoading, isError } = useFetchSystemAllPermissions("employee");

    const fetchedPermissions: string[] = Array.isArray(data?.data) ? data.data.map((perm) => perm.name) : [];
    useEffect(() => {
        if (selectedEmployee_Permissions.length) {
            setSelectedPermissions(selectedEmployee_Permissions);
        }
    }, [selectedEmployee_Permissions]);

    const groupedPermissions = fetchedPermissions.reduce(
        (acc, permission) => {
            const group = getGroupName(permission);
            if (!acc[group]) acc[group] = [];
            acc[group].push(permission);
            return acc;
        },
        {} as Record<string, string[]>,
    );

    const sortedGroups = Object.entries(groupedPermissions).sort(([a], [b]) => {
        if (a === "Other") return 1;
        if (b === "Other") return -1;
        return a.localeCompare(b);
    });

    const handleUpdatePermissions = () => {
        Modal.confirm({
            title: "Confirm Permission Update",
            content: "Are you sure you want to update these permissions?",
            okText: "Yes, Update",
            cancelText: "Cancel",
            okButtonProps: {
                danger: true,
                style: {
                    backgroundColor: "#ff4d4f",
                    borderColor: "#ff4d4f",
                    fontWeight: "bold",
                },
            },
            onOk: async () => {
                try {
                    await updateEmployeePermissionsMutate({
                        id: selectedEmployee_ID,
                        permissions: selectedPermissions,
                    });
                } catch (error) {
                    toast.error("Failed to update permissions.", { position: "top-center" });
                }
            },
        });
    };

    const toggleGroup = (group: string, groupPerms: string[]) => {
        const allSelected = groupPerms.every((p) => selectedPermissions.includes(p));
        if (allSelected) {
            Modal.confirm({
                title: `Deselect all "${group}" permissions?`,
                onOk() {
                    setSelectedPermissions((prev) => prev.filter((p) => !groupPerms.includes(p)));
                },
            });
        } else {
            setSelectedPermissions((prev) => [...new Set([...prev, ...groupPerms])]);
        }
    };

    const handleIndividualCheck = (permission: string, checked: boolean) => {
        if (checked) {
            setSelectedPermissions((prev) => [...prev, permission]);
        } else {
            Modal.confirm({
                title: "Uncheck this permission?",
                content: permission,
                onOk() {
                    setSelectedPermissions((prev) => prev.filter((p) => p !== permission));
                },
            });
        }
    };

    if (isLoading) {
        return (
            <div className="flex min-h-[300px] items-center justify-center">
                <Loader />
            </div>
        );
    }

    if (isError) {
        return <div className="font-semibold text-red-500">Failed to fetch permissions. Please try again later.</div>;
    }

    return (
        <div>
            {isPending && (
                <div className="absolute inset-0 z-10 flex items-center justify-center bg-gray-100/80 bg-opacity-50">
                    <Loader />
                </div>
            )}

            <Title level={2}>Manage Permissions {guard_name}</Title>
            <div className="flex gap-5">
                <div className="w-full">
                    <Space
                        direction="vertical"
                        size="large"
                        style={{ width: "100%" }}
                    >
                        {sortedGroups.map(([group, perms]) => {
                            const allSelected = perms.every((p) => selectedPermissions.includes(p));
                            return (
                                <Card
                                    key={group}
                                    title={
                                        <Title
                                            level={4}
                                            style={{ margin: 0 }}
                                        >
                                            {group}
                                        </Title>
                                    }
                                    extra={
                                        <Button
                                            type="link"
                                            onClick={() => toggleGroup(group, perms)}
                                        >
                                            {allSelected ? "Deselect All" : "Select All"}
                                        </Button>
                                    }
                                    style={{
                                        borderRadius: 12,
                                        boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
                                    }}
                                >
                                    <Space
                                        wrap
                                        size={[8, 8]}
                                    >
                                        {perms.map((perm) => (
                                            <Checkbox
                                                key={perm}
                                                checked={selectedPermissions.includes(perm)}
                                                onChange={(e) => handleIndividualCheck(perm, e.target.checked)}
                                            >
                                                {perm}
                                            </Checkbox>
                                        ))}
                                    </Space>
                                </Card>
                            );
                        })}
                    </Space>
                </div>
            </div>
            <Divider />
            <div className="flex w-full justify-end">
                <button
                    onClick={handleUpdatePermissions}
                    className="rounded-md bg-[#13476D] p-3 font-bold text-white"
                >
                    Update Permissions
                </button>
            </div>
        </div>
    );
};

export default AssignPermissionToEmployee;
