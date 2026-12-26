import { describe, it, expect, vi, beforeEach } from 'vitest';
import request from 'supertest';
import { createApp } from '../app';
import { QuoteRequest } from '../models';

vi.mock('../models', () => ({
  QuoteRequest: {
    findAll: vi.fn(),
    create: vi.fn(),
  },
  Quote: {},
}));

const app = createApp();

describe('Requests API', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('POST /api/requests creates a valid request and returns 201 with quotesCount 0', async () => {
    const now = new Date('2026-12-26T10:00:00.000Z');
    vi.mocked(QuoteRequest.create).mockResolvedValue({
      id: 1,
      title: 'Fix leaking bathroom tap',
      category: 'Plumbing',
      budgetAed: 250,
      city: 'Dubai',
      createdAt: now,
      updatedAt: now,
    } as never);

    const res = await request(app).post('/api/requests').send({
      title: 'Fix leaking bathroom tap',
      category: 'Plumbing',
      budgetAed: 250,
      city: 'Dubai',
    });

    expect(res.status).toBe(201);
    expect(res.body.data).toMatchObject({
      id: 1,
      title: 'Fix leaking bathroom tap',
      category: 'Plumbing',
      budgetAed: 250,
      city: 'Dubai',
      quotesCount: 0,
    });
    expect(QuoteRequest.create).toHaveBeenCalledWith({
      title: 'Fix leaking bathroom tap',
      category: 'Plumbing',
      budgetAed: 250,
      city: 'Dubai',
    });
  });

  it('POST /api/requests returns 400 with fieldErrors when input is invalid', async () => {
    const res = await request(app).post('/api/requests').send({
      title: 'Hi',
      category: '',
      budgetAed: 10,
      city: '',
    });

    expect(res.status).toBe(400);
    expect(res.body.error).toBe('Validation failed. Please check your input.');
    expect(res.body.fieldErrors).toEqual({
      title: 'Title must be at least 5 characters',
      category: 'Category is required',
      budgetAed: 'Budget must be at least 50 AED',
      city: 'City is required',
    });
    expect(QuoteRequest.create).not.toHaveBeenCalled();
  });

  it('GET /api/requests returns requests with quotesCount and filters by category', async () => {
    const now = new Date('2026-12-26T10:00:00.000Z');
    vi.mocked(QuoteRequest.findAll).mockResolvedValue([
      {
        id: 2,
        title: 'Split AC servicing for 2BR',
        category: 'AC Repair',
        budgetAed: 400,
        city: 'Abu Dhabi',
        quotesCount: '3',
        createdAt: now,
        updatedAt: now,
      },
    ] as never);

    const res = await request(app).get('/api/requests?category=AC%20Repair');

    expect(res.status).toBe(200);
    expect(res.body.data).toHaveLength(1);
    expect(res.body.data[0]).toMatchObject({
      id: 2,
      title: 'Split AC servicing for 2BR',
      category: 'AC Repair',
      budgetAed: 400,
      city: 'Abu Dhabi',
      quotesCount: 3,
    });
    expect(QuoteRequest.findAll).toHaveBeenCalledTimes(1);
  });
});

