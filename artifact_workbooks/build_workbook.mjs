import fs from "node:fs/promises";
import path from "node:path";
import { SpreadsheetFile, Workbook } from "@oai/artifact-tool";

const root = path.resolve(import.meta.dirname, "..");
const cases = JSON.parse(await fs.readFile(path.join(root,"test-cases","test_cases.json"),"utf8"));
const workbook = Workbook.create();
const summary = workbook.worksheets.add("Summary");
const detail = workbook.worksheets.add("Cases");
for (const s of [summary,detail]) {
  s.showGridLines = false;
  s.getRange("A:A").format.columnWidth = 2;
  s.getRange("B2").values = [[s.name==="Summary" ? "HW06 API Test Case Summary" : "HW06 API Test Cases"]];
  s.getRange("B2").format.font = {name:"Helvetica Neue",size:14,bold:true,color:"#233B50"};
  s.getRange("B2:F2").format.borders = {bottom:{style:"thin",color:"#336B87"}};
  s.getRange("B3").values = [[s.name]];
  s.getRange("B3").format.font = {name:"Helvetica Neue",size:10,italic:true,color:"#596A9D"};
  s.getRange("B5:O140").format.font = {name:"Helvetica Neue",size:10,color:"#222222"};
}
summary.getRange("B5:D5").values = [["Measure","Value","Notes"]];
summary.getRange("B6:B12").values = [
  ["Selected APIs"],["Total cases"],["Pool A profile"],["Pool B checkout"],["Pool C admin coupon"],["Student-origin candidates"],["Student audit complete"]
];
summary.getRange("C6").values = [[3]];
summary.getRange("C7:C12").formulas = [
  ["=COUNTA(Cases!B6:B111)"],['=COUNTIF(Cases!D6:D111,"profile")'],['=COUNTIF(Cases!D6:D111,"checkout")'],['=COUNTIF(Cases!D6:D111,"admin_coupon")'],['=COUNTIF(Cases!N6:N111,"Student-origin*")'],['=COUNTIF(Cases!O6:O111,"Approved")']
];
summary.getRange("D6:D12").values = [
  ["One API from each pool; confirm group uniqueness."],
  ["Generated case rows in the Cases sheet."],
  ["PUT /api/users/me"],
  ["POST /api/checkout"],
  ["POST /api/admin/coupons"],
  ["Draft candidates; student must edit/adopt and confirm authorship."],
  ["Student must review every case and fill the review-status column."]
];
summary.getRange("B15:D15").values = [["Run results","Current value","Source"]];
summary.getRange("B16:B19").values = [["Cases sent"],["Assertions passed"],["Assertions failed"],["Issue drafts"]];
summary.getRange("C16:C19").values = [[106],[302],[72],[6]];
summary.getRange("D16:D19").values = [["Newman JSON export"],["Newman JSON export"],["Newman JSON export"],["Validate drafts in reports/BUG_REPORT.md"]];
summary.getRange("B5:D5").format = {fill:"#233B50",font:{name:"Helvetica Neue",size:10,bold:true,color:"#FFFFFF"}};
summary.getRange("B15:D15").format = {fill:"#336B87",font:{name:"Helvetica Neue",size:10,bold:true,color:"#FFFFFF"}};
summary.getRange("B6:B12").format.font = {name:"Helvetica Neue",size:10,bold:true};
summary.getRange("B16:B19").format.font = {name:"Helvetica Neue",size:10,bold:true};
summary.getRange("B5:D19").format.wrapText = true;
summary.getRange("B:B").format.columnWidth = 32;
summary.getRange("C:C").format.columnWidth = 28;
summary.getRange("D:D").format.columnWidth = 72;

const headers = ["Case ID","Pool","API","Endpoint","Title","Tag","Actor","Request body","Expected status","Expected order total","AI audit status","AI audit reason","Origin","Student review"];
detail.getRange("B5:O5").values = [headers];
const rows = cases.map(c=>[
  c.id,c.pool,c.api,c.endpoint,c.title,c.tag,c.actor,c.body===null?"":JSON.stringify(c.body),
  c.expectedStatus,c.expectedTotal??"",c.auditStatus,c.auditReason,c.origin,
  c.origin.startsWith("Student-origin")?"Student review required":"Pending student audit"
]);
detail.getRange("B6:O"+(rows.length+5)).values = rows;
detail.getRange("B5:O5").format = {fill:"#233B50",font:{name:"Helvetica Neue",size:10,bold:true,color:"#FFFFFF"},wrapText:true};
detail.getRange("B6:O"+(rows.length+5)).format.wrapText = true;
detail.getRange("B:B").format.columnWidth = 16;
detail.getRange("C:D").format.columnWidth = 16;
detail.getRange("E:E").format.columnWidth = 27;
detail.getRange("F:F").format.columnWidth = 46;
detail.getRange("G:G").format.columnWidth = 18;
detail.getRange("H:I").format.columnWidth = 18;
detail.getRange("J:J").format.columnWidth = 52;
detail.getRange("K:K").format.columnWidth = 18;
detail.getRange("L:L").format.columnWidth = 20;
detail.getRange("M:M").format.columnWidth = 60;
detail.getRange("N:N").format.columnWidth = 60;
detail.getRange("O:O").format.columnWidth = 28;
detail.getRange("K6:K"+(rows.length+5)).format.numberFormat = "0";
detail.getRange("B5:O"+(rows.length+5)).format.verticalAlignment = "center";
detail.freezePanes.freezeRows(5);
summary.getRange("B5:D5").format.verticalAlignment = "center";
summary.getRange("B5:D19").format.verticalAlignment = "center";
summary.freezePanes.freezeRows(5);

workbook.recalculate();
const rendered = await workbook.render({sheetName:"Summary",range:"A1:D19",scale:1,format:"png"});
await fs.writeFile(path.join(root,"test-cases","summary-preview.png"),new Uint8Array(await rendered.arrayBuffer()));
const output = await SpreadsheetFile.exportXlsx(workbook);
await output.save(path.join(root,"test-cases","HW06_Test_Cases.xlsx"));
const check = await workbook.inspect({kind:"workbook,sheet,table",maxChars:2500,tableMaxRows:3,tableMaxCols:5});
console.log(JSON.stringify({inspect:check.ndjson||check,rows:rows.length,formulaValues:summary.getRange("C6:C12").values}));
