import { Greeting } from '../enums/home.enum';

const AFTERNOON_START_HOUR = 12;
const EVENING_START_HOUR = 18;

/** Uses the local time of the device. */
export const getGreeting = (date: Date): Greeting => {
  const hour: number = date.getHours();
  if (hour < AFTERNOON_START_HOUR) {
    return Greeting.Morning;
  }
  return hour < EVENING_START_HOUR ? Greeting.Afternoon : Greeting.Evening;
};
