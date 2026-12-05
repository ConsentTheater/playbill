import { expect, it } from 'vitest';
import { loadActors, matchCookie } from '../src/index.js';

it('matches all documented AWSALBAPP shards through one family entry', () => {
  const db = loadActors(['functional']);
  expect(Object.keys(db.cookies).filter(name => name.startsWith('AWSALBAPP-'))).toEqual(['AWSALBAPP-*']);
  for (const shard of [0, 1, 2, 3]) {
    expect(matchCookie(db, `AWSALBAPP-${shard}`)).toMatchObject({
      company: 'AWS',
      service: 'Application Load Balancer',
      category: 'functional',
      consent_burden: 'minimal',
      pattern: true,
      matchedPattern: 'AWSALBAPP-*',
      lifetime: '7 days',
      docs_url: 'https://docs.aws.amazon.com/elasticloadbalancing/latest/application/edit-target-group-attributes.html#application-based-stickiness'
    });
  }
  expect(matchCookie(db, 'AWSALBAPP')).toBeNull();
  expect(matchCookie(db, 'awsalbapp-0')).toBeNull();
  expect(matchCookie(db, 'AWSALB')?.matchedPattern).toBeUndefined();
});
