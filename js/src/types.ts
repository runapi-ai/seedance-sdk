import type { AsyncTaskStatus, TaskResponse } from '@runapi.ai/core';

// Model types
export type SeedanceModel =
  | 'seedance-1.5-pro'
  | 'seedance-2.0'
  | 'seedance-2.0-fast'
  | 'seedance-2.5'
  | 'seedance-2.5-flash'
  | 'seedance-2.6'
  | 'seedance-2.6-flash'
  | 'seedance-2-mini'
  | 'seedance-v1-pro'
  | 'seedance-v1-pro-fast';
export type SeedanceModel2 = 'seedance-2.0' | 'seedance-2.0-fast' | 'seedance-2-mini';
export type SeedanceModelV1 = 'seedance-v1-pro' | 'seedance-v1-pro-fast';

// Aspect ratios
export type AspectRatio15Pro = '1:1' | '4:3' | '3:4' | '16:9' | '9:16' | '21:9';
export type AspectRatio2 = AspectRatio15Pro | 'auto';
export type AspectRatioV1Pro = '1:1' | '4:3' | '3:4' | '16:9' | '9:16' | '21:9';

// Resolutions
export type Resolution15Pro = '480p' | '720p' | '1080p';
export type Resolution2 = '480p' | '720p' | '1080p' | '4k';
export type Resolution25 = '480p' | '720p' | '1080p' | '4k';
export type ResolutionV1 = '480p' | '720p' | '1080p';
export type ResolutionV1ProFast = '720p' | '1080p';

// V1 duration_seconds accepts 5 or 10 seconds.
export type DurationV1 = 5 | 10;
export type Duration15Pro = number;

// Common fields shared by all generation modes
interface GenerationCommonParams {
  /** Text description of desired video content */
  prompt: string;
  /** URL for completion callback */
  callback_url?: string;
}

interface AudioGenerationParams {
  /** Generate audio track for the video */
  generate_audio?: boolean;
}

interface SeedParams {
  /** Random seed; `-1` for random. Integer in [-1, 2147483647]. */
  seed?: number;
}

/**
 * seedance-1.5-pro generation parameters.
 * Supports text-to-video and image-to-video with camera lock.
 */
export interface Generation15ProParams extends GenerationCommonParams, AudioGenerationParams, SeedParams {
  model: 'seedance-1.5-pro';
  /** Required for seedance-1.5-pro */
  aspect_ratio: AspectRatio15Pro;
  output_resolution?: Resolution15Pro;
  /** Integer 4-12 seconds */
  duration_seconds: Duration15Pro;
  /** Up to 2 source image URLs for image-to-video */
  source_image_urls?: string[];
  /** Lock camera movement */
  lock_camera?: boolean;
}

// --- seedance-2.x modes (mutually exclusive) ---

/** Common fields for all 2.x modes */
interface Generation2BaseFields extends GenerationCommonParams, AudioGenerationParams {
  model: SeedanceModel2;
  aspect_ratio?: AspectRatio2;
  output_resolution?: Resolution2;
  /** Integer duration from 4 through 15 seconds. */
  duration_seconds?: number;
}

/**
 * seedance-2.x text-to-video mode.
 * Pure text prompt, no image/reference inputs.
 */
export interface Generation2TextParams extends Generation2BaseFields {
  /** Enable web search for prompt enrichment in pure text-to-video mode. */
  web_search?: boolean;
  first_frame_image_url?: never;
  last_frame_image_url?: never;
  reference_image_urls?: never;
  reference_video_urls?: never;
  reference_audio_urls?: never;
}

/**
 * seedance-2.x frame mode.
 * Guide generation with first (required) and optional last frame images.
 * Mutually exclusive with reference mode.
 */
export interface Generation2FrameParams extends Generation2BaseFields {
  /** First frame image URL (required for frame mode) */
  first_frame_image_url: string;
  /** Last frame image URL */
  last_frame_image_url?: string;
  web_search?: never;
  reference_image_urls?: never;
  reference_video_urls?: never;
  reference_audio_urls?: never;
}

/**
 * seedance-2.x reference mode.
 * Guide generation with reference images, videos, or audio.
 * Mutually exclusive with frame mode.
 */
