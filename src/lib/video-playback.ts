/** Start a user-requested video without leaking browser play() rejections. */
export async function attemptVideoPlayback(
  video: { play: () => Promise<void> } | null | undefined,
): Promise<boolean> {
  if (!video) return false;
  try {
    await video.play();
    return true;
  } catch {
    return false;
  }
}
