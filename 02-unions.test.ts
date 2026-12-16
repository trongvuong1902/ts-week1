import { test } from "node:test";
import assert from "node:assert/strict";
import {
  ddmmyyyyToIso,
  toGender,
  parseCccdQr,
  describeScan,
} from "./02-unions.ts";

const good =
  "079090001234|025123456|Nguyễn Văn An|15031990|Nam|12 Nguyễn Trãi, Phường Bến Thành, Quận 1, TP Hồ Chí Minh|20062021";

test("1. ddmmyyyyToIso", () => {
  assert.equal(ddmmyyyyToIso("15031990"), "1990-03-15");
  assert.equal(ddmmyyyyToIso("1503199"), null);
  assert.equal(ddmmyyyyToIso("15-03-90"), null);
});

test("2. toGender", () => {
  assert.equal(toGender("Nữ"), "Nữ");
  assert.equal(toGender("Male"), null);
});

test("3. parseCccdQr: success", () => {
  assert.deepEqual(parseCccdQr(good), {
    ok: true,
    info: {
      idNumber: "079090001234",
      oldIdNumber: "025123456",
      fullName: "Nguyễn Văn An",
      dateOfBirth: "1990-03-15",
      gender: "Nam",
      address: "12 Nguyễn Trãi, Phường Bến Thành, Quận 1, TP Hồ Chí Minh",
      issueDate: "2021-06-20",
    },
  });
});

test("3. parseCccdQr: empty old ID becomes null", () => {
  const r = parseCccdQr(
    "079090001234||Trần Thị Bình|01011995|Nữ|Thủ Đức|01022022",
  );
  assert.equal(r.ok && r.info.oldIdNumber, null);
});

test("3. parseCccdQr: errors", () => {
  assert.deepEqual(parseCccdQr("079090001234|Nguyễn Văn An"), {
    ok: false,
    error: "wrong_field_count",
  });
  assert.deepEqual(parseCccdQr(good.replace("079090001234", "07909")), {
    ok: false,
    error: "bad_id",
  });
  assert.deepEqual(parseCccdQr(good.replace("15031990", "1503")), {
    ok: false,
    error: "bad_date",
  });
  assert.deepEqual(parseCccdQr(good.replace("|Nam|", "|M|")), {
    ok: false,
    error: "bad_gender",
  });
});

test("4. describeScan", () => {
  assert.equal(describeScan(parseCccdQr(good)), "Nguyễn Văn An (079090001234)");
  assert.equal(
    describeScan({ ok: false, error: "bad_id" }),
    "Scan failed: bad_id",
  );
});
