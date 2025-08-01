export interface VideoThumbnail {
	id: string;
	width: number;
	height: number;
	url: string;
}

export interface VideoChannel {
	name: string;
	id: string;
	icon: string;
}

export interface VideoRatings {
	likes: number;
	dislikes: number;
}

export interface VideoItem {
	id: string;
	url: string;
	shorts_url: string;
	title: string;
	description: string | null;
	duration: number;
	duration_formatted: string;
	uploadedAt: string;
	unlisted: boolean;
	nsfw: boolean;
	thumbnail: VideoThumbnail;
	channel: VideoChannel;
	views: number;
	type: string; // could be "video" | "short" | etc. if you want to narrow this
	tags: string[];
	ratings: VideoRatings;
	shorts: boolean;
	live: boolean;
	private: boolean;
}
