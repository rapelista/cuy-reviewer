import { faker } from '@faker-js/faker';

export function getTokens() {
  return {
    accessToken: faker.internet.jwt({
      payload: {
        iat: Math.floor(Date.now() / 1000),
        exp: Math.floor(Date.now() / 1000) + 60 * 15, // 15 minutes
        nbf: faker.date.anytime(),
        iss: faker.company.name(),
        sub: faker.string.uuid(),
        aud: faker.string.uuid(),
        jti: faker.string.uuid(),
      },
    }),
    refreshToken: faker.internet.jwt(),
  };
}
