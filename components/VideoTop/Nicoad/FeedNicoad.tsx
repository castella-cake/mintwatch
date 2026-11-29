import { Card } from "@/components/Global/InfoCard"
import { useNicoadFeedData } from "@/hooks/apiHooks/nicoad/nicoadFeedData"
import { IconArrowRight, IconSpeakerphone } from "@tabler/icons-react"
import "../styles/FeedNicoad.css"

export function FeedNicoad({ tags, excludeVideoIds }: { tags?: string[], excludeVideoIds?: string[] }) {
    const nicoadFeedData = useNicoadFeedData(12, 10, true, tags, excludeVideoIds)

    if (!nicoadFeedData) return null

    return (
        <div className="videotop-row videotop-nicoad">
            <div className="videotop-row-title">
                <span className="videotop-row-title-text">
                    ニコニ広告
                </span>
                <a className="videotop-row-title-anchor" href="https://koken.nicovideo.jp/supporter">
                    <span>
                        ニコニ貢献を開く
                    </span>
                    <IconArrowRight />
                </a>
            </div>
            <div className="videotop-row-items">
                {nicoadFeedData.data.nicoads.map((nicoad, index) => {
                    const maskedTitle = nicoad.mustMask ? "非表示の広告" : nicoad.title
                    return (
                        <Card
                            key={nicoad.nicoadId}
                            additionalClassName="genericitem-card feed-nicoad-card"
                            data-layout="vertical-simple"
                            data-must-mask={nicoad.mustMask}
                            href={nicoad.redirectUrl}
                            title={maskedTitle}
                            thumbnailUrl={nicoad.thumbnailUrl}
                            thumbMarkAsLazy={index >= 5}
                            subTitle={(
                                <a className="genericitem-owner" href={nicoad.userId ? `https://www.nicovideo.jp/user/${nicoad.userId}` : undefined}>
                                    <img src={nicoad.userIcon} className="genericitem-owner-icon" alt={`${nicoad.userName} のアイコン`} loading="lazy" />
                                    <span className="genericitem-owner-name">{nicoad.userName}</span>
                                </a>
                            )}
                            counts={(
                                <span className="info-card-count" data-count-type="nicoad" data-decoration={nicoad.decoration}>
                                    <IconSpeakerphone />
                                    <span className="info-card-count-value">
                                        {readableInt(nicoad.activePoint)}
                                        pt
                                    </span>
                                </span>
                            )}
                        >
                            {maskedTitle}
                        </Card>
                    )
                })}
            </div>
        </div>
    )
}
