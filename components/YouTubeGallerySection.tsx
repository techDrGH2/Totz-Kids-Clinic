import { YouTubeGallery } from "@/components/YouTubeGallery";
import { getYoutubeVideos } from "@/lib/youtube";

/** Server wrapper: loads the latest channel videos, then renders the carousel. */
export async function YouTubeGallerySection() {
  const videos = await getYoutubeVideos();
  return <YouTubeGallery videos={videos} />;
}
