"use client";

import { useEffect, useState } from "react";

export default function SettingsPage() {
  const [notifications, setNotifications] = useState(true);
  const [darkMode, setDarkMode] = useState(true);
  const [units, setUnits] = useState("metric");
  const [orgName, setOrgName] = useState("Acme Sustainability Corp");
  const [email, setEmail] = useState("climate@acme.com");
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    try {
      const stored = localStorage.getItem("climateai-settings");
      if (stored) {
        const preferences = JSON.parse(stored);
        if (typeof preferences.orgName === "string") setOrgName(preferences.orgName);
        if (typeof preferences.email === "string") setEmail(preferences.email);
        if (typeof preferences.notifications === "boolean") setNotifications(preferences.notifications);
        if (typeof preferences.darkMode === "boolean") setDarkMode(preferences.darkMode);
        if (preferences.units === "metric" || preferences.units === "imperial") setUnits(preferences.units);
      }
    } catch {
      localStorage.removeItem("climateai-settings");
    }
  }, []);

  const handleSave = () => {
    localStorage.setItem("climateai-settings", JSON.stringify({
      orgName, email, notifications, darkMode, units
    }));
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  return (
    <div className="mx-auto max-w-3xl px-4 py-8 sm:px-6 lg:px-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-white">Settings</h1>
        <p className="mt-1 text-slate-400">
          Manage your organization profile and preferences
        </p>
      </div>

      <div className="space-y-6">
        {/* Profile */}
        <div className="rounded-2xl border border-border bg-card p-6">
          <h2 className="mb-4 text-lg font-semibold text-white">
            Organization Profile
          </h2>
          <div className="space-y-4">
            <div>
              <label className="mb-1 block text-sm text-slate-400">
                Organization Name
              </label>
              <input
                type="text"
                value={orgName}
                onChange={(e) => setOrgName(e.target.value)}
                className="w-full rounded-lg border border-border bg-slate-900 px-3 py-2 text-white outline-none focus:border-green-500"
              />
            </div>
            <div>
              <label className="mb-1 block text-sm text-slate-400">
                Primary Contact Email
              </label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full rounded-lg border border-border bg-slate-900 px-3 py-2 text-white outline-none focus:border-green-500"
              />
            </div>
          </div>
        </div>

        {/* Preferences */}
        <div className="rounded-2xl border border-border bg-card p-6">
          <h2 className="mb-4 text-lg font-semibold text-white">Preferences</h2>
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <div className="font-medium text-white">Email Notifications</div>
                <div className="text-sm text-muted">
                  Receive alerts for anomalies and report readiness
                </div>
              </div>
              <button
                onClick={() => setNotifications(!notifications)}
                className={`relative h-6 w-11 rounded-full transition ${
                  notifications ? "bg-green-500" : "bg-slate-600"
                }`}
              >
                <span
                  className={`absolute top-0.5 left-0.5 h-5 w-5 rounded-full bg-white transition ${
                    notifications ? "translate-x-5" : ""
                  }`}
                />
              </button>
            </div>
            <div className="flex items-center justify-between">
              <div>
                <div className="font-medium text-white">Dark Mode</div>
                <div className="text-sm text-muted">
                  Always-on dark theme for low eye strain
                </div>
              </div>
              <button
                onClick={() => setDarkMode(!darkMode)}
                className={`relative h-6 w-11 rounded-full transition ${
                  darkMode ? "bg-green-500" : "bg-slate-600"
                }`}
              >
                <span
                  className={`absolute top-0.5 left-0.5 h-5 w-5 rounded-full bg-white transition ${
                    darkMode ? "translate-x-5" : ""
                  }`}
                />
              </button>
            </div>
            <div>
              <label className="mb-1 block text-sm text-slate-400">
                Units System
              </label>
              <select
                value={units}
                onChange={(e) => setUnits(e.target.value)}
                className="w-full rounded-lg border border-border bg-slate-900 px-3 py-2 text-white outline-none focus:border-green-500"
              >
                <option value="metric">Metric (tCO₂e, MWh)</option>
                <option value="imperial">Imperial</option>
              </select>
            </div>
          </div>
        </div>

        <button onClick={handleSave} className="btn-primary w-full justify-center sm:w-auto">
          {saved ? "✓ Saved" : "Save Changes"}
        </button>
      </div>
    </div>
  );
}
