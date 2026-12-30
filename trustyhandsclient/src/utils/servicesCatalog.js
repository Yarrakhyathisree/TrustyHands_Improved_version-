import { apiClient } from "./api";
import {
  platformServiceInfo,
  serviceCategories,
  getActiveServices,
  enterprisePackages,
  enterprisePackageComparison,
  enterpriseCertifications,
  enterpriseIndustries,
  enterpriseOffers,
  enterpriseMetrics,
  premiumHighlights,
  getCategoryLabel,
  matchesServiceQuery,
} from "../data/services";

let cachedCatalog = null;

const buildCatalog = () => {
  const activeServices = getActiveServices();
  return {
    platform: platformServiceInfo,
    categories: serviceCategories,
    services: activeServices,
    total: activeServices.length,
    enterprise: {
      packages: enterprisePackages,
      packageComparison: enterprisePackageComparison,
      certifications: enterpriseCertifications,
      industries: enterpriseIndustries,
      offers: enterpriseOffers,
      metrics: enterpriseMetrics,
      premiumHighlights,
      dailyPrograms: activeServices.filter((service) => service.frequency === "Daily"),
      b2bCount: activeServices.filter((service) => service.segment === "B2B").length,
      b2cCount: activeServices.filter((service) => service.segment === "B2C").length,
    },
  };
};

export const fetchServicesCatalog = async () => {
  if (cachedCatalog) return cachedCatalog;

  try {
    const response = await apiClient.get("/api/services");
    cachedCatalog = response.data;
    return cachedCatalog;
  } catch (error) {
    console.warn("Using local services catalog fallback:", error.message);
    cachedCatalog = buildCatalog();
    return cachedCatalog;
  }
};

export const getWorkerSkillsFromCatalog = (catalog) =>
  catalog.services.map((service) => service.title);

export { getCategoryLabel, matchesServiceQuery };
