import * as React from "react";
import { StyleSheet } from "react-nativescript";

interface BottomTabBarProps {
    currentRoute: "Profile" | "MealPlan" | "Chat";
    navigation: any;
    row?: number;
}

export function BottomTabBar({ currentRoute, navigation }: BottomTabBarProps) {
    const tabs = [
        { name: "Profile" as const, label: "プロフィール", icon: "👤" },
        { name: "MealPlan" as const, label: "献立プラン", icon: "🍽️" },
        { name: "Chat" as const, label: "チャット", icon: "💬" }
    ];

    const handleTabPress = (tabName: "Profile" | "MealPlan" | "Chat") => {
        if (navigation && navigation.navigate) {
            navigation.navigate(tabName);
        }
    };

    return (
        <gridLayout
            columns="*, *, *"
            className="bg-white border-t border-gray-200"
            height="60"
        >
            {tabs.map((tab, index) => (
                <stackLayout
                    key={tab.name}
                    col={index}
                    className={`items-center justify-center p-2 ${
                        currentRoute === tab.name ? "bg-blue-50" : ""
                    }`}
                    onTap={() => handleTabPress(tab.name)}
                >
                    <label
                        className={`text-2xl mb-1 ${
                            currentRoute === tab.name ? "opacity-100" : "opacity-50"
                        }`}
                    >
                        {tab.icon}
                    </label>
                    <label
                        className={`text-xs ${
                            currentRoute === tab.name
                                ? "text-blue-600 font-bold"
                                : "text-gray-600"
                        }`}
                    >
                        {tab.label}
                    </label>
                </stackLayout>
            ))}
        </gridLayout>
    );
}
