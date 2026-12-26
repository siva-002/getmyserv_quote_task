export interface FieldErrors {
  title?: string;
  category?: string;
  budgetAed?: string;
  city?: string;
}

export interface RequestFormValues {
  title: string;
  category: string;
  budgetAed: string;
  city: string;
}

export function validateRequestForm(values: RequestFormValues): FieldErrors {
  const errors: FieldErrors = {};
  const trimmedTitle = values.title.trim();

  if (trimmedTitle.length < 5) {
    errors.title = 'Title must be at least 5 characters.';
  } else if (trimmedTitle.length > 150) {
    errors.title = 'Title must be 150 characters or less.';
  }

  if (!values.category.trim()) {
    errors.category = 'Please select a category.';
  }

  const parsedBudget = Number(values.budgetAed);
  if (!values.budgetAed.trim() || Number.isNaN(parsedBudget)) {
    errors.budgetAed = 'Please enter a valid budget in AED.';
  } else if (!Number.isInteger(parsedBudget) || parsedBudget < 50) {
    errors.budgetAed = 'Budget must be a whole number of at least 50 AED.';
  } else if (parsedBudget > 1000000) {
    errors.budgetAed = 'Budget cannot exceed 1,000,000 AED.';
  }

  if (!values.city.trim()) {
    errors.city = 'Please select a city.';
  }

  return errors;
}

