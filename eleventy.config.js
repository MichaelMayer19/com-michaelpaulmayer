module.exports = function(eleventyConfig) {
  eleventyConfig.addPassthroughCopy("src/resume.pdf");
  eleventyConfig.addPassthroughCopy("src/Mike_small.jpg");
  eleventyConfig.addPassthroughCopy("src/BreakingFinancialNews.png");
  eleventyConfig.addPassthroughCopy("src/UnderstandingMoneyTypesThumbnail.png");
  eleventyConfig.addPassthroughCopy("src/TheHistoryOfTheUSAPatriotActThumbnail.png");
  eleventyConfig.addPassthroughCopy("src/PortfolioPageHeader.jpg");
  eleventyConfig.addPassthroughCopy("src/ELearningSectionThumbnail.jpg");
  eleventyConfig.addPassthroughCopy("src/ELearningSectionThumbnail.png");
  eleventyConfig.addPassthroughCopy("src/GraphicDesignSectionThumbnail.jpg");
  eleventyConfig.addPassthroughCopy("src/UpskillProgramsPlanning.png");
  eleventyConfig.addPassthroughCopy("src/AboutMePageImage.png");
  eleventyConfig.addPassthroughCopy("src/Resume_ContactPageImage.png");
  eleventyConfig.addPassthroughCopy("src/VideoSectionThumbnail.jpg");
  eleventyConfig.addPassthroughCopy("src/FacilitatedLearningAndSitesSectionThumbnail.png");
  eleventyConfig.addPassthroughCopy("src/LearningProgramManagementSectionThumbnail.png");
  eleventyConfig.addPassthroughCopy("src/LearnerMaterialsAndSitesSectionThumbnail.png");
  eleventyConfig.addPassthroughCopy("src/HIPPAAndFishingThumbnail.png");

  return {
    dir: {
      input: "src",
      output: "_site"
    }
  };
};
