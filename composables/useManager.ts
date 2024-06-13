import type { IUser } from "~/types/IUser";
const dayjs = useDayjs()

export async function initUser() {
    const user = useState<IUser | null>("user");
    const cooldownData = await $fetch<Date>("/api/fetchCooldown");

    if (!user.value) {
        const userData: IUser = {
            color: "",
            cooldown: cooldownData
        }

        user.value = userData;
    }

    user.value.cooldown = cooldownData;

    return user.value;
}


export function initCooldown(date: Date) {
    const user = useState<IUser>("user");
    user.value.cooldown = date;
}

export function hasCooldown() {
    const user = useState<IUser>("user");
    return dayjs().isBefore(dayjs(user.value.cooldown));
}