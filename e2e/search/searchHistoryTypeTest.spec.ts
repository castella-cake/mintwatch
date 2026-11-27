import type { Page } from "@playwright/test"
import { expect, test } from "../fixtures"

// sessionUserが存在するページHTML (検索履歴の記録にはsessionUserが必要なため)
const serverContextHtml = `<!DOCTYPE html><html lang="ja"><head><meta name="server-context" content="${JSON.stringify({ sessionUser: { id: 1, nickname: "E2Eテストユーザー", type: "regular" } }).replace(/"/g, "&quot;")}"></head><body></body></html>`

// 1x1 の透過PNG (sessionUserを与えるとプロフィールアイコンが読み込まれるため、中断されないようにモックする)
const blankIconBase64 = "iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNkYPhfDwAChwGA60e6kgAAAABJRU5ErkJggg=="

async function mockSearchPageEnvironment(page: Page, pathname: string) {
    await page.route(new RegExp(`https://www\\.nicovideo\\.jp${pathname}$`), route => route.fulfill({
        status: 200,
        contentType: "text/html",
        body: serverContextHtml,
    }))
    await page.route(/https:\/\/secure-dcdn\.cdn\.nimg\.jp\/nicoaccount\/usericon\/.*/, route => route.fulfill({
        status: 200,
        contentType: "image/png",
        body: Buffer.from(blankIconBase64, "base64"),
    }))
}

async function expectRecordedSearchType(page: Page, expectedType: string) {
    await expect.poll(async () => {
        const raw = await page.evaluate(() => localStorage.getItem("nvpc:search:1"))
        const parsed = raw ? JSON.parse(raw) : null
        return parsed?.data?.history?.data?.[0]?.type ?? ""
    }, { timeout: 10000 }).toBe(expectedType)
}

test("Search: マイリスト検索の履歴がmylist型で記録される", async ({ page, mockApi, enableSearchPage }) => {
    await mockApi()
    await enableSearchPage()
    await mockSearchPageEnvironment(page, "/mylist_search/TEST")

    await page.goto("https://www.nicovideo.jp/mylist_search/TEST")
    await page.bringToFront()
    await page.waitForSelector(".search-result-items .mylistitem-card", { timeout: 10000 })

    await expectRecordedSearchType(page, "mylist")
})

test("Search: シリーズ検索の履歴がseries型で記録される", async ({ page, mockApi, enableSearchPage }) => {
    await mockApi()
    await enableSearchPage()
    await mockSearchPageEnvironment(page, "/series_search/TEST")

    await page.goto("https://www.nicovideo.jp/series_search/TEST")
    await page.bringToFront()
    await page.waitForSelector(".search-result-items .mylistitem-card", { timeout: 10000 })

    await expectRecordedSearchType(page, "series")
})

test("Search: ユーザー検索の履歴がuser型で記録される", async ({ page, mockApi, enableSearchPage }) => {
    await mockApi()
    await enableSearchPage()
    await mockSearchPageEnvironment(page, "/user_search/TEST")

    await page.goto("https://www.nicovideo.jp/user_search/TEST")
    await page.bringToFront()
    await page.waitForSelector(".search-result-items .useritem-card", { timeout: 10000 })

    await expectRecordedSearchType(page, "user")
})
