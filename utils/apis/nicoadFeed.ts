import APIError from "@/utils/classes/APIError"
import { NicoadResponseDataRootObject } from "@/types/nicoad/NicoadData"
import { validateBaseResponse } from "@/utils/validateResponse"

/**
 * ニコニ広告の動画フィードを取得するAPI
 * @param frameId フレームID (基本的に12)
 * @param limit 取得する広告の最大件数
 * @param allowSensitiveContents センシティブな内容が含まれる動画を含めるか
 * @param tags 絞り込みに使うタグ
 * @param excludeVideoIds フィードから除外する動画ID
 */
export async function getNicoadFeed(frameId = 12, limit = 10, allowSensitiveContents = true, tags?: string[], excludeVideoIds?: string[]) {
    const apiUrl = new URL("https://api.nicoad.nicovideo.jp/v1/nicoad")
    apiUrl.searchParams.set("frameId", String(frameId))
    apiUrl.searchParams.set("limit", String(limit))
    apiUrl.searchParams.set("allowSensitiveContents", String(allowSensitiveContents))
    apiUrl.searchParams.set("decoration", "video")
    if (tags && tags.length > 0) apiUrl.searchParams.set("tags", tags.join(","))
    if (excludeVideoIds && excludeVideoIds.length > 0) apiUrl.searchParams.set("excludeVideoIds", excludeVideoIds.join(","))
    const response = await fetch(apiUrl)
    const responseJson = await response.json() as NicoadResponseDataRootObject
    if (!validateBaseResponse(responseJson)) throw new APIError("Nicoad feed fetch failed.", responseJson)
    return responseJson
}
