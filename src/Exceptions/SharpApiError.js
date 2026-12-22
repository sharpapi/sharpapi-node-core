/**
 * SharpAPI Error
 *
 * Custom error class that carries an HTTP status code.
 * Mirrors PHP's ApiException from sharpapi/php-core.
 */
class SharpApiError extends Error {
  /**
   * @param {string} message - Error message.
   * @param {number|null} statusCode - HTTP status code (e.g. 402, 422, 429, 408).
   * @param {object|null} details - The API's JSON error body, when there is one.
   */
  constructor(message, statusCode = null, details = null) {
    super(message);
    this.name = 'SharpApiError';
    this.statusCode = statusCode;
    this.details = details;

    // Set on a 402 when the monthly quota cannot cover the job.
    this.reason = details?.reason ?? null;
    this.estimatedWords = details?.estimated_words ?? null;
    this.remainingWords = details?.remaining_words ?? null;
  }

  /**
   * Wraps an axios error for an HTTP error response (4xx/5xx) from the API.
   * `response` is kept, so code that reads `error.response.status` keeps working.
   *
   * @param {object} axiosError - Error thrown by axios, with `response` set.
   * @returns {SharpApiError}
   */
  static fromHttpError(axiosError) {
    const { status, data } = axiosError.response;
    const details = data && typeof data === 'object' ? data : null;
    // Most endpoints put the reason in `message`; a few (e.g. the URL scraper) use `error`.
    const error = new SharpApiError(details?.message || details?.error || axiosError.message, status, details);
    error.response = axiosError.response;
    error.cause = axiosError;
    return error;
  }
}

module.exports = { SharpApiError };
