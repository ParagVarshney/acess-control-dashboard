import { X, ChevronDown, ChevronRight } from "lucide-react";
import React, { useEffect, useState } from "react";

import axiosInstance from "../api/axiosInstance";
import colors from "../constants/colors";


const DASHBOARD_DATA = {
  "Moderation and Customer Support Dashboard": [
    "Report Dashboard",
    "Moderation Panel",
    "Activity Log",
    "Quality Review",
    "Creator Scores",
    "Customer Support",
    "Account Management",
    "Insights & Metrics",
    "Admin Control",
  ],
  "Operations Dashboard": [
    "Find Your Vibe",
    "Trending Vibes",
    "Call Engagement Hooks",
    "Audio Call Feed",
    "Scratch Cards",
    "Virtual Gifting",
    "Games Configuration",
    "User Levels",
    "Coins Packs",
    "Pass Management",
    "Quick Recharge",
    "Campaign Pages",
    "Banners",
    "Learn & Earn Hub",
    "Leadership Management",
    "Notification System",
    "User Management",
  ],
  "Creator Onboarding and Payouts Dashboard": [
    "Recent Trend",
    "Creators",
    "Applications",
    "KYC Review",
    "User Analytics",
    "Payout Request",
    "Payouts",
    "Settings",
  ],
};

/* Backend Mapping → UI */
const BACKEND_KEYS = {
  "Report Dashboard": "report",
  "Moderation Panel": "moderationPanel",
  "Activity Log": "activityLog",
  "Quality Review": "qualityReview",
  "Creator Scores": "creatorScores",
  "Customer Support": "customerSupport",
  "Account Management": "accountManagement",
  "Insights & Metrics": "insightsAndMetrics",
  "Admin Control": "adminControl",

  "Find Your Vibe": "findYourVibe",
  "Trending Vibes": "trendingVibes",
  "Call Engagement Hooks": "callEngagementHooks",
  "Audio Call Feed": "audioCallFeed",
  "Scratch Cards": "scratchCards",
  "Virtual Gifting": "virtualGiftings",
  "Games Configuration": "gamesConfiguration",
  "User Levels": "userLevels",
  "Coins Packs": "coinsPack",
  "Pass Management": "passManagementSystem",
  "Quick Recharge": "quickRecharge",
  "Campaign Pages": "campaignPages",
  "Banners": "banners",
  "Learn & Earn Hub": "learnAndHubManagement",
  "Leadership Management": "leaderboardManagement",
  "Notification System": "notificationSystem",
  "User Management": "userManagement",

  "Recent Trend": "recentTrends",
  "Creators": "creators",
  "Applications": "applications",
  "KYC Review": "kycReview",
  "User Analytics": "userAnalytics",
  "Payout Request": "payoutRequest",
  "Payouts": "payouts",
  "Settings": "settings",
};

/* Dashboard keys in backend */
const DASHBOARD_KEY_MAP = {
  "Moderation and Customer Support Dashboard": "moderationDashboard",
  "Operations Dashboard": "operationsDashboard",
  "Creator Onboarding and Payouts Dashboard": "creatorOnboardingPayoutsDashboard",
};

