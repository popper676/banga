"use client";

import { useState, useEffect } from "react";

interface Device {
  id: string;
  name: string;
  machineId: string | null;
  remainingSessions: number;
  activated: boolean;
  lastSeen: number | null;
}

export default function ControlCenterPage() {
  const [devices, setDevices] = useState<Device[]>([]);
  const [loading, setLoading] = useState(true);
  const [sessionAmounts, setSessionAmounts] = useState<{ [key: string]: number }>({});
  const [addingSession, setAddingSession] = useState<string | null>(null);

  const fetchDevices = async (): Promise<void> => {
    try {
      const res = await fetch("/api/devices");
      if (!res.ok) {
        throw new Error(`HTTP ${res.status}`);
      }
      const data = await res.json();
      if (data.ok) {
        setDevices(data.devices);
        setSessionAmounts((prev) => {
          const amounts: { [key: string]: number } = { ...prev };
          data.devices.forEach((d: Device) => {
            if (!(d.id in amounts)) {
              amounts[d.id] = 1;
            }
          });
          return amounts;
        });
      }
    } catch (e) {
      console.error("Failed to fetch devices", e);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchDevices();
    const interval = setInterval(fetchDevices, 30000);
    return () => clearInterval(interval);
  }, []);

  const adjustAmount = (deviceId: string, delta: number) => {
    setSessionAmounts((prev) => ({
      ...prev,
      [deviceId]: Math.max(1, (prev[deviceId] || 1) + delta),
    }));
  };

  const addSessions = async (device: Device) => {
    const amount = sessionAmounts[device.id] || 1;
    setAddingSession(device.id);

    try {
      const controller = new AbortController();
      const timeoutId = setTimeout(() => controller.abort(), 30000);

      const res = await fetch(`/api/devices/${device.id}/add-sessions`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ sessions: amount }),
        signal: controller.signal,
      });

      clearTimeout(timeoutId);

      let data: unknown = null;
      try {
        data = await res.json();
      } catch {
        // ignore
      }

      if (!res.ok) {
        const errorData = data as { message?: string; debugId?: string; stage?: string; error?: string };
        alert(
          `HTTP ${res.status}` +
            (errorData?.message ? `\nMessage: ${errorData.message}` : "") +
            (errorData?.debugId ? `\nDebugId: ${errorData.debugId}` : "") +
            (errorData?.stage ? `\nStage: ${errorData.stage}` : "") +
            (errorData?.error ? `\nError: ${errorData.error}` : "")
        );
        return;
      }

      const successData = data as { ok?: boolean; message?: string; debugId?: string; stage?: string; error?: string };
      if (successData?.ok) {
        await fetchDevices();
      } else {
        alert(
          "Failed: " +
            (successData?.message || "Unknown error") +
            (successData?.debugId ? `\nDebugId: ${successData.debugId}` : "") +
            (successData?.stage ? `\nStage: ${successData.stage}` : "") +
            (successData?.error ? `\nError: ${successData.error}` : "")
        );
      }
    } catch (e: unknown) {
      if (e instanceof Error && e.name === 'AbortError') {
        alert("Request timed out. Please try again.");
      } else {
        console.error("Error adding sessions:", e);
        alert("Error adding sessions. Please refresh and try again.");
      }
    } finally {
      setAddingSession(null);
    }
  };

  const getStatusInfo = (device: Device) => {
    if (!device.machineId) {
      return { color: "amber", label: "Pending" };
    }
    const isOnline = device.lastSeen && Date.now() - device.lastSeen < 5 * 60 * 1000;
    if (isOnline) {
      return { color: "matcha", label: "Online" };
    }
    return { color: "gray", label: "Offline" };
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="w-12 h-12 rounded-full border-4 border-matcha-200 border-t-matcha animate-spin"></div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto">
      <div className="mb-8">
        <h1 className="text-2xl md:text-3xl font-bold text-dark">Control Center</h1>
        <p className="text-dark-400 mt-1">Manage sessions for each device</p>
      </div>

      {devices.length === 0 ? (
        <div className="bg-white rounded-3xl shadow-lg border border-dark-100 p-16 text-center">
          <div className="w-20 h-20 mx-auto mb-6 rounded-full bg-dark-100 flex items-center justify-center">
            <svg className="w-10 h-10 text-dark-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
            </svg>
          </div>
          <h3 className="text-xl font-semibold text-dark mb-2">No devices yet</h3>
          <p className="text-dark-400">Add devices from the Devices page first.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
          {devices.map((device) => {
            const status = getStatusInfo(device);
            const amount = sessionAmounts[device.id] || 1;
            const isAdding = addingSession === device.id;

            return (
              <div
                key={device.id}
                className="bg-white rounded-3xl shadow-lg border border-dark-100 overflow-hidden hover:shadow-xl hover:border-matcha-200 transition-all duration-300"
              >
                <div className={`px-6 py-5 ${
                  status.color === "matcha" ? "bg-matcha" :
                  status.color === "amber" ? "bg-amber-500" :
                  "bg-dark-600"
                }`}>
                  <div className="flex items-center gap-4 text-white">
                    <div className="w-12 h-12 rounded-2xl bg-white/20 flex items-center justify-center">
                      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                      </svg>
                    </div>
                    <div className="flex-1 min-w-0">
                      <h3 className="font-bold text-lg truncate">{device.name}</h3>
                      <div className="flex items-center gap-2 text-white/80 text-sm">
                        <span className={`w-2 h-2 rounded-full ${status.color === "matcha" ? "bg-white animate-pulse" : "bg-white/60"}`}></span>
                        {status.label}
                      </div>
                    </div>
                  </div>
                </div>

                <div className="p-6">
                  {!device.machineId && (
                    <div className="mb-6 p-4 bg-amber-50 rounded-2xl border border-amber-200">
                      <div className="flex items-center gap-3 text-amber-700">
                        <svg className="w-5 h-5 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                        </svg>
                        <span className="text-sm font-medium">Waiting for app to connect...</span>
                      </div>
                    </div>
                  )}

                  <div className="text-center mb-6">
                    <div className="text-xs text-dark-400 uppercase tracking-wider font-semibold mb-2">Remaining Sessions</div>
                    <div className="text-5xl font-bold text-dark font-mono">
                      {device.remainingSessions}
                    </div>
                  </div>

                  <div className="bg-dark-50 rounded-2xl p-5 mb-5">
                    <div className="text-xs text-dark-400 text-center uppercase tracking-wider font-semibold mb-4">Add Sessions</div>
                    <div className="flex items-center justify-center gap-6">
                      <button
                        onClick={() => adjustAmount(device.id, -1)}
                        className="w-14 h-14 rounded-full bg-white border-2 border-dark-200 text-dark-600 text-2xl font-bold hover:border-matcha hover:text-matcha transition-colors flex items-center justify-center shadow-sm"
                      >
                        -
                      </button>
                      <div className="text-4xl font-bold text-matcha font-mono w-16 text-center">
                        {amount}
                      </div>
                      <button
                        onClick={() => adjustAmount(device.id, 1)}
                        className="w-14 h-14 rounded-full bg-white border-2 border-dark-200 text-dark-600 text-2xl font-bold hover:border-matcha hover:text-matcha transition-colors flex items-center justify-center shadow-sm"
                      >
                        +
                      </button>
                    </div>
                  </div>

                  <button
                    onClick={() => addSessions(device)}
                    disabled={isAdding}
                    className="w-full py-4 rounded-full bg-matcha text-white font-bold text-lg shadow-matcha hover:shadow-matcha-lg transition-all transform active:scale-98 disabled:opacity-50 flex items-center justify-center gap-3"
                  >
                    {isAdding ? (
                      <div className="w-6 h-6 rounded-full border-2 border-white/30 border-t-white animate-spin"></div>
                    ) : (
                      <>
                        <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                        </svg>
                        ADD SESSIONS
                      </>
                    )}
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
