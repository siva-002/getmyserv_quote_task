import {
  CreationOptional,
  DataTypes,
  ForeignKey,
  InferAttributes,
  InferCreationAttributes,
  Model,
} from 'sequelize';
import { sequelize } from '../db/sequelize';
import { QuoteRequest } from './Request';

export class Quote extends Model<
  InferAttributes<Quote>,
  InferCreationAttributes<Quote>
> {
  declare id: CreationOptional<number>;
  declare requestId: ForeignKey<QuoteRequest['id']>;
  declare providerName: string;
  declare amountAed: number;
  declare message: string | null;
  declare createdAt: CreationOptional<Date>;
}

Quote.init(
  {
    id: {
      type: DataTypes.INTEGER,
      autoIncrement: true,
      primaryKey: true,
    },
    requestId: {
      type: DataTypes.INTEGER,
      allowNull: false,
      field: 'request_id',
      references: {
        model: 'requests',
        key: 'id',
      },
      onDelete: 'CASCADE',
    },
    providerName: {
      type: DataTypes.STRING(100),
      allowNull: false,
      field: 'provider_name',
    },
    amountAed: {
      type: DataTypes.INTEGER,
      allowNull: false,
      field: 'amount_aed',
    },
    message: {
      type: DataTypes.TEXT,
      allowNull: true,
    },
    createdAt: {
      type: DataTypes.DATE,
      field: 'created_at',
    },
  },
  {
    sequelize,
    tableName: 'quotes',
    underscored: true,
    updatedAt: false,
    indexes: [{ fields: ['request_id'] }],
  }
);

