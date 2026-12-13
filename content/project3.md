**Project: Artificial Intelligence for Astronomy**

JWST deep fields reveal the light of faint galaxies across many wavelengths, but cover only a small patch of sky. Wide surveys reach far more galaxies, often with fewer filters. How much can we learn about each galaxy from those few measurements?

I use machine learning to group galaxies by the shape of their spectra. In the SHAPE projects, we use these groups to estimate redshifts, stellar masses and star formation rates in surveys with different filters, including those planned for CSST.

## 「1」SHAPE: SOM-SED Hybrid Approach for Efficient Parameter Estimation Leveraging JWST Observation

Cover: `assets/images/research/shape1.webp`

https://scixplorer.org/abs/2026A%26A...706A.277W/abstract

With the launch and application of next-generation ground- and space-based telescopes, astronomy has entered the era of big data, necessitating more efficient and robust data analysis methods. The high-quality observations provided by JWST offer a valuable opportunity to calibrate and enhance the performance of the upcoming surveys, e.g. the CSST and Euclid. In this work, we introduce a new approach (SHAPE, SOM-SED Hybrid Approach for efficient Parameter Estimation) to efficiently and accurately estimate key galaxy parameters, such as stellar mass and star formation rate (SFR), leveraging the largest and deepest JWST/NIRCam and MIRI surveys (PRIMER). As a test of methodology, we focus on galaxies at z ∼ 1.5 − 2.5. To mitigate discrepancies between input colors and the training set, we replace the default SOM weights with stacked SEDs from each cell, extending the applicability of our model to other photometric catalogs (e.g. COSMOS2020). By incorporating an SED library (SED Lib), we apply this JWST-calibrated model to the COSMOS2020 catalog. Despite the limited sample size and potential template-related uncertainties, SOM-derived estimates exhibit strong agreement with results from SED fitting using extended photometry. Under identical photometric constraints, our method outperforms traditional SED fitting techniques in SFR estimation. With its high computational efficiency, this JWST-calibrated estimator holds significant promise for next-generation large-area surveys.

Data: http://www.taoofcosmos.space/ultimate/

## 「2」SHAPE II

Bridging JWST deep fields and wide-area surveys: A scale-free SOM for galaxy parameter estimation across heterogeneous surveys

Author list: Qikai Liu, Tao Wang, Ke Xu, Hanwen Sun, Zihao Wang, Qi Hao

Cover: [Figure 1](../assets/images/research/shape-ii-figure-1.png)

SHAPE II uses a scale-free self-organizing map to group galaxies with different subsets of measured bands and matches their spectral energy distributions to new survey filters.

Paper coming soon
