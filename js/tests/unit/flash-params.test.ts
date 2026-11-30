import { expect, it } from 'vitest';
import type { TextToVideoParams } from '../../src/types';

it('types Flash prompts and reference task requirements', () => {
  const text = { model: 'seedance-2.5-flash', prompt: 'A sunrise' } satisfies TextToVideoParams;
  const frame = { model: 'seedance-2.5-flash', first_frame_image_url: 'https://cdn.runapi.ai/public/samples/first-frame.jpg' } satisfies TextToVideoParams;
  const edit = { model: 'seedance-2.5-flash', reference_video_urls: ['https://cdn.runapi.ai/public/samples/reference.mp4'], omni_reference_task_type: 'edit', duration_seconds: -1, aspect_ratio: 'auto' } satisfies TextToVideoParams;
  const defaultDurationEdit = { model: 'seedance-2.5-flash', reference_video_urls: ['https://cdn.runapi.ai/public/samples/reference.mp4'], omni_reference_task_type: 'edit' } satisfies TextToVideoParams;
  const extend = { model: 'seedance-2.5-flash', reference_video_urls: ['https://cdn.runapi.ai/public/samples/reference.mp4'], omni_reference_task_type: 'extend', aspect_ratio: 'auto' } satisfies TextToVideoParams;

  // @ts-expect-error Pure text generation requires a prompt.
  const missingPrompt: TextToVideoParams = { model: 'seedance-2.5-flash' };
  // @ts-expect-error Flash frame inputs require automatic aspect ratio.
  const fixedFrame: TextToVideoParams = { model: 'seedance-2.5-flash', first_frame_image_url: 'image', aspect_ratio: '16:9' };
  // @ts-expect-error Editing requires a reference video.
  const audioEdit: TextToVideoParams = { model: 'seedance-2.5-flash', reference_audio_urls: ['audio'], omni_reference_task_type: 'edit', duration_seconds: -1 };
  // @ts-expect-error Editing requires automatic duration.
  const timedEdit: TextToVideoParams = { model: 'seedance-2.5-flash', reference_video_urls: ['video'], omni_reference_task_type: 'edit', duration_seconds: 4 };
  // @ts-expect-error Extending requires automatic aspect ratio.
  const fixedExtend: TextToVideoParams = { model: 'seedance-2.5-flash', reference_video_urls: ['video'], omni_reference_task_type: 'extend', aspect_ratio: '16:9' };

  expect([text, frame, edit, defaultDurationEdit, extend]).toHaveLength(5);
  expect([missingPrompt, fixedFrame, audioEdit, timedEdit, fixedExtend]).toHaveLength(5);
});
