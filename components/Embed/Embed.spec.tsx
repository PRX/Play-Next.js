import type { IEmbedData, IMediaData } from '@interfaces/data';
// eslint-disable-next-line import/no-extraneous-dependencies
import { render, screen } from '@testing-library/react';
import Embed from './Embed';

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

describe('components/Embed', () => {
  describe('Embed', () => {
    const mockMedia: IMediaData = {
      guid: 'foo-bar',
      link: 'http://foo.com/foo-bar',
      title: 'Foo Bar',
      sources: [{ type: 'audio/mpeg', url: 'http://foo.com/foo-bar.mp3' }],
      hasAudioSourceAt: 0,
      hasVideoSourceAt: false
    };

    test('should show unavailable message when there is no media', () => {
      render(<Embed config={{ mediaType: 'audio' }} data={{} as IEmbedData} />);

      expect(screen.queryByText('Episode Not Available')).not.toBeNull();
    });

    test('should show unavailable message when media has no audio source', () => {
      render(
        <Embed
          config={{ mediaType: 'audio' }}
          data={
            { media: { ...mockMedia, hasAudioSourceAt: false } } as IEmbedData
          }
        />
      );

      expect(screen.queryByText('Episode Not Available')).not.toBeNull();
    });

    test('should not show unavailable message when media has an audio source', () => {
      render(
        <Embed
          config={{ mediaType: 'audio' }}
          data={{ media: mockMedia } as IEmbedData}
        />
      );

      expect(screen.queryByText('Episode Not Available')).toBeNull();
      expect(screen.queryByText('Player')).not.toBeNull();
    });
  });
});
