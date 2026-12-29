import { lazy } from "react";
import AllBranches from "../pages/branches/AllBranches";
import AddBranch from "../pages/branches/AddBranch";
import UpdateBranch from "../pages/branches/UpdateBranch";
import ShowBranch from "../pages/branches/ShowBranch";
import AllShifts from "../pages/shifts/AllShifts";
import AddShift from "../pages/shifts/AddShifts";
import UpdateShift from "../pages/shifts/UpdateShift";
import RequestLeave from "../pages/leaveRequest/RequestLeave";
import UpdatePosition from "../pages/positions/UpdatePosition";
import SystemRoles from "../pages/systemRoles/SystemRoles";

// ─── Dashboard & Profile ───────────────────────────────────────────────────────
const Dashboard = lazy(() => import("../pages/dashboard/Dashboard"));
const Profile = lazy(() => import("../pages/profile/Profile"));

// ─── Departments ───────────────────────────────────────────────────────────────
const AllDepartment = lazy(() => import("../pages/department/AllDepartment"));
const DepartmentView = lazy(() => import("../pages/department/DepartmentView"));

// ─── Employees ────────────────────────────────────────────────────────────────
const AllEmployees = lazy(() => import("../pages/employee/AllEmployees"));
const AddEmployee = lazy(() => import("../pages/employee/AddEmployee"));
const EmployeeProfileDetails = lazy(() => import("../pages/employee/EmployeeProfileDetails"));
const EmployeeJobInfoDetails = lazy(() => import("../pages/employee/EmployeeJobInfoDetails"));
const EmployeeDocumentDetails = lazy(() => import("../pages/employee/EmployeeDocumentDetails"));

// ─── Leave / Permissions ──────────────────────────────────────────────────────
const AllAbsence = lazy(() => import("../pages/leaveRequest/AllAbsence"));
const AbsenceDetails = lazy(() => import("../pages/leaveRequest/AbsenceDetails"));
const AskingPermission = lazy(() => import("../pages/permission/AskingPermission"));
const PermissionDetails = lazy(() => import("../pages/permission/PermissionDetails"));
const RequestPermission = lazy(() => import("../pages/permission/RequestPermission"));

// ─── Leads ────────────────────────────────────────────────────────────────────
const AllLeads = lazy(() => import("../pages/leads/AllLeads"));
const AccountDetails = lazy(() => import("../pages/leads/profile/AccountDetails"));
const CompanyDetails = lazy(() => import("../pages/leads/profile/CompanyDetails"));
const LeadInvoice = lazy(() => import("../pages/leads/profile/LeadInvoice"));
const LeadQuote = lazy(() => import("../pages/leads/profile/LeadQuote"));
const AddLead = lazy(() => import("../pages/leads/AddLead"));

// ─── Clients ──────────────────────────────────────────────────────────────────
const AllClients = lazy(() => import("../pages/clients/AllClients"));
const ClientAccountDetails = lazy(() => import("../pages/clients/profile/ClientAccountDetails"));
const ClientCompanyDetails = lazy(() => import("../pages/clients/profile/ClientCompanyDetails"));
const ClientInvoice = lazy(() => import("../pages/clients/profile/ClientInvoice"));
const ClientQuote = lazy(() => import("../pages/clients/profile/ClientQuote"));
const ShowProjectsInvoices = lazy(() => import("../pages/clients/profile/ShowProjects_invoices"));
const AddClient = lazy(() => import("../pages/clients/AddClient"));

// ─── Projects ─────────────────────────────────────────────────────────────────
const AllProjects = lazy(() => import("../pages/projects/AllProjects"));
const AddProject = lazy(() => import("../pages/projects/AddProject"));
const ProjectDetails = lazy(() => import("../pages/projects/ProjectDetails"));
const UpdateProject = lazy(() => import("../pages/projects/UpdateProject"));
const AddInvoice = lazy(() => import("../pages/projects/AddInvoice"));
const AddQuote = lazy(() => import("../pages/projects/AddQuote"));

// ─── Positions ─────────────────────────────────────────────────────────────────

const AllPositions = lazy(() => import("../pages/positions/AllPositions"));
const CreatePosition = lazy(() => import("../pages/positions/CreatePosition"));

// ─── Tasks ────────────────────────────────────────────────────────────────────
const AllTasks = lazy(() => import("../pages/task/AllTasks"));
const TaskDetails = lazy(() => import("../pages/task/TaskDetails"));
const UpdateTask = lazy(() => import("../pages/task/UpdateTask"));
const AddTask = lazy(() => import("../pages/task/AddTask"));

