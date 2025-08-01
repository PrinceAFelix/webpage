import { useEffect, useRef, useState } from "react";
import "./App.css";
import type { Ticket } from "./types/Ticket";
import ReactMarkdown from "react-markdown";

const dummyTickets: Ticket[] = [
  {
    id: 1,
    subject: "Login not working",
    status: "Open",
    createdAt: "2025-08-01"
  },
  {
    id: 2,
    subject: "Bug in dashboard",
    status: "In Progress",
    createdAt: "2025-07-30"
  },
  {
    id: 3,
    subject: "Feature request: Dark Mode",
    status: "Closed",
    createdAt: "2025-07-28"
  },
  { id: 4, subject: "Payment issue", status: "Open", createdAt: "2025-08-01" }
];

export interface Logs {
  id: number;
  message: string;
  timestamp: string;
}

export const sampleLogs: Logs[] = [
  { id: 1, message: "Server initialized successfully", timestamp: "12:00:01" },
  {
    id: 2,
    message: "Connected to MongoDB at localhost:27017",
    timestamp: "12:00:03"
  },
  { id: 3, message: "Cache miss for key user:102", timestamp: "12:00:05" },
  {
    id: 4,
    message: "API request received: GET /api/users",
    timestamp: "12:00:07"
  },
  { id: 5, message: "Request processed in 125ms", timestamp: "12:00:09" },
  { id: 6, message: "Failed to fetch user profile", timestamp: "12:00:10" },
  { id: 7, message: "Retrying request to external API", timestamp: "12:00:11" },
  {
    id: 8,
    message: "User login successful for user: admin",
    timestamp: "12:00:12"
  },
  { id: 9, message: "Token issued for session #2341", timestamp: "12:00:13" },
  { id: 10, message: "Error writing to log file", timestamp: "12:00:14" },
  { id: 11, message: "Disconnected from database", timestamp: "12:00:15" },
  { id: 12, message: "Reconnected to database", timestamp: "12:00:16" },
  { id: 13, message: "Memory usage at 72%", timestamp: "12:00:17" },
  {
    id: 14,
    message: "New message received from client",
    timestamp: "12:00:18"
  },
  { id: 15, message: "Admin settings updated", timestamp: "12:00:19" },
  { id: 16, message: "Job queued: send-emails", timestamp: "12:00:20" },
  { id: 17, message: "Job processed: send-emails", timestamp: "12:00:22" },
  {
    id: 18,
    message: "User registered: johndoe@example.com",
    timestamp: "12:00:23"
  },
  { id: 19, message: "Password reset requested", timestamp: "12:00:24" },
  { id: 20, message: "SMS verification sent", timestamp: "12:00:25" },
  {
    id: 21,
    message: "Image uploaded to /uploads/banner.png",
    timestamp: "12:00:26"
  },
  {
    id: 22,
    message: "Permission updated for user: editor",
    timestamp: "12:00:27"
  },
  {
    id: 23,
    message: "Logout successful for user: admin",
    timestamp: "12:00:28"
  },
  { id: 24, message: "Health check passed", timestamp: "12:00:29" },
  { id: 25, message: "Error: Invalid API token", timestamp: "12:00:30" },
  { id: 26, message: "File deleted: /tmp/debug.log", timestamp: "12:00:31" },
  { id: 27, message: "Service worker registered", timestamp: "12:00:32" },
  {
    id: 28,
    message: "Client disconnected unexpectedly",
    timestamp: "12:00:33"
  },
  { id: 29, message: "Restarting background job", timestamp: "12:00:34" },
  { id: 30, message: "Warning: High CPU usage", timestamp: "12:00:35" },
  { id: 31, message: "Connection pool resized to 15", timestamp: "12:00:36" },
  { id: 32, message: "Reindexing documents", timestamp: "12:00:37" },
  { id: 33, message: "Backup started", timestamp: "12:00:38" },
  { id: 34, message: "Backup completed", timestamp: "12:00:39" },
  { id: 35, message: "API rate limit exceeded", timestamp: "12:00:40" },
  { id: 36, message: "Session timeout for user: guest", timestamp: "12:00:41" },
  { id: 37, message: "Payment webhook received", timestamp: "12:00:42" },
  { id: 38, message: "Stripe customer created", timestamp: "12:00:43" },
  { id: 39, message: "Invoice generated", timestamp: "12:00:44" },
  { id: 40, message: "Invoice emailed to client", timestamp: "12:00:45" },
  { id: 41, message: "PDF report exported", timestamp: "12:00:46" },
  { id: 42, message: "Report download started", timestamp: "12:00:47" },
  { id: 43, message: "Client error: 404 Not Found", timestamp: "12:00:48" },
  { id: 44, message: "Client error: 401 Unauthorized", timestamp: "12:00:49" },
  { id: 45, message: "System clock synchronized", timestamp: "12:00:50" },
  { id: 46, message: "Environment variables loaded", timestamp: "12:00:51" },
  { id: 47, message: "Dependency updates detected", timestamp: "12:00:52" },
  { id: 48, message: "Deployment pipeline triggered", timestamp: "12:00:53" },
  { id: 49, message: "New version deployed: v1.2.5", timestamp: "12:00:54" },
  { id: 50, message: "Cleanup complete", timestamp: "12:00:55" }
];

