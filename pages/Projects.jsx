import React from "react";
import {
  View,
  Text,
  Image,
  ScrollView,
  TouchableOpacity,
  Linking,
} from "react-native";
import Animated, { FadeInUp, ZoomIn } from "react-native-reanimated";

const projects = [
  {
    title: "Healthy Paws App and Website",
    description:
      "A veterinary scheduling app for pet owners to book, reschedule, and manage medical records.",
    image: require("../assets/healthypaws.png"),
    link: "https://github.com/AngeloApolinario/Pet-Health-Care-Management-System",
  },

  {
    title: "VNHS Record Management System",
    description:
      "A responsive web app for managing student and faculty records at Vega National High School, built with PHP MySQL.",
    image: require("../assets/vnhs.png"),
    link: "https://github.com/yourusername/ecommerce-store",
  },
  {
    title: "Portfolio Website",
    description:
      "A personal portfolio built using React Native and Tailwind CSS to showcase my projects and resume.",
    image: require("../assets/portfolio.png"),
    link: "https://github.com/yourusername/portfolio-site",
  },
];

const badges = [
  {
    title:
      "Multi-Factor Authentication and Single Sign-On Settings Superbadge Unit",
    image: require("../assets/trailhead-badges/multi-factor.png"),
    link: "https://www.salesforce.com/trailblazer/v7es8uzpb1r00zkj63",
  },
  {
    title: "User Access Troubleshooting Superbadge Unit",
    image: require("../assets/trailhead-badges/user-access.png"),
    link: "https://www.salesforce.com/trailblazer/v7es8uzpb1r00zkj63",
  },
  {
    title: "User Authentication Troubleshooting Superbadge Unit",
    image: require("../assets/trailhead-badges/user-authentication.png"),
    link: "https://www.salesforce.com/trailblazer/v7es8uzpb1r00zkj63",
  },
  {
    title: "User Authentication Settings Superbadge Unit",
    image: require("../assets/trailhead-badges/user-authentication-settings.png"),
    link: "https://www.salesforce.com/trailblazer/v7es8uzpb1r00zkj63",
  },
];

const Projects = () => {
  return (
    <ScrollView className="flex-1 bg-black">
      <View className="px-6 pt-20 pb-10">
        <Animated.Text
          entering={FadeInUp.duration(600)}
          className="text-4xl font-extrabold text-center mb-10 text-transparent bg-clip-text text-white"
        >
          My Projects
        </Animated.Text>

        {projects.map((project, index) => (
          <Animated.View
            key={index}
            entering={FadeInUp.delay(index * 200).duration(600)}
            className="bg-gray-900/80 rounded-2xl overflow-hidden mb-6 shadow-lg"
          >
            <Image
              source={project.image}
              className="w-full h-48"
              resizeMode="cover"
            />
            <View className="p-4">
              <Text className="text-xl font-semibold text-white mb-2">
                {project.title}
              </Text>
              <Text className="text-gray-400 mb-4">{project.description}</Text>
              <TouchableOpacity
                onPress={() => Linking.openURL(project.link)}
                className="bg-indigo-600 rounded-lg px-4 py-2"
              >
                <Text className="text-white font-medium text-center">
                  View Project
                </Text>
              </TouchableOpacity>
            </View>
          </Animated.View>
        ))}
      </View>

      <View className="px-6 pt-10 pb-20">
        <Animated.Text
          entering={FadeInUp.duration(600)}
          className="text-4xl font-extrabold text-center mb-10 text-transparent bg-clip-text text-white "
        >
          Trailhead Badges
        </Animated.Text>

        <View className="flex-row flex-wrap justify-between">
          {badges.map((badge, index) => (
            <Animated.View
              key={index}
              entering={ZoomIn.delay(index * 150)}
              className="bg-gray-900/80 w-[48%] rounded-2xl mb-4 shadow-lg overflow-hidden"
            >
              <Image
                source={badge.image}
                className="w-full h-32"
                resizeMode="contain"
              />
              <View className="p-3">
                <Text className="text-white text-sm font-semibold mb-2 text-center">
                  {badge.title}
                </Text>
                <TouchableOpacity
                  onPress={() => Linking.openURL(badge.link)}
                  className="bg-pink-600 rounded-lg px-3 py-1"
                >
                  <Text className="text-white text-center text-sm">
                    View Badge
                  </Text>
                </TouchableOpacity>
              </View>
            </Animated.View>
          ))}
        </View>
      </View>
    </ScrollView>
  );
};

export default Projects;
