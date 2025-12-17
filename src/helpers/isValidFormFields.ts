export function isValidFormInputs(...inputs: (string | number)[]) {
    return inputs.some((el) => Boolean(el) === false)
}