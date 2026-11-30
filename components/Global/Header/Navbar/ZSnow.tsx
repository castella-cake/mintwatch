interface SnowParticle {
    x: number
    y: number
    // 横方向の揺れの速度
    waveSpeed: number
    // 横方向の揺れの振幅
    waveAmplitude: number
    // 時間経過カウンター
    time: number
}

const SNOW_SIZE = 3 // 雪の粒の大きさ（半径相当、円だった頃と同じ中心座標・直径で描画される）
const BASE_FALL_SPEED = 1.5 // 60fps基準の1フレームあたりの基本落下速度
const BASE_DRIFT_SPEED = 0.8 // 60fps基準の1フレームあたりの基本横流れ速度
const SNOW_DENSITY = 25000 // 雪1粒あたりの画面面積(px^2)。粒数は画面面積から算出される
const SNOW_COUNT_MIN = 40 // 粒数の下限
const SNOW_COUNT_MAX = 200 // 粒数の上限
const MAX_FRAME_TIME_MS = 32 // 1フレームの最大経過時間。タブ復帰直後などのワープを防ぐ

export function ZSnowBackground() {
    const canvasRef = useRef<HTMLCanvasElement>(null)
    const animationFrameIdRef = useRef<number>(null!)
    const particlesRef = useRef<SnowParticle[]>([])
    const lastFrameTimestampRef = useRef<number | null>(null)
    const [isReducedMotion, setIsReducedMotion] = useState(() => window.matchMedia("(prefers-reduced-motion: reduce)").matches)

    // 視覚効果を減らす設定の変更を監視する
    useEffect(() => {
        const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)")
        const handleChange = () => setIsReducedMotion(mediaQuery.matches)
        mediaQuery.addEventListener("change", handleChange)
        return () => mediaQuery.removeEventListener("change", handleChange)
    }, [])

    // キャンバスのリサイズと雪の初期化
    const initializeSnow = useCallback(() => {
        const canvas = canvasRef.current
        if (!canvas) return

        // キャンバスサイズを親要素に合わせる
        canvas.width = canvas.offsetWidth
        canvas.height = canvas.offsetHeight

        // 粒数は画面面積に比例させる（どの画面サイズでも密度が一定になるように）
        const snowCount = Math.min(SNOW_COUNT_MAX, Math.max(SNOW_COUNT_MIN, Math.round(canvas.width * canvas.height / SNOW_DENSITY)))

        // 雪の粒を初期化
        particlesRef.current = Array.from({ length: snowCount }, () => {
            return {
                x: Math.random() * canvas.width,
                y: Math.random() * canvas.height,
                waveSpeed: 0.02 + Math.random() * 0.03,
                waveAmplitude: Math.random() * 15,
                time: Math.random() * Math.PI * 2,
            }
        })
    }, [])

    const drawWithAnimationFrame = useCallback((timestamp?: number) => {
        animationFrameIdRef.current = requestAnimationFrame(drawWithAnimationFrame)
        const canvas = canvasRef.current
        if (!canvas) return
        const ctx = canvas.getContext("2d")
        if (!ctx) return

        // 前フレームからの経過時間を60fps換算の倍率にする（リフレッシュレートに依存しない速度）
        let frameScale = 0
        if (timestamp !== undefined) {
            if (lastFrameTimestampRef.current !== null) {
                frameScale = Math.min(timestamp - lastFrameTimestampRef.current, MAX_FRAME_TIME_MS) / (1000 / 60)
            }
            lastFrameTimestampRef.current = timestamp
        }

        // 画面をクリア（透明）
        ctx.clearRect(0, 0, canvas.width, canvas.height)

        // 色は全粒で共通のため、ループの外で一度だけ設定する
        ctx.fillStyle = "rgba(255, 255, 255, 0.8)"

        // 各雪の粒を更新・描画
        particlesRef.current.forEach((particle) => {
            // ZSNES風の四角い粒として描画する
            ctx.fillRect(particle.x - SNOW_SIZE, particle.y - SNOW_SIZE, SNOW_SIZE * 2, SNOW_SIZE * 2)

            // 位置更新（速度は60fps基準のため、フレーム倍率を掛ける）
            particle.y += BASE_FALL_SPEED * frameScale
            particle.x += BASE_DRIFT_SPEED * frameScale

            // 三角関数を使った横揺れ
            particle.time += particle.waveSpeed * frameScale
            particle.x += Math.sin(particle.time) * particle.waveAmplitude * 0.05 * frameScale

            // 画面外に出たら上に戻す
            if (particle.y > canvas.height + SNOW_SIZE || particle.x > canvas.width + SNOW_SIZE) {
                particle.y = -SNOW_SIZE
                particle.x = Math.random() * canvas.width - canvas.width * 0.2
                particle.time = Math.random() * Math.PI * 2
            }
        })
    }, [])

    useEffect(() => {
        // 視覚効果を減らす設定の間はアニメーションを開始しない
        if (isReducedMotion) return
        lastFrameTimestampRef.current = null
        initializeSnow()
        drawWithAnimationFrame()

        // リサイズ時の再初期化
        const handleResize = () => {
            initializeSnow()
        }
        window.addEventListener("resize", handleResize)

        return () => {
            if (animationFrameIdRef.current) {
                cancelAnimationFrame(animationFrameIdRef.current)
            }
            window.removeEventListener("resize", handleResize)
        }
    }, [isReducedMotion, initializeSnow, drawWithAnimationFrame])

    // 視覚効果を減らす設定のユーザーには何も描画しない
    if (isReducedMotion) return null

    return (
        <canvas ref={canvasRef} className="zsnow-canvas" />
    )
}
