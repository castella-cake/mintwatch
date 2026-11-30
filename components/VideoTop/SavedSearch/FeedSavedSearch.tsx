import { IconSearch } from "@tabler/icons-react"
import { searchTypeIcons, searchTypeStrings } from "@/components/Global/SearchBar/Search"
import "../styles/FeedSavedSearch.css"

export function FeedSavedSearch() {
    const { savedSearches: conditions } = useSavedSearchStorage()

    if (conditions.length < 1) return null

    return (
        <div className="videotop-row videotop-savedsearch">
            <div className="videotop-row-title">
                <span className="videotop-row-title-text">
                    保存した検索
                </span>
            </div>
            <div className="videotop-savedsearch-items">
                {
                    conditions.map((condition, index) => {
                        const type = condition.type.replace("keyword", "search") as keyof typeof searchTypeStrings
                        const optionParams = searchHistoryOptionToUrlSearchParams(condition).toString()
                        return (
                            <a
                                key={index}
                                className="videotop-savedsearch-item"
                                href={`${returnHrefFromSearchType(condition.word, type)}${optionParams ? `?${optionParams}` : ""}`}
                            >
                                {searchTypeIcons[Object.keys(searchTypeStrings).indexOf(type)]}
                                <span className="videotop-savedsearch-item-main">
                                    <span className="videotop-savedsearch-item-word">
                                        {condition.word}
                                    </span>
                                    <span className="videotop-savedsearch-item-options">
                                        {searchHistoryOptionToStrings(condition).join(", ")}
                                    </span>
                                </span>
                                <IconSearch className="videotop-savedsearch-item-actionicon" />
                            </a>
                        )
                    })
                }
            </div>
        </div>
    )
}
