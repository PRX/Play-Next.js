/**
 * @file Transcript.ts
 * Define types for transcript data and conversions.
 */

import type { IRssPodcastTranscriptJsonSegment } from './IRssPodcast';

export type TranscriptTypeConversion<ConvertToType = string> = {
  check(ct: string, t: string): boolean;
  convert(t: string): ConvertToType;
};

export type SpeakerSegmentsBlock = {
  segments: IRssPodcastTranscriptJsonSegment[];
  speaker?: string;
};