export interface Generation2ReferenceParams extends Generation2BaseFields {
  /** Reference image URLs (max 9) */
  reference_image_urls?: string[];
  /** Reference video URLs (max 3, total duration <= 15s) */
  reference_video_urls?: string[];
  /** Reference audio URLs (max 3, requires image or video) */
  reference_audio_urls?: string[];
  first_frame_image_url?: never;
  last_frame_image_url?: never;
  web_search?: never;
}

// --- seedance-2.5 modes (mutually exclusive) ---

export type OutputFormat25 = 'mp4' | 'mov';

interface Generation25BaseFields extends GenerationCommonParams, AudioGenerationParams {
  model: 'seedance-2.5';
  aspect_ratio?: AspectRatio2;
  output_resolution?: Resolution25;
  /** `-1` selects duration automatically; explicit durations are integers from 4 through 30. */
  duration_seconds?: number;
  /** Return the generated video's last frame. */
  return_last_frame?: boolean;
  /** Output video container. */
  output_format?: OutputFormat25;
  /** Enable online prompt enrichment. */
  web_search?: boolean;
  /** Create a 480p draft video valid for 7 days. Requires `output_resolution: '480p'` when true. */
  draft?: boolean;
  source_task_id?: never;
}

export interface Generation25DraftRenderParams {
  model: 'seedance-2.5';
  /** Completed Seedance 2.5 draft task ID to render at 1080p or 4k. */
  source_task_id: string;
  /** Final render resolution. */
  output_resolution: '1080p' | '4k';
  /** Output video container. */
  output_format?: OutputFormat25;
  /** Return the generated video's last frame. */
  return_last_frame?: boolean;
  /** URL for completion callback. */
  callback_url?: string;
  prompt?: never;
  draft?: never;
  aspect_ratio?: never;
  duration_seconds?: never;
  generate_audio?: never;
  web_search?: never;
  first_frame_image_url?: never;
  last_frame_image_url?: never;
  reference_image_urls?: never;
  reference_video_urls?: never;
  reference_audio_urls?: never;
  omni_reference_task_type?: never;
}

export interface Generation25TextParams extends Generation25BaseFields {
  first_frame_image_url?: never;
  last_frame_image_url?: never;
  reference_image_urls?: never;
  reference_video_urls?: never;
  reference_audio_urls?: never;
  omni_reference_task_type?: never;
}

export interface Generation25FrameParams extends Generation25BaseFields {
  first_frame_image_url: string;
  last_frame_image_url?: string;
  reference_image_urls?: never;
  reference_video_urls?: never;
  reference_audio_urls?: never;
  omni_reference_task_type?: never;
}

export interface Generation25ReferenceParams extends Generation25BaseFields {
  /** Reference image URLs, up to 30. */
  reference_image_urls?: string[];
  /** Reference video URLs, up to 10. */
  reference_video_urls?: string[];
  /** Reference audio URLs, up to 10. */
  reference_audio_urls?: string[];
  /** Explicit task type for multimodal reference requests. */
  omni_reference_task_type?: 'auto' | 'reference' | 'edit' | 'extend';
  first_frame_image_url?: never;
  last_frame_image_url?: never;
}

// --- seedance-2.5-flash modes ---

interface Generation25FlashBaseFields extends Omit<Generation25BaseFields, 'model' | 'prompt' | 'output_resolution' | 'draft' | 'source_task_id'> {
  model: 'seedance-2.5-flash';
  prompt?: string;
  output_resolution?: '480p' | '720p';
}

export interface Generation25FlashTextParams extends Generation25FlashBaseFields {
  prompt: string;
  first_frame_image_url?: never;
  last_frame_image_url?: never;
  reference_image_urls?: never;
  reference_video_urls?: never;
  reference_audio_urls?: never;
  omni_reference_task_type?: never;
}

export interface Generation25FlashFrameParams extends Generation25FlashBaseFields {
  aspect_ratio?: 'auto';
  first_frame_image_url: string;
  last_frame_image_url?: string;
  reference_image_urls?: never;
  reference_video_urls?: never;
  reference_audio_urls?: never;
  omni_reference_task_type?: never;
}

