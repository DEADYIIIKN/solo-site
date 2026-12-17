import { firstScreenContent } from "@/widgets/first-screen/model/first-screen.data";
import { copy } from "@/widgets/service-page/service-copy";

// Only serializable text crosses from the server layout to the recovery boundary.
function summary(kind: keyof typeof copy) {
  const content = copy[kind];
  const { phone, email } = firstScreenContent;
  return {
    italic: content.titleItalic,
    title: content.titleBold.join(" "),
    description: content.heroDescription,
    points: content.points.map(parts => parts.join(" ")),
    phone,
    tel: "tel:" + phone.replace(/[^+0-9]/g, ""),
    email,
  };
}

export const serviceSummaries = {
  "/services/vertical-video": summary("vertical"),
  "/services/reklamnye-roliki": summary("advertising"),
};
