import {roi,conversionRate,campaignUrl} from "./toolkit.ts";
if(roi(200,100)!==100 || conversionRate(5,20)!==25) throw new Error("Calculation failed");
if(!campaignUrl("https://example.com","google","cpc","test").includes("utm_source=google")) throw new Error("URL failed");
