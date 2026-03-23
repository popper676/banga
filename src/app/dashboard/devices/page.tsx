"use client";

import { useState, useEffect } from "react";

interface Device {
  id: string;
  name: string;
  machineId: string | null;
  remainingSessions: number;
  activated: boolean;
  createdAt: number;
  lastSeen: number | null;
}

export default function DevicesPage() {
  const [devices, setDevices] = useState<Device[]>([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [editDevice, setEditDevice] = useState<Device | null>(null);
  const [formData, setFormData] = useState({ name: "", sessions: 100 });
  const [saving, setSaving] = useState(false);

  const fetchDevices = async () => {
    try {
      const res = await fetch("/api/devices", {
        cache: 'no-store',
        headers: {
          'Cache-Control': 'no-cache',
        }
      });
      const data = await res.json();
      if (data.ok) {
        setDevices(data.devices);
      }
    } catch (e) {
      console.error("Failed to fetch devices", e);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchDevices();
  }, []);

  const openAddModal = () => {
    setEditDevice(null);
    setFormData({ name: "", sessions: 100 });
    setShowModal(true);
  };

  const openEditModal = (device: Device) => {
    setEditDevice(device);
    setFormData({ name: device.name, sessions: device.remainingSessions });
    setShowModal(true);
  };

  const handleSave = async () => {
    if (!formData.name.trim()) {
      alert("Device name is required");
      return;
    }

    setSaving(true);
    try {
      const url = editDevice ? `/api/devices/${editDevice.id}` : "/api/devices";
      const method = editDevice ? "PUT" : "POST";

      const res = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: formData.name,
          remainingSessions: formData.sessions,
        }),
      });

      const data = await res.json();
      if (data.ok) {
        setShowModal(false);
        fetchDevices();
      } else {
        alert("Failed: " + data.message);
      }
    } catch (e) {
      alert("Error saving device");
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (device: Device) => {
    if (!confirm(`Are you sure you want to delete "${device.name}"?`)) return;

    try {
      const res = await fetch(`/api/devices/${device.id}`, { method: "DELETE" });
      const data = await res.json();
      if (data.ok) {
        fetchDevices();
      } else {
        alert("Failed: " + data.message);
      }
    } catch (e) {
      alert("Error deleting device");
    }
  };

  const resetMachine = async (device: Device) => {
    if (!confirm(`Reset machine binding for "${device.name}"? This device will need to be re-activated.`)) return;

    try {
      const res = await fetch(`/api/devices/${device.id}/reset`, { method: "POST" });
      const data = await res.json();
      if (data.ok) {
        fetchDevices();
      } else {
        alert("Failed: " + data.message);
      }
    } catch (e) {
      alert("Error resetting machine");
    }
  };

  const getStatusBadge = (device: Device) => {
    if (!device.machineId) {
      return (
        <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold bg-amber-100 text-amber-700">
          <span className="w-2 h-2 rounded-full bg-amber-500"></span>
          Pending
        </span>
      );
    }

    const isOnline = device.lastSeen && Date.now() - device.lastSeen < 5 * 60 * 1000;
    if (isOnline) {
      return (
        <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold bg-matcha-100 text-matcha-700">
          <span className="w-2 h-2 rounded-full bg-matcha animate-pulse"></span>
          Online
        </span>
      );
    }
    return (
      <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold bg-dark-100 text-dark-600">
        <span className="w-2 h-2 rounded-full bg-dark-400"></span>
        Offline
      </span>
    );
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
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-8">
        <div>
          <h1 className="text-2xl md:text-3xl font-bold text-dark">Devices</h1>
          <p className="text-dark-400 mt-1">Manage your photobooth devices</p>
        </div>
        <button
          onClick={openAddModal}
          className="flex items-center gap-2 bg-matcha text-white px-6 py-3 rounded-full font-semibold shadow-matcha hover:shadow-matcha-lg transition-all transform hover:-translate-y-0.5"
        >
          <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
          </svg>
          Add Device
        </button>
      </div>

      <div className="bg-white rounded-3xl shadow-lg border border-dark-100 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="bg-dark-50 border-b border-dark-100">
                <th className="text-left px-6 py-4 text-sm font-semibold text-dark-600 uppercase tracking-wider">Name</th>
                <th className="text-left px-6 py-4 text-sm font-semibold text-dark-600 uppercase tracking-wider hidden md:table-cell">Machine ID</th>
                <th className="text-left px-6 py-4 text-sm font-semibold text-dark-600 uppercase tracking-wider">Sessions</th>
                <th className="text-left px-6 py-4 text-sm font-semibold text-dark-600 uppercase tracking-wider">Status</th>
                <th className="text-right px-6 py-4 text-sm font-semibold text-dark-600 uppercase tracking-wider">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-dark-100">
              {devices.length === 0 ? (
                <tr>
                  <td colSpan={5} className="text-center py-16">
                    <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-dark-100 flex items-center justify-center">
                      <svg className="w-8 h-8 text-dark-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                      </svg>
                    </div>
                    <p className="text-dark-500 font-medium">No devices yet</p>
                    <p className="text-dark-400 text-sm mt-1">Click "Add Device" to get started</p>
                  </td>
                </tr>
              ) : (
                devices.map((device) => (
                  <tr key={device.id} className="hover:bg-dark-50/50 transition-colors">
                    <td className="px-6 py-5">
                      <div className="font-semibold text-dark">{device.name}</div>
                    </td>
                    <td className="px-6 py-5 hidden md:table-cell">
                      <code className="text-sm bg-dark-100 px-3 py-1.5 rounded-lg text-dark-600 font-mono">
                        {device.machineId ? device.machineId.substring(0, 16) : "Waiting..."}
                      </code>
                    </td>
                    <td className="px-6 py-5">
                      <span className="font-mono text-xl font-bold text-dark">{device.remainingSessions}</span>
                    </td>
                    <td className="px-6 py-5">{getStatusBadge(device)}</td>
                    <td className="px-6 py-5">
                      <div className="flex items-center justify-end gap-1">
                        <button
                          onClick={() => openEditModal(device)}
                          className="p-2.5 text-dark-400 hover:text-matcha hover:bg-matcha-100 rounded-full transition-colors"
                          title="Edit"
                        >
                          <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                          </svg>
                        </button>
                        {device.machineId && (
                          <button
                            onClick={() => resetMachine(device)}
                            className="p-2.5 text-dark-400 hover:text-amber-600 hover:bg-amber-100 rounded-full transition-colors"
                            title="Reset Machine Binding"
                          >
                            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                            </svg>
                          </button>
                        )}
                        <button
                          onClick={() => handleDelete(device)}
                          className="p-2.5 text-dark-400 hover:text-red-600 hover:bg-red-100 rounded-full transition-colors"
                          title="Delete"
                        >
                          <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                          </svg>
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {showModal && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-3xl p-8 w-full max-w-md shadow-2xl">
            <h2 className="text-2xl font-bold text-dark mb-6">
              {editDevice ? "Edit Device" : "Add New Device"}
            </h2>

            <div className="space-y-5">
              <div>
                <label className="block text-sm font-medium text-dark-600 mb-2">Device Name</label>
                <input
                  type="text"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  placeholder="e.g., Seoul Store"
                  className="w-full px-4 py-3.5 rounded-2xl border-2 border-dark-200 focus:border-matcha focus:ring-4 focus:ring-matcha/20 outline-none transition-all text-dark"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-dark-600 mb-2">Initial Sessions</label>
                <input
                  type="number"
                  value={formData.sessions}
                  onChange={(e) => setFormData({ ...formData, sessions: parseInt(e.target.value) || 0 })}
                  min={0}
                  className="w-full px-4 py-3.5 rounded-2xl border-2 border-dark-200 focus:border-matcha focus:ring-4 focus:ring-matcha/20 outline-none transition-all text-dark"
                />
              </div>
            </div>

            <div className="flex gap-3 mt-8">
              <button
                onClick={() => setShowModal(false)}
                className="flex-1 px-6 py-3.5 rounded-full border-2 border-dark-200 text-dark-600 font-semibold hover:bg-dark-100 transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={handleSave}
                disabled={saving}
                className="flex-1 px-6 py-3.5 rounded-full bg-matcha text-white font-semibold shadow-matcha hover:shadow-matcha-lg transition-all disabled:opacity-50"
              >
                {saving ? "Saving..." : "Save"}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
