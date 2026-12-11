import 'temporal-polyfill/global';
import { NextRequest, NextResponse } from 'next/server';

const deploymentEnv =
  process.env.PRX_ENVIRONMENT || process.env.NODE_ENV || 'development';

function logger(
  request: NextRequest,
  response: NextResponse | Response,
  requestedAt: Temporal.Instant
) {
  const requestUrl = request.nextUrl.clone();
  const now = Temporal.Now.instant();
  const responseDuration = now.since(requestedAt);

  console.log('Middleware Logger', {
    totalTime: responseDuration.milliseconds,
    request: {
      path: requestUrl.pathname,
      searchParams: requestUrl.searchParams.toString(),
      method: request.method,
      headers: request.headers
        .entries()
        // biome-ignore lint/performance/noAccumulatingSpread: Fine for now.
        .reduce((acc, [k, v]) => ({ ...acc, [k]: v }), {})
    },
    response: {
      status: response.status,
      statusText: response.statusText,
      headers: response.headers
        .entries()
        // biome-ignore lint/performance/noAccumulatingSpread: Fine for now.
        .reduce((acc, [k, v]) => ({ ...acc, [k]: v }), {})
    }
  });
}

export async function middleware(request: NextRequest) {
  const requestedAt = Temporal.Now.instant();
  const url = request.nextUrl.clone();

  /**
   * Check if image URL passed to image api is accessible.
   */
  const imageApiUrl = url.searchParams.get('url');
  if (url.pathname.startsWith('/_next/image') && imageApiUrl) {
    let isImageUrlOk = false;

    try {
      const imageHeaders = await fetch(imageApiUrl, { method: 'HEAD' });

      isImageUrlOk = imageHeaders.ok;
    } catch (err) {
      console.warn('Error fetching source image.', { err });
    }

    if (!isImageUrlOk) {
      const response = Response.json(
        {
          success: false,
          message: `Source image not accessible: ${imageApiUrl}`
        },
        { status: 422 }
      );

      logger(request, response, requestedAt);

      return response;
    }
  }

  /**
   * Add response headers.
   */
  const response = NextResponse.next();

  if (true || deploymentEnv !== 'development') {
    logger(request, response, requestedAt);
  }

  return response;
}

export const config = {
  matcher: [
    '/_next/image',
    // All routes to non-static assets.
    '/((?!_next/static|favicon.ico|.well-known|fonts).*)'
  ]
};
