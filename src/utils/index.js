export const transformFeatures = (data) => {
  if (!Array.isArray(data) || data.length === 0) {
    return {
      admission: { _id: null, name: "admission", count: 0 },
      academic: { _id: null, name: "academic", count: 0 },
      both: { name: "both", count: 0 },
    };
  }

  // Reduce the data to build the base structure and track school IDs in sets
  const transformed = data?.reduce(
    (acc, feature) => {
      const key = feature?.name?.toLowerCase();
      acc[key] = {
        _id: feature._id,
        name: feature?.name?.toLowerCase(),
        count: feature?.enabledInSchools?.length || 0,
      };

      // Track school IDs for later intersection
      feature?.enabledInSchools?.forEach((school) => {
        acc?._schoolMap[key]?.add(school._id);
      });

      return acc;
    },
    { _schoolMap: { admission: new Set(), academic: new Set() } }, // Helper map for school IDs
  );

  // Compute the "both" object based on the intersection of school IDs
  const admissionSet = transformed?._schoolMap?.admission;
  const academicSet = transformed?._schoolMap?.academic;
  const intersection = [...admissionSet].filter((schoolId) =>
    academicSet.has(schoolId),
  );

  transformed.both = {
    name: "both",
    count: intersection?.length || 0,
  };

  // Remove the helper map
  delete transformed?._schoolMap;

  return transformed;
};
