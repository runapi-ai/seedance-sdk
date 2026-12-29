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

it('types Seedance 2.5 draft workflow and Seedance 2.6 variants', () => {
  const draft = { model: 'seedance-2.5', prompt: 'A beach sunset', draft: true, output_resolution: '480p' } satisfies TextToVideoParams;
  const render = { model: 'seedance-2.5', source_task_id: 'task_draft', output_resolution: '4k', output_format: 'mov', return_last_frame: true } satisfies TextToVideoParams;
  const omni25 = { model: 'seedance-2.5', prompt: 'Make it snow', reference_video_urls: ['https://cdn.runapi.ai/public/samples/reference.mp4'], omni_reference_task_type: 'edit', aspect_ratio: 'auto', duration_seconds: -1 } satisfies TextToVideoParams;
  const s26 = { model: 'seedance-2.6', reference_audio_urls: ['https://cdn.runapi.ai/public/samples/voice.mp3'], output_resolution: '4k' } satisfies TextToVideoParams;
  const s26Flash = { model: 'seedance-2.6-flash', reference_audio_urls: ['https://cdn.runapi.ai/public/samples/voice.mp3'], output_resolution: '1080p', omni_reference_task_type: 'reference' } satisfies TextToVideoParams;

  // @ts-expect-error Draft render forbids prompt.
  const badRenderPrompt: TextToVideoParams = { model: 'seedance-2.5', source_task_id: 'task_draft', output_resolution: '1080p', prompt: 'nope' };
  // @ts-expect-error Seedance 2.6 rejects 480p.
  const bad26Res: TextToVideoParams = { model: 'seedance-2.6', prompt: 'A city', output_resolution: '480p' };
  // @ts-expect-error Seedance 2.6 Flash rejects 4k.
  const bad26FlashRes: TextToVideoParams = { model: 'seedance-2.6-flash', prompt: 'A city', output_resolution: '4k' };

  expect([draft, render, omni25, s26, s26Flash]).toHaveLength(5);
  expect([badRenderPrompt, bad26Res, bad26FlashRes]).toHaveLength(3);
});
