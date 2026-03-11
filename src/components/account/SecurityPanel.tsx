"use client";
import { useState } from "react";
import { motion } from "framer-motion";
import { Shield, Smartphone, Monitor, Tablet, MapPin, Clock, LogOut, Trash2, Download, Eye, EyeOff } from "lucide-react";

interface ActiveSession {
  id: string;
  device: string;
  deviceType: "mobile" | "desktop" | "tablet";
  browser: string;
  location: string;
  ipAddress: string;
  lastActive: string;
  isCurrent: boolean;
}

interface ConnectedAccount {
  id: string;
  provider: "google" | "facebook";
  email: string;
  connectedAt: string;
}

interface SecurityAlert {
  id: string;
  type: "failed_login" | "password_change" | "session_logout";
  message: string;
  timestamp: string;
  location: string;
}

interface SecurityPanelProps {
  initialSessions: ActiveSession[];
  initialConnectedAccounts: ConnectedAccount[];
  initialAlerts: SecurityAlert[];
}

export default function SecurityPanel({ 
  initialSessions, 
  initialConnectedAccounts,
  initialAlerts 
}: SecurityPanelProps) {
  const [sessions, setSessions] = useState<ActiveSession[]>(initialSessions);
  const [connectedAccounts, setConnectedAccounts] = useState<ConnectedAccount[]>(initialConnectedAccounts);
  const [privacySettings, setPrivacySettings] = useState({
    dataSharing: true,
    marketingConsent: false,
    thirdPartySharing: false,
  });
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [deleteConfirmation, setDeleteConfirmation] = useState("");
  const [otpCode, setOtpCode] = useState("");
  const [showAlerts, setShowAlerts] = useState(false);

  const getDeviceIcon = (type: string) => {
    switch (type) {
      case "mobile":
        return <Smartphone className="w-5 h-5" />;
      case "tablet":
        return <Tablet className="w-5 h-5" />;
      default:
        return <Monitor className="w-5 h-5" />;
    }
  };

  const handleLogoutSession = (sessionId: string) => {
    setSessions(sessions.filter(s => s.id !== sessionId));
    // Mock success notification
    alert("Session logged out successfully");
  };

  const handleLogoutAllDevices = () => {
    const currentSession = sessions.find(s => s.isCurrent);
    setSessions(currentSession ? [currentSession] : []);
    alert("All other devices have been logged out");
  };

  const handleDisconnectAccount = (accountId: string) => {
    setConnectedAccounts(connectedAccounts.filter(a => a.id !== accountId));
    alert("Account disconnected successfully");
  };

  const handleExportData = () => {
    // Mock data export
    alert("Your data export has been initiated. You will receive a download link via email within 5 minutes.");
  };

  const handleDeleteAccount = () => {
    if (deleteConfirmation !== "DELETE" || otpCode !== "123456") {
      alert("Please enter DELETE and the correct OTP code (123456)");
      return;
    }
    alert("Account deletion request submitted. You will receive a confirmation email.");
    setShowDeleteModal(false);
  };

  const handlePrivacyChange = (key: keyof typeof privacySettings) => {
    setPrivacySettings({ ...privacySettings, [key]: !privacySettings[key] });
  };

  return (
    <div className="space-y-6">
      {/* Active Sessions */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-white rounded-xl shadow-sm p-6"
      >
        <div className="flex items-center justify-between mb-4">
          <div>
            <h3 className="font-heading text-lg font-semibold text-text">Active Sessions</h3>
            <p className="text-sm text-muted mt-1">Manage devices where you're currently logged in</p>
          </div>
          {sessions.length > 1 && (
            <button
              onClick={handleLogoutAllDevices}
              className="text-sm font-semibold text-error hover:underline"
            >
              Log out all devices
            </button>
          )}
        </div>

        <div className="space-y-3">
          {sessions.map((session) => (
            <div
              key={session.id}
              className="flex items-start gap-4 p-4 rounded-lg border border-border-light hover:border-cta/30 transition-colors"
            >
              <div className="w-10 h-10 rounded-full bg-bg flex items-center justify-center text-text">
                {getDeviceIcon(session.deviceType)}
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 mb-1">
                  <p className="font-semibold text-text">{session.device}</p>
                  {session.isCurrent && (
                    <span className="inline-flex items-center px-2 py-0.5 rounded-full text-xs font-semibold bg-cta/10 text-cta">
                      Current session
                    </span>
                  )}
                </div>
                <p className="text-sm text-muted">{session.browser}</p>
                <div className="flex items-center gap-4 mt-2 text-xs text-muted">
                  <span className="flex items-center gap-1">
                    <MapPin className="w-3 h-3" />
                    {session.location}
                  </span>
                  <span className="flex items-center gap-1">
                    <Clock className="w-3 h-3" />
                    {session.lastActive}
                  </span>
                </div>
                <p className="text-xs text-muted mt-1">IP: {session.ipAddress}</p>
              </div>
              {!session.isCurrent && (
                <button
                  onClick={() => handleLogoutSession(session.id)}
                  className="flex items-center gap-1 text-sm font-semibold text-error hover:underline"
                >
                  <LogOut className="w-4 h-4" />
                  Log out
                </button>
              )}
            </div>
          ))}
        </div>
      </motion.div>

      {/* Connected Social Accounts */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="bg-white rounded-xl shadow-sm p-6"
      >
        <div className="mb-4">
          <h3 className="font-heading text-lg font-semibold text-text">Connected Accounts</h3>
          <p className="text-sm text-muted mt-1">Manage your social login connections</p>
        </div>

        <div className="space-y-3">
          {connectedAccounts.length > 0 ? (
            connectedAccounts.map((account) => (
              <div
                key={account.id}
                className="flex items-center justify-between p-4 rounded-lg border border-border-light"
              >
                <div className="flex items-center gap-3">
                  <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
                    account.provider === "google" ? "bg-red-50" : "bg-blue-50"
                  }`}>
                    {account.provider === "google" ? (
                      <span className="text-xl">G</span>
                    ) : (
                      <span className="text-xl">f</span>
                    )}
                  </div>
                  <div>
                    <p className="font-semibold text-text capitalize">{account.provider}</p>
                    <p className="text-sm text-muted">{account.email}</p>
                    <p className="text-xs text-muted">Connected {account.connectedAt}</p>
                  </div>
                </div>
                <button
                  onClick={() => handleDisconnectAccount(account.id)}
                  className="text-sm font-semibold text-error hover:underline"
                >
                  Disconnect
                </button>
              </div>
            ))
          ) : (
            <p className="text-sm text-muted text-center py-4">No connected accounts</p>
          )}
        </div>
      </motion.div>

      {/* Privacy Settings */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="bg-white rounded-xl shadow-sm p-6"
      >
        <div className="mb-4">
          <h3 className="font-heading text-lg font-semibold text-text">Privacy Settings</h3>
          <p className="text-sm text-muted mt-1">Control how your data is used</p>
        </div>

        <div className="space-y-4">
          <label className="flex items-start gap-3 cursor-pointer">
            <input
              type="checkbox"
              checked={privacySettings.dataSharing}
              onChange={() => handlePrivacyChange("dataSharing")}
              className="mt-1 w-4 h-4 rounded border-border-light text-cta focus:ring-cta cursor-pointer"
            />
            <div>
              <p className="font-semibold text-text">Data Sharing</p>
              <p className="text-sm text-muted">Allow us to share your data with our partners to improve your experience</p>
            </div>
          </label>

          <label className="flex items-start gap-3 cursor-pointer">
            <input
              type="checkbox"
              checked={privacySettings.marketingConsent}
              onChange={() => handlePrivacyChange("marketingConsent")}
              className="mt-1 w-4 h-4 rounded border-border-light text-cta focus:ring-cta cursor-pointer"
            />
            <div>
              <p className="font-semibold text-text">Marketing Communications</p>
              <p className="text-sm text-muted">Receive promotional emails and special offers</p>
            </div>
          </label>

          <label className="flex items-start gap-3 cursor-pointer">
            <input
              type="checkbox"
              checked={privacySettings.thirdPartySharing}
              onChange={() => handlePrivacyChange("thirdPartySharing")}
              className="mt-1 w-4 h-4 rounded border-border-light text-cta focus:ring-cta cursor-pointer"
            />
            <div>
              <p className="font-semibold text-text">Third-Party Data Sharing</p>
              <p className="text-sm text-muted">Allow third-party services to access your data for analytics</p>
            </div>
          </label>
        </div>

        <button className="mt-6 px-6 py-2 rounded-full bg-cta text-white font-semibold hover:bg-cta-hover transition-colors">
          Save Privacy Settings
        </button>
      </motion.div>

      {/* Data Export */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="bg-white rounded-xl shadow-sm p-6"
      >
        <div className="mb-4">
          <h3 className="font-heading text-lg font-semibold text-text">Export Your Data</h3>
          <p className="text-sm text-muted mt-1">Download a copy of all your data (GDPR compliance)</p>
        </div>

        <div className="flex items-start gap-4 p-4 rounded-lg bg-bg">
          <Download className="w-5 h-5 text-cta flex-shrink-0 mt-0.5" />
          <div className="flex-1">
            <p className="text-sm text-text mb-2">
              Request a complete export of your personal data including profile information, booking history, preferences, and communication logs.
            </p>
            <p className="text-xs text-muted">
              You'll receive a download link via email within 5 minutes.
            </p>
          </div>
        </div>

        <button
          onClick={handleExportData}
          className="mt-4 px-6 py-2 rounded-full bg-cta text-white font-semibold hover:bg-cta-hover transition-colors"
        >
          Download My Data
        </button>
      </motion.div>

      {/* Security Alerts */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
        className="bg-white rounded-xl shadow-sm p-6"
      >
        <div className="flex items-center justify-between mb-4">
          <div>
            <h3 className="font-heading text-lg font-semibold text-text">Security Alert History</h3>
            <p className="text-sm text-muted mt-1">Recent security events on your account</p>
          </div>
          <button
            onClick={() => setShowAlerts(!showAlerts)}
            className="flex items-center gap-1 text-sm font-semibold text-cta hover:underline"
          >
            {showAlerts ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
            {showAlerts ? "Hide" : "Show"}
          </button>
        </div>

        {showAlerts && (
          <div className="space-y-2">
            {initialAlerts.map((alert) => (
              <div
                key={alert.id}
                className="flex items-start gap-3 p-3 rounded-lg bg-bg"
              >
                <Shield className="w-4 h-4 text-muted flex-shrink-0 mt-0.5" />
                <div className="flex-1 min-w-0">
                  <p className="text-sm text-text">{alert.message}</p>
                  <div className="flex items-center gap-3 mt-1 text-xs text-muted">
                    <span>{alert.timestamp}</span>
                    <span>•</span>
                    <span>{alert.location}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </motion.div>

      {/* Account Deletion */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
        className="bg-white rounded-xl shadow-sm p-6 border-2 border-error/20"
      >
        <div className="mb-4">
          <h3 className="font-heading text-lg font-semibold text-error">Delete Account</h3>
          <p className="text-sm text-muted mt-1">Permanently delete your account and all associated data</p>
        </div>

        <div className="p-4 rounded-lg bg-error/5 border border-error/20 mb-4">
          <p className="text-sm text-text font-semibold mb-2">⚠️ Warning: This action cannot be undone</p>
          <ul className="text-sm text-muted space-y-1 list-disc list-inside">
            <li>Your profile and personal data will be permanently deleted</li>
            <li>All saved preferences and settings will be lost</li>
            <li>Booking history will be anonymized for legal compliance</li>
            <li>You will be logged out from all devices</li>
          </ul>
        </div>

        <button
          onClick={() => setShowDeleteModal(true)}
          className="px-6 py-2 rounded-full bg-error text-white font-semibold hover:bg-error/90 transition-colors"
        >
          <Trash2 className="w-4 h-4 inline mr-2" />
          Delete My Account
        </button>
      </motion.div>

      {/* Delete Account Modal */}
      {showDeleteModal && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-white rounded-xl shadow-xl max-w-md w-full p-6"
          >
            <h3 className="font-heading text-xl font-semibold text-error mb-4">
              Confirm Account Deletion
            </h3>

            <p className="text-sm text-muted mb-4">
              This action is permanent and cannot be undone. Please confirm by typing <strong>DELETE</strong> and entering the OTP code sent to your email.
            </p>

            <div className="space-y-4">
              <div>
                <label className="block text-sm font-semibold text-text mb-2">
                  Type DELETE to confirm
                </label>
                <input
                  type="text"
                  value={deleteConfirmation}
                  onChange={(e) => setDeleteConfirmation(e.target.value)}
                  placeholder="DELETE"
                  className="w-full px-4 py-2 rounded-lg border border-border-light focus:outline-none focus:ring-2 focus:ring-error"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-text mb-2">
                  Enter OTP Code (Demo: 123456)
                </label>
                <input
                  type="text"
                  value={otpCode}
                  onChange={(e) => setOtpCode(e.target.value)}
                  placeholder="123456"
                  maxLength={6}
                  className="w-full px-4 py-2 rounded-lg border border-border-light focus:outline-none focus:ring-2 focus:ring-error"
                />
              </div>
            </div>

            <div className="flex gap-3 mt-6">
              <button
                onClick={() => setShowDeleteModal(false)}
                className="flex-1 px-6 py-2 rounded-full border border-border-light text-text font-semibold hover:bg-bg transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={handleDeleteAccount}
                className="flex-1 px-6 py-2 rounded-full bg-error text-white font-semibold hover:bg-error/90 transition-colors"
              >
                Delete Account
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </div>
  );
}
