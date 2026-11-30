import { FeedRanking } from "./FeedRanking/FeedRanking"
import { FeedNicoad } from "./Nicoad/FeedNicoad"
import { FeedRecommend } from "./Recommend/FeedRecommend"
import { FeedHistory } from "./History/FeedHistory"
import { FeedSavedSearch } from "./SavedSearch/FeedSavedSearch"

export function VideoTopIndex() {
    return (
        <div className="videotop-feed">
            <FeedRanking />
            <FeedRecommend />
            <FeedNicoad />
            <FeedHistory />
            <FeedSavedSearch />
        </div>
    )
}
