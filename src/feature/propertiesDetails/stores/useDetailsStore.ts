import { createStore } from 'zustand';
import type { PropertyDetailsStore, PropertyDetailsSummary } from '@/feature/propertiesDetails/types/details';

export const createPropertyDetailsStore = () =>
  createStore<PropertyDetailsStore>((set, get) => ({
    propertyDetails: null,
    setPropertyDetails: (propertyDetails) => set({ propertyDetails }),
    propertyDetailsSummary: () => {
      const propertyDetails = get().propertyDetails;
      if (!propertyDetails) return null;

      const propertyAttribute = propertyDetails.propertyAttribute;

      return {
        id: propertyDetails.id,
        name: propertyDetails.name,
        status: propertyDetails.status,
        acquisitionRoute: propertyDetails.acquisitionRoute,
        evaluationStart: propertyDetails.evaluationStart,
        dealDeadline: propertyDetails.dealDeadline,
        purchaseDate: propertyDetails.purchaseDate,
        dropReason: propertyDetails.dropReason,
        note: propertyDetails.note,
        deletedAt: propertyDetails.deletedAt,
        createdAt: propertyDetails.createdAt,
        updatedAt: propertyDetails.updatedAt,
        createdBy: propertyDetails.createdBy,
        updatedBy: propertyDetails.updatedBy,
        // location: propertyDetails.location, // TODO: APIレスポンスにない

        // 属性情報
        buildingAddress: propertyAttribute?.buildingAddress || '',
        buildingAddressDocumentId: propertyAttribute?.buildingAddressDocumentId,
        buildingAddressPageNumber: propertyAttribute?.buildingAddressPageNumber,
        buildingAddressUpdatedBy: propertyAttribute?.buildingAddressUpdatedBy,
        buildingAddressUpdatedAt: propertyAttribute?.buildingAddressUpdatedAt,

        constructionYear: propertyAttribute?.constructionYear || '',
        constructionYearDocumentId: propertyAttribute?.constructionYearDocumentId,
        constructionYearPageNumber: propertyAttribute?.constructionYearPageNumber,
        constructionYearUpdatedBy: propertyAttribute?.constructionYearUpdatedBy,
        constructionYearUpdatedAt: propertyAttribute?.constructionYearUpdatedAt,

        designer: propertyAttribute?.designer || '',
        designerDocumentId: propertyAttribute?.designerDocumentId,
        designerPageNumber: propertyAttribute?.designerPageNumber,
        designerUpdatedBy: propertyAttribute?.designerUpdatedBy,
        designerUpdatedAt: propertyAttribute?.designerUpdatedAt,

        zoning: propertyAttribute?.zoning || '',
        zoningDocumentId: propertyAttribute?.zoningDocumentId,
        zoningPageNumber: propertyAttribute?.zoningPageNumber,
        zoningUpdatedBy: propertyAttribute?.zoningUpdatedBy,
        zoningUpdatedAt: propertyAttribute?.zoningUpdatedAt,

        fireProtectionZone: propertyAttribute?.fireProtectionZone || '',
        fireProtectionZoneDocumentId: propertyAttribute?.fireProtectionZoneDocumentId,
        fireProtectionZonePageNumber: propertyAttribute?.fireProtectionZonePageNumber,
        fireProtectionZoneUpdatedBy: propertyAttribute?.fireProtectionZoneUpdatedBy,
        fireProtectionZoneUpdatedAt: propertyAttribute?.fireProtectionZoneUpdatedAt,

        otherZone: propertyAttribute?.otherZone || '',
        otherZoneDocumentId: propertyAttribute?.otherZoneDocumentId,
        otherZonePageNumber: propertyAttribute?.otherZonePageNumber,
        otherZoneUpdatedBy: propertyAttribute?.otherZoneUpdatedBy,
        otherZoneUpdatedAt: propertyAttribute?.otherZoneUpdatedAt,

        mainUsage: propertyAttribute?.mainUsage || '',
        mainUsageDocumentId: propertyAttribute?.mainUsageDocumentId,
        mainUsagePageNumber: propertyAttribute?.mainUsagePageNumber,
        mainUsageUpdatedBy: propertyAttribute?.mainUsageUpdatedBy,
        mainUsageUpdatedAt: propertyAttribute?.mainUsageUpdatedAt,

        siteArea: propertyAttribute?.siteArea || 0,
        siteAreaDocumentId: propertyAttribute?.siteAreaDocumentId,
        siteAreaPageNumber: propertyAttribute?.siteAreaPageNumber,
        siteAreaUpdatedBy: propertyAttribute?.siteAreaUpdatedBy,
        siteAreaUpdatedAt: propertyAttribute?.siteAreaUpdatedAt,

        buildingArea: propertyAttribute?.buildingArea || 0,
        buildingAreaDocumentId: propertyAttribute?.buildingAreaDocumentId,
        buildingAreaPageNumber: propertyAttribute?.buildingAreaPageNumber,
        buildingAreaUpdatedBy: propertyAttribute?.buildingAreaUpdatedBy,
        buildingAreaUpdatedAt: propertyAttribute?.buildingAreaUpdatedAt,

        // 属性メタ情報
        propertyAttributeId: propertyAttribute?.id,
        propertyId: propertyAttribute?.propertyId,
        version: propertyAttribute?.version,
        attributeDeletedAt: propertyAttribute?.deletedAt,
        attributeCreatedAt: propertyAttribute?.createdAt,
        attributeUpdatedAt: propertyAttribute?.updatedAt,
        attributeCreatedBy: propertyAttribute?.createdBy,
        attributeUpdatedBy: propertyAttribute?.updatedBy,
        attributeDeletedBy: propertyAttribute?.deletedBy,
      } as PropertyDetailsSummary;
    },
  }));
