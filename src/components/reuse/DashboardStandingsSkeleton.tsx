import React from "react";
import { HiUsers } from "react-icons/hi2";

const DashboardStandingsSkeleton = () => {
    return (
        <div className="flex flex-col gap-y-3 rounded-lg border-2 border-[#BABABA] p-4">
            <div className="skeleton flex h-5 items-center gap-x-2 font-bold text-[#373737]"></div>
            <h2 className="skeleton h-5 text-3xl font-bold"></h2>
            <div className="flex justify-between">
                <div className="skeleton h-5 text-[#BABABA]"></div>
                <div className="skeleton h-5 rounded-md px-6 py-2 font-bold"></div>
            </div>
        </div>
    );
};

export default DashboardStandingsSkeleton;
