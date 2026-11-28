import { VideoItemCard } from "@/components/Global/ItemCard/VideoItemCard"
import { useFeaturedKeysData } from "@/hooks/apiHooks/ranking/featuredKeysData"
import { useRankingTeibanData } from "@/hooks/apiHooks/ranking/teibanData"
import { IconArrowRight, IconCrown } from "@tabler/icons-react"
import "../styles/FeedRanking.css"

export function FeedRanking() {
    const { featuredKeyData } = useFeaturedKeysData()
    const topLevelFeaturedKey = featuredKeyData?.data.items.find(i => i.isTopLevel)
    const { rankingTeibanData } = useRankingTeibanData(topLevelFeaturedKey?.featuredKey)

    if (!featuredKeyData || !rankingTeibanData) return null

    return (
        <div className="videotop-row videotop-ranking">
            <div className="videotop-row-title">
                <span className="videotop-row-title-text">
                    {topLevelFeaturedKey?.label}
                    {" "}
                    のランキング
                </span>
                <a className="videotop-row-title-anchor" href="https://www.nicovideo.jp/ranking/custom">
                    <span>
                        カスタムランキングを見る
                    </span>
                    <IconArrowRight />
                </a>
            </div>
            <div className="feed-ranking">
                <div className="feed-ranking-videos">
                    <div className="feed-ranking-videos-podium">
                        {rankingTeibanData && rankingTeibanData.data.items.slice(0, 3).map((item, index) => (
                            <div className="feed-ranking-videos-podium-item" key={item.id}>
                                <div className="feed-ranking-videos-podium-rank">
                                    <IconCrown />
                                    {index + 1}
                                </div>
                                <VideoItemCard video={item} layoutType="vertical-simple" />
                            </div>
                        ))}
                    </div>
                    <div className="feed-ranking-videos-rest">
                        <div className="feed-ranking-videos-list">
                            {rankingTeibanData && rankingTeibanData.data.items.slice(3, 5).map((item, index) => (
                                <VideoItemCard key={item.id} video={item} layoutType="horizontal-simple" data-rank={index + 4} />
                            ))}
                        </div>
                        <a href="https://www.nicovideo.jp/ranking/genre" className="feed-ranking-moreactions-anchor">
                            このジャンルランキングを見る
                            <IconArrowRight />
                        </a>
                    </div>
                </div>
            </div>
        </div>
    )
}
