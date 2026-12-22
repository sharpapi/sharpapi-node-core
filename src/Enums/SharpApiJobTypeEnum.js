/**
 * @deprecated Kept only because endpoint packages published before core 1.3 read their
 * API paths from it. New code should pass the path to makeRequest() directly.
 */
class SharpApiJobTypeEnum {
  static ECOMMERCE_REVIEW_SENTIMENT = {
    value: 'ecommerce_review_sentiment',
    url: '/ecommerce/review_sentiment',
  };

  static ECOMMERCE_PRODUCT_CATEGORIES = {
    value: 'ecommerce_product_categories',
    url: '/ecommerce/product_categories',
  };

  static ECOMMERCE_PRODUCT_INTRO = {
    value: 'ecommerce_product_intro',
    url: '/ecommerce/product_intro',
  };

  static ECOMMERCE_THANK_YOU_EMAIL = {
    value: 'ecommerce_thank_you_email',
    url: '/ecommerce/thank_you_email',
  };

  static ECOMMERCE_PRODUCT_DESCRIPTION = {
    value: 'ecommerce_product_description',
    url: '/ecommerce/product_description',
  };

  static HR_PARSE_RESUME = {
    value: 'hr_parse_resume',
    url: '/hr/parse_resume',
  };

  static HR_JOB_DESCRIPTION = {
    value: 'hr_job_description',
    url: '/hr/job_description',
  };

  static HR_RELATED_SKILLS = {
    value: 'hr_related_skills',
    url: '/hr/related_skills',
  };

  static HR_RELATED_JOB_POSITIONS = {
    value: 'hr_related_job_positions',
    url: '/hr/related_job_positions',
  };

  static TTH_REVIEW_SENTIMENT = {
    value: 'tth_review_sentiment',
    url: '/tth/review_sentiment',
  };

  static TTH_TA_PRODUCT_CATEGORIES = {
    value: 'tth_ta_product_categories',
    url: '/tth/ta_product_categories',
  };

  static TTH_HOSPITALITY_PRODUCT_CATEGORIES = {
    value: 'tth_hospitality_product_categories',
    url: '/tth/hospitality_product_categories',
  };

  static CONTENT_DETECT_PHONES = {
    value: 'content_detect_phones',
    url: '/content/detect_phones',
  };

  static CONTENT_DETECT_EMAILS = {
    value: 'content_detect_emails',
    url: '/content/detect_emails',
  };

  static CONTENT_DETECT_SPAM = {
    value: 'content_detect_spam',
    url: '/content/detect_spam',
  };

  static CONTENT_DETECT_ADDRESS = {
    value: 'content_detect_address',
    url: '/content/detect_address',
  };

  static CONTENT_DETECT_PROFANITIES = {
    value: 'content_detect_profanities',
    url: '/content/detect_profanities',
  };

  static CONTENT_SUMMARIZE = {
    value: 'content_summarize',
    url: '/content/summarize',
  };

  static CONTENT_KEYWORDS = {
    value: 'content_keywords',
    url: '/content/keywords',
  };

  static CONTENT_TRANSLATE = {
    value: 'content_translate',
    url: '/content/translate',
  };

  static CONTENT_PARAPHRASE = {
    value: 'content_paraphrase',
    url: '/content/paraphrase',
  };

  static CONTENT_PROOFREAD = {
    value: 'content_proofread',
    url: '/content/proofread',
  };

  static SEO_GENERATE_TAGS = {
    value: 'seo_generate_tags',
    url: '/seo/generate_tags',
  };

  static CONTENT_DETECT_URLS = {
    value: 'content_detect_urls',
    url: '/content/detect_urls',
  };

  static HR_RESUME_JOB_MATCH_SCORE = {
    value: 'hr_resume_job_match_score',
    url: '/hr/resume_job_match_score',
  };
}

module.exports = { SharpApiJobTypeEnum };
