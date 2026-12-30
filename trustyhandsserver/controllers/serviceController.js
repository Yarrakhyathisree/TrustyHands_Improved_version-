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
} from "../data/services.js";

export const getServicesCatalog = (req, res) => {
  const activeServices = getActiveServices();

  return res.status(200).json({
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
  });
};