function App() {
  const [filter, setFilter] = useState({
    filterNumber: -1,
    filterBy: ""
  });

  const [text, setText] = useState("# Hello World");
  const [previewMode, setPreviewMode] = useState(false);
  const [visibleCount, setVisibleCount] = useState(1);
  const containerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (visibleCount >= sampleLogs.length) return;

    const timer = setTimeout(() => {
      setVisibleCount((count) => count + 1);
    }, 1000);

    return () => clearTimeout(timer);
  }, [visibleCount]);

  useEffect(() => {
    if (containerRef.current) {
      containerRef.current.scrollTop = containerRef.current.scrollHeight;
    }
  }, [visibleCount]);

  const _handleFilterChange = (filterNumber: number, filterBy: string) => {
    setFilter((prev) => ({
      ...prev,
      filterNumber: prev.filterNumber === filterNumber ? -1 : filterNumber,
      filterBy: prev.filterNumber === filterNumber ? "" : filterBy
    }));
  };

  return (
    <div className="flex flex-col gap-10 p-10 w-screen min-h-screen bg-gray-100">
      <h1 className="font-bold text-gray-800 ">Dashboard</h1>
      <div className=" rounded-lg ">
        <h2 className="text-center text-3xl text-left py-4">Tickets</h2>

        <div className="w-full max-w-4xl mx-auto bg-white shadow-md rounded-lg">
          <div className="grid grid-cols-3 gap-3 bg-gray-300 rounded-t-lg text-center">
            <span
              className={`${
                filter.filterNumber == 1 && "bg-blue-700 text-white"
              }  text-gray-700 p-2 rounded cursor-pointer select-none `}
              onClick={() => _handleFilterChange(1, "Open")}
            >
              Open
            </span>
            <span
              className={`${
                filter.filterNumber == 2 && "bg-blue-700 text-white"
              } "bg-gray-200"  text-gray-700 p-2 rounded cursor-pointer select-none`}
              onClick={() => _handleFilterChange(2, "In Progress")}
            >
              In Progress
            </span>
            <span
              className={`${
                filter.filterNumber == 3 && "bg-blue-700 text-white"
              } text-gray-700 p-2 rounded cursor-pointer select-none `}
              onClick={() => _handleFilterChange(3, "Closed")}
            >
              Closed
            </span>
          </div>
          <div className="">
            <table className="min-w-full table-auto text-sm">
              <thead>
                <tr className="bg-gray-200">
                  <th className="p-2 border">ID</th>
                  <th className="p-2 border">Subject</th>
                  <th className="p-2 border">Status</th>
                  <th className="p-2 border">Created At</th>
                </tr>
              </thead>
              <tbody>
                {dummyTickets
                  .filter(
                    (ticket) =>
                      filter.filterNumber === -1 ||
                      ticket.status === filter.filterBy
                  )
                  .map((ticket) => (
                    <tr key={ticket.id} className="hover:bg-gray-100">
                      <td className="p-2 border">{ticket.id}</td>
                      <td className="p-2 border">{ticket.subject}</td>
                      <td className="p-2 border">{ticket.status}</td>
                      <td className="p-2 border">{ticket.createdAt}</td>
                    </tr>
                  ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
      <div className="bg-white shadow-md rounded-lg p-5">
        <h2 className=" text-left text-3xl">Markdown Editor</h2>
        <div className="mt-5 max-w-md mx-auto">
          <div className="flex mb-2 gap-5">
            <button
              className={`px-4 py-1 rounded ${
                !previewMode ? "bg-blue-500 text-white" : "bg-gray-200"
              }`}
              onClick={() => setPreviewMode(false)}
            >
              Edit
            </button>
            <button
              className={`px-4 py-1 rounded ${
                previewMode ? "bg-blue-500 text-white" : "bg-gray-200"
              }`}
              onClick={() => setPreviewMode(true)}
            >
              Preview
            </button>
          </div>

          {!previewMode ? (
            <textarea
              className="w-full h-30 p-2 border border-gray-300 rounded"
              value={text}
              onChange={(e) => setText(e.target.value)}
            />
          ) : (
            <div className="prose border border-gray-300 rounded p-4 bg-white text-align-left">
              <ReactMarkdown>{text}</ReactMarkdown>
            </div>
          )}
        </div>
      </div>
      <div className="  bg-white shadow-md rounded-lg p-5">
        <h2 className=" text-left text-3xl">Live logs</h2>
        <div
          className="mt-5 max-w-md mx-auto overflow-auto h-50 text-xs"
          ref={containerRef}
        >
          {sampleLogs.slice(0, visibleCount).map((log) => (
            <div key={log.id} className="flex justify-between p-2 ">
              <span>{log.id}</span>
              <span>{log.message}</span>
              <span>{log.timestamp}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default App;
