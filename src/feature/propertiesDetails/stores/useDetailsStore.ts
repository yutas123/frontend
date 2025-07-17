import { createStore } from 'zustand';
import type { PropertyDetailsStore } from '@/feature/propertiesDetails/types/details';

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
        // 建築住所
        buildingAddress: propertyAttribute?.buildingAddress || '',
        // 施工年/竣工年
        constructionYear: propertyAttribute?.constructionYear || '',
        // 設計者
        designer: propertyAttribute?.designer || '',
        // 用途地域
        zoning: propertyAttribute?.zoning || '',
        // 防火地域
        fireProtectionZone: propertyAttribute?.fireProtectionZone || '',
        // その他地域
        otherZone: propertyAttribute?.otherZone || '',
        // 主用途
        mainUsage: propertyAttribute?.mainUsage || '',
        // 敷地面積
        siteArea: propertyAttribute?.siteArea || 0,
        // 建築面積
        buildingArea: propertyAttribute?.buildingArea || 0,
        // 其他基本信息
        status: propertyDetails.status,
        acquisitionRoute: propertyDetails.acquisitionRoute,
        evaluationStart: propertyDetails.evaluationStart,
        dealDeadline: propertyDetails.dealDeadline,
        purchaseDate: propertyDetails.purchaseDate,
        location: propertyDetails.location,
        note: propertyDetails.note,
        createdAt: propertyDetails.createdAt,
        updatedAt: propertyDetails.updatedAt,
      };
    },
  }));
