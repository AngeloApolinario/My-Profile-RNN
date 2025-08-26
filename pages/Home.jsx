import React from "react";
import "../global.css";

import { View, Text, TouchableOpacity, Linking } from "react-native";
import { Github, Twitter, Facebook } from "lucide-react-native";
import Animated, { FadeInDown, FadeInUp } from "react-native-reanimated";
import { useNavigation } from "@react-navigation/native";

const Home = () => {
  const navigation = useNavigation();

  return (
    <View className="flex-1 bg-black items-center justify-center px-6">
      <Animated.Text
        entering={FadeInDown.delay(200).duration(800)}
        className="text-4xl md:text-6xl font-bold text-white text-center mb-4"
      >
        Hi, I'm Nikus Angelo Miguel
      </Animated.Text>

      <Animated.Text
        entering={FadeInDown.delay(400).duration(800)}
        className="text-lg md:text-xl text-gray-200 text-center max-w-md mb-6"
      >
        A passionate developer crafting clean and creative web experiences.
        Let’s build something amazing together!
      </Animated.Text>

      <Animated.View entering={FadeInUp.delay(600).duration(800)}>
        <TouchableOpacity
          className="bg-indigo-600 px-6 py-3 rounded-xl shadow-lg"
          onPress={() => navigation.navigate("Projects")}
        >
          <Text className="text-white font-semibold">View My Work</Text>
        </TouchableOpacity>
      </Animated.View>

      <Animated.View
        entering={FadeInUp.delay(800).duration(800)}
        className="flex flex-row space-x-6 mt-8"
      >
        <TouchableOpacity
          onPress={() => Linking.openURL("https://github.com/AngeloApolinario")}
        >
          <Github size={32} color="white" />
        </TouchableOpacity>

        <TouchableOpacity
          onPress={() =>
            Linking.openURL("https://www.facebook.com/nikus.angelo.miguel")
          }
        >
          <Facebook size={32} color="white" />
        </TouchableOpacity>

        <TouchableOpacity
          onPress={() => Linking.openURL("https://twitter.com/yourusername")}
        >
          <Twitter size={32} color="white" />
        </TouchableOpacity>
      </Animated.View>
    </View>
  );
};

export default Home;
