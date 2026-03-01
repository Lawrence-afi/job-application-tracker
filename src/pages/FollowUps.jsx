import React, { use } from "react";
import {
  ListFilter,
  SendHorizontal,
  ClipboardClock,
  Clock,
  CircleCheck,
} from "lucide-react";
import { useApplicationStore } from "../store/useApplicationStore";
import Sidebar from "../components/layouts/Sidebar";

const TableRow = ({ company, role, status, daysAgo }) => {
  const firstLetter = company.charAt(0).toUpperCase();
  let appliedDate = new Date(daysAgo).getDate() - new Date().getDate();
  console.log(appliedDate);


  return (
    <tr className="border border-t-0 border-solid bg-white border-[#CFD7E7]">
      <td className="p-4.5">
        <div className="flex gap-4 items-center">
          <div className=" font-bold border border-[#E5E7EB] w-10 h-10 flex justify-center items-center rounded-lg ">
            {firstLetter}
          </div>
          <div>
            <p className="font-bold text-sm">
              {company.charAt(0).toUpperCase() + company.slice(1)}
            </p>
            <p className="text-[#4C669A] text-sm">
              {role.charAt(0).toUpperCase() + role.slice(1)}
            </p>
          </div>
        </div>
      </td>
      <td>
        <div className="text-[#1152D4] font-bold bg-[#EFF6FF] text-center rounded-lg max-w-[100.7300033569336px] border  py-1 px-2 text-sm">
          {status}
        </div>
      </td>
      <td>
        <div className="text-[#B45309] font-bold bg-[#FFFBEB] text-center max-w-[137.7300033569336px] border rounded-lg py-1 px-2 text-sm ">
          {appliedDate} day(s) ago
        </div>
      </td>
    </tr>
  );
};

export default function FollowUps() {
  let applications = useApplicationStore((state) => state.applications);
  console.log(applications);

  let averageResponseTime =
    applications.reduce((total, app) => {
      let daysSinceApplied =
        new Date(app.appliedDate).getDate() - new Date().getDate();
      return total + daysSinceApplied;
    }, 0) / applications.length || 0;

  return (
    <div className="md:flex">
      <Sidebar />
      <div className="m-5 md:m-10 grow">
        <h2 className="text-2xl font-bold ">Follow-up Reminders</h2>
        <div className="md:flex justify-between">
          <p className="w-[80%] md:w-auto">
            Applications that haven't had a status change or contact in 7+ days.
          </p>
          <div className="my-5 md:my-0">
            <a
              href=""
              className="inline-flex mr-4 bg-white rounded-lg shadow w-9.5 md:w-[89.27999877929688px] h-9.5 items-center justify-evenly "
            >
              <ListFilter size={14} />{" "}
              <span className="hidden md:inline-block">filter</span>
            </a>
            <a
              href=""
              className="inline-flex mr-4 bg-[#1152D4] w-9.5 rounded-lg shadow  text-white  md:w-[152.2px] h-9.5 items-center justify-evenly"
            >
              <SendHorizontal size={14} />
              <span className="hidden md:inline-block">Compose now</span>
            </a>
          </div>
        </div>
        <div className="md:flex  gap-20">
          <div className="bg-white md:w-[298.6600036621094px] h-27 shadow rounded-lg p-2.5 mb-10 md:mb-0">
            <p className="text-[#4C669A] text-[14px] flex items-center">
              {" "}
              <ClipboardClock size={14} className="mr-1" />
              Pending Actions
            </p>
            <p className="text-[32px] font-bold"> {applications.length}</p>
          </div>

          <div className="bg-white  md:w-[298.6600036621094px] h-27 shadow rounded-lg p-2.5 mb-10 md:mb-0">
            <p className="text-[#4C669A] text-[14px] flex items-center">
              <Clock size={14} className="mr-1" />
              Avg. Response Time
            </p>
            <p className="text-[32px] font-bold">
              {" "}
              {averageResponseTime.toFixed()} day(s)
            </p>
          </div>

          <div className="bg-white md:w-[298.6600036621094px] h-27 shadow rounded-lg p-2.5 mb-10 md:mb-0">
            <p className="text-[#4C669A] text-[14px] flex items-center">
              <CircleCheck size={14} className="mr-1" />
              Weekly Goal
            </p>
            <p className="text-[32px] font-bold inline-block">
              {applications.length}{" "}
            </p>
            <p className="text-[32px] inline-block text-[#4C669A] opacity-30 font-bold">
              {" "}
              /5
            </p>
            <a
              href=""
              className="text-[#16A34A] p-2 bg-[#DCFCE7] rounded-xl font-bold ml-5"
            >
              {" "}
              On wrack
            </a>
          </div>
        </div>

        {/* table seciton  */}
        <div className=" overflow-scroll md:w-full md:overflow-auto">
          <table className="w-full mt-20 rounded-2xl">
            <thead className="bg-[#F8F9FC] text-[#4C669A]  font-bold  text-[12px] -50 border border-[#CFD7E7]">
              <td className="py-4.5 pl-6 min-w-[277.799px] md:w-[277.799px]">
                COMPANY & ROLE
              </td>
              <td className="py-4.5 min-w-[138.88999938964844px] md:w-[138.88999938964844px]">
                STATUS
              </td>
              <td className="py-4.5">LAST UPDATED</td>
            </thead>
            <tbody>
              {applications.length === 0 && (
                <tr>
                  <td colSpan={3} className="text-center py-10 text-[#4C669A]">
                    No pending follow-ups! Great work!
                  </td>
                </tr>
              )}
              {applications.map((app) => (
                <TableRow
                  key={app.id}
                  company={app.company}
                  role={app.role}
                  status={app.status}
                  daysAgo={app.appliedDate}
                />
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
