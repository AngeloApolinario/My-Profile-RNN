import React from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  Linking,
  ScrollView,
} from "react-native";
import * as Animatable from "react-native-animatable";
import Icon from "react-native-vector-icons/FontAwesome";

const Contact = () => {
  return (
    <ScrollView className="flex-1 bg-black px-6 pt-20 pb-10">
      {/* Title */}
      <Animatable.View
        animation="fadeInUp"
        duration={800}
        className="max-w-xl mx-auto text-center"
      >
        <Text className="text-4xl font-extrabold mb-4 text-transparent bg-clip-text bg-gradient-to-r text-white">
          Let’s Work Together
        </Text>
        <Text className="text-gray-400 text-base mb-10">
          Have a project in mind? Want to collaborate or just say hi? Drop me a
          message below or reach out directly.
        </Text>
      </Animatable.View>

      {/* Form */}
      <Animatable.View
        animation="fadeInUp"
        duration={800}
        delay={200}
        className="w-full max-w-xl mx-auto bg-gray-900/80 rounded-2xl shadow-xl p-6 space-y-4"
      >
        <View>
          <Text className="text-gray-300 mb-1">Name</Text>
          <TextInput
            placeholder="Your Name"
            placeholderTextColor="#9ca3af"
            className="w-full px-4 py-3 rounded-lg bg-gray-800 text-white border border-gray-700"
          />
        </View>

        <View>
          <Text className="text-gray-300 mb-1">Email</Text>
          <TextInput
            placeholder="you@example.com"
            placeholderTextColor="#9ca3af"
            keyboardType="email-address"
            className="w-full px-4 py-3 rounded-lg bg-gray-800 text-white border border-gray-700"
          />
        </View>

        <View>
          <Text className="text-gray-300 mb-1">Message</Text>
          <TextInput
            placeholder="Tell me about your project..."
            placeholderTextColor="#9ca3af"
            multiline
            numberOfLines={5}
            textAlignVertical="top"
            className="w-full px-4 py-3 rounded-lg bg-gray-800 text-white border border-gray-700"
          />
        </View>

        <TouchableOpacity className="w-full bg-gradient-to-r bg-indigo-600  py-3 rounded-xl shadow-lg mt-5">
          <Text className="text-center text-white font-semibold text-lg">
            Send Message
          </Text>
        </TouchableOpacity>
      </Animatable.View>

      {/* Contact Links */}
      <Animatable.View
        animation="fadeInUp"
        duration={800}
        delay={400}
        className="mt-12 items-center"
      >
        <View className="flex-col space-y-6">
          <TouchableOpacity
            onPress={() => Linking.openURL("mailto:niap.migue.au@phinmaed.com")}
            className="flex-row items-center gap-3"
          >
            <Icon name="envelope" size={20} color="#818cf8" />
            <Text className="text-gray-300">niap.migue.au@phinmaed.com</Text>
          </TouchableOpacity>

          <TouchableOpacity
            onPress={() => Linking.openURL("tel:09516008141")}
            className="flex-row items-center gap-3"
          >
            <Icon name="phone" size={20} color="#818cf8" />
            <Text className="text-gray-300">0951-600-8141</Text>
          </TouchableOpacity>

          <TouchableOpacity
            onPress={() =>
              Linking.openURL("https://www.facebook.com/nikus.angelo.miguel")
            }
            className="flex-row items-center gap-3"
          >
            <Icon name="facebook" size={20} color="#818cf8" />
            <Text className="text-gray-300">/Nikus Angelo Miguel</Text>
          </TouchableOpacity>

          <TouchableOpacity
            onPress={() =>
              Linking.openURL("https://github.com/AngeloApolinario")
            }
            className="flex-row items-center gap-3"
          >
            <Icon name="github" size={20} color="#818cf8" />
            <Text className="text-gray-300">/AngeloApolinario</Text>
          </TouchableOpacity>
        </View>
      </Animatable.View>
    </ScrollView>
  );
};

export default Contact;
