import React, { useEffect, useState, useRef } from "react";
import {
	View,
	TextInput,
	FlatList,
	Text,
	Image,
	TouchableOpacity,
	ActivityIndicator,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { styles } from "./home.styles";
import { VideoItem } from "../types/yt-results.types";
import { useVideoSearch } from "@/features/search-videos/model/useSearch";
import { VideoPlayer } from "@/shared/ui/video-player";
import Entypo from "react-native-vector-icons/Entypo";

export const HomePage = () => {
	const [searchQuery, setSearchQuery] = useState("");
	const [selectedVideoId, setSelectedVideoId] = useState<string | null>(null);
	const [page, setPage] = useState(1);
	const [limit] = useState(10); // number of items per page
	const [refreshing, setRefreshing] = useState(false);
	const [fetchingMore, setFetchingMore] = useState(false);
	const debounceTimeout = useRef<NodeJS.Timeout | null>(null);

	const { onSearch, results, loading, setResults } = useVideoSearch();

	// Debounced search
	useEffect(() => {
		if (!searchQuery.trim()) {
			setResults([]); // clear if query is empty
			return;
		}

		if (debounceTimeout.current) {
			clearTimeout(debounceTimeout.current);
		}
		debounceTimeout.current = setTimeout(() => {
			setPage(1);
			onSearch(searchQuery, limit); // fetch first page
		}, 500);
	}, [searchQuery]);

	const handleRefresh = async () => {
		setSearchQuery("");
		setSelectedVideoId(null);
		setResults([]);
		setPage(1);
	};

	const handleLoadMore = async () => {
		if (!searchQuery.trim()) return; // don't fetch more if search is empty
		if (loading || fetchingMore || results.length < page * limit) return;

		setFetchingMore(true);
		const nextPage = page + 1;
		await onSearch(searchQuery, nextPage * limit); // or switch to page param if supported
		setPage(nextPage);
		setFetchingMore(false);
	};

	const renderItem = ({ item }: { item: VideoItem }) => (
		<TouchableOpacity
			style={styles.card}
			onPress={() => setSelectedVideoId(item.id)}
		>
			<Image source={{ uri: item.thumbnail.url }} style={styles.thumbnail} />
			<View style={styles.videoInfo}>
				<Text numberOfLines={2} style={styles.title}>
					{item.title}
				</Text>
				<Text style={styles.channel}>{item.channel.name}</Text>
				<Text style={styles.meta}>
					{item.views.toLocaleString()} views • {item.uploadedAt}
				</Text>
			</View>
		</TouchableOpacity>
	);

	return (
		<SafeAreaView style={styles.container}>
			<View style={styles.searchContainer}>
				<TextInput
					style={styles.textInput}
					onChangeText={setSearchQuery}
					value={searchQuery}
					placeholder="Search for a video..."
					placeholderTextColor="#999"
				/>
				{searchQuery.length > 0 && (
					<TouchableOpacity
						onPress={() => setSearchQuery("")}
						style={styles.clearButton}
					>
						<Entypo name="cross" size={20} color="gray" />
					</TouchableOpacity>
				)}
			</View>

			{selectedVideoId && (
				<VideoPlayer
					videoId={selectedVideoId}
					onClose={() => setSelectedVideoId(null)}
				/>
			)}

			{loading && results.length === 0 ? (
				<View style={styles.loaderContainer}>
					<ActivityIndicator size="large" color="#0000ff" />
				</View>
			) : (
				<FlatList
					data={results}
					keyExtractor={(item) => item.id}
					renderItem={renderItem}
					contentContainerStyle={{ paddingBottom: 100 }}
					refreshing={refreshing}
					onRefresh={handleRefresh}
					onEndReached={handleLoadMore}
					onEndReachedThreshold={0.5}
					ListFooterComponent={
						fetchingMore ? (
							<View style={styles.loaderContainer}>
								<ActivityIndicator size="small" color="#0000ff" />
							</View>
						) : null
					}
				/>
			)}
		</SafeAreaView>
	);
};
