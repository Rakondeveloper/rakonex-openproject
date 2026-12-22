import dayjs from "dayjs";
import utc from "dayjs/plugin/utc";
import timezone from "dayjs/plugin/timezone";

dayjs.extend(utc);
dayjs.extend(timezone);

const DEFAULT_TIMEZONE = "Asia/Qatar";
const DEFAULT_DATE_FORMAT = "DD/MM/YYYY";
const DEFAULT_TIME_FORMAT = "HH:mm";

let regionalConfig = {
  timezone: DEFAULT_TIMEZONE,
  dateFormat: DEFAULT_DATE_FORMAT,
  timeFormat: DEFAULT_TIME_FORMAT,
  locale: "en-QA",
};

export const configureRegionalDateTime = (config = {}) => {
  regionalConfig = {
    ...regionalConfig,
    ...config,
  };
};

const inRegionalTz = (value) => {
  return dayjs(value).tz(regionalConfig.timezone || DEFAULT_TIMEZONE);
};

export const date = (value, format = regionalConfig.dateFormat) => {
  if (!value) return "";
  return inRegionalTz(value).format(format);
};

export const time = (value, format = regionalConfig.timeFormat) => {
  if (!value) return "";
  return inRegionalTz(value).format(format);
};

export const day = (value) => {
  if (!value) return "";
  return inRegionalTz(value).format("dddd");
};

export const dateTime = (datetime) => {
  if (!datetime) return "";
  return inRegionalTz(datetime).format(
    `${regionalConfig.dateFormat} ${regionalConfig.timeFormat}`
  );
};

export const diffForHumans = (datetime, withoutSuffix = false) => {
  if (!datetime) return "";
  return dayjs(datetime).fromNow(withoutSuffix);
};
