import assert from "node:assert/strict";
import {costPerLead,roas,dailyBudget} from "./ads.ts";
assert.equal(costPerLead(1000,20),50);
assert.equal(roas(5000,1000),5);
assert.equal(dailyBudget(3000,30),100);
assert.throws(()=>costPerLead(100,0));
