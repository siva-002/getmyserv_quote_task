import { QuoteRequest } from './Request';
import { Quote } from './Quote';

QuoteRequest.hasMany(Quote, {
  foreignKey: 'requestId',
  as: 'quotes',
  onDelete: 'CASCADE',
});

Quote.belongsTo(QuoteRequest, {
  foreignKey: 'requestId',
  as: 'request',
});

export { QuoteRequest, Quote };