// ─── ToDo List ────────────────────────────────────────────────────────────────
const ToDoList = lazy(() => import("../pages/toDo/ToDoList"));

// ─── Invoices ─────────────────────────────────────────────────────────────────
const AllInvoices = lazy(() => import("../pages/invoices/AllInvoices"));
const UpdateInvoice = lazy(() => import("../pages/invoices/UpdateInvoice"));

// ─── Tickets ──────────────────────────────────────────────────────────────────
const AllTickets = lazy(() => import("../pages/tickets/AllTickets"));
const TicketDetails = lazy(() => import("../pages/tickets/TicketDetails"));

// ─── Reports ──────────────────────────────────────────────────────────────────
const WeeklyReports = lazy(() => import("../pages/reports/WeeklyReports"));
const MonthlyReports = lazy(() => import("../pages/reports/MonthlyReports"));

// ─── Meetings & Events ────────────────────────────────────────────────────────
const AllMeetings = lazy(() => import("../pages/meetings/AllMeetings"));
const ShowMeeting = lazy(() => import("../pages/meetings/ShowMeeting"));
const CreateMeetings = lazy(() => import("../pages/meetings/CreateMeetings"));
const AllEvents = lazy(() => import("../pages/events/AllEvents"));

// ─── Archive ──────────────────────────────────────────────────────────────────
const AllArchive = lazy(() => import("../pages/archive/AllArchive"));
const AddArchive = lazy(() => import("../pages/archive/AddArchive"));

// ─── Roles & Permissions ──────────────────────────────────────────────────────
const RolesAndPermissions = lazy(() => import("../pages/RolesAndPermissions/RolesAndPermissions"));
const AssignPermissionsToRole = lazy(() => import("../pages/RolesAndPermissions/AssignPermissionsToRole"));
const AssignPermissionsToEmployee = lazy(() => import("../pages/RolesAndPermissions/AssignPermissionsToEmployee"));

