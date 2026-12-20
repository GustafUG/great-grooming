import type { CollectionConfig } from 'payload'
import { publicContent } from '../access'
import { checkUniqueSlug } from '../lib/modelIntegrity'
import { slug } from './fields'

// A groomer who works at the salon.
export const Groomers: CollectionConfig = {
  slug: 'groomers',
  labels: { singular: 'Groomer', plural: 'Groomers' },
  admin: { useAsTitle: 'name' },
  access: publicContent,
  hooks: { beforeChange: [checkUniqueSlug] },
  fields: [
    { name: 'name', type: 'text', required: true },
    slug,
    { name: 'description', type: 'textarea' },
    { name: 'services', type: 'join', collection: 'clinics', on: 'groomers' },
  ],
}