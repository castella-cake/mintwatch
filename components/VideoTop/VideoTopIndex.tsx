import { VideoItemCard } from "../Global/ItemCard/VideoItemCard"
import { useMyWatchHistoryData } from "@/hooks/apiHooks/user/infinityHistoryData"
import { FeedRanking } from "./FeedRanking/FeedRanking"
import { IconArrowRight } from "@tabler/icons-react"
import { FeedNicoad } from "./Nicoad/FeedNicoad"
import { FeedRecommend } from "./Recommend/FeedRecommend"

export function VideoTopIndex() {
    const { myWatchHistoryData } = useMyWatchHistoryData(20) // 重複消去のために余裕を持たせる

    return (
        <div className="videotop-feed">
            <FeedRanking />
            <FeedRecommend />
            <FeedNicoad />
            <div className="videotop-row videotop-history">
                <div className="videotop-row-title">
                    <span className="videotop-row-title-text">
                        最近見た動画
                    </span>
                    <a className="videotop-row-title-anchor" href="/my/history/video">
                        <span>
                            全ての視聴履歴
                        </span>
                        <IconArrowRight />
                    </a>
                </div>
                <div className="videotop-row-items">
                    {
                        myWatchHistoryData?.pages.flatMap(page => page.data.items).filter((v, i, a) => a.findIndex(t => t.video.id === v.video.id) === i).slice(0, 10).map((item) => {
                            return (
                                <VideoItemCard key={item.itemId} video={item.video} layoutType="vertical-simple" />
                            )
                        })
                    }
                </div>
            </div>
        </div>
    )
}