export default function EditRoleModal({ isOpen, onClose, roleId, refresh }) {
  const [roleName, setRoleName] = useState("");
  const [badgeColor, setBadgeColor] = useState("Gray");
  const [selected, setSelected] = useState({});
  const [loading, setLoading] = useState(false);

  const [open, setOpen] = useState({
    mod: false,
    ops: false,
    creator: false,
  });


  const loadRole = async () => {
    try {
      setLoading(true);

      const res = await axiosInstance.get(`/api/v1/access-dashboard/roles/${roleId}`);
      const r = res.data.data.role;

      setRoleName(r.roleName);
      setBadgeColor(r.badgeColor || "Gray");

      const initial = {};
      const perms = r.permissions || {};

      Object.entries(DASHBOARD_KEY_MAP).forEach(([uiName, backendKey]) => {
        const d = perms[backendKey];

        if (!d) return;

        // Dashboard checkbox → view:true
        if (d.view) initial[uiName] = true;

        // Tabs mapping
        const tabs = DASHBOARD_DATA[uiName];

        tabs.forEach((tab) => {
          const backendTabKey = BACKEND_KEYS[tab];
          if (backendTabKey && d[backendTabKey] === true) {
            initial[tab] = true;
          }
        });
      });

      setSelected(initial);
    } catch (err) {
      console.error("Error loading role", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (isOpen && roleId) loadRole();
  }, [isOpen, roleId]);

  if (!isOpen) return null;

 
  const saveChanges = async () => {
    try {
      const permissions = {};

      Object.entries(DASHBOARD_KEY_MAP).forEach(([uiName, backendKey]) => {
        const tabs = DASHBOARD_DATA[uiName];

        permissions[backendKey] = {
          view: !!selected[uiName],
        };

        tabs.forEach((tab) => {
          const backendTab = BACKEND_KEYS[tab];
          permissions[backendKey][backendTab] = !!selected[tab];
        });
      });

      const payload = {
        roleName,
        badgeColor,
        permissions,
      };

      await axiosInstance.put(`/api/v1/access-dashboard/roles/${roleId}/edit`, payload);

      refresh();
      onClose();
    } catch (err) {
      console.error("Error saving role:", err);
    }
  };


  return (
    <div
      className="fixed inset-0 flex items-center justify-center z-[999]"
      style={{ background: "#00000090" }}
    >
      <div
        className="rounded-xl relative"
        style={{
          width: "680px",
          background: colors.secondary,
          border: `1px solid ${colors.cardBorder}`,
          padding: "40px",
        }}
      >
        <button className="absolute top-5 right-5" onClick={onClose}>
          <X size={22} color={colors.textSecondary} />
        </button>

        <h2 className="text-2xl font-bold" style={{ color: colors.textPrimary }}>
          Edit Role
        </h2>

        <p className="mt-2 mb-8" style={{ color: colors.textSecondary }}>
          Modify role details and permissions
        </p>

        {loading ? (
          <p style={{ color: colors.textSecondary }}>Loading...</p>
        ) : (
          <>
            {/* Inputs */}
            <div className="grid grid-cols-2 gap-6 mb-10">
              <div>
                <label className="text-sm font-semibold" style={{ color: colors.textPrimary }}>
                  Role Name
                </label>
                <input
                  value={roleName}
                  onChange={(e) => setRoleName(e.target.value)}
                  className="w-full mt-2 p-3 rounded-lg outline-none"
                  style={{
                    background: colors.inputBg,
                    color: colors.textPrimary,
                    border: `1px solid ${colors.cardBorder}`,
                  }}
                />
              </div>

              <div>
                <label className="text-sm font-semibold" style={{ color: colors.textPrimary }}>
                  Badge Color
                </label>
                <select
                  value={badgeColor}
                  onChange={(e) => setBadgeColor(e.target.value)}
                  className="w-full mt-2 p-3 rounded-lg outline-none"
                  style={{
                    background: colors.inputBg,
                    color: colors.textPrimary,
                    border: `1px solid ${colors.cardBorder}`,
                  }}
                >
                  <option>Gray</option>
                  <option>Red</option>
                  <option>Yellow</option>
                  <option>Blue</option>
                </select>
              </div>
            </div>

            <div className="mb-4">
              <h3 className="text-sm font-semibold" style={{ color: colors.textPrimary }}>
                Dashboard & Tab Access
              </h3>
              <p className="text-sm" style={{ color: colors.textSecondary }}>
                Select dashboards and specific tabs
              </p>
            </div>

            {accordionBlock({
              keyName: "mod",
              title: "Moderation and Customer Support Dashboard",
              open: open.mod,
              toggle: () => setOpen({ ...open, mod: !open.mod }),
              items: DASHBOARD_DATA["Moderation and Customer Support Dashboard"],
              selected,
              toggleDashboard: toggleItem,
              colors,
            })}

            {accordionBlock({
              keyName: "ops",
              title: "Operations Dashboard",
              open: open.ops,
              toggle: () => setOpen({ ...open, ops: !open.ops }),
              items: DASHBOARD_DATA["Operations Dashboard"],
              selected,
              toggleDashboard: toggleItem,
              colors,
            })}

            {accordionBlock({
              keyName: "creator",
              title: "Creator Onboarding and Payouts Dashboard",
              open: open.creator,
              toggle: () => setOpen({ ...open, creator: !open.creator }),
              items: DASHBOARD_DATA["Creator Onboarding and Payouts Dashboard"],
              selected,
              toggleDashboard: toggleItem,
              colors,
            })}

            <div
              className="flex justify-end gap-4 pt-6 mt-6"
              style={{ borderTop: `1px solid ${colors.cardBorder}` }}
            >
              <button
                onClick={onClose}
                className="px-6 py-2 rounded-lg font-medium"
                style={{
                  background: colors.cardBg,
                  color: colors.textSecondary,
                }}
              >
                Cancel
              </button>

              <button
                onClick={saveChanges}
                className="px-6 py-2 rounded-lg font-semibold"
                style={{
                  background: colors.accent,
                  color: colors.primary,
                }}
              >
                Save Changes
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );

  function toggleItem(name) {
    setSelected((prev) => ({ ...prev, [name]: !prev[name] }));
  }
}

/* Accordion Block */
function accordionBlock({
  title,
  open,
  toggle,
  items,
  selected,
  toggleDashboard,
  colors,
}) {
  return (
    <div
      className="p-5 rounded-xl mb-5"
      style={{
        background: colors.cardBg,
        border: `1px solid ${colors.cardBorder}`,
      }}
    >
      <div className="flex justify-between items-center cursor-pointer" onClick={toggle}>
        <div className="flex gap-3 items-center">
          <input
            type="checkbox"
            checked={!!selected[title]}
            onClick={(e) => e.stopPropagation()}
            onChange={() => toggleDashboard(title)}
          />
          <h4 className="font-semibold text-sm" style={{ color: colors.textPrimary }}>
            {title}
          </h4>
        </div>

        {open ? (
          <ChevronDown color={colors.textSecondary} />
        ) : (
          <ChevronRight color={colors.textSecondary} />
        )}
      </div>

      {open && (
        <div className="grid grid-cols-2 gap-3 mt-5">
          {items.map((item, i) => (
            <label
              key={i}
              className="flex items-center gap-2 text-sm"
              style={{ color: colors.textSecondary }}
              onClick={(e) => e.stopPropagation()}
            >
              <input
                type="checkbox"
                checked={!!selected[item]}
                onChange={() => toggleDashboard(item)}
              />
              {item}
            </label>
          ))}
        </div>
      )}
    </div>
  );
}
