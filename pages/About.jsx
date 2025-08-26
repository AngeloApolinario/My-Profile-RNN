import React from "react";
import { View, Text, Image, ScrollView } from "react-native";
import Icon from "react-native-vector-icons/FontAwesome5";

const skills = [
  { name: "React.js", icon: <Icon name="react" size={24} color="#38bdf8" /> },
  {
    name: "JavaScript",
    icon: <Icon name="js" size={24} color="#facc15" />,
  },
  {
    name: "Tailwind CSS",
    icon: <Icon name="css3" size={24} color="#06b6d4" />,
  },
  { name: "Laravel", icon: <Icon name="laravel" size={24} color="#ef4444" /> },
  { name: "PHP", icon: <Icon name="php" size={24} color="#6366f1" /> },
  { name: "MySQL", icon: <Icon name="database" size={24} color="#3b82f6" /> },
  {
    name: "Android (Java)",
    icon: <Icon name="android" size={24} color="#22c55e" />,
  },
  { name: "Firebase", icon: <Icon name="fire" size={24} color="#f59e0b" /> },
  {
    name: "Git & GitHub",
    icon: <Icon name="github" size={24} color="#d1d5db" />,
  },
];

export default function About() {
  return (
    <ScrollView className="flex-1 bg-black">
      <View className="flex-1 items-center px-6 pt-20 pb-10">
        <Image
          source={require("../2X2.png")}
          className="w-40 h-40 rounded-full border-4 border-indigo-500 mb-6"
        />

        <View className="bg-gray-900/80 rounded-2xl p-6 w-full">
          <Text className="text-4xl font-extrabold mb-4 text-center text-indigo-400">
            About Me
          </Text>

          <Text className="text-lg text-gray-300 leading-relaxed mb-6">
            Hello! I’m{" "}
            <Text className="text-indigo-400 font-semibold">
              Nikus Angelo Miguel
            </Text>
            , a passionate developer from the Philippines. I specialize in
            building clean, modern, and performant web & mobile experiences.
          </Text>

          <Text className="text-2xl font-semibold mb-4 text-indigo-400">
            Skills & Tools
          </Text>

          <View className="flex-row flex-wrap justify-between">
            {skills.map((skill, idx) => (
              <View
                key={idx}
                className="flex-row items-center gap-2 bg-gray-800/70 p-3 rounded-lg mb-3 w-[48%]"
              >
                {skill.icon}
                <Text className="text-gray-300">{skill.name}</Text>
              </View>
            ))}
          </View>
        </View>
      </View>
    </ScrollView>
  );
}
