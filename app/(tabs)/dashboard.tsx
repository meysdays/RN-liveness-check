import React from "react";
import { Pressable, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { BellIcon } from "../icons";

const Homescreen = () => {
  return (
    <SafeAreaView>
      <View className="h-screen mx-3.5 ">
        <View className="flex flex-row justify-between items-center ">
          <View className="flex flex-row items-center gap-3.5">
            <View className="w-8 h-8 bg-amber-300 rounded-full"></View>
            <Text className="font-bold text-xl text-[#00327D]">Sovereign Ledger</Text>
          </View>

          <View className="bg-white p-3 rounded-xl">
            <BellIcon />
          </View>
        </View>

        <View className="flex flex-col px-6 py-6 bg-[#0047AB] rounded-3xl mt-6">
          <View className="flex flex-row items-center justify-between">
            <Text className="text-white text-xs">LIQUID WEALTH PORTFOLIO</Text>

            <View className="bg-green-50/20 px-2.5 py-1 rounded-2xl">
              <Text className="text-green-300">+12.5%</Text>
            </View>
          </View>

          <View className="mt-5 gap-1.5">
            <Text className="text-4xl text-white  font-bold">$64,903</Text>
            <Text className="text-sm text-white font-extralight italic tracking-wider">Market valuation as of today</Text>
          </View>

          <View className="flex flex-row justify-between">
            <Pressable className="bg-white/10 px-9 py-2.5 rounded-2xl">
              <Text className="text-white text-xl font-medium text-center">DEPOSIT</Text>
            </Pressable>
            <Pressable className="bg-white/10 px-6 py-2.5 rounded-2xl">
              <Text className="text-white text-xl font-medium text-center">WITHDRAW</Text>
            </Pressable>
            
          </View>

        </View>
      </View>
    </SafeAreaView>
  );
};

export default Homescreen;
