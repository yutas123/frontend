import type z from 'zod';
import type { propertyRegistrationSchema } from '@/feature/properties/types/schema';
import type { components, operations } from '@/shared/libs/api/types/schema';

export type SearchPropertiesParams = operations['PropertyController_searchProperties']['parameters']['query'];
export type SearchPropertiesResponse = components['schemas']['SearchPropertyResponse'];
export type PropertiesRegistrationFormData = z.infer<typeof propertyRegistrationSchema>;
