// Display ad unit codes live in build/build.py (AD_UNITS), which writes them into the pages.
window.SITE_CONFIG = {
  gamNetworkCode: "23371784599",                      // Google Ad Manager
  gamDisplayUnits: {                                  // ad position: ad unit code in Ad Manager
    bfg_top: "quizfev.com_d1",
    bfg_quiz_start: "quizfev.com_d2",
    bfg_result: "quizfev.com_d2",
    bfg_quiz_home: "quizfev.com_d3",
    bfg_content: "quizfev.com_d3"
  },
  gamRewardedUnit: "quizfev.com_reward",
  gamInterstitialUnit: "quizfev.com_inter",
  gamGameInterstitialUnit: "quizfev.com_inter",
  analyticsId: "",     // "G-XXXXXXXXXX"
  googleAdsId: "",     // "AW-XXXXXXXXXXX"
  rewardCoins: 5       // coins given for a watched rewarded ad
};
