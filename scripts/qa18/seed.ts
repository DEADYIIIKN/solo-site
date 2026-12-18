import { getPayload } from 'payload';
import config from '../../src/payload.config.ts';

const payload = await getPayload({ config });
try {
  const image = await payload.create({ collection: 'media', data: { alt: 'QA image' }, filePath: 'public/assets/figma/cases-1440/optimized/ad-trs-motors-1.avif', overrideAccess: true });
  const video = await payload.create({ collection: 'media', data: { alt: 'QA synthetic video' }, filePath: 'qa18-video.mp4', overrideAccess: true });
  await payload.create({ collection: 'cases-vertical', data: { internalKey: 'qa18-vertical', title: 'QA vertical', credits: [{ line: 'QA' }], image: image.id, detailVideo: video.id, detailTask: 'QA task', detailResult: 'QA result' }, overrideAccess: true });
  await payload.create({ collection: 'cases-advertising', data: { internalKey: 'qa18-ad', title: 'QA advertising', credits: [{ line: 'QA' }], image: image.id, detailVideo: video.id, detailTask: 'QA task', detailResultLead: 'QA result' }, overrideAccess: true });
} finally { await payload.destroy(); }
