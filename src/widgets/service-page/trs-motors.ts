import { getPayload } from "payload";
import config from "@payload-config";
import { payloadMediaSrc, type PayloadMediaLike } from "@/shared/lib/payload-media";
import { casesAdCards1440 } from "@/widgets/cases/model/cases.data";

const webVideo = "/assets/video/trs-motors-1080p.mp4";

export async function getTrsMotorsCard() {
  const card = { ...casesAdCards1440[0], detailVideoUrl: webVideo };
  try {
    const payload = await getPayload({ config });
    const { docs } = await payload.find({
      collection: "cases-advertising",
      depth: 1,
      limit: 1,
      pagination: false,
      select: { detailVideo: true },
      where: {
        internalKey: { equals: card.id },
        isVisible: { not_equals: false },
      },
    });
    const detailVideoUrl = payloadMediaSrc(docs[0]?.detailVideo as PayloadMediaLike, []);
    if (!detailVideoUrl || /\/trs(?:%20| )x(?:%20| )mers\.mp4(?:$|[?#])/i.test(detailVideoUrl)) {
      return card;
    }
    return { ...card, detailVideoUrl };
  } catch {
    return card;
  }
}
