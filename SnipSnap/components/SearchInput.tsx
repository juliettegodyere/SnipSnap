import theme from "@/theme"; // ✅ import your theme
import { Ionicons } from "@expo/vector-icons"; // ✅ Use Expo vector icons
import { useRouter } from "expo-router";
import React from "react";
import { Box } from "./ui/box";
import { HStack } from "./ui/hstack";
import { Input, InputField, InputIcon, InputSlot } from "./ui/input";
import { Pressable } from "./ui/pressable";
import { Text } from "./ui/text";

type SearchInputProps = {
  isReadOnly?: boolean; // optional prop
  placeholder?: string; // optional for flexibility
  //onPress?: () => void; // optional, if you want to handle click navigation
  value: string; // 👈 added
  onChangeText: (text: string) => void; // 👈 added
};

const SearchInput: React.FC<SearchInputProps> = ({
  isReadOnly = false,
  placeholder = "Search for Salon...",
  // onPress,
  value,
  onChangeText,
}) => {
  // const [value, setValue] = useState("");
  const router = useRouter();

  const handleClear = () => onChangeText("");

  const handleCancel = () => {
    if (!isReadOnly) {
      router.push("/(tabs)"); // Navigate home
    }
  };
  return (
    <HStack space="md" className="align-middle w-full">
      <Box className="flex-1">
        <Input
          variant="outline"
          size="xl"
          isReadOnly={isReadOnly}
          //onTouchStart={isReadOnly ? onPress : undefined} // navigate only if readOnly
        >
          <InputSlot className="pl-4">
            {/* <InputIcon as={SearchIcon} /> */}
            <InputIcon
              as={() => <Ionicons name="search" size={20} color="#999" />}
            />
          </InputSlot>
          {/* Text Field */}
          <InputField
            placeholder={placeholder}
            value={value}
            onChangeText={onChangeText}
          />
          {/* Right Clear Icon */}
          {!isReadOnly && value.length > 0 && (
            <InputSlot className="pr-3">
              <Pressable onPress={handleClear}>
                <Ionicons name="close-circle" size={20} color="#999" />
              </Pressable>
            </InputSlot>
          )}
        </Input>
      </Box>
      {/* Cancel Text (on the right) */}
      {!isReadOnly && (
        <Pressable onPress={handleCancel} className="mt-2">
          <Text style={{color: theme.colors.primary, fontFamily:theme.fonts.family.bold, fontSize:theme.fonts.size.lg}}>Cancel</Text>
        </Pressable>
      )}
    </HStack>
  );
};

export default SearchInput;
