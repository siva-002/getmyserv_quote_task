import {
  CreationOptional,
  DataTypes,
  InferAttributes,
  InferCreationAttributes,
  Model,
} from 'sequelize';
import { sequelize } from '../db/sequelize';

export class QuoteRequest extends Model<
  InferAttributes<QuoteRequest>,
  InferCreationAttributes<QuoteRequest>
> {
  declare id: CreationOptional<number>;
  declare title: string;
  declare category: string;
  declare budgetAed: number;
  declare city: string;
  declare createdAt: CreationOptional<Date>;
  declare updatedAt: CreationOptional<Date>;
}

QuoteRequest.init(
  {
    id: {
      type: DataTypes.INTEGER,
      autoIncrement: true,
      primaryKey: true,
    },
    title: {
      type: DataTypes.STRING(150),
      allowNull: false,
    },
    category: {
      type: DataTypes.STRING(60),
      allowNull: false,
    },
    budgetAed: {
      type: DataTypes.INTEGER,
      allowNull: false,
      field: 'budget_aed',
    },
    city: {
      type: DataTypes.STRING(60),
      allowNull: false,
    },
    createdAt: {
      type: DataTypes.DATE,
      field: 'created_at',
    },
    updatedAt: {
      type: DataTypes.DATE,
      field: 'updated_at',
    },
  },
  {
    sequelize,
    tableName: 'requests',
    underscored: true,
    indexes: [{ fields: ['category'] }],
  }
);

