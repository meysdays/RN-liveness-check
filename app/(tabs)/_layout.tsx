import { Tabs } from "expo-router";
import React from "react";
import { BudgetIcon, DashBoardIcon, InsightIcon, SettingIcon } from "../icons";

const TabsLayout = () => {
  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: "#0047AB",
        tabBarIconStyle: {
          flex: 1,
        },
      }}
    >
      <Tabs.Screen
        name="dashboard"
        options={{
          title: "Dashboard",
          tabBarIcon: ({ color }) => 
          <DashBoardIcon color={color} />,
        }}
      />
      <Tabs.Screen
        name="budget"
        options={{
          title: "Budgets",
          tabBarIcon: ({ color }) => <BudgetIcon color={color} />,
        }}
      />
      <Tabs.Screen
        name="insight"
        options={{
          title: "Insights",
          tabBarIcon: ({ color }) => <InsightIcon color={color} />,
        }}
      />
      <Tabs.Screen
        name="setting"
        options={{
          title: "Setting",
          tabBarIcon: ({ color }) => <SettingIcon color={color} />,
        }}
      />
    </Tabs>
  );
};

export default TabsLayout;