// ───────────────────────────────────────────────────────────────────────────────
// Route‑permission map
// ───────────────────────────────────────────────────────────────────────────────
export const routePermissions = [
    { path: "/", element: <Dashboard />, permissions: ["show_home_statistics"] },
    { path: "/profile", element: <Profile />, permissions: ["open"] },

    { path: "/all-departments", element: <AllDepartment />, permissions: ["view_all_departments"] },
    { path: "/all-departments/department-details", element: <DepartmentView />, permissions: ["view_department"] },

    { path: "/all-employees", element: <AllEmployees />, permissions: ["view_all_employees"] },
    { path: "/all-employees/add", element: <AddEmployee />, permissions: ["create_employee"] },
    { path: "/all-employees/employeeDetails/profile/:id", element: <EmployeeProfileDetails />, permissions: ["view_employee"] },
    { path: "/all-employees/employeeDetails/jobInfo/:id", element: <EmployeeJobInfoDetails />, permissions: ["view_employee"] },
    { path: "/all-employees/employeeDetails/documents/:id", element: <EmployeeDocumentDetails />, permissions: ["view_employee"] },

    { path: "/absence", element: <AllAbsence />, permissions: ["view_all_leave_requests"] },
    { path: "/absence/:id", element: <AbsenceDetails />, permissions: ["view_leave_request"] },
    { path: "/request-absence", element: <RequestLeave />, permissions: ["create_leave_request"] },

    { path: "/asking-permission", element: <AskingPermission />, permissions: ["view_all_permission_requests"] },
    { path: "/asking-permission/:id", element: <PermissionDetails />, permissions: ["view_permission_request"] },
    { path: "/request-permission", element: <RequestPermission />, permissions: ["create_permission_request"] },

    { path: "/leads", element: <AllLeads />, permissions: ["view_all_clients"] },
    { path: "/leads/profile/account-details/:id", element: <AccountDetails />, permissions: ["view_client"] },
    { path: "/leads/profile/company-details/:id", element: <CompanyDetails />, permissions: ["view_client"] },
    { path: "/leads/profile/invoice-details/:id", element: <LeadInvoice />, permissions: ["view_client"] },
    { path: "/leads/profile/quote-details/:id", element: <LeadQuote />, permissions: ["view_client"] },
    { path: "/leads/add", element: <AddLead />, permissions: ["create_client"] },

    { path: "/client", element: <AllClients />, permissions: ["view_all_clients"] },
    { path: "/client/profile/account-details/:id", element: <ClientAccountDetails />, permissions: ["view_client"] },
    { path: "/client/profile/company-details/:id", element: <ClientCompanyDetails />, permissions: ["view_client"] },
    { path: "/client/profile/invoice-details/:id", element: <ClientInvoice />, permissions: ["view_client"] },
    { path: "/client/profile/quote-details/:id", element: <ClientQuote />, permissions: ["view_client"] },
    { path: "/client/profile/showProjects_invoices/:id", element: <ShowProjectsInvoices />, permissions: ["view_all_projects"] },
    { path: "/clients/add", element: <AddClient />, permissions: ["create_client"] },

    { path: "/projects", element: <AllProjects />, permissions: ["view_all_projects"] },
    { path: "/projects/add", element: <AddProject />, permissions: ["create_project"] },
    { path: "/projects/:id", element: <ProjectDetails />, permissions: ["view_project"] },
    { path: "/projects/update/:id", element: <UpdateProject />, permissions: ["edit_project"] },
    { path: "/projects/:id/add-invoice", element: <AddInvoice />, permissions: ["edit_project"] },
    { path: "/projects/:id/add-quote", element: <AddQuote />, permissions: ["edit_project"] },

    { path: "/task", element: <AllTasks />, permissions: ["view_all_tasks"] },
    { path: "/task/:id", element: <TaskDetails />, permissions: ["view_task"] },
    { path: "/task/update/:id", element: <UpdateTask />, permissions: ["edit_task"] },
    { path: "/tasks/add", element: <AddTask />, permissions: ["create_task"] },
    { path: "/todo", element: <ToDoList />, permissions: ["open"] },

    { path: "/invoices", element: <AllInvoices />, permissions: ["view_all_invoices"] },
    { path: "/invoices/updateInvoice/:id", element: <UpdateInvoice />, permissions: ["edit_invoice"] },

    { path: "/tickets", element: <AllTickets />, permissions: ["view_all_client_tickets"] },
    { path: "/tickets/:id", element: <TicketDetails />, permissions: ["view_client_ticket"] },

    { path: "/all-positions", element: <AllPositions />, permissions: ["view_all_positions"] },
    { path: "/all-positions/create", element: <CreatePosition />, permissions: ["create_position"] },
    { path: "/all-positions/update/:id", element: <UpdatePosition />, permissions: ["edit_position"] },

    { path: "/reports/weekly-reports", element: <WeeklyReports />, permissions: ["send_weekly_report"] },
    { path: "/reports/monthly-reports", element: <MonthlyReports />, permissions: ["send_monthly_report"] },

    { path: "/meetings", element: <AllMeetings />, permissions: ["open"] },
    { path: "/meetings/:start_time", element: <ShowMeeting />, permissions: ["open"] },
    { path: "/meetings/create", element: <CreateMeetings />, permissions: ["open"] },

    { path: "/all-branches", element: <AllBranches />, permissions: ["view_all_branchs"] },
    { path: "/all-branches/add", element: <AddBranch />, permissions: ["create_branch"] },
    { path: "/all-branches/update/:id", element: <UpdateBranch />, permissions: ["edit_branch"] },
    { path: "/all-branches/show/:id", element: <ShowBranch />, permissions: ["view_branch"] },

    { path: "/all-shifts", element: <AllShifts />, permissions: ["view_all_shifts"] },
    { path: "/all-shifts/add", element: <AddShift />, permissions: ["create_shift"] },
    { path: "/all-shifts/update/:id", element: <UpdateShift />, permissions: ["edit_shift"] },

    { path: "/events", element: <AllEvents />, permissions: ["open"] },

    { path: "/archive", element: <AllArchive />, permissions: ["view_archive_public_files"] },
    { path: "/archive/add", element: <AddArchive />, permissions: ["open"] },

    { path: "/sysRoles", element: <SystemRoles />, permissions: ["view_all_role_and_permissions"] },
    { path: "/roles_permissions", element: <RolesAndPermissions />, permissions: ["view_all_role_and_permissions"] },
    { path: "/roles_permissions/PermissionSettings_role", element: <AssignPermissionsToRole />, permissions: ["edit_role_and_permission"] },
    { path: "/roles_permissions/PermissionSettings_employee", element: <AssignPermissionsToEmployee />, permissions: ["edit_role_and_permission"] },
];
