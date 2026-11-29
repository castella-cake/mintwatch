import { getNicoadFeed } from "@/utils/apis/nicoadFeed"
import { useQuery } from "@tanstack/react-query"

export function useNicoadFeedData(frameId = 12, limit = 10, allowSensitiveContents = true, tags?: string[], excludeVideoIds?: string[]) {
    const { data: nicoadFeedData } = useQuery({
        queryKey: ["nicoadFeed", frameId, limit, allowSensitiveContents, tags, excludeVideoIds],
        queryFn: () => getNicoadFeed(frameId, limit, allowSensitiveContents, tags, excludeVideoIds),
    })
    return nicoadFeedData
}
