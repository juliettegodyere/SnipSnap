import {
  FlatList,
  Platform,
  Pressable,
  ScrollView,
  StatusBar,
  StyleSheet,
} from "react-native";

import SalonCategoryComponent from "@/components/SalonCategoryComponent";

import { birminghamSalons, salonLocations } from "@/Data/AppData";
import SalonListComponent from "@/components/SalonListComponent";
import SearchInput from "@/components/SearchInput";
import { Avatar, AvatarImage } from "@/components/ui/avatar";
import { Box } from "@/components/ui/box";
import { Button, ButtonText } from "@/components/ui/button";
import { HStack } from "@/components/ui/hstack";
import { Text } from "@/components/ui/text";
import { VStack } from "@/components/ui/vstack";
import theme from "@/theme"; // ✅ import your theme
import { useRouter } from "expo-router";
import { useCallback, useState } from "react";
import { SafeAreaView } from "react-native-safe-area-context";

export default function HomeScreen() {
  const [loading, setLoading] = useState(false);
  const [selectedDistance, setSelectedDistance] = useState<string | null>(null);
  const router = useRouter();
  const [query, setQuery] = useState("");

  // Extract unique distances from salonLocations
  const distances = Array.from(
    new Set(
      salonLocations
        .map((item) => item.location.distance)
        .sort((a, b) => parseFloat(a) - parseFloat(b))
    )
  );

  // Extract distances from salonLocations less than 5km
  const NearMe = Object.values(birminghamSalons)
    .filter((item) => parseFloat(item.location.distance.replace(" km", "")) < 5)
    .sort(
      (a, b) =>
        parseFloat(a.location.distance.replace(" km", "")) -
        parseFloat(b.location.distance.replace(" km", ""))
    );

  const loadMore = useCallback(() => {
    if (loading) return;
    setLoading(true);
    setTimeout(() => {
      //setData(prev => [...prev, ...generateData(prev.length, 10)]);
      setLoading(false);
    }, 1500);
  }, [loading]);
  return (
    <SafeAreaView
      style={{
        flex: 1,
        paddingTop: Platform.OS === "android" ? StatusBar.currentHeight : 0,
        backgroundColor:"white"
      }}
    >
      <ScrollView showsVerticalScrollIndicator={false}>
        <VStack space="xl" className="mt-4 p-4">
          <Pressable onPress={() => router.push("/SearchLocation")}>
            <Box pointerEvents="none">
              <SearchInput
                value={query}
                onChangeText={setQuery}
                isReadOnly={true}
              />
            </Box>
          </Pressable>
          <VStack space="lg">
            {/* <Text>Search radius like rightmove</Text> */}
            <Text
              style={{
                fontSize: theme.fonts.size.md,
                color: theme.colors.text,
              }}
              className="font-semibold"
            >
              Search radius
            </Text>
            <FlatList
              data={distances}
              keyExtractor={(item) => item.toString()}
              horizontal
              showsHorizontalScrollIndicator={false}
              contentContainerStyle={{
                gap: 8, // spacing between items
                paddingHorizontal: 8,
              }}
              renderItem={({ item }) => {
                const isSelected = selectedDistance === item;
                return (
                  <Button
                    variant="solid"
                    size="md"
                    //action={isSelected ? "primary" : "secondary"}
                    className="rounded-full px-4"
                    onPress={() => setSelectedDistance(item)}
                    style={{
                      backgroundColor: isSelected ? "#222f3e" : "#dcdde1",
                    }}
                  >
                    <ButtonText
                      style={{
                        color: isSelected ? "white" : theme.colors.text,
                        fontSize: theme.fonts.size.sm,
                      }}
                      className="font-normal"
                    >
                      {item}
                    </ButtonText>
                  </Button>
                );
              }}
            />
          </VStack>
          <VStack space="lg">
            <Text
              style={{
                fontSize: theme.fonts.size.md,
                color: theme.colors.text,
              }}
              className="font-semibold"
            >
              Category
            </Text>
            <SalonCategoryComponent />
          </VStack>
          <VStack space="lg">
            <Text
              style={{
                fontSize: theme.fonts.size.md,
                color: theme.colors.text,
              }}
              className="font-semibold"
            >
              Shops near you
            </Text>
            <Pressable  onPress={() => router.push("/SalonDetail")}>
            <HStack className="flex-wrap justify-start w-full" space="md">
              {NearMe.map((item, index) => {
                const displayName =
                  item.name.length > 10
                    ? item.name.slice(0, 10) + "..."
                    : item.name;
                return (
                  <VStack>
                    <Avatar size="xl" className="rounded-full" key={index}>
                      <AvatarImage
                        source={{ uri: item.logo }}
                        alt={item.name}
                      />
                      {/* <AvatarFallbackText>
                {item.title.split(" ")[0] ?? "N/A"}
              </AvatarFallbackText> */}
                      {/* Optional small badge at bottom-right corner */}
                      {/* <AvatarBadge /> */}
                    </Avatar>
                    <Text
                      className="font-normal font-medium"
                      isTruncated
                      style={{ fontSize: theme.fonts.size.xs }}
                    >
                      {displayName}
                    </Text>
                    <Text style={{ fontSize: theme.fonts.size.xs }}>
                      {item.location.distance}
                    </Text>
                  </VStack>
                );
              })}
            </HStack>
            </Pressable>
          </VStack>
          <VStack space="lg">
            <Text
              style={{
                fontSize: theme.fonts.size.md,
                color: theme.colors.text,
              }}
              className="font-semibold"
            >
              All Salons
            </Text>
            <SalonListComponent />
          </VStack>
        </VStack>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  titleContainer: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },
  stepContainer: {
    gap: 8,
    marginBottom: 8,
  },
  reactLogo: {
    height: 178,
    width: 290,
    bottom: 0,
    left: 0,
    position: "absolute",
  },
});

//Tomorrow - work on the details page
// handle the favorite items
// Create Filter by category page
// Add google location
// Create the db
// Create backend
// Create the user and maerchant page
// Diploy to amazon
