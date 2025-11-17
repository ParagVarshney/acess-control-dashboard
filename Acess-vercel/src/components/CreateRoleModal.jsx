import { X, ChevronDown, ChevronRight } from "lucide-react";
import React, { useState } from "react";
import { motion } from "framer-motion";

import axiosInstance from "../api/axiosInstance"; //  <-- IMPORTANT
import colors from "../constants/colors";


//  <-- IMPORTANT

export default function CreateRoleModal({ onClose }) {
    const [roleName, setRoleName] = useState("");
    const [badgeColor, setBadgeColor] = useState("Gray");
    const [loading, setLoading] = useState(false);

    const [open, setOpen] = useState({
        mod: false,
        ops: false,
        creator: false,
    });

    const [checked, setChecked] = useState({
        mod: false,
        ops: false,
        creator: false,
        tabs: {},
    });

    const toggleSection = (key) =>
        setOpen((prev) => ({ ...prev, [key]: !prev[key] }));

    const toggleDashboardCheck = (key) =>
        setChecked((prev) => ({ ...prev, [key]: !prev[key] }));

    const toggleTabCheck = (tabName) =>
        setChecked((prev) => ({
            ...prev,
            tabs: { ...prev.tabs, [tabName]: !prev.tabs[tabName] },
        }));

  
    const buildPermissions = () => {
        return {
            moderationDashboard: {
                view: checked.mod,
                customerSupport: checked.tabs["Customer Support"] || false,
                report: checked.tabs["Report Dashboard"] || false,
                moderationPanel: checked.tabs["Moderation Panel"] || false,
                activityLog: checked.tabs["Activity Log"] || false,
                qualityReview: checked.tabs["Quality Review"] || false,
                creatorScores: checked.tabs["Creator Scores"] || false,
                accountManagement: checked.tabs["Account Management"] || false,
                insightsAndMetrics: checked.tabs["Insights & Metrics"] || false,
                adminControl: checked.tabs["Admin Control"] || false,
            },

            operationsDashboard: {
                view: checked.ops,
                findYourVibe: checked.tabs["Find Your Vibe"] || false,
                trendingVibes: checked.tabs["Trending Vibes"] || false,
                callEngagementHooks: checked.tabs["Call Engagement Hooks"] || false,
                audioCallFeed: checked.tabs["Audio Call Feed"] || false,
                scratchCards: checked.tabs["Scratch Cards"] || false,
                virtualGiftings: checked.tabs["Virtual Gifting"] || false,
                gamesConfiguration: checked.tabs["Games Configuration"] || false,
                userLevels: checked.tabs["User Levels"] || false,
                coinsPack: checked.tabs["Coins Packs"] || false,
                passManagementSystem: checked.tabs["Pass Management"] || false,
                quickRecharge: checked.tabs["Quick Recharge"] || false,
                campaignPages: checked.tabs["Campaign Pages"] || false,
                banners: checked.tabs["Banners"] || false,
                learnAndHubManagement: checked.tabs["Learn & Earn Hub"] || false,
                leaderboardManagement: checked.tabs["Leadership Management"] || false,
                notificationSystem: checked.tabs["Notification System"] || false,
                userManagement: checked.tabs["User Management"] || false,
            },

            creatorOnboardingPayoutsDashboard: {
                view: checked.creator,
                recentTrends: checked.tabs["Recent Trend"] || false,
                creators: checked.tabs["Creators"] || false,
                applications: checked.tabs["Applications"] || false,
                kycReview: checked.tabs["KYC Review"] || false,
                userAnalytics: checked.tabs["User Analytics"] || false,
                payoutRequest: checked.tabs["Payout Request"] || false,
                payouts: checked.tabs["Payouts"] || false,
                settings: checked.tabs["Settings"] || false,
            },
        };
    };

  
    const handleCreateRole = async () => {
        if (!roleName.trim()) {
            alert("Role name is required");
            return;
        }

        const payload = {
            roleName,
            description: "Role created via dashboard",
            permissions: buildPermissions(),
        };

        try {
            setLoading(true);

            await axiosInstance.post("/api/v1/access-dashboard/roles", payload);

            alert("Role created successfully!");
            onClose();
        } catch (err) {
            console.error(err);
            alert("Failed to create role");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div
            className="fixed inset-0 flex justify-center items-center z-[999]"
            style={{ background: "#00000090" }}
        >
            <div
                className="rounded-xl"
                style={{
                    width: "680px",
                    background: colors.gradientVertical,
                    border: `1px solid ${colors.cardBorder}`,
                    padding: "40px",
                }}
            >
                {/* HEADER */}
                <div className="flex justify-between items-center mb-6">
                    <h2 className="text-2xl font-bold" style={{ color: colors.textPrimary }}>
                        Create New Role
                    </h2>
                    <button onClick={onClose}>
                        <X size={24} color={colors.textSecondary} />
                    </button>
                </div>

                <p style={{ color: colors.textSecondary }} className="mb-8">
                    Define a new role with dashboard & tab-level access
                </p>

                {/* INPUTS */}
                <div className="grid grid-cols-2 gap-6 mb-10">
                    <div>
                        <label style={{ color: colors.textPrimary }}>Role Name</label>
                        <input
                            value={roleName}
                            onChange={(e) => setRoleName(e.target.value)}
                            className="w-full mt-2 p-2 rounded-lg outline-none"
                            style={{
                                background: colors.inputBg,
                                color: colors.textPrimary,
                                border: `1px solid ${colors.cardBorder}`,
                            }}
                        />
                    </div>

                    <div>
                        <label style={{ color: colors.textPrimary }}>Badge Color</label>
                        <select
                            value={badgeColor}
                            onChange={(e) => setBadgeColor(e.target.value)}
                            className="w-full mt-2 p-2 rounded-lg outline-none"
                            style={{
                                background: colors.inputBg,
                                color: colors.textPrimary,
                                border: `1px solid ${colors.cardBorder}`,
                            }}
                        >
                            <option>Gray</option>
                            <option>Yellow</option>
                            <option>Blue</option>
                            <option>Red</option>
                        </select>
                    </div>
                </div>

                {/* ACCESS SECTIONS */}
                <AccessSections
                    open={open}
                    checked={checked}
                    toggleSection={toggleSection}
                    toggleDashboardCheck={toggleDashboardCheck}
                    toggleTabCheck={toggleTabCheck}
                    colors={colors}
                />

                {/* FOOTER */}
                <div
                    className="flex justify-end gap-4 pt-6 mt-6"
                    style={{ borderTop: `1px solid ${colors.cardBorder}` }}
                >
                    <motion.button
                        onClick={onClose}
                        whileHover={{ scale: 1.06 }}
                        transition={{ duration: 0.15 }}
                        className="px-8 py-2 rounded-lg font-medium"
                        style={{
                            background: colors.cardBg,
                            color: colors.textSecondary,
                        }}
                    >
                        Cancel
                    </motion.button>

                    <motion.button
                        disabled={loading}
                        onClick={handleCreateRole}
                        className="px-8 py-2 rounded-lg font-semibold"
                        whileHover={{ scale: 1.06 }}
                        transition={{ duration: 0.15 }}
                        style={{
                            background: colors.accent,
                            color: colors.primary,
                            opacity: loading ? 0.5 : 1,
                        }}
                    >
                        {loading ? "Creating..." : "Create Role"}
                    </motion.button>
                </div>
            </div>
        </div>
    );
}



function AccessSections({ open, checked, toggleSection, toggleDashboardCheck, toggleTabCheck, colors }) {
    return (
        <>
            {dashboardBlock({
                colors,
                title: "Moderation and Customer Support Dashboard",
                secKey: "mod",
                open,
                toggleSection,
                checked,
                toggleDashboardCheck,
                toggleTabCheck,
                items: [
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
            })}

            {dashboardBlock({
                colors,
                title: "Operations Dashboard",
                secKey: "ops",
                open,
                toggleSection,
                checked,
                toggleDashboardCheck,
                toggleTabCheck,
                items: [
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
            })}

            {dashboardBlock({
                colors,
                title: "Creator Onboarding and Payouts Dashboard",
                secKey: "creator",
                open,
                toggleSection,
                checked,
                toggleDashboardCheck,
                toggleTabCheck,
                items: [
                    "Recent Trend",
                    "Creators",
                    "Applications",
                    "KYC Review",
                    "User Analytics",
                    "Payout Request",
                    "Payouts",
                    "Settings",
                ],
            })}
        </>
    );
}

function dashboardBlock({
    title,
    secKey,
    open,
    toggleSection,
    colors,
    items,
    checked,
    toggleDashboardCheck,
    toggleTabCheck,
}) {
    return (
        <div
            className="p-5 rounded-xl mb-5"
            style={{
                background: colors.cardBg,
                border: `1px solid ${colors.cardBorder}`,
            }}
        >
            {/* HEADER */}
            <div className="flex justify-between items-center">
                <div className="flex gap-3 items-center">
                    <input
                        type="checkbox"
                        checked={checked[secKey]}
                        onChange={(e) => {
                            e.stopPropagation();
                            toggleDashboardCheck(secKey);
                        }}
                    />
                    <h4
                        className="font-semibold text-sm cursor-pointer"
                        style={{ color: colors.textPrimary }}
                        onClick={() => toggleSection(secKey)}
                    >
                        {title}
                    </h4>
                </div>

                <button onClick={() => toggleSection(secKey)}>
                    {open[secKey] ? (
                        <ChevronDown color={colors.textSecondary} />
                    ) : (
                        <ChevronRight color={colors.textSecondary} />
                    )}
                </button>
            </div>

            {/* TABS */}
            {open[secKey] && (
                <div className="grid grid-cols-2 gap-3 mt-5">
                    {items.map((item, index) => (
                        <label
                            key={index}
                            className="flex items-center gap-2 text-sm cursor-pointer"
                            style={{ color: colors.textSecondary }}
                            onClick={(e) => e.stopPropagation()}
                        >
                            <input
                                type="checkbox"
                                checked={checked.tabs[item] || false}
                                onChange={() => toggleTabCheck(item)}
                            />
                            {item}
                        </label>
                    ))}
                </div>
            )}
        </div>
    );
}
