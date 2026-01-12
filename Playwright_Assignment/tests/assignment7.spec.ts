import { test, expect } from '@playwright/test';

const BASE_URL = 'https://jsonplaceholder.typicode.com';

test('GET /posts', async ({ request }) => {
  const response = await request.get(`${BASE_URL}/posts`);
  expect(response.status()).toBe(200);

  const body = await response.json();
  expect(Array.isArray(body)).toBeTruthy();
  expect(body[0]).toHaveProperty('id');
  expect(body[0]).toHaveProperty('title');
});

test('POST /posts', async ({ request }) => {
  const response = await request.post(`${BASE_URL}/posts`, {
    data: {
      title: 'Playwright Test',
      body: 'API testing with Playwright',
      userId: 1,
    },
  });

  expect(response.status()).toBe(201);
  const body = await response.json();
  expect(body.title).toBe('Playwright Test');
});

test('PUT /posts/1', async ({ request }) => {
  const response = await request.put(`${BASE_URL}/posts/1`, {
    data: {
      title: 'Updated Title',
    },
  });

  expect(response.status()).toBe(200);
  const body = await response.json();
  expect(body.title).toBe('Updated Title');
});

test('DELETE /posts/1', async ({ request }) => {
  const response = await request.delete(`${BASE_URL}/posts/1`);
  expect(response.status()).toBe(200);
});
