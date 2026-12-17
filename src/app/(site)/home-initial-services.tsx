import { ServicePointText, VerticalServiceLink } from "@/widgets/services/ui/service-links";
import { services1440Copy } from "@/widgets/services/model/services.data";

export function HomeInitialServices() {
  const { vertical, commercial } = services1440Copy;
  return (
    <section className="mx-auto max-w-[1160px] px-6 py-12" id="services-section">
      <h2 className="text-2xl font-bold">услуги</h2>
      <div className="mt-6 grid gap-6 sm:grid-cols-2">
        <div>
          <h3 className="font-bold"><VerticalServiceLink>{vertical.titleItalic}{vertical.titleBold}</VerticalServiceLink></h3>
          <p>{vertical.subtitle}</p>
        </div>
        <div>
          <h3 className="font-bold">{commercial.titleItalic}{commercial.titleBoldLine1}{commercial.titleBoldLine2}</h3>
          <p>{commercial.subtitle}</p>
          <p>
            {commercial.points[0].lead}
            <ServicePointText text={commercial.points[0].text} />
          </p>
        </div>
      </div>
    </section>
  );
}
