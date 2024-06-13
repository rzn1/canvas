import type { ICooldown } from "~/types/ICooldown";

export var cooldownData: ICooldown = {};

export default defineEventHandler(async (event) => {
    const ip: string = getRequestHeader(event, 'x-forwarded-for') ?? "EMPTY";
    if(ip == "EMPTY") return null;

    if(cooldownData[ip] == null) return new Date();

    return cooldownData[ip];
})