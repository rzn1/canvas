import { cooldownData } from "./fetchCooldown";

export default defineEventHandler(async (event) => {
    const ip: string = getRequestHeader(event, 'x-forwarded-for') ?? "EMPTY";

    if (ip == "EMPTY") return null;

    const currentDate = new Date();
    const totalMs = 0.1 * 60000;
    const newDate = new Date(currentDate.getTime() + totalMs);

    cooldownData[ip] = newDate;

    setTimeout(() => {
        if (cooldownData[ip]) {
            delete cooldownData[ip];
        }
    }, totalMs);

    return newDate;
})