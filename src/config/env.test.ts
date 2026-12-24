import { describe, expect, it } from 'vitest';
import { loadEnv } from './env';

const valid = {
  OPENROUTER_API_KEY: 'key',
  OPENROUTER_MODEL_STT: 'stt',
  OPENROUTER_MODEL_DIRECTOR: 'director',
  OPENROUTER_MODEL_COMPOSER: 'composer',
  OPENROUTER_MODEL_REVIEWER: 'reviewer',
};

describe('loadEnv', () => {
  it('names the missing variable', () => {
    expect(() => loadEnv({ ...valid, OPENROUTER_API_KEY: undefined })).toThrow(
      'OPENROUTER_API_KEY',
    );
  });

  it('treats an empty value as missing', () => {
    expect(() => loadEnv({ ...valid, OPENROUTER_MODEL_STT: '' })).toThrow('OPENROUTER_MODEL_STT');
  });

  it('applies defaults', () => {
    const env = loadEnv({ ...valid, MAX_COST_PER_JOB_USD: '' });

    expect(env.MAX_COST_PER_JOB_USD).toBe(1);
    expect(env.STORAGE_DIR).toBe('./storage');
  });

  it('rejects a non positive cost limit', () => {
    expect(() => loadEnv({ ...valid, MAX_COST_PER_JOB_USD: '0' })).toThrow('MAX_COST_PER_JOB_USD');
  });
});
