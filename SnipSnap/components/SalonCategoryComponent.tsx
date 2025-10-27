import { Text } from "@/components/ui/text";
import theme from "@/theme"; // ✅ import your theme
import React from "react";
import { FlatList } from "react-native";
import { salonCategory } from "../Data/AppData"; // adjust path
import { Avatar, AvatarImage } from "./ui/avatar";
import { VStack } from "./ui/vstack";

const data = Object.values(salonCategory);

const SalonCategoryComponent = () => {
  const renderItem = ({ item }: { item: { title: string; image: string } }) => (
    <VStack className="justify-center" space="sm">
      <Avatar size="lg" className="rounded-full">
        <AvatarImage source={{ uri: item.image }} alt={item.title} />
        {/* <AvatarFallbackText>
          {item.title.split(" ")[0] ?? "N/A"}
        </AvatarFallbackText> */}
        {/* Optional small badge at bottom-right corner */}
        {/* <AvatarBadge /> */}
      </Avatar>

      <Text
          className="font-normal w-[80px]"
          isTruncated
          style={{ fontSize: theme.fonts.size.xs }}
        >
          {item.title}
        </Text>
    </VStack>
  );
  return (
    <FlatList
      data={data}
      renderItem={renderItem}
      keyExtractor={(item) => item.title}
      horizontal
      showsHorizontalScrollIndicator={false}
      contentContainerStyle={{ paddingHorizontal: 8 }}
    />
  );
};

export default SalonCategoryComponent;
