import { VideoItemCard } from "@/components/Global/ItemCard/VideoItemCard"
import { useRecommendData } from "@/hooks/apiHooks/watch/recommendData"
import { IconArrowRight } from "@tabler/icons-react"

export function FeedRecommend({ genre }: { genre?: string }) {
    const recommendData = useRecommendData(genre ? "video_top_genre_tag_recommend" : "video_top_recommend", genre, 10)
    return (
        <div className="videotop-row videotop-recommend">
            <div className="videotop-row-title">
                <span className="videotop-row-title-text">
                    おすすめ動画
                </span>
                { !genre && (
                    <a className="videotop-row-title-anchor" href="/recommendations">
                        <span>
                            もっと見る
                        </span>
                        <IconArrowRight />
                    </a>
                )}
            </div>
            <div className="videotop-row-items">
                {
                    recommendData?.data?.items.map((item) => {
                        if (!isValidVideoItem(item.content)) return null
                        return (
                            <div className="videotop-recommenditem-container" key={item.id}>
                                <VideoItemCard video={item.content as VideoItem} layoutType="vertical-simple" />
                                {item.reason?.tag && <a href={`/tag/${item.reason.tag}`} className="videotop-recommenditem-reason">{item.reason.tag}</a>}
                            </div>
                        )
                    })
                }
            </div>
        </div>
    )
}
