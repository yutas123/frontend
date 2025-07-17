import type z from 'zod';
import type { addPropertySchema, propertyRegistrationSchema } from '@/feature/properties/types/schema';
import type { components, operations } from '@/shared/libs/api/types/schema';

/**
 * 物件検索
 */
export type SearchPropertiesQuery = operations['QueryController_searchProperties']['parameters']['query'];
export type SearchPropertiesResponse = components['schemas']['SearchPropertyResponse'];
export type PropertiesRegistrationFormData = z.infer<typeof propertyRegistrationSchema>;

/**
 * 物件登録
 */
export type AddPropertyFormData = z.infer<typeof addPropertySchema>;
export type AddPropertyResponse = operations['PropertyController_createProperty']['responses']['201'];
export type AddPropertyRequestBody = components['schemas']['CreatePropertyRequest'];
