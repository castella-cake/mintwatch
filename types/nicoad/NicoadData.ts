export interface NicoadResponseDataRootObject extends baseResponse {
    data: Data
}

interface Data {
    nicoads: Nicoad[]
}

interface Nicoad {
    nicoadId: number
    contentId: string
    contentType: string
    title: string
    thumbnailUrl: string
    ownerId: number
    ownerName: string
    userId: number
    userName: string
    userIcon: string
    adPoint: number
    activePoint: number
    totalPoint: number
    mustMask: boolean
    redirectUrl: string
    auxiliary: Auxiliary
    latestComments: string
    videoExtraParams: VideoExtraParams
    nonSchemeThumbnail: string
    decoration: string
    message?: string
}

interface VideoExtraParams {
    videoContentType: string
}

interface Auxiliary {
    bgColor?: string
    bgVideoPosition?: number
}
