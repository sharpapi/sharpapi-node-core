const { SharpApiJobTypeEnum } = require('../src');

// Endpoint packages published before core 1.3 read these paths from core.
// Removing any of them breaks those packages for everyone who installs them.
const KEYS_USED_BY_PUBLISHED_PACKAGES = {
  CONTENT_DETECT_EMAILS: '/content/detect_emails',
  CONTENT_DETECT_PHONES: '/content/detect_phones',
  CONTENT_DETECT_SPAM: '/content/detect_spam',
  CONTENT_DETECT_URLS: '/content/detect_urls',
  CONTENT_KEYWORDS: '/content/keywords',
  CONTENT_PARAPHRASE: '/content/paraphrase',
  CONTENT_PROOFREAD: '/content/proofread',
  CONTENT_SUMMARIZE: '/content/summarize',
  CONTENT_TRANSLATE: '/content/translate',
  ECOMMERCE_PRODUCT_CATEGORIES: '/ecommerce/product_categories',
  ECOMMERCE_PRODUCT_INTRO: '/ecommerce/product_intro',
  ECOMMERCE_REVIEW_SENTIMENT: '/ecommerce/review_sentiment',
  ECOMMERCE_THANK_YOU_EMAIL: '/ecommerce/thank_you_email',
  HR_JOB_DESCRIPTION: '/hr/job_description',
  HR_PARSE_RESUME: '/hr/parse_resume',
  HR_RELATED_JOB_POSITIONS: '/hr/related_job_positions',
  HR_RELATED_SKILLS: '/hr/related_skills',
  HR_RESUME_JOB_MATCH_SCORE: '/hr/resume_job_match_score',
  SEO_GENERATE_TAGS: '/seo/generate_tags',
  TTH_HOSPITALITY_PRODUCT_CATEGORIES: '/tth/hospitality_product_categories',
  TTH_REVIEW_SENTIMENT: '/tth/review_sentiment',
  TTH_TA_PRODUCT_CATEGORIES: '/tth/ta_product_categories',
};

test.each(Object.entries(KEYS_USED_BY_PUBLISHED_PACKAGES))('SharpApiJobTypeEnum.%s points to %s', (key, url) => {
  expect(SharpApiJobTypeEnum[key].url).toBe(url);
});
