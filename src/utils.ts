import type { SuiEvent, SuiObjectData } from "@mysten/sui/client";

export function getObjectFields<T>(objectData: SuiObjectData | undefined | null): T {
    if (!objectData) throw new Error('Object data is undefined');

    if (objectData.content?.dataType !== 'moveObject') throw new Error('Object is not a move object');

    const { fields } = objectData.content;

    return fields as T;
}

export function getParsedEvents<T>(event: SuiEvent[] | undefined | null): T[] {
    if (!event) return [];

    return event.map((e) => e.parsedJson) as T[];
}