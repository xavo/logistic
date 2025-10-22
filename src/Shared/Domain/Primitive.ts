export type Primitive =
    | string
    | number
    | boolean
    | null
    | undefined
    | {[k: string]: Primitive}
    | Primitive[];

export interface IPrimitive {
    [k: string]: Primitive;
}
