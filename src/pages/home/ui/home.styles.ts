import { StyleSheet } from "react-native";

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 10,
    backgroundColor: "#fff",
  },
  card: {
    flexDirection: "row",
    marginBottom: 15,
  },
  thumbnail: {
    width: 120,
    height: 70,
    borderRadius: 6,
  },
  videoInfo: {
    flex: 1,
    marginLeft: 10,
  },
  title: {
    fontWeight: "bold",
    fontSize: 16,
  },
  channel: {
    color: "#555",
    fontSize: 14,
    marginTop: 4,
  },
  meta: {
    color: "#777",
    fontSize: 12,
    marginTop: 2,
  },
  loaderContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    marginTop: 20,
  },
  searchContainer: {
    position: "relative",
    marginHorizontal: 16,
    marginVertical: 10,
  },
  
  textInput: {
    height: 40,
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 8,
    paddingLeft: 12,
    paddingRight: 40, // space for the clear icon
    backgroundColor: "#fff",
  },
  
  clearButton: {
    position: "absolute",
    right: 20,
    top: 10,
    zIndex: 1,
  },
});
