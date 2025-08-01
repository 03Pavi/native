import React, { useEffect, useState } from "react";
import {
	View,
	Text,
	FlatList,
	Image,
	TouchableOpacity,
	ActivityIndicator,
	RefreshControl,
} from "react-native";
import { useTrending } from "@/features/search-videos/model/useTrending";
import { VideoPlayer } from "@/shared/ui/video-player";
import { styles } from "./trending.styles";
import { SafeAreaView } from "react-native-safe-area-context";
import { TrendingVideoItem } from "../types/yt-results.types";

export const Trending = () => {
	const { listTrendings, loading, results, setResults } = useTrending();
	const [selectedVideoId, setSelectedVideoId] = useState<string | null>(null);
	const [refreshing, setRefreshing] = useState(false);

	useEffect(() => {
		listTrendings();
	}, []);

	const onRefresh = async () => {
		try {
			setRefreshing(true);
      setSelectedVideoId(null);
			await listTrendings();
		} finally {
			setRefreshing(false);
		}
	};

	const renderItem = ({ item }: { item: TrendingVideoItem }) => {
		return (
			<TouchableOpacity
				style={styles.card}
				onPress={() => setSelectedVideoId(item.id)}
			>
				<Image
					source={{ uri: item?.thumbnail?.url }}
					style={styles.thumbnail}
				/>

				<View style={styles.infoContainer}>
					<View style={styles.avatarPlaceholder} />
					<View style={styles.textContainer}>
						<Text numberOfLines={2} style={styles.title}>
							{item.title}
						</Text>
						<Text style={styles.channel}>{item.channel.name}</Text>
						<Text style={styles.meta}>
							{formatViews(item.views)} • {item.uploadedAt}
						</Text>
					</View>
				</View>
			</TouchableOpacity>
		);
	};

	return (
		<SafeAreaView style={styles.container}>
			<Text style={styles.header}>🔥 Trending</Text>

			{selectedVideoId && (
				<VideoPlayer
					videoId={selectedVideoId}
					onClose={() => setSelectedVideoId(null)}
				/>
			)}

			{loading && results.length === 0 ? (
				<View style={styles.loaderContainer}>
					<ActivityIndicator size="large" color="#ff0000" />
				</View>
			) : (
				<FlatList
					data={results}
					keyExtractor={(item) => item.id}
					renderItem={renderItem}
					contentContainerStyle={styles.listContent}
					refreshControl={
						<RefreshControl
							refreshing={refreshing}
							onRefresh={onRefresh}
							colors={["#ff0000"]}
						/>
					}
				/>
			)}
		</SafeAreaView>
	);
};

const formatViews = (views: number): string => {
	if (views >= 1_000_000) return `${(views / 1_000_000).toFixed(1)}M views`;
	if (views >= 1_000) return `${(views / 1_000).toFixed(1)}K views`;
	return `${views} views`;
};
