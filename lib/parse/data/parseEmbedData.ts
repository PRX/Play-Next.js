import type { IMediaData, IEmbedData, IRss } from '@interfaces/data';
import type { IEmbedConfig } from '@interfaces/config';
import convertDurationToSeconds from '@lib/convert/string/convertDurationToSeconds';
import generateAudioUrl from '@lib/generate/string/generateAudioUrl';
import getServiceFromUrl from '@lib/parse/string/getServiceFromUrl';
import isVideoMimeType from '@lib/validate/isVideoMimeType';
import isAudioMimeType from '@lib/validate/isAudioMimeType';
import parseRssItems from './parseRssItems';

/**
 * Parse RSS data object into embed data object for use on embed page.
 * @param config Embed config object.
 * @param rssData RSS data object.
 * @returns Embed data object.
 */
const parseEmbedData = (config: IEmbedConfig, rssData?: IRss): IEmbedData => {
  const {
    feedUrl,
    subscribeUrl,
    imageUrl: configBgImageUrl,
    title: configTitle,
    subtitle: configSubtitle,
    audioUrl: configAudioUrl,
    audioUrlPreview: configAudioUrlPreview,
    episodeGuid: configEpisodeGuid,
    episodeImageUrl: configImageUrl,
    mediaType,
    showPlaylist
  } = config;
  const {
    title: rssTitle,
    link: rssShareUrl,
    image: rssImage,
    podcast,
    itunes
  } = rssData || {};
  const playlistSize =
    !config.showPlaylist || config.showPlaylist === 'all'
      ? Infinity
      : config.showPlaylist;
  const playlistItems = rssData?.items?.slice(0, playlistSize);
  const totalEpisodesCount = playlistItems?.length || 0;
  const totalDuration = (playlistItems || []).reduce(
    (total, { itunes: itemItunes }) =>
      total + convertDurationToSeconds(itemItunes.duration),
    0
  );
  const { url: rssImageUrl } = rssImage || {};
  const { image: rssItunesImage, owner: rssItunesOwner } = itunes || {};
  const { value: podcastValue, follow: podcastFollow } = podcast || {};
  const { data: podcastFollowData } = podcastFollow || {};
  const podcastValueRecipient =
    podcastValue &&
    podcastValue.type === 'webmonetization' &&
    podcastValue.valueRecipients?.[0];
  const paymentPointer =
    podcastValueRecipient?.address ||
    (process.env.NODE_ENV !== 'production' && process.env.PAYMENT_POINTER);
  const useAudioOnly = isAudioMimeType(mediaType);
  const mediaItems = parseRssItems(rssData, config)?.map(
    (item) =>
      ({
        ...item,
        // Use feed title as audio items' subtitle.
        subtitle: rssTitle,
        ...(useAudioOnly && {
          // Try to use video source for audio when no audio source was detected.
          hasAudioSourceAt:
            item.hasAudioSourceAt !== false
              ? item.hasAudioSourceAt
              : item.hasVideoSourceAt,
          // Disable video for audio embeds.
          hasVideoSourceAt: false
        }),
        ...(!useAudioOnly && {
          // Try to use audio source for video when no video source was detected.
          hasVideoSourceAt:
            item.hasVideoSourceAt !== false
              ? item.hasVideoSourceAt
              : item.hasAudioSourceAt,
          // Disable audio for video embeds.
          hasAudioSourceAt: false
        })
      } as IMediaData)
  );
  const initialMediaIndex =
    mediaItems &&
    (configEpisodeGuid
      ? Math.max(
          0,
          mediaItems.findIndex((item) => item.guid === configEpisodeGuid)
        )
      : 0);
  const media: IMediaData = {
    // Establish defaults from feed props.
    ...((rssImageUrl || rssItunesImage) && {
      imageUrl: rssItunesImage || rssImageUrl
    }),

    // Override with feed items props.
    ...(mediaItems && {
      ...mediaItems[initialMediaIndex]
    }),

    // Override with values from config.
    ...(configTitle && { title: configTitle }),
    ...(configSubtitle && { subtitle: configSubtitle }),

    ...(configAudioUrl &&
      ((cau, mt) => {
        const u = new URL(cau);
        const fn = u.pathname.split('/').pop();
        const ext = fn.split('.').pop() || 'mp3';
        const type =
          // Media type can be just `audio`, which is not a valid source type.
          (mt?.includes('/') && mt) ||
          (['mp3'].includes(ext) && 'audio/mpeg') ||
          (['oga'].includes(ext) && 'audio/ogg') ||
          (['m4a'].includes(ext) && 'audio/mp4') ||
          (['opus', 'flac'].includes(ext) && `audio/${ext}`) ||
          (['ogv', 'ogg'].includes(ext) && 'video/ogg') ||
          (['mov'].includes(ext) && 'video/quicktime') ||
          (['avi'].includes(ext) && 'video/x-msvideo') ||
          (['wmv'].includes(ext) && 'video/x-ms-wmv') ||
          (['m3u8'].includes(ext) && 'application/x-mpegURL') ||
          (['mp4', 'webm'].includes(ext) && `video/${ext}`) ||
          'audio/mpeg';
        const hasAudioSourceAt = isAudioMimeType(mt || type) && 0;
        const hasVideoSourceAt = isVideoMimeType(mt || type) && 0;
        return {
          sources: [{ type, url: generateAudioUrl(cau), length: 0 }],
          hasAudioSourceAt,
          hasVideoSourceAt
        };
      })(configAudioUrl, mediaType)),

    ...(configAudioUrlPreview && {
      previewUrl: generateAudioUrl(configAudioUrlPreview)
    }),
    ...(configImageUrl && { imageUrl: configImageUrl })
  };
  const mediaHasProps =
    Object.keys(media).length > 0 && !!media.sources?.length;
  const playlist = !!showPlaylist && mediaItems;
  const bgImageUrl =
    configBgImageUrl || rssItunesImage || rssImageUrl || media.imageUrl;
  const followLinks = [
    ...(podcastFollowData?.links
      ? podcastFollowData.links.map((l) => ({
          ...l,
          service: getServiceFromUrl(l.href) || null
        }))
      : []),
    ...(subscribeUrl || feedUrl
      ? [{ href: subscribeUrl || feedUrl, text: 'RSS Feed', service: 'rss' }]
      : [])
  ];
  const shareUrl = showPlaylist ? rssShareUrl : media.link || rssShareUrl;

  const data: IEmbedData = {
    ...(bgImageUrl && { bgImageUrl }),
    ...(mediaHasProps && { media }),
    ...(playlist &&
      playlist.length > 1 && { playlist, totalEpisodesCount, totalDuration }),
    ...(rssTitle && { rssTitle }),
    ...(shareUrl && { shareUrl }),
    ...(rssItunesOwner && { owner: rssItunesOwner }),
    followLinks,
    ...(paymentPointer && { paymentPointer })
  };

  return data;
};

export default parseEmbedData;
