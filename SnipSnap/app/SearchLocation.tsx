import { recentSalonLocationsSearches, salonLocations } from "@/Data/AppData";
import SearchInput from "@/components/SearchInput";
import { Box } from "@/components/ui/box";
import { HStack } from "@/components/ui/hstack";
import { Pressable } from "@/components/ui/pressable";
import { Text } from "@/components/ui/text";
import { VStack } from "@/components/ui/vstack";
import theme from "@/theme"; // ✅ import your theme
import { FontAwesome6 } from "@expo/vector-icons"; // ✅ Use Expo vector icons
import React, { useState } from "react";
import { FlatList } from "react-native";

const SearchLocation = () => {
  const [query, setQuery] = useState("");

  // Normalize query (lowercase + trimmed)
  const normalizedQuery = query.trim().toLowerCase();

  // Filter by area or postcode
  const filtered = salonLocations
    .filter(
      (item) =>
        item.location.area.toLowerCase().includes(normalizedQuery) ||
        item.location.postcode.toLowerCase().includes(normalizedQuery)
    )
    .sort(
      (a, b) =>
        parseFloat(a.location.distance) - parseFloat(b.location.distance)
    );

  return (
    <VStack space="md" className="p-4">
      <Box>
        <Text
          style={{ fontSize: theme.fonts.size.md, color: theme.colors.text }}
          className="font-semibold"
        >
          Location
        </Text>
      </Box>
      <SearchInput value={query} onChangeText={setQuery} />
      {/* Filtered Results */}
      {query.length > 0 ? (
        <FlatList
          data={filtered}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => (
            <Pressable
              onPress={() => console.log("Selected:", item.location.area)}
            >
              <HStack className="justify-between align-middle py-4">
                <HStack space="lg">
                  <Box className="bg-gray-200 rounded-lg p-4">
                    <FontAwesome6 name="location-dot" size={theme.sizes.icon.md} color="#888" />
                  </Box>
                  <VStack>
                    <Text style={{ fontSize: theme.fonts.size.sm }}>
                      {item.location.area}
                    </Text>
                    <Text
                      style={{
                        fontSize: theme.fonts.size.sm,
                        color: theme.colors.text,
                      }}
                    >
                      {item.location.postcode}
                    </Text>
                  </VStack>
                </HStack>
                <Text
                  style={{
                    fontSize: theme.fonts.size.sm,
                    color: theme.colors.placeholder,
                  }}
                >
                  {item.location.distance}
                </Text>
              </HStack>
              {/* <Divider /> */}
            </Pressable>
          )}
          showsVerticalScrollIndicator={false}
        />
      ) : (
        <VStack space="lg" className="py-4">
          <Pressable
            onPress={() =>
              console.log("Get current location with Google map API")
            }
          >
            <HStack space="lg">
              <Box className="bg-gray-200 rounded-lg p-4">
                <FontAwesome6 name="location-arrow" size={30} color="#888" />
              </Box>
              <Box className="mt-4">
                <Text
                  style={{ fontSize: theme.fonts.size.sm }}
                  className="font-medium"
                >
                  Use current location
                </Text>
              </Box>
            </HStack>
          </Pressable>
          <Box>
            <Text style={{fontSize: theme.fonts.size.md}} className="mt-3 font-semibold">Recent Searches</Text>
          </Box>
          <FlatList
            data={recentSalonLocationsSearches}
            keyExtractor={(item) => item.id}
            renderItem={({ item }) => (
              <VStack space="xl" className="my-2">
                <Pressable
                  onPress={() => console.log("Selected:", item.location.area)}
                >
                  <HStack space="lg">
                    <Box className="bg-gray-200 rounded-lg p-4">
                      <FontAwesome6
                        name="location-dot"
                        size={theme.sizes.icon.md}
                        color="#888"
                      />
                    </Box>
                    <Box className="mt-4">
                      <Text
                        style={{ fontSize: theme.fonts.size.sm }}
                        className="font-medium"
                      >
                        {item.location.area}
                      </Text>
                    </Box>
                  </HStack>
                </Pressable>
              </VStack>
            )}
            showsVerticalScrollIndicator={false}
          />
        </VStack>
      )}
    </VStack>
  );
};

export default SearchLocation;
