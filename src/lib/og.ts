/**
 * 지정된 URL의 HTML에서 OG(Open Graph) 태그 정보를 추출합니다.
 */
export async function getOgInfo(url: string) {
    try {
        const response = await fetch(url, {
            next: { revalidate: 3600 }, // 1시간 캐싱
        });
        const html = await response.text();

        const ogImage = html.match(/<meta[^>]+property=["']og:image["'][^>]+content=["']([^"']+)["']/i)?.[1]
            || html.match(/<meta[^>]+content=["']([^"']+)["'][^>]+property=["']og:image["']/i)?.[1];

        const ogTitle = html.match(/<meta[^>]+property=["']og:title["'][^>]+content=["']([^"']+)["']/i)?.[1]
            || html.match(/<meta[^>]+content=["']([^"']+)["'][^>]+property=["']og:title["']/i)?.[1]
            || html.match(/<title>([^<]+)<\/title>/i)?.[1];

        const ogDescription = html.match(/<meta[^>]+property=["']og:description["'][^>]+content=["']([^"']+)["']/i)?.[1]
            || html.match(/<meta[^>]+content=["']([^"']+)["'][^>]+property=["']og:description["']/i)?.[1];

        return {
            url,
            image: ogImage || null,
            title: ogTitle || null,
            description: ogDescription || null,
        };
    } catch (error) {
        console.error(`Failed to fetch OG info for ${url}:`, error);
        return { url, image: null, title: null, description: null };
    }
}
