import { useState, useEffect, useMemo } from "react";
import { Avatar, Space, Button, Modal, Input } from "antd";
import { DeleteOutlined, ShareAltOutlined } from "@ant-design/icons";
import { FaRegEye } from "react-icons/fa";
import { Link, useNavigate } from "react-router-dom";
import debounce from "lodash.debounce";
import useFetchArchive from "../../hooks/Archive/useFetchArchive";
import Search from "antd/es/input/Search";
import TableComponent from "../../components/reuse/Tablecomponent";
import { MdFilterListAlt } from "react-icons/md";
import ArchiveFilterModal from "./ArchiveFilterModel";
import ShareArchiveFileToEmployee from "../../components/reuse/ShareArchiveFileToEmployee";
import useEmployeeSysPermissions from "../../hooks/useEmployeeSysPermissions/useEmployeeSysPermissions";

interface ArchiveFilters {
    classifications?: string[];
    statuses?: string[];
    types?: string[];
}

const AllArchive = () => {
    const [page, setPage] = useState(1);
    const [searchValue, setSearchValue] = useState("");
    const [filters, setFilters] = useState<ArchiveFilters>({});
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [shareModalOpen, setShareModalOpen] = useState(false);
    const [selectedArchive, setSelectedArchive] = useState<number | null>(null);

    const { data: archiveData, isLoading } = useFetchArchive(page, searchValue, filters);
    const navigate = useNavigate();

    const archives = archiveData?.data || [];
    const total = archiveData?.meta?.total || 0;
    const pageSize = archiveData?.meta?.per_page || 15;

    const EmployeePermissions = useEmployeeSysPermissions();
    const EsysPermissions = {
        canShare: EmployeePermissions("view_archive_files"),
    };

    const debouncedSearch = useMemo(
        () =>
            debounce((value: string) => {
                setPage(1);
                setSearchValue(value);
            }, 500),
        [],
    );

    useEffect(() => {
        return () => {
            debouncedSearch.cancel();
        };
    }, [debouncedSearch]);

    const columns = [
        {
            title: "ID",
            dataIndex: "id",
            key: "id",
        },
        {
            title: "Archive Name",
            dataIndex: "name",
            key: "name",
            render: (_: any, record: any) => (
                <Space>
                    <Avatar src={record.imag || "/default-avatar.png"} />
                    {record.name}
                </Space>
            ),
        },
        {
            title: "Department",
            dataIndex: "department",
            key: "department",
        },
        {
            title: "Type",
            dataIndex: "type",
            key: "type",
        },
        {
            title: "Security classification",
            dataIndex: "classification",
            key: "classification",
        },
        {
            title: "Action",
            key: "action",
            render: (_: any, record: any) => (
                <Space className="flex w-full justify-center gap-5">
                    <Link
                        to={record.file}
                        target="_blank"
                    >
                        <FaRegEye style={{ cursor: "pointer" }} />
                    </Link>
                </Space>
            ),
        },
    ];

    if (EsysPermissions.canShare) {
        columns.push({
            title: "Share",
            key: "Share",
            render: (_: any, record: any) => (
                <Space className="flex w-full justify-center gap-5">
                    <ShareAltOutlined
                        style={{ cursor: "pointer" }}
                        onClick={() => {
                            setSelectedArchive(record.id);
                            setShareModalOpen(true);
                        }}
                    />
                </Space>
            ),
        });
    }

    return (
        <div>
            {/* Archive filter modal */}
            <ArchiveFilterModal
                open={isModalOpen}
                onClose={() => setIsModalOpen(false)}
                onApply={(newFilters) => {
                    setPage(1);
                    setFilters(newFilters);
                }}
                defaultFilters={filters}
            />

            {shareModalOpen && selectedArchive && (
                <ShareArchiveFileToEmployee
                    open={shareModalOpen}
                    selectedArchive={selectedArchive}
                    onClose={() => {
                        setShareModalOpen(false);
                        setSelectedArchive(null);
                    }}
                />
            )}

            <div className="my-4 flex justify-between">
                <h2 className="title">Archive</h2>
                <Button
                    type="primary"
                    className="bg-[#13476D] text-white"
                    onClick={() => navigate("add")}
                >
                    Add Archive
                </Button>
            </div>

            <div className="mb-3 flex w-full gap-5">
                <Search
                    placeholder="Search..."
                    size="large"
                    onChange={(e) => debouncedSearch(e.target.value)}
                    allowClear
                />
                <Button
                    className="flex items-center gap-1 rounded-lg border border-[#13476D] bg-[#FCFCFC] p-2 text-sm text-[#13476D]"
                    onClick={() => setIsModalOpen(true)}
                >
                    <MdFilterListAlt />
                    Filter
                </Button>
            </div>

            <div className="my-4 font-bold">Total Files : {total}</div>

            <TableComponent
                columns={columns}
                data={archives}
                loading={isLoading}
                pagination={{
                    total,
                    pageSize,
                    current: page,
                    onChange: (p) => setPage(p),
                }}
            />
        </div>
    );
};

export default AllArchive;
