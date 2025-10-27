import { Text } from "@/components/ui/text";
import theme from "@/theme";
import { MaterialIcons } from "@expo/vector-icons"; // ✅ Use Expo vector icons
import { useRouter } from "expo-router";
import React from "react";
import { FlatList, Pressable } from "react-native";
import { birminghamSalons } from "../Data/AppData"; // adjust path
import { Avatar, AvatarImage } from "./ui/avatar";
import { HStack } from "./ui/hstack";
import { VStack } from "./ui/vstack";


type LocationType = {
  latitude: number;
  longitude: number;
  distance: string;
  area: string;
};
const data = Object.values(birminghamSalons);

const SalonListComponent = () => {
    const router = useRouter();

  const renderItem = ({
    item,
  }: {
    item: { name: string; image: string; logo: string, location: LocationType };
  }) => (
    <HStack space="md" className="justify-between pb-5">
      <Pressable onPress={() => router.push("/SalonDetail")}>
      <HStack space="md" >
        <Avatar size="lg" className="rounded-full ">
          <AvatarImage source={{ uri: item.logo}} alt={item.name} />
          {/* <AvatarFallbackText>
                {item.title.split(" ")[0] ?? "N/A"}
              </AvatarFallbackText> */}
          {/* Optional small badge at bottom-right corner */}
          {/* <AvatarBadge /> */}
        </Avatar>
        <VStack space="sm" className="mt-3">
          <Text className="text-lg font-semibold w-[250px]" isTruncated>
            {item.name.length > 28
                    ? item.name.slice(0, 28) + "..."
                    : item.name}
          </Text>
          <Text style={{ fontSize: theme.fonts.size.xs }}>{item.location.distance}</Text>
          {/* <Text className="text-md font-light">{item.location.area}</Text> */}
        </VStack>
      </HStack>
      </Pressable>
      <Pressable className="mt-3">
        <MaterialIcons name="favorite-outline" size={22} color="#999" />
      </Pressable>
    </HStack>
  );
  return (
    <FlatList
      data={data}
      renderItem={renderItem}
      keyExtractor={(item) => item.name}
      //horizontal
      showsVerticalScrollIndicator={false}
      contentContainerStyle={{ paddingHorizontal: 8, paddingBottom: 8 }}
    />
  );
};

export default SalonListComponent;
