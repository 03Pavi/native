import React, { useRef } from "react";
import {
	View,
	StyleSheet,
	Alert,
	Platform,
	Button as RNButton,
} from "react-native";
import YoutubePlayer from "react-native-youtube-iframe";
import { Button } from "./Button";
import { downloadYtVideo } from "@/features/download/api/yt-download";
import * as FileSystem from "expo-file-system";
import { shareAsync } from "expo-sharing";

type Props = {
	videoId: string;
	onClose: () => void;
};

export const VideoPlayer: React.FC<Props> = ({ videoId, onClose }) => {
	const playerRef = useRef(null);

	const handleDownload = async () => {
		try {
			const response = await downloadYtVideo(videoId);
			const downloadUrl = response?.url;

			if (!downloadUrl) {
				Alert.alert("Error", "No download URL found.");
				return;
			}

			const filename = `yt-video-${Date.now()}.mp4`;
			const fileUri = FileSystem.documentDirectory + filename;

			const downloadResult = await FileSystem.downloadAsync(
				downloadUrl,
				fileUri
			);
			console.log("Downloaded to:", downloadResult.uri);

			await saveToStorageOrShare(downloadResult.uri, filename, "video/mp4");
		} catch (error) {
			console.error("Download error:", error);
			Alert.alert("Error", "An error occurred while downloading the video.");
		}
	};

	const saveToStorageOrShare = async (
		uri: string,
		filename: string,
		mimeType: string
	) => {
		if (Platform.OS === "android") {
			const permissions =
				await FileSystem.StorageAccessFramework.requestDirectoryPermissionsAsync();

			if (permissions.granted) {
				const base64 = await FileSystem.readAsStringAsync(uri, {
					encoding: FileSystem.EncodingType.Base64,
				});

				try {
					const destUri =
						await FileSystem.StorageAccessFramework.createFileAsync(
							permissions.directoryUri,
							filename,
							mimeType
						);
					await FileSystem.writeAsStringAsync(destUri, base64, {
						encoding: FileSystem.EncodingType.Base64,
					});
					Alert.alert("Success", "Video saved to your storage.");
				} catch (err) {
					console.error("Saving error:", err);
					Alert.alert("Error", "Failed to save the video.");
				}
			} else {
				// fallback to sharing if permission denied
				await shareAsync(uri);
			}
		} else {
			await shareAsync(uri);
		}
	};

	return (
		<View style={styles.container}>
			<YoutubePlayer
				ref={playerRef}
				height={230}
				play={true}
				videoId={videoId}
				onChangeState={(state: string) => {
					if (state === "ended") {
						onClose();
					}
				}}
			/>
			<View style={{ flexDirection: "row", marginTop: 10, gap: 10 }}>
				<Button onPress={handleDownload} title="Download" />
			</View>
		</View>
	);
};

const styles = StyleSheet.create({
	container: {
		marginTop: 10,
	},
});
