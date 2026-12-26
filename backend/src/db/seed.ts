import 'dotenv/config';
import { sequelize } from './sequelize';
import { QuoteRequest, Quote } from '../models';

async function main() {
  await sequelize.authenticate();
  await sequelize.sync();

  const existingCount = await QuoteRequest.count();
  if (existingCount > 0) {
    console.log(`Database already has ${existingCount} requests. Skipping seed.`);
    return;
  }

  const sampleRequests = [
    {
      title: 'Split AC deep cleaning and gas top-up for 2BR apartment',
      category: 'AC Repair',
      budgetAed: 450,
      city: 'Dubai',
      quotes: [
        {
          providerName: 'CoolBreeze Technical Services',
          amountAed: 420,
          message: 'Includes coil wash, drain flush, and R410A top-up.',
        },
        {
          providerName: 'Emirates HVAC Pros',
          amountAed: 450,
          message: 'Same-day visit available with 30-day warranty.',
        },
      ],
    },
    {
      title: 'Fix leaking kitchen sink pipe and replace mixer tap',
      category: 'Plumbing',
      budgetAed: 300,
      city: 'Abu Dhabi',
      quotes: [
        {
          providerName: 'Al Noor Plumbing',
          amountAed: 280,
          message: 'Labor included; tap hardware billed at actuals if needed.',
        },
      ],
    },
    {
      title: 'Deep cleaning for 3-bedroom villa before move-in',
      category: 'Cleaning',
      budgetAed: 850,
      city: 'Sharjah',
      quotes: [
        {
          providerName: 'SparkleHome UAE',
          amountAed: 800,
          message: 'Team of 4 cleaners with eco-friendly supplies.',
        },
        {
          providerName: 'Crystal Clean Services',
          amountAed: 850,
          message: 'Includes window tracks, kitchen cabinets, and steam sanitization.',
        },
        {
          providerName: 'Gulf Shine',
          amountAed: 790,
          message: 'Available tomorrow morning.',
        },
      ],
    },
    {
      title: 'Install 4 ceiling spotlights and check tripping breaker',
      category: 'Electrical',
      budgetAed: 500,
      city: 'Dubai',
      quotes: [],
    },
    {
      title: '1-bedroom apartment local move within Marina',
      category: 'Moving',
      budgetAed: 1200,
      city: 'Dubai',
      quotes: [
        {
          providerName: 'SwiftMove UAE',
          amountAed: 1150,
          message: 'Includes packing boxes, disassembly, and 3-ton truck.',
        },
      ],
    },
  ];

  for (const item of sampleRequests) {
    const created = await QuoteRequest.create({
      title: item.title,
      category: item.category,
      budgetAed: item.budgetAed,
      city: item.city,
    });

    if (item.quotes.length > 0) {
      await Quote.bulkCreate(
        item.quotes.map((q) => ({
          ...q,
          requestId: created.id,
        }))
      );
    }
  }

  console.log('Seeded 5 sample requests with quotes.');
}

main()
  .catch((err) => {
    console.error('Seed failed:', err);
    process.exit(1);
  })
  .finally(async () => {
    await sequelize.close();
  });

