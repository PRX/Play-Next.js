import type { IEmbedData, IMediaData } from '@interfaces/data';
// eslint-disable-next-line import/no-extraneous-dependencies
import { render, screen } from '@testing-library/react';
import VideoEmbed from './VideoEmbed';

// Jest can't render SVG imports as components, and the real player uses many.
jest.mock('@components/Player', () => ({
  __esModule: true,
  default: () => 'Player'
}));
jest.mock('@svg/icons/MoreHoriz.svg', () => ({
  __esModule: true,
  default: () => null
}));
jest.mock('@svg/icons/Close.svg', () => ({
  __esModule: true,
  default: () => null
}));
jest.mock('./VideoElement', () => ({
  __esModule: true,
  default: () => null
}));

describe('components/Embed', () => {
  describe('VideoEmbed', () => {
    const mockMedia: IMediaData = {
      guid: 'foo-bar',
      link: 'http://foo.com/foo-bar',
      title: 'Foo Bar',
      sources: [{ type: 'video/mp4', url: 'http://foo.com/foo-bar.mp4' }],
      hasAudioSourceAt: false,
      hasVideoSourceAt: 0
    };

    test('should show unavailable message when there is no media', () => {
      render(
        <VideoEmbed
          config={{ mediaType: 'video/mp4' }}
          data={{} as IEmbedData}
        />
      );

      expect(screen.queryByText('Episode Not Available')).not.toBeNull();
    });

    test('should show unavailable message when media has no video source', () => {
      render(
        <VideoEmbed
          config={{ mediaType: 'video/mp4' }}
          data={
            { media: { ...mockMedia, hasVideoSourceAt: false } } as IEmbedData
          }
        />
      );

      expect(screen.queryByText('Episode Not Available')).not.toBeNull();
    });

    test('should not show unavailable message when media has a video source', () => {
      render(
        <VideoEmbed
          config={{ mediaType: 'video/mp4' }}
          data={{ media: mockMedia } as IEmbedData}
        />
      );

      expect(screen.queryByText('Episode Not Available')).toBeNull();
      expect(screen.queryByText('Player')).not.toBeNull();
    });
  });
});
