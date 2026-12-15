import { memo } from "react";
import {
	TrackArtistItems,
	TrackDeleteItem,
	TrackDownloadItem,
	TrackEditItem,
	TrackPlaylistsSubmenu,
} from "@/components/TrackMenuItems";
import { SuggestionChip } from "@/components/SuggestionChip";
import type { TrackSuggestion } from "@/components/SuggestionChip";
import { TrackRow } from "@/components/TrackRow";
import { ContextMenuSeparator } from "@/components/ui/context-menu";
import type { RemoteArtist, RemotePlaylist } from "@/api/types";
import type { Track } from "@/player/types";

export const LibraryTrackRow = memo(function LibraryTrackRow({
	track,
	index,
	artistIds,
	isCurrent,
	showBars,
	playlists,
	artists,
	onPlay,
	onEdit,
	onDelete,
	onTogglePlaylist,
	onNewPlaylist,
	onOpenArtist,
	suggestion,
	onAcceptSuggestion,
	onDismissSuggestion,
}: {
	track: Track;
	index: number;
	artistIds: readonly number[] | undefined;
	isCurrent: boolean;
	showBars: boolean;
	playlists: RemotePlaylist[];
	artists: RemoteArtist[];
	onPlay: (index: number) => void;
	onEdit: (track: Track) => void;
	onDelete: (track: Track) => void;
	onTogglePlaylist: (
		track: Track,
		playlistId: number,
		isMember: boolean,
	) => void;
	onNewPlaylist: (track: Track) => void;
	onOpenArtist: (artistId: number) => void;
	suggestion: TrackSuggestion | undefined;
	onAcceptSuggestion: (suggestion: TrackSuggestion) => void;
	onDismissSuggestion: (suggestion: TrackSuggestion) => void;
}) {
	return (
		<TrackRow
			track={track}
			position={index + 1}
			isCurrent={isCurrent}
			showBars={showBars}
			onPlay={() => onPlay(index)}
			menuClassName="w-44"
			aside={
				suggestion && (
					<SuggestionChip
						suggestion={suggestion}
						onAccept={onAcceptSuggestion}
						onDismiss={onDismissSuggestion}
					/>
				)
			}
			menu={
				<>
					<TrackEditItem onSelect={() => onEdit(track)} />
					<TrackArtistItems
						artistIds={artistIds}
						artists={artists}
						onOpenArtist={onOpenArtist}
					/>
					<TrackPlaylistsSubmenu
						track={track}
						playlists={playlists}
						onToggle={onTogglePlaylist}
						onNewPlaylist={onNewPlaylist}
					/>
					<TrackDownloadItem track={track} />
					<ContextMenuSeparator />
					<TrackDeleteItem onSelect={() => onDelete(track)} />
				</>
			}
		/>
	);
});