interface Generation25FlashReferenceFields extends Generation25FlashBaseFields {
  /** Reference image URLs, up to 10. */
  reference_image_urls?: string[];
  /** Reference video URLs, up to 5. */
  reference_video_urls?: string[];
  /** Reference audio URLs, up to 5. Audio-only references are supported. */
  reference_audio_urls?: string[];
  /** Explicit task type for multimodal reference requests. */
  omni_reference_task_type?: 'auto' | 'reference';
  first_frame_image_url?: never;
  last_frame_image_url?: never;
}

type Generation25FlashReferenceInputs =
  | { reference_image_urls: string[] }
  | { reference_video_urls: string[] }
  | { reference_audio_urls: string[] };

export type Generation25FlashReferenceParams =
  | (Generation25FlashReferenceFields & Generation25FlashReferenceInputs)
  | (Omit<Generation25FlashReferenceFields, 'omni_reference_task_type' | 'aspect_ratio' | 'duration_seconds'> & {
      omni_reference_task_type: 'edit';
      reference_video_urls: string[];
      aspect_ratio?: 'auto';
      duration_seconds?: -1;
    })
  | (Omit<Generation25FlashReferenceFields, 'omni_reference_task_type' | 'aspect_ratio'> & {
      omni_reference_task_type: 'extend';
      reference_video_urls: string[];
      aspect_ratio?: 'auto';
    });

// --- seedance-2.6 and seedance-2.6-flash modes ---

interface Generation26BaseFields extends Omit<Generation25BaseFields, 'model' | 'prompt' | 'output_resolution' | 'draft' | 'source_task_id'> {
  model: 'seedance-2.6';
  prompt?: string;
  output_resolution?: '720p' | '1080p' | '4k';
}

interface Generation26FlashBaseFields extends Omit<Generation26BaseFields, 'model' | 'output_resolution'> {
  model: 'seedance-2.6-flash';
  output_resolution?: '720p' | '1080p';
}

export interface Generation26TextParams extends Generation26BaseFields {
  prompt: string;
  first_frame_image_url?: never;
  last_frame_image_url?: never;
  reference_image_urls?: never;
  reference_video_urls?: never;
  reference_audio_urls?: never;
  omni_reference_task_type?: never;
}

export interface Generation26FrameParams extends Generation26BaseFields {
  aspect_ratio?: 'auto';
  first_frame_image_url: string;
  last_frame_image_url?: string;
  reference_image_urls?: never;
  reference_video_urls?: never;
  reference_audio_urls?: never;
  omni_reference_task_type?: never;
}

interface Generation26ReferenceFields extends Generation26BaseFields {
  /** Reference image URLs, up to 30. */
  reference_image_urls?: string[];
  /** Reference video URLs, up to 10. */
  reference_video_urls?: string[];
  /** Reference audio URLs, up to 10. Audio-only references are supported. */
  reference_audio_urls?: string[];
  /** Explicit task type for multimodal reference requests. */
  omni_reference_task_type?: 'auto' | 'reference';
  first_frame_image_url?: never;
  last_frame_image_url?: never;
}

export type Generation26ReferenceParams =
  | (Generation26ReferenceFields & Generation25FlashReferenceInputs)
  | (Omit<Generation26ReferenceFields, 'omni_reference_task_type' | 'aspect_ratio' | 'duration_seconds'> & {
      omni_reference_task_type: 'edit';
      reference_video_urls: string[];
      aspect_ratio?: 'auto';
      duration_seconds: -1;
    })
  | (Omit<Generation26ReferenceFields, 'omni_reference_task_type' | 'aspect_ratio'> & {
      omni_reference_task_type: 'extend';
      reference_video_urls: string[];
      aspect_ratio?: 'auto';
    });

export interface Generation26FlashTextParams extends Generation26FlashBaseFields {
  prompt: string;
  first_frame_image_url?: never;
  last_frame_image_url?: never;
  reference_image_urls?: never;
  reference_video_urls?: never;
  reference_audio_urls?: never;
  omni_reference_task_type?: never;
}

