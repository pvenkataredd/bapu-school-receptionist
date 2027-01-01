import test from "node:test";
import assert from "node:assert/strict";
import {officeOpen,route,categories,makeSummary} from "../logic.mjs";
test("exactly five categories",()=>assert.deepEqual(categories.map(c=>c.id),[1,2,3,4,5]));
test("IST boundary 09:00 inclusive",()=>{assert.equal(officeOpen(new Date("2027-01-01T03:29:59Z")),false);assert.equal(officeOpen(new Date("2027-01-01T03:30:00Z")),true);});
test("IST boundary 17:00 exclusive",()=>{assert.equal(officeOpen(new Date("2027-01-01T11:29:59Z")),true);assert.equal(officeOpen(new Date("2027-01-01T11:30:00Z")),false);});
test("parents and unknown callers screened during office hours",()=>{for(const trust of ["unknown","parent"])assert.equal(route({trust,override:"open"}),"screen");});
test("after-hours parent blocked; approved staff bypass",()=>{assert.equal(route({trust:"parent",override:"closed"}),"closed");assert.equal(route({trust:"staff",override:"closed"}),"staff");});
test("summary has explicit placeholders and bounded length",()=>{const s=makeSummary({category:2,purpose:"x".repeat(500)});assert.equal(s.category,"Alumni and document requests");assert.equal(s.name,"Not provided");assert.ok(s.purpose.length<=180);});
