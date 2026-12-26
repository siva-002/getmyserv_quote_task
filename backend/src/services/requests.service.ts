import { col, fn, Op } from 'sequelize';
import { QuoteRequest, Quote } from '../models';
import { CreateRequestInput } from '../validators/request.validator';

export interface RequestDto {
  id: number;
  title: string;
  category: string;
  budgetAed: number;
  city: string;
  quotesCount: number;
  createdAt: Date;
  updatedAt: Date;
}

export async function listRequests(category?: string): Promise<RequestDto[]> {
  const trimmed = category?.trim() ?? '';
  const where =
    trimmed && trimmed.toLowerCase() !== 'all'
      ? { category: { [Op.iLike]: trimmed } }
      : undefined;

  const rows = await QuoteRequest.findAll({
    where,
    attributes: [
      'id',
      'title',
      'category',
      'budgetAed',
      'city',
      'createdAt',
      'updatedAt',
      [fn('COUNT', col('quotes.id')), 'quotesCount'],
    ],
    include: [
      {
        model: Quote,
        as: 'quotes',
        attributes: [],
        required: false,
      },
    ],
    group: ['QuoteRequest.id'],
    order: [['createdAt', 'DESC']],
    raw: true,
  });

  return rows.map((row) => {
    const r = row as unknown as {
      id: number;
      title: string;
      category: string;
      budgetAed: number;
      city: string;
      createdAt: Date;
      updatedAt: Date;
      quotesCount: string | number;
    };

    return {
      id: r.id,
      title: r.title,
      category: r.category,
      budgetAed: r.budgetAed,
      city: r.city,
      quotesCount: Number(r.quotesCount) || 0,
      createdAt: r.createdAt,
      updatedAt: r.updatedAt,
    };
  });
}

export async function createRequest(input: CreateRequestInput): Promise<RequestDto> {
  const created = await QuoteRequest.create(input);

  return {
    id: created.id,
    title: created.title,
    category: created.category,
    budgetAed: created.budgetAed,
    city: created.city,
    quotesCount: 0,
    createdAt: created.createdAt,
    updatedAt: created.updatedAt,
  };
}

