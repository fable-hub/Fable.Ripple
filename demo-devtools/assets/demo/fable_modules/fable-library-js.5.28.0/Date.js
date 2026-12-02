import { DateTimeKind, Exception, compareDates, padWithZeros } from "./Util.js";
//#region fable_modules/fable-library-js.5.28.0/Date.js
var shortDays = [
	"Sun",
	"Mon",
	"Tue",
	"Wed",
	"Thu",
	"Fri",
	"Sat"
];
var longDays = [
	"Sunday",
	"Monday",
	"Tuesday",
	"Wednesday",
	"Thursday",
	"Friday",
	"Saturday"
];
var shortMonths = [
	"Jan",
	"Feb",
	"Mar",
	"Apr",
	"May",
	"Jun",
	"Jul",
	"Aug",
	"Sep",
	"Oct",
	"Nov",
	"Dec"
];
var longMonths = [
	"January",
	"February",
	"March",
	"April",
	"May",
	"June",
	"July",
	"August",
	"September",
	"October",
	"November",
	"December"
];
function parseRepeatToken(format, pos, patternChar) {
	let tokenLength = 0;
	let internalPos = pos;
	while (internalPos < format.length && format[internalPos] === patternChar) {
		internalPos++;
		tokenLength++;
	}
	return tokenLength;
}
function parseNextChar(format, pos) {
	if (pos >= format.length - 1) return -1;
	return format.charCodeAt(pos + 1);
}
function parseQuotedString(format, pos) {
	let beginPos = pos;
	const quoteChar = format[pos];
	let result = "";
	let foundQuote = false;
	while (pos < format.length) {
		pos++;
		const currentChar = format[pos];
		if (currentChar === quoteChar) {
			foundQuote = true;
			break;
		} else if (currentChar === "\\") if (pos < format.length) {
			pos++;
			result += format[pos];
		} else throw new Exception("Invalid string format");
		else result += currentChar;
	}
	if (!foundQuote) throw new Exception(`Invalid string format could not find matching quote for ${quoteChar}`);
	return [result, pos - beginPos + 1];
}
function dateToStringWithCustomFormat(date, format, utc) {
	let cursorPos = 0;
	let tokenLength = 0;
	let result = "";
	const localizedDate = utc ? DateTime(date.getTime(), DateTimeKind.Utc) : date;
	while (cursorPos < format.length) {
		const token = format[cursorPos];
		switch (token) {
			case "d":
				tokenLength = parseRepeatToken(format, cursorPos, "d");
				cursorPos += tokenLength;
				switch (tokenLength) {
					case 1:
						result += day(localizedDate);
						break;
					case 2:
						result += padWithZeros(day(localizedDate), 2);
						break;
					case 3:
						result += shortDays[dayOfWeek(localizedDate)];
						break;
					default:
						result += longDays[dayOfWeek(localizedDate)];
						break;
				}
				break;
			case "f":
				tokenLength = parseRepeatToken(format, cursorPos, "f");
				cursorPos += tokenLength;
				if (tokenLength <= 3) {
					const precision = 10 ** (3 - tokenLength);
					result += padWithZeros(Math.floor(millisecond(localizedDate) / precision), tokenLength);
				} else if (tokenLength <= 7) result += ("" + millisecond(localizedDate)).padEnd(tokenLength, "0");
				else throw "Input string was not in a correct format.";
				break;
			case "F":
				tokenLength = parseRepeatToken(format, cursorPos, "F");
				cursorPos += tokenLength;
				if (tokenLength <= 3) {
					const precision = 10 ** (3 - tokenLength);
					const value = Math.floor(millisecond(localizedDate) / precision);
					if (value != 0) result += padWithZeros(value, tokenLength);
				} else if (tokenLength <= 7) {
					const value = millisecond(localizedDate);
					if (value != 0) result += padWithZeros(value, 3);
				} else throw "Input string was not in a correct format.";
				break;
			case "g":
				tokenLength = parseRepeatToken(format, cursorPos, "g");
				cursorPos += tokenLength;
				result += "A.D.";
				break;
			case "h":
				tokenLength = parseRepeatToken(format, cursorPos, "h");
				cursorPos += tokenLength;
				switch (tokenLength) {
					case 1:
						const h1Value = hour(localizedDate) % 12;
						result += h1Value ? h1Value : 12;
						break;
					default:
						const h2Value = hour(localizedDate) % 12;
						result += padWithZeros(h2Value ? h2Value : 12, 2);
						break;
				}
				break;
			case "H":
				tokenLength = parseRepeatToken(format, cursorPos, "H");
				cursorPos += tokenLength;
				switch (tokenLength) {
					case 1:
						result += hour(localizedDate);
						break;
					default:
						result += padWithZeros(hour(localizedDate), 2);
						break;
				}
				break;
			case "K":
				tokenLength = parseRepeatToken(format, cursorPos, "K");
				cursorPos += tokenLength;
				switch (tokenLength) {
					case 1:
						switch (getKind(localizedDate)) {
							case DateTimeKind.Utc:
								result += "Z";
								break;
							case DateTimeKind.Local:
								result += dateOffsetToString(localizedDate.getTimezoneOffset() * -6e4);
								break;
							case DateTimeKind.Unspecified: break;
						}
						break;
					default: break;
				}
				break;
			case "m":
				tokenLength = parseRepeatToken(format, cursorPos, "m");
				cursorPos += tokenLength;
				switch (tokenLength) {
					case 1:
						result += minute(localizedDate);
						break;
					default:
						result += padWithZeros(minute(localizedDate), 2);
						break;
				}
				break;
			case "M":
				tokenLength = parseRepeatToken(format, cursorPos, "M");
				cursorPos += tokenLength;
				switch (tokenLength) {
					case 1:
						result += month(localizedDate);
						break;
					case 2:
						result += padWithZeros(month(localizedDate), 2);
						break;
					case 3:
						result += shortMonths[month(localizedDate) - 1];
						break;
					default:
						result += longMonths[month(localizedDate) - 1];
						break;
				}
				break;
			case "s":
				tokenLength = parseRepeatToken(format, cursorPos, "s");
				cursorPos += tokenLength;
				switch (tokenLength) {
					case 1:
						result += second(localizedDate);
						break;
					default:
						result += padWithZeros(second(localizedDate), 2);
						break;
				}
				break;
			case "t":
				tokenLength = parseRepeatToken(format, cursorPos, "t");
				cursorPos += tokenLength;
				switch (tokenLength) {
					case 1:
						result += localizedDate.getHours() < 12 ? "A" : "P";
						break;
					default:
						result += localizedDate.getHours() < 12 ? "AM" : "PM";
						break;
				}
				break;
			case "y":
				tokenLength = parseRepeatToken(format, cursorPos, "y");
				cursorPos += tokenLength;
				switch (tokenLength) {
					case 1:
						result += year(localizedDate) % 100;
						break;
					case 2:
						result += padWithZeros(year(localizedDate) % 100, 2);
						break;
					default:
						result += padWithZeros(year(localizedDate), tokenLength);
						break;
				}
				break;
			case "z":
				tokenLength = parseRepeatToken(format, cursorPos, "z");
				cursorPos += tokenLength;
				let utcOffsetText = "";
				switch (getKind(localizedDate)) {
					case DateTimeKind.Utc:
						utcOffsetText = "+00:00";
						break;
					case DateTimeKind.Local:
						utcOffsetText = dateOffsetToString(localizedDate.getTimezoneOffset() * -6e4);
						break;
					case DateTimeKind.Unspecified:
						utcOffsetText = dateOffsetToString(toLocalTime(localizedDate).getTimezoneOffset() * -6e4);
						break;
				}
				const sign = utcOffsetText[0] === "-" ? "-" : "+";
				const hours = parseInt(utcOffsetText.substring(1, 3), 10);
				const minutes = parseInt(utcOffsetText.substring(4, 6), 10);
				switch (tokenLength) {
					case 1:
						result += `${sign}${hours}`;
						break;
					case 2:
						result += `${sign}${padWithZeros(hours, 2)}`;
						break;
					default:
						result += `${sign}${padWithZeros(hours, 2)}:${padWithZeros(minutes, 2)}`;
						break;
				}
				break;
			case ":":
				result += ":";
				cursorPos++;
				break;
			case "/":
				result += "/";
				cursorPos++;
				break;
			case "'":
			case "\"":
				const [quotedString, quotedStringLenght] = parseQuotedString(format, cursorPos);
				result += quotedString;
				cursorPos += quotedStringLenght;
				break;
			case "%":
				const nextChar = parseNextChar(format, cursorPos);
				if (nextChar >= 0 && nextChar !== "%".charCodeAt(0)) {
					cursorPos += 2;
					result += dateToStringWithCustomFormat(localizedDate, String.fromCharCode(nextChar), utc);
				} else throw new Exception("Invalid format string");
				break;
			case "\\":
				const nextChar2 = parseNextChar(format, cursorPos);
				if (nextChar2 >= 0) {
					cursorPos += 2;
					result += String.fromCharCode(nextChar2);
				} else throw new Exception("Invalid format string");
				break;
			default:
				cursorPos++;
				result += token;
				break;
		}
	}
	return result;
}
function getKind(value) {
	return value.kind ?? DateTimeKind.Unspecified;
}
function dateOffsetToString(offset) {
	const isMinus = offset < 0;
	offset = Math.abs(offset);
	const hours = ~~(offset / 36e5);
	const minutes = offset % 36e5 / 6e4;
	return (isMinus ? "-" : "+") + padWithZeros(hours, 2) + ":" + padWithZeros(minutes, 2);
}
function dateToISOString(d, utc) {
	if (utc) return d.toISOString();
	else {
		const printOffset = d.kind == null ? true : d.kind === DateTimeKind.Local;
		return padWithZeros(d.getFullYear(), 4) + "-" + padWithZeros(d.getMonth() + 1, 2) + "-" + padWithZeros(d.getDate(), 2) + "T" + padWithZeros(d.getHours(), 2) + ":" + padWithZeros(d.getMinutes(), 2) + ":" + padWithZeros(d.getSeconds(), 2) + "." + padWithZeros(d.getMilliseconds(), 3) + (printOffset ? dateOffsetToString(d.getTimezoneOffset() * -6e4) : "");
	}
}
function dateToISOStringWithOffset(dateWithOffset, offset) {
	const str = dateWithOffset.toISOString();
	return str.substring(0, str.length - 1) + dateOffsetToString(offset);
}
function dateToStringWithOffset(date, format) {
	const d = DateTime(date.getTime() + (date.offset ?? 0), DateTimeKind.Utc);
	if (typeof format !== "string") return dateToString_d(d) + " " + dateToString_T(d) + " " + dateOffsetToString(date.offset ?? 0);
	else if (format.length === 1) switch (format) {
		case "D": return dateToString_D(d);
		case "d": return dateToString_d(d);
		case "F": return dateToString_D(d) + " " + dateToString_T(d);
		case "f": return dateToString_D(d) + " " + dateToString_t(d);
		case "G": return dateToString_d(d) + " " + dateToString_T(d);
		case "g": return dateToString_d(d) + " " + dateToString_t(d);
		case "M":
		case "m": return dateToString_M(d);
		case "O":
		case "o": return dateToISOStringWithOffset(d, date.offset ?? 0);
		case "R":
		case "r": return dateToString_R(DateTime(date.getTime(), DateTimeKind.Utc));
		case "s": return dateToString_s(toUniversalTime(d));
		case "T": return dateToString_T(toUniversalTime(d));
		case "t": return dateToString_t(toUniversalTime(d));
		case "u": return dateToString_u(DateTime(date.getTime(), DateTimeKind.Utc));
		case "U": {
			const utcDate = DateTime(date.getTime(), DateTimeKind.Utc);
			return dateToString_D(utcDate) + " " + dateToString_T(utcDate);
		}
		case "Y":
		case "y": return dateToString_Y(d);
		default: throw new Exception("Unrecognized Date print format");
	}
	else return dateToStringWithCustomFormat(d, format, true);
}
function dateToString_D(date) {
	return longDays[dayOfWeek(date)] + ", " + padWithZeros(day(date), 2) + " " + longMonths[month(date) - 1] + " " + year(date);
}
function dateToString_d(date) {
	return padWithZeros(month(date), 2) + "/" + padWithZeros(day(date), 2) + "/" + padWithZeros(year(date), 4);
}
function dateToString_T(date) {
	return padWithZeros(hour(date), 2) + ":" + padWithZeros(minute(date), 2) + ":" + padWithZeros(second(date), 2);
}
function dateToString_t(date) {
	return padWithZeros(hour(date), 2) + ":" + padWithZeros(minute(date), 2);
}
function dateToString_R(date) {
	const utcDate = toUniversalTime(date);
	return shortDays[dayOfWeek(utcDate)] + ", " + padWithZeros(day(utcDate), 2) + " " + shortMonths[month(utcDate) - 1] + " " + year(utcDate) + " " + padWithZeros(hour(utcDate), 2) + ":" + padWithZeros(minute(utcDate), 2) + ":" + padWithZeros(second(utcDate), 2) + " GMT";
}
function dateToString_s(date) {
	return padWithZeros(year(date), 4) + "-" + padWithZeros(month(date), 2) + "-" + padWithZeros(day(date), 2) + "T" + padWithZeros(hour(date), 2) + ":" + padWithZeros(minute(date), 2) + ":" + padWithZeros(second(date), 2);
}
function dateToString_u(date) {
	const utcDate = toUniversalTime(date);
	return padWithZeros(year(utcDate), 4) + "-" + padWithZeros(month(utcDate), 2) + "-" + padWithZeros(day(utcDate), 2) + " " + padWithZeros(hour(utcDate), 2) + ":" + padWithZeros(minute(utcDate), 2) + ":" + padWithZeros(second(utcDate), 2) + "Z";
}
function dateToString_M(date) {
	return longMonths[month(date) - 1] + " " + padWithZeros(day(date), 2);
}
function dateToString_Y(date) {
	return year(date) + " " + longMonths[month(date) - 1];
}
function dateToStringWithKind(date, format) {
	const utc = date.kind === DateTimeKind.Utc;
	if (typeof format !== "string") return dateToString_d(date) + " " + dateToString_T(date);
	else if (format.length === 1) switch (format) {
		case "D": return dateToString_D(date);
		case "d": return dateToString_d(date);
		case "F": return dateToString_D(date) + " " + dateToString_T(date);
		case "f": return dateToString_D(date) + " " + dateToString_t(date);
		case "G": return dateToString_d(date) + " " + dateToString_T(date);
		case "g": return dateToString_d(date) + " " + dateToString_t(date);
		case "M":
		case "m": return dateToString_M(date);
		case "O":
		case "o": return dateToISOString(date, utc);
		case "R":
		case "r": return dateToString_R(date);
		case "s": return dateToString_s(date);
		case "T": return dateToString_T(date);
		case "t": return dateToString_t(date);
		case "u": return dateToString_u(date);
		case "U": return dateToString_D(toUniversalTime(date)) + " " + dateToString_T(toUniversalTime(date));
		case "Y":
		case "y": return dateToString_Y(date);
		default: throw new Exception("Unrecognized Date print format");
	}
	else return dateToStringWithCustomFormat(date, format, utc);
}
function toString(date, format, _provider) {
	return date.offset != null ? dateToStringWithOffset(date, format) : dateToStringWithKind(date, format);
}
function DateTime(value, kind) {
	const d = new Date(value);
	d.kind = kind == null ? DateTimeKind.Unspecified : kind;
	return d;
}
function create(year, month, day, h = 0, m = 0, s = 0, ms = 0, kind) {
	const date = kind === DateTimeKind.Utc ? new Date(Date.UTC(year, month - 1, day, h, m, s, ms)) : new Date(year, month - 1, day, h, m, s, ms);
	if (year <= 99) if (kind === DateTimeKind.Utc) date.setUTCFullYear(year, month - 1, day);
	else date.setFullYear(year, month - 1, day);
	const dateValue = date.getTime();
	if (isNaN(dateValue)) throw new Exception("The parameters describe an unrepresentable Date.");
	return DateTime(dateValue, kind);
}
function toUniversalTime(date) {
	return date.kind === DateTimeKind.Utc ? date : DateTime(date.getTime(), DateTimeKind.Utc);
}
function toLocalTime(date) {
	return date.kind === DateTimeKind.Local ? date : DateTime(date.getTime(), DateTimeKind.Local);
}
function day(d) {
	return d.kind === DateTimeKind.Utc ? d.getUTCDate() : d.getDate();
}
function hour(d) {
	return d.kind === DateTimeKind.Utc ? d.getUTCHours() : d.getHours();
}
function millisecond(d) {
	return d.kind === DateTimeKind.Utc ? d.getUTCMilliseconds() : d.getMilliseconds();
}
function minute(d) {
	return d.kind === DateTimeKind.Utc ? d.getUTCMinutes() : d.getMinutes();
}
function month(d) {
	return (d.kind === DateTimeKind.Utc ? d.getUTCMonth() : d.getMonth()) + 1;
}
function second(d) {
	return d.kind === DateTimeKind.Utc ? d.getUTCSeconds() : d.getSeconds();
}
function year(d) {
	return d.kind === DateTimeKind.Utc ? d.getUTCFullYear() : d.getFullYear();
}
function dayOfWeek(d) {
	return d.kind === DateTimeKind.Utc ? d.getUTCDay() : d.getDay();
}
var compare = compareDates;
//#endregion
export { DateTime, DateTime as default, compare, create, dateOffsetToString, day, dayOfWeek, getKind, hour, millisecond, minute, month, second, toLocalTime, toString, toUniversalTime, year };

//# sourceMappingURL=Date.js.map