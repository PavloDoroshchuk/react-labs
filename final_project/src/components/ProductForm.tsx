import { useForm } from 'react-hook-form'
import type { Product } from '../api/products'
import {
  productSchema,
  type ProductFormValues,
} from '../validation/productSchema'

type ProductFormProps = {
  initialValues?: Product
  submitLabel: string
  onSubmit: (values: ProductFormValues) => Promise<void>
}

function ProductForm({
  initialValues,
  submitLabel,
  onSubmit,
}: ProductFormProps) {
  const {
    register,
    handleSubmit,
    setError,
    formState: { errors, isSubmitting },
  } = useForm<ProductFormValues>({
    defaultValues: initialValues
      ? {
          title: initialValues.title,
          description: initialValues.description,
          price: initialValues.price,
          thumbnail: initialValues.thumbnail,
          category: initialValues.category,
          brand: initialValues.brand ?? '',
          stock: initialValues.stock,
        }
      : {
          title: '',
          description: '',
          price: 1,
          thumbnail: '',
          category: '',
          brand: '',
          stock: 0,
        },
  })

  return (
    <form
      className="product-form"
      noValidate
      onSubmit={handleSubmit(async (values) => {
        const validation = productSchema.safeParse(values)
        if (!validation.success) {
          validation.error.issues.forEach((issue) => {
            const fieldName = issue.path[0]
            if (
              fieldName === 'title' ||
              fieldName === 'description' ||
              fieldName === 'price' ||
              fieldName === 'thumbnail' ||
              fieldName === 'category' ||
              fieldName === 'brand' ||
              fieldName === 'stock'
            ) {
              setError(fieldName, { message: issue.message })
            }
          })
          return
        }

        await onSubmit(validation.data)
      })}
    >
      <div className="form-field">
        <label htmlFor="title">Назва</label>
        <input
          id="title"
          {...register('title')}
          aria-invalid={Boolean(errors.title)}
          aria-describedby={errors.title ? 'title-error' : undefined}
        />
        {errors.title && (
          <span id="title-error" className="field-error">
            {errors.title.message}
          </span>
        )}
      </div>

      <div className="form-field">
        <label htmlFor="description">Опис</label>
        <textarea
          id="description"
          rows={4}
          {...register('description')}
          aria-invalid={Boolean(errors.description)}
          aria-describedby={
            errors.description ? 'description-error' : undefined
          }
        />
        {errors.description && (
          <span id="description-error" className="field-error">
            {errors.description.message}
          </span>
        )}
      </div>

      <div className="form-field">
        <label htmlFor="price">Ціна</label>
        <input
          id="price"
          type="number"
          step="0.01"
          {...register('price', { valueAsNumber: true })}
          aria-invalid={Boolean(errors.price)}
          aria-describedby={errors.price ? 'price-error' : undefined}
        />
        {errors.price && (
          <span id="price-error" className="field-error">
            {errors.price.message}
          </span>
        )}
      </div>

      <div className="form-field">
        <label htmlFor="thumbnail">URL зображення</label>
        <input
          id="thumbnail"
          type="url"
          {...register('thumbnail')}
          aria-invalid={Boolean(errors.thumbnail)}
          aria-describedby={errors.thumbnail ? 'thumbnail-error' : undefined}
        />
        {errors.thumbnail && (
          <span id="thumbnail-error" className="field-error">
            {errors.thumbnail.message}
          </span>
        )}
      </div>

      <div className="form-field">
        <label htmlFor="category">Категорія</label>
        <input
          id="category"
          {...register('category')}
          aria-invalid={Boolean(errors.category)}
          aria-describedby={errors.category ? 'category-error' : undefined}
        />
        {errors.category && (
          <span id="category-error" className="field-error">
            {errors.category.message}
          </span>
        )}
      </div>

      <div className="form-field">
        <label htmlFor="brand">Бренд</label>
        <input id="brand" {...register('brand')} />
      </div>

      <div className="form-field">
        <label htmlFor="stock">Кількість на складі</label>
        <input
          id="stock"
          type="number"
          step="1"
          {...register('stock', { valueAsNumber: true })}
          aria-invalid={Boolean(errors.stock)}
          aria-describedby={errors.stock ? 'stock-error' : undefined}
        />
        {errors.stock && (
          <span id="stock-error" className="field-error">
            {errors.stock.message}
          </span>
        )}
      </div>

      <button
        className="button button-primary"
        type="submit"
        disabled={isSubmitting}
      >
        {isSubmitting ? 'Збереження' : submitLabel}
      </button>
    </form>
  )
}

export default ProductForm
