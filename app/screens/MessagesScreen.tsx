import { useState } from "react";
import { FlatList, ImageSourcePropType } from "react-native";
import ListItem from "../components/ListItem";
import ListItemDeleteAction from "../components/ListItemDeleteAction";
import ListItemSeparator from "../components/ListItemSeparator";
import Screen from "../components/Screen";

interface Message {
  id: number;
  title: string;
  description: string;
  image: ImageSourcePropType;
}

const initialMessages: Message[] = [
  {
    id: 1,
    title: "1",
    description: "D1",
    image: require("../../assets/images/mario.jpg"),
  },
  {
    id: 2,
    title: "2",
    description: "D2",
    image: require("../../assets/images/luigi.jpg"),
  },
];
export default function MessagesScreen() {
  const [messages, setMessages] = useState<Message[]>(initialMessages);
  const [refreshing, setRefreshing] = useState(false);
  const handleDelete = (msg: Message) => {
    setMessages(
      messages.filter((m) => {
        return m.id !== msg.id;
      }),
    );
  };

  return (
    <Screen>
      <FlatList
        // contentContainerStyle={{ backgroundColor: "gold" }}
        data={messages}
        refreshing={refreshing}
        onRefresh={async () => {
          setRefreshing(true);
          await new Promise((resolve) => setTimeout(resolve, 1000));
          setMessages([messages[0]]);
          setRefreshing(false);
        }}
        keyExtractor={(msg) => msg.id.toString()}
        renderItem={({ item }) => (
          <ListItem
            title={item.title}
            subTitle={item.description}
            image={item.image}
            onPress={() => console.log(item)}
            renderRightActions={() => (
              <ListItemDeleteAction onPress={() => handleDelete(item)} />
            )}
          />
        )}
        ItemSeparatorComponent={ListItemSeparator}
      />
    </Screen>
  );
}
