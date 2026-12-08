// DAY 2: union types, literal types, narrowing, discriminated unions
// Run: npm run day2
//
// Dart → TypeScript
//   enum Gender { nam, nu }                       →  type Gender = "Nam" | "Nữ"   (literal union)
//   Freezed sealed class Result.success/failure  →  discriminated union on a field like `ok`
//   switch / when on the sealed class            →  if (result.ok) { ... } or switch (result.ok)
//
// The CCCD QR format you already parsed in Flutter at FPHouse:
//   "<12-digit ID>|<old 9-digit CMND or empty>|<full name>|<DOB ddMMyyyy>|<gender>|<address>|<issue date ddMMyyyy>"

export type Gender = "Nam" | "Nữ";

export interface CccdInfo {
  idNumber: string;
  oldIdNumber: string | null; // null when the field is empty
  fullName: string;
  dateOfBirth: string; // ISO "YYYY-MM-DD"
  gender: Gender;
  address: string;
  issueDate: string; // ISO "YYYY-MM-DD"
}

export type ParseError =
  | "wrong_field_count"
  | "bad_id"
  | "bad_date"
  | "bad_gender";

export type ParseResult =
  | { ok: true; info: CccdInfo }
  | { ok: false; error: ParseError };

// 1. "01011990" → "1990-01-01". Return null if it isn't exactly 8 digits.
//    (Checking the day/month ranges is optional.)
export function ddmmyyyyToIso(value: string): string | null {
  if (value.length !== 8 || !/^\d{8}$/.test(value)) {
    return null;
  }
  const day = value.substring(0, 2);
  const month = value.substring(2, 4);
  const year = value.substring(4, 8);
  return `${year}-${month}-${day}`;
}

// 2. Narrow a plain string to Gender. Return null for anything else.
export function toGender(value: string): Gender | null {
  if (value === "Nam" || value === "Nữ") {
    return value;
  }
  return null;
}

// 3. Parse the raw QR text. Trim each field. Rules, checked in this order:
//    - exactly 7 fields, else "wrong_field_count"
//    - ID is exactly 12 digits, else "bad_id"
//    - both dates valid, else "bad_date"
//    - gender is "Nam" or "Nữ", else "bad_gender"
export function parseCccdQr(raw: string): ParseResult {
  let fields = raw.split("|").map((s) => s.trim());
  if (fields.length !== 7) {
    return { ok: false, error: "wrong_field_count" };
  }

  if (!/^\d{12}$/.test(fields[0])) {
    return { ok: false, error: "bad_id" };
  }

  const dobIso = ddmmyyyyToIso(fields[3]);
  const issueDateIso = ddmmyyyyToIso(fields[6]);
  if (!dobIso || !issueDateIso) {
    return { ok: false, error: "bad_date" };
  }

  const gender = toGender(fields[4]);
  if (!gender) {
    return { ok: false, error: "bad_gender" };
  }

  return {
    ok: true,
    info: {
      idNumber: fields[0],
      oldIdNumber: fields[1] === "" ? null : fields[1],
      fullName: fields[2],
      dateOfBirth: dobIso,
      gender: gender,
      address: fields[5],
      issueDate: issueDateIso,
    },
  };
}

// 4. One line for the UI:
//    success → "Nguyễn Văn An (079090001234)"
//    failure → "Scan failed: bad_id"
export function describeScan(result: ParseResult): string {
  return result.ok
    ? `${result.info.fullName} (${result.info.idNumber})`
    : `Scan failed: ${result.error}`;
}
