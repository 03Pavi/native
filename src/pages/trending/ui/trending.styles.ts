import { StyleSheet, Dimensions } from "react-native";

const { width } = Dimensions.get("window");
const THUMBNAIL_RATIO = 9 / 16;

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
  },

  header: {
    fontSize: 20,
    fontWeight: "bold",
    padding: 16,
    color: "#000",
  },

  card: {
    marginBottom: 16,
  },

  thumbnail: {
    width: width,
    height: width * THUMBNAIL_RATIO,
    backgroundColor: "#e3e3e3",
  },

  infoContainer: {
    flexDirection: "row",
    paddingHorizontal: 12,
    paddingTop: 8,
  },

  avatarPlaceholder: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: "#ccc",
    marginRight: 10,
  },

  textContainer: {
    flex: 1,
  },

  title: {
    fontSize: 16,
    fontWeight: "500",
    color: "#000",
    marginBottom: 4,
  },

  channel: {
    color: "#606060",
    fontSize: 13,
  },

  meta: {
    color: "#606060",
    fontSize: 13,
  },

  listContent: {
    paddingBottom: 100,
  },

  loaderContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
});
