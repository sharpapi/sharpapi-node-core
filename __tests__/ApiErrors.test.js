const axios = require('axios');
const { SharpApiCoreService, SharpApiError, SharpApiJob } = require('../src');

jest.mock('axios');

function httpError(status, data) {
  return Object.assign(new Error(`Request failed with status code ${status}`), {
    response: { status, data, headers: {} },
  });
}

describe('API error responses', () => {
  beforeEach(() => jest.clearAllMocks());

  test('a 402 for insufficient quota exposes the message and both word counts', async () => {
    axios.post.mockRejectedValueOnce(httpError(402, {
      code: 'PAYMENT_REQUIRED',
      message: 'Parsing this statement needs about 5000 words, but only 1200 words are left.',
      reason: 'insufficient_quota',
      estimated_words: 5000,
      remaining_words: 1200,
    }));
    const service = new SharpApiCoreService('key');
    service.throttleRequests = false;

    const error = await service.makeRequest('POST', '/content/translate', {}).catch((e) => e);

    expect(error).toBeInstanceOf(SharpApiError);
    expect(error.statusCode).toBe(402);
    expect(error.message).toBe('Parsing this statement needs about 5000 words, but only 1200 words are left.');
    expect(error.reason).toBe('insufficient_quota');
    expect(error.estimatedWords).toBe(5000);
    expect(error.remainingWords).toBe(1200);
    expect(error.response.status).toBe(402);
  });

  test('a 422 on a file upload carries the API message', async () => {
    axios.post.mockRejectedValueOnce(httpError(422, { code: 'UNPROCESSABLE', message: 'The file has no text to translate.' }));
    const service = new SharpApiCoreService('key');
    service.throttleRequests = false;

    const error = await service.makeRequest('POST', '/content/translate_document', {}, __filename).catch((e) => e);

    expect(error).toBeInstanceOf(SharpApiError);
    expect(error.statusCode).toBe(422);
    expect(error.message).toBe('The file has no text to translate.');
    expect(error.details).toEqual({ code: 'UNPROCESSABLE', message: 'The file has no text to translate.' });
  });

  test('an error body with `error` instead of `message` still gives its reason', async () => {
    axios.get.mockRejectedValueOnce(httpError(400, { error: 'The URL could not be reached.' }));
    const service = new SharpApiCoreService('key');
    service.throttleRequests = false;

    const error = await service.makeRequest('GET', '/utilities/scrape_url', { url: 'https://x' }).catch((e) => e);

    expect(error.message).toBe('The URL could not be reached.');
  });

  test('network errors without a response are rethrown unchanged', async () => {
    const networkError = new Error('socket hang up');
    axios.post.mockRejectedValueOnce(networkError);
    const service = new SharpApiCoreService('key');
    service.throttleRequests = false;

    await expect(service.makeRequest('POST', '/content/translate', {})).rejects.toBe(networkError);
  });
});

describe('SharpApiJob result', () => {
  test('decodes a JSON string result', () => {
    const job = new SharpApiJob('id', 'content_translate', 'success', '{"content":"Hallo"}');

    expect(job.getResultObject()).toEqual({ content: 'Hallo' });
    expect(job.getResultJson()).toBe('{\n  "content": "Hallo"\n}');
  });

  test('returns an already decoded result as it is', () => {
    const job = new SharpApiJob('id', 'content_translate', 'success', { content: 'Hallo' });

    expect(job.getResultObject()).toEqual({ content: 'Hallo' });
  });
});
