import { Sparkles, X } from "lucide-react";
import type { RemoteSuggestion } from "@/api/types";

export interface TrackSuggestion extends RemoteSuggestion {
	playlistName: string;
}

export function SuggestionChip({
	suggestion,
	onAccept,
	onDismiss,
}: {
	suggestion: TrackSuggestion;
	onAccept: (suggestion: TrackSuggestion) => void;
	onDismiss: (suggestion: TrackSuggestion) => void;
}) {
	return (
		<span className="flex h-6 max-w-40 shrink-0 items-center rounded-full bg-primary/10 text-xs text-primary">
			<button
				type="button"
				className="flex min-w-0 items-center gap-1 rounded-full py-1 pl-2 pr-1 hover:bg-primary/15 focus-visible:outline-2 focus-visible:outline-primary"
				title={`Suggested: add to ${suggestion.playlistName}`}
				aria-label={`Add this track to ${suggestion.playlistName}, as suggested`}
				onClick={(e) => {
					e.stopPropagation();
					onAccept(suggestion);
				}}
			>
				<Sparkles className="h-3 w-3 shrink-0" />
				<span className="truncate">{suggestion.playlistName}</span>
			</button>
			<button
				type="button"
				className="mr-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full hover:bg-primary/15 focus-visible:outline-2 focus-visible:outline-primary"
				aria-label={`Dismiss the suggestion to add this track to ${suggestion.playlistName}`}
				title="Dismiss"
				onClick={(e) => {
					e.stopPropagation();
					onDismiss(suggestion);
				}}
			>
				<X className="h-3 w-3" />
			</button>
		</span>
	);
}