export interface Generation26FlashFrameParams extends Generation26FlashBaseFields {
  aspect_ratio?: 'auto';
  first_frame_image_url: string;
  last_frame_image_url?: string;
  reference_image_urls?: never;
  reference_video_urls?: never;
  reference_audio_urls?: never;
  omni_reference_task_type?: never;
}

interface Generation26FlashReferenceFields extends Generation26FlashBaseFields {
  /** Reference image URLs, up to 10. */
  reference_image_urls?: string[];
  /** Reference video URLs, up to 5. */
  reference_video_urls?: string[];
  /** Reference audio URLs, up to 5. Audio-only references are supported. */
  reference_audio_urls?: string[];
  /** Explicit task type for multimodal reference requests. */
  omni_reference_task_type?: 'auto' | 'reference';
  first_frame_image_url?: never;
  last_frame_image_url?: never;
}

export type Generation26FlashReferenceParams =
  | (Generation26FlashReferenceFields & Generation25FlashReferenceInputs)
  | (Omit<Generation26FlashReferenceFields, 'omni_reference_task_type' | 'aspect_ratio' | 'duration_seconds'> & {
      omni_reference_task_type: 'edit';
      reference_video_urls: string[];
      aspect_ratio?: 'auto';
      duration_seconds: -1;
    })
  | (Omit<Generation26FlashReferenceFields, 'omni_reference_task_type' | 'aspect_ratio'> & {
      omni_reference_task_type: 'extend';
      reference_video_urls: string[];
      aspect_ratio?: 'auto';
    });

// --- seedance-v1-* modes ---

/** Common fields for v1-pro (not v1-pro-fast). */
interface GenerationV1SharedParams extends GenerationCommonParams, SeedParams {
  /** `5` or `10`. Required. */
  duration_seconds: DurationV1;
  output_resolution?: ResolutionV1;
  /** Lock camera movement */
  lock_camera?: boolean;
}

/**
 * seedance-v1-pro text-to-video or image-to-video. Mode is auto-detected by
 * `first_frame_image_url` presence.
 */
export interface GenerationV1ProParams extends GenerationV1SharedParams {
  model: 'seedance-v1-pro';
  /** Required in text-to-video mode. Omit when `first_frame_image_url` is set. */
  aspect_ratio?: AspectRatioV1Pro;
  /** First frame image URL. Triggers image-to-video mode when set. */
  first_frame_image_url?: string;
}

/**
 * seedance-v1-pro-fast image-to-video only. Smaller parameter surface —
 * no `aspect_ratio` or `lock_camera`.
 */
export interface GenerationV1ProFastParams extends GenerationCommonParams, SeedParams {
  model: 'seedance-v1-pro-fast';
  /** Required first frame image URL. */
  first_frame_image_url: string;
  output_resolution?: ResolutionV1ProFast;
  duration_seconds: DurationV1;
}

/** Discriminated union of all generation parameter variants */
export type TextToVideoParams =
  | Generation15ProParams
  | Generation2TextParams
  | Generation2FrameParams
  | Generation2ReferenceParams
  | Generation25DraftRenderParams
  | Generation25TextParams
  | Generation25FrameParams
  | Generation25ReferenceParams
  | Generation25FlashTextParams
  | Generation25FlashFrameParams
  | Generation25FlashReferenceParams
  | Generation26TextParams
  | Generation26FrameParams
  | Generation26ReferenceParams
  | Generation26FlashTextParams
  | Generation26FlashFrameParams
  | Generation26FlashReferenceParams
  | GenerationV1ProParams
  | GenerationV1ProFastParams;

// Response types

export interface TaskCreateResponse {
  id: string;
}

export interface VideoMetadata {
  url: string;
}

export interface TextToVideoResponse extends TaskResponse {
  id: string;
  status: AsyncTaskStatus;
  videos?: VideoMetadata[];
  last_frame_image_url?: string;
  error?: string;
  [key: string]: unknown;
}

/**
 * Resolved response returned by the `run()` method after polling sees
 * `status: 'completed'`. Narrows `videos` to non-optional; `last_frame_image_url`
 * stays optional because it may be absent.
 */
export type CompletedTextToVideoResponse = TextToVideoResponse & {
  status: 'completed';
  videos: VideoMetadata[];
};
