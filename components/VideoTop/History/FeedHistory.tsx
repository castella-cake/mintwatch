import { VideoItemCard } from "@/components/Global/ItemCard/VideoItemCard"
import { EmptyNotice } from "@/components/Global/EmptyNotice"
import { useMyWatchHistoryData } from "@/hooks/apiHooks/user/infinityHistoryData"
import { IconArrowRight } from "@tabler/icons-react"

export function FeedHistory() {
    const { myWatchHistoryData } = useMyWatchHistoryData(20) // 重複消去のために余裕を持たせる
    const historyItems = myWatchHistoryData?.pages.flatMap(page => page.data.items).filter((v, i, a) => a.findIndex(t => t.video.id === v.video.id) === i).slice(0, 10)

    return (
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
            { historyItems?.length === 0 && <EmptyNotice contentName="履歴" /> }
            <div className="videotop-row-items">
                {
                    historyItems?.map((item) => {
                        return (
                            <VideoItemCard key={item.itemId} video={item.video} layoutType="vertical-simple" />
                        )
                    })
                }
            </div>
        </div>
    )
}
